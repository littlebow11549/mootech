// Position on a stage that can be walked. No DOM and no Three.js, so node can test it.
// Metres, camera looks down -Z at angle 0; `ahead` follows the view, `side` is a step to its right.
// `bound` and `crates` are metres from the centre: one number for every side, or { x, north, south } with north ahead of the start.
export const edges = v => typeof v === 'number' ? { x: v, north: v, south: v } : v;
// Equipment inside the edges: { x, z } is a post, { x, z, back } a corner from x outward and from z backward. Both stand on either side of the centre line.
export const inGear = (area, x, z, gap) => (area.gear || []).some(g => g.back ? Math.abs(x) > g.x && z < g.z : Math.hypot(Math.abs(x) - g.x, z - g.z) < gap);
export function createWalker(w) {
  const keys = new Set(), hold = k => Number(keys.has(k)), s = { x: 0, z: 0, area: null }; let side = 0, ahead = 0;
  return Object.assign(s, {
    get moving() { return !!(side || ahead || keys.size); },
    // area: { bound, gear }, or null for a stage that only turns.
    enter(area) { s.area = area || null; s.x = s.z = 0; s.stop(); },
    stop() { keys.clear(); side = ahead = 0; },
    push(x, y) { side = x; ahead = y; },
    key(code, down) { if (!/^(Key[WASD]|Arrow(Up|Down))$/.test(code) || (down && !s.area)) return false; down ? keys.add(code) : keys.delete(code); return true; },
    // Degrees per second asked for by the up and down keys.
    get tilt() { return s.area ? w.keyPitch * (hold('ArrowUp') - hold('ArrowDown')) : 0; },
    // Each axis is tried alone, so walking into a wall or a crate slides along it.
    step(dt, angle, solids = []) {
      if (!s.area) return;
      const x = side + hold('KeyD') - hold('KeyA'), f = ahead + hold('KeyW') - hold('KeyS'), d = dt * w.speed / Math.max(1, Math.hypot(x, f)), b = edges(s.area.bound);
      const sin = Math.sin(angle), cos = Math.cos(angle);
      // Stepping away from a crate is always allowed, so nothing can lock the player in.
      const free = (nx, nz) => !inGear(s.area, nx, nz, w.gearClear) && !solids.some(t => { const near = Math.hypot(t.x - nx, t.z - nz); return near < w.clear && near < Math.hypot(t.x - s.x, t.z - s.z); });
      const nx = Math.max(-b.x, Math.min(b.x, s.x + (x * cos + f * sin) * d)); if (free(nx, s.z)) s.x = nx;
      const nz = Math.max(-b.north, Math.min(b.south, s.z + (x * sin - f * cos) * d)); if (free(s.x, nz)) s.z = nz;
    }
  });
}
