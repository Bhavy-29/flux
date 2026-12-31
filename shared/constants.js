export const WORLD = Object.freeze({
  size: 1000,
  half: 500,
  playerHeight: 1.85,
  playerRadius: 0.38,
  walkSpeed: 4.5,
  runSpeed: 7,
  sprintSpeed: 9,
  matchSeconds: 300,
  maxPlayers: 20,
  minPlayers: 2,
  tickRate: 20,
  districts: Object.freeze({
    CORE: Object.freeze({ x: 0, z: 0, y: 0, radius: 150 }),
    FORGE: Object.freeze({ x: -250, z: 0, y: -20, radius: 150 }),
    GARDEN: Object.freeze({ x: 0, z: 250, y: 10, radius: 150 }),
    SKYLINE: Object.freeze({ x: 250, z: 0, y: 30, radius: 160 }),
    DOCKS: Object.freeze({ x: 0, z: -250, y: -40, radius: 150 })
  })
});

// Shared coarse collision layout. Detail props intentionally use no collider.
export const SOLID_AABBS = Object.freeze([
  // Core control/security/maintenance structures. Reactor machinery is traversable only on its marked ring routes.
  { minX: 68, maxX: 103, minZ: -18, maxZ: 18 },
  { minX: -110, maxX: -60, minZ: -18, maxZ: 18 },
  { minX: -22, maxX: 22, minZ: 78, maxZ: 122 },
  { minX: -18, maxX: 18, minZ: -118, maxZ: -82 },
  // Forge factories, smelter and warehouse.
  { minX: -320, maxX: -220, minZ: -38, maxZ: 38 },
  { minX: -372, maxX: -308, minZ: 40, maxZ: 90 },
  { minX: -192, maxX: -138, minZ: 48, maxZ: 102 },
  { minX: -182, maxX: -138, minZ: -90, maxZ: -60 },
  // Garden structures.
  { minX: -45, maxX: 45, minZ: 205, maxZ: 295 },
  { minX: -103, maxX: -47, minZ: 258, maxZ: 302 },
  { minX: 43, maxX: 108, minZ: 298, maxZ: 343 },
  // Skyline tower blocks.
  { minX: 242, maxX: 278, minZ: -18, maxZ: 18 },
  { minX: 178, maxX: 202, minZ: 58, maxZ: 82 },
  { minX: 318, maxX: 342, minZ: -82, maxZ: -58 },
  // Docks terminal.
  { minX: -50, maxX: 50, minZ: -292, maxZ: -227 }
]);

export const SPAWNS = Object.freeze([
  [-18, 0, -18], [-8, 0, -22], [8, 0, -22], [18, 0, -18],
  [-310, 0, -22], [-310, 0, 22], [-285, 0, -55], [-285, 0, 55],
  [-18, 0, 285], [18, 0, 285], [-55, 0, 260], [55, 0, 260],
  [285, 0, -18], [285, 0, 18], [310, 0, -55], [310, 0, 55],
  [-18, 0, -285], [18, 0, -285], [-55, 0, -310], [55, 0, -310]
]);
