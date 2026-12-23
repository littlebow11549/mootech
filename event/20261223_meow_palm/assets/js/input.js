// Drag to the right looks right, a tap strikes; one gesture is never both. Where the stage allows it, vertical drag tilts the view.
// Free of DOM lookups for testing.
export function createTurner(d, calm = () => false) {
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const s = { angle: 0, goal: 0, pitch: 0, limit: d.limit }; let g = null, tilt = null;
  return Object.assign(s, {
    // limit: radians either way, Infinity to turn all round. pitch: { min, max, start, perWidth } in degrees, or null to keep it level.
    range(limit = d.limit, pitch = null) { s.limit = limit; tilt = pitch; s.pitch = pitch ? pitch.start : 0; },
    tiltBy(deg) { if (tilt) s.pitch = clamp(s.pitch + deg, tilt.min, tilt.max); },
    // Past what a tap may slide: this finger is turning the view.
    get swiping() { return !!(g && g.drag && g.far > (g.short ? g.short.px : 0)); },
    get dragging() { return !!(g && g.drag); }, get active() { return g ? g.id : null; },
    down(id, x, y, at, width, touch) { if (g) return false; g = { id, x, y, last: x, lastY: y, at, since: at, far: 0, short: touch && d.tap, width, v: 0, drag: false, px: touch ? d.touchPx : d.mousePx }; return true; },
    move(id, x, y, at) {
      if (!g || g.id !== id) return; g.far = Math.max(g.far, Math.hypot(x - g.x, y - g.y));
      if (!g.drag) { if (Math.hypot(x - g.x, y - g.y) < g.px) return; g.drag = true; s.goal = s.angle; }
      // Steps between neighbouring events keep the finger anchored after reversing at a turn limit.
      const delta = (x - g.last) * d.radPerWidth / g.width, ms = Math.max(4, at - g.at);
      g.v += (clamp(delta * 1000 / ms, -d.velocityMax, d.velocityMax) - g.v) * (1 - Math.exp(-ms / d.velocityMs));
      if (tilt) s.tiltBy((g.lastY - y) * tilt.perWidth / g.width); g.last = x; g.lastY = y; g.at = at; s.goal = clamp(s.goal + delta, -s.limit, s.limit);
    },
    // Returns true when the gesture was a tap.
    up(id, at) {
      if (!g || g.id !== id) return false;
      const was = g; g = null;
      if (was.drag && !calm()) s.goal = clamp(s.goal + was.v * d.coast * Math.exp(-Math.max(0, at - was.at) / d.coastDecayMs), -s.limit, s.limit);
      return !was.drag || !!was.short && was.far <= was.short.px && at - was.since <= was.short.ms;
    },
    cancel() { if (g && g.drag) s.goal = s.angle; g = null; },
    // A captured mouse: no smoothing, so the aim is where the hand is. Radians, right and up positive.
    look(right, up) { s.goal = s.angle = clamp(s.angle + right, -s.limit, s.limit); if (tilt) s.tiltBy(up * 180 / Math.PI); },
    nudge(rad) { s.goal = clamp(s.goal + rad, -s.limit, s.limit); },
    set(rad) { s.goal = s.angle = clamp(rad, -s.limit, s.limit); },
    step(dt) {
      const rate = g && g.drag ? d.followDrag : d.followFree;
      s.angle += (s.goal - s.angle) * (calm() ? 1 : 1 - Math.exp(-rate * dt));
      if (Math.abs(s.goal - s.angle) < 0.001) s.angle = s.goal;
      return s.angle;
    }
  });
}
