# FLUX — The Fractured World

A browser-based third-person survival game foundation set in the fractured Aetheris city.

## Requirements
- Node.js 20 or newer
- npm
- WebGL-capable browser

## Install and run locally
From the project root:

```sh
npm install
npm start
```

Open `http://localhost:8000`. The server serves the client and Socket.IO endpoint from the same origin. Open a second independent browser window to test real connections; no bots or fake player counts are used.

## Controls
- WASD: move
- Mouse: orbit camera (click canvas to pointer-lock on desktop)
- Space: jump
- Shift: sprint
- Q: dash
- E: shield
- F: magnet
- R: shockwave

Mobile has touch-drag camera and a left-side movement region. UI touch buttons and complete ability feedback remain in progress.

## Implemented foundation
- Modular Three.js renderer, procedural twilight atmosphere, shadows, SSAO and restrained bloom.
- Five district foundations, a reactor assembly, Forge machinery, Garden dome/vegetation, Skyline towers, Docks cranes/containers, and axial structural bridges.
- Client movement, basic collision proxies, collectibles, visual ability prototypes, HUD/lobby shell, Socket.IO room and movement synchronization.

## Important limitations
This is an early playable foundation, not a complete AAA game. The current collision system is coarse and ground-level; elevated routes, building collision precision, ability server validation, authoritative pickup locations, mobile buttons, full match states/progression/audio, and thorough performance/multi-client tests are incomplete. The server only starts a match after two humans join. Do not treat the multiplayer as production-safe or fully authoritative yet.
