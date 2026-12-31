# FLUX Multiplayer Notes

## Local topology
The Node.js process in `server/server.js` serves `client/index.html` and hosts Socket.IO on port 8000. The browser client uses the same origin. `joinMatch` admits real socket connections only and rooms are capped at 20.

## Local test
Install dependencies with `npm install`, run `npm start`, then open `http://localhost:8000` in two separate browser contexts and join both clients. Check that the displayed count reflects sockets and that movement is replicated.

## Current trust boundary
Movement updates are rate-limited, bounded, and checked against coarse shared static AABBs and axis corridors. This is only a prototype validation layer. Pickup IDs are claimed once per room but pickup coordinates are not server-owned, and abilities are broadcast but not yet server-simulated or cooldown-validated. Matches currently auto-start at two connections and end after five minutes. Room lifecycle, reconnect/resume, persistence, exploit testing, and dedicated deployment are not complete.
