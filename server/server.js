import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Server } from 'socket.io';
import { WORLD, SOLID_AABBS, SPAWNS } from '../shared/constants.js';
import { MATCH_RULES } from '../shared/gameRules.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer, { cors: { origin: false }, maxHttpBufferSize: 16_384 });
// Serve the client tree at the origin root so module/style URLs resolve as declared.
app.use(express.static(path.join(root, 'client')));
app.use('/shared', express.static(path.join(root, 'shared')));
app.get('/', (_req, res) => res.sendFile(path.join(root, 'client', 'index.html')));
app.get('/health', (_req, res) => res.json({ ok: true, rooms: rooms.size }));

const rooms = new Map();
const movementLimits = new Map();
const now = () => Date.now();
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const finite = n => typeof n === 'number' && Number.isFinite(n);
function createRoom() {
  const id = `sector-${Math.random().toString(36).slice(2, 8)}`;
  const room = { id, players: new Map(), status: 'lobby', startedAt: 0, endsAt: 0, energy: new Map(), event: null };
  rooms.set(id, room);
  return room;
}
function getRoom() {
  for (const room of rooms.values()) if (room.status !== 'ended' && room.players.size < WORLD.maxPlayers) return room;
  return createRoom();
}
function publicState(room) {
  return { roomId: room.id, status: room.status, players: [...room.players.values()].map(({ id, name, x, y, z, yaw, score, energy, alive }) => ({ id, name, x, y, z, yaw, score, energy, alive })), remainingMs: room.status === 'playing' ? Math.max(0, room.endsAt - now()) : MATCH_RULES.durationSeconds * 1000, event: room.event };
}
function validGround(x, z) {
  const insideDistrict = Object.values(WORLD.districts).some(d => Math.hypot(x - d.x, z - d.z) <= d.radius);
  if (insideDistrict) return true;
  // Bridges are on four axes, 100 m wide corridor, only between outer district bounds.
  return (Math.abs(x) <= 270 && Math.abs(z) <= 9) || (Math.abs(z) <= 270 && Math.abs(x) <= 9);
}
function blocked(x, z) { return SOLID_AABBS.some(b => x > b.minX - WORLD.playerRadius && x < b.maxX + WORLD.playerRadius && z > b.minZ - WORLD.playerRadius && z < b.maxZ + WORLD.playerRadius); }
function sanitizeName(raw) { return String(raw || 'Flux Runner').replace(/[^a-zA-Z0-9 _-]/g, '').trim().slice(0, 16) || 'Flux Runner'; }

io.on('connection', socket => {
  socket.on('joinMatch', ({ name } = {}, ack = () => {}) => {
    if (socket.data.roomId) return ack({ ok: false, error: 'Already joined a room.' });
    const room = getRoom();
    const spawn = SPAWNS[room.players.size % SPAWNS.length];
    const player = { id: socket.id, name: sanitizeName(name), x: spawn[0], y: spawn[1], z: spawn[2], yaw: 0, score: 0, energy: 0, alive: true, lastUpdate: 0, cooldowns: {} };
    room.players.set(socket.id, player);
    socket.data.roomId = room.id;
    socket.join(room.id);
    if (room.status === 'lobby' && room.players.size >= MATCH_RULES.minPlayers) {
      room.status = 'playing'; room.startedAt = now(); room.endsAt = room.startedAt + MATCH_RULES.durationSeconds * 1000;
      io.to(room.id).emit('matchStarted', { endsAt: room.endsAt, durationMs: MATCH_RULES.durationSeconds * 1000 });
    }
    ack({ ok: true, id: socket.id, roomId: room.id, state: publicState(room) });
    io.to(room.id).emit('roomState', publicState(room));
  });

  socket.on('move', data => {
    const room = rooms.get(socket.data.roomId), p = room?.players.get(socket.id);
    if (!p || room.status !== 'playing' || !data || !finite(data.x) || !finite(data.z) || !finite(data.yaw)) return;
    const t = now();
    if (t - p.lastUpdate < 35) return;
    p.lastUpdate = t;
    const nx = clamp(data.x, -WORLD.half, WORLD.half), nz = clamp(data.z, -WORLD.half, WORLD.half);
    const maxStep = WORLD.sprintSpeed * 0.18 + 1.0;
    if (Math.hypot(nx - p.x, nz - p.z) > maxStep || !validGround(nx, nz) || blocked(nx, nz)) return;
    p.x = nx; p.z = nz; p.yaw = ((data.yaw % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    io.to(room.id).volatile.emit('playerMoved', { id: p.id, x: p.x, y: p.y, z: p.z, yaw: p.yaw });
  });

  socket.on('collectEnergy', ({ pickupId, value } = {}, ack = () => {}) => {
    const room = rooms.get(socket.data.roomId), p = room?.players.get(socket.id);
    if (!p || room.status !== 'playing' || typeof pickupId !== 'string' || ![5, 15, 30].includes(value) || room.energy.has(pickupId)) return ack({ ok: false });
    // Server records one-time pickup claim; coordinate validation can be added with authoritative pickup registry.
    room.energy.set(pickupId, socket.id); p.energy += value; p.score += value;
    io.to(room.id).emit('energyCollected', { pickupId, playerId: p.id, energy: p.energy, score: p.score }); ack({ ok: true, energy: p.energy });
  });

  socket.on('ability', ({ ability } = {}, ack = () => {}) => {
    const room = rooms.get(socket.data.roomId), p = room?.players.get(socket.id);
    if (!p || room.status !== 'playing' || !['dash','shield','magnet','shockwave','doubleJump','blink'].includes(ability)) return ack({ ok: false });
    io.to(room.id).emit('abilityUsed', { playerId: p.id, ability, x: p.x, y: p.y, z: p.z, yaw: p.yaw, at: now() }); ack({ ok: true });
  });

  socket.on('disconnect', () => {
    const room = rooms.get(socket.data.roomId); if (!room) return;
    room.players.delete(socket.id); io.to(room.id).emit('playerLeft', { id: socket.id });
    io.to(room.id).emit('roomState', publicState(room));
    if (!room.players.size) rooms.delete(room.id);
  });
});

setInterval(() => {
  for (const room of rooms.values()) {
    if (room.status === 'playing' && now() >= room.endsAt) {
      room.status = 'ended';
      const results = [...room.players.values()].sort((a,b) => b.score-a.score || b.energy-a.energy).map((p,i) => ({ id:p.id, name:p.name, placement:i+1, score:p.score, energy:p.energy }));
      io.to(room.id).emit('matchEnded', { results });
    }
  }
}, 250).unref();

const port = Number(process.env.PORT || 8000);
httpServer.listen(port, '0.0.0.0', () => console.log(`FLUX server listening at http://localhost:${port}`));
