import { SOLID_AABBS, WORLD } from '../../shared/constants.js';

export class PhysicsSystem {
  constructor() {
    this.districts = WORLD.districts;
  }

  getGroundHeight(x, z) {
    // Check bridges first
    const onBridge = (Math.abs(z) <= 9 && x >= -250 && x <= 250) || (Math.abs(x) <= 9 && z >= -250 && z <= 250);
    if (onBridge) return 0;

    // Check districts
    for (const key in this.districts) {
      const d = this.districts[key];
      if (Math.hypot(x - d.x, z - d.z) <= d.radius) {
        return d.y;
      }
    }
    return 0;
  }

  isWalkable(x, z) {
    if (Math.abs(x) > WORLD.half - 1 || Math.abs(z) > WORLD.half - 1) return false;

    const inDistrict = Object.values(this.districts).some(d => Math.hypot(x - d.x, z - d.z) <= d.radius);
    const onBridge = (Math.abs(z) <= 9 && x >= -250 && x <= 250) || (Math.abs(x) <= 9 && z >= -250 && z <= 250);

    return inDistrict || onBridge;
  }

  blocked(x, z) {
    return SOLID_AABBS.some(b =>
      x > b.minX - WORLD.playerRadius &&
      x < b.maxX + WORLD.playerRadius &&
      z > b.minZ - WORLD.playerRadius &&
      z < b.maxZ + WORLD.playerRadius
    );
  }

  move(position, dx, dz) {
    let x = position.x, z = position.z;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.35));

    for (let i = 0; i < steps; i++) {
      const sx = dx / steps, sz = dz / steps;
      if (this.isWalkable(x + sx, z) && !this.blocked(x + sx, z)) x += sx;
      if (this.isWalkable(x, z + sz) && !this.blocked(x, z + sz)) z += sz;
    }

    position.x = x;
    position.z = z;
    // Do NOT force Y here directly so vertical velocity (jumping/falling) can apply properly in PlayerSystem

    return position;
  }
}
