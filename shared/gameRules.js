export const ABILITY_RULES = Object.freeze({
  dash: { cooldownMs: 5000, distance: 9, cost: 10 },
  shield: { cooldownMs: 12000, durationMs: 2000, cost: 20 },
  magnet: { cooldownMs: 15000, durationMs: 4000, radius: 12, cost: 15 },
  shockwave: { cooldownMs: 18000, radius: 6, cost: 25 },
  doubleJump: { cooldownMs: 0, cost: 0 },
  blink: { cooldownMs: 14000, distance: 8, cost: 30 }
});
export const MATCH_RULES = Object.freeze({ durationSeconds: 300, maxPlayers: 20, minPlayers: 2, tickRate: 20 });
