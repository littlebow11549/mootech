// Horizontal drag turns, a tap strikes; one gesture is never both.
// Port of the garden drag in event/20261222_mystery_box, kept free of DOM lookups for testing.
export function createTurner(d, calm = () => false) {
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const s = { angle: 0, goal: 0 }; let g = null;
  return Object.assign(s, {
    get dragging() { return !!(g && g.drag); }, get active() { return g ? g.id : null; },
    down(id, x, y, at, width, touch) { if (g) return false; g = { id, x, y, last: x, at, width, v: 0, drag: false, px: touch ? d.touchPx : d.mousePx }; return true; },
    move(id, x, y, at) {
      if (!g || g.id !== id) return;
      if (!g.drag) { if (Math.hypot(x - g.x, y - g.y) < g.px) return; g.drag = true; s.goal = s.angle; }
      // Steps between neighbouring events keep the finger anchored after reversing at a turn limit.
      const delta = (g.last - x) * d.radPerWidth / g.width, ms = Math.max(4, at - g.at);
      g.v += (clamp(delta * 1000 / ms, -d.velocityMax, d.velocityMax) - g.v) * (1 - Math.exp(-ms / d.velocityMs));
      g.last = x; g.at = at; s.goal = clamp(s.goal + delta, -d.limit, d.limit);
    },
    // Returns true when the gesture was a tap.
    up(id, at) {
      if (!g || g.id !== id) return false;
      const was = g; g = null;
      if (was.drag && !calm()) s.goal = clamp(s.goal + was.v * d.coast * Math.exp(-Math.max(0, at - was.at) / d.coastDecayMs), -d.limit, d.limit);
      return !was.drag;
    },
    cancel() { if (g && g.drag) s.goal = s.angle; g = null; },
    nudge(rad) { s.goal = clamp(s.goal + rad, -d.limit, d.limit); },
    set(rad) { s.goal = s.angle = clamp(rad, -d.limit, d.limit); },
    step(dt) {
      const rate = g && g.drag ? d.followDrag : d.followFree;
      s.angle += (s.goal - s.angle) * (calm() ? 1 : 1 - Math.exp(-rate * dt));
      if (Math.abs(s.goal - s.angle) < 0.001) s.angle = s.goal;
      return s.angle;
    }
  });
}
