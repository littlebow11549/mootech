// The dots of the party: one flat shape shared by all of them, always facing the player. A dot that is hit shakes like jelly in its second picture and sends rings out.
import { CircleGeometry, Mesh, MeshBasicMaterial } from './vendor/three-gltf.min.js';
const LIFE = 0.44, WAVE = 0.6, POOL = 16, RINGS = 40, Additive = 2;
// Width and height over the life of a hit dot: the wobble of the buttons under a mouse, wider.
const JELLY = [[0, 1, 1], [0.12, 1.3, 0.74], [0.3, 0.8, 1.28], [0.5, 1.16, 0.88], [0.7, 0.94, 1.07], [1, 1, 1]];
const jelly = (t, axis) => { const i = Math.max(1, JELLY.findIndex(k => k[0] >= t)), a = JELLY[i - 1], b = JELLY[i], u = (t - a[0]) / (b[0] - a[0]), e = u * u * (3 - 2 * u); return a[axis] + (b[axis] - a[axis]) * e; };
export async function createDots(scene, camera, props, files) {
  let Texture = null; for (const m of Object.values(props)) m && m.traverse(o => { const map = o.material && o.material.map; if (map && map.isTexture && !Texture) Texture = map.constructor; });
  const picture = from => { const t = new Texture(from); t.colorSpace = 'srgb'; t.needsUpdate = true; return t; }, look = async src => { const i = new Image(); i.src = src; await i.decode(); return picture(i); };
  const [plain, struck, large] = await Promise.all([look(files.dot), look(files.hit), look(files.big)]);
  const ring = document.createElement('canvas'); ring.width = ring.height = 256; { const c = ring.getContext('2d'), g = c.createRadialGradient(128, 128, 0, 128, 128, 127); g.addColorStop(0.72, 'rgba(40,255,214,0)'); g.addColorStop(0.88, 'rgba(60,255,220,.55)'); g.addColorStop(0.93, 'rgba(230,255,250,1)'); g.addColorStop(0.96, 'rgba(60,255,220,.5)'); g.addColorStop(1, 'rgba(40,255,214,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }
  const shape = new CircleGeometry(0.5, 32), paint = (map, more) => new MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, toneMapped: false, ...more }), face = paint(plain), bigFace = paint(large), wave = picture(ring);
  const pool = (n, map, order, more) => Array.from({ length: n }, () => { const m = new Mesh(shape, paint(map, more)); m.visible = false; m.renderOrder = order; scene.add(m); return m; });
  const hits = pool(POOL, struck, 6), rings = pool(RINGS, wave, 7, { blending: Additive }); let nextHit = 0, nextRing = 0;
  const place = (m, at, more) => { m.position.copy(at); m.quaternion.copy(camera.quaternion); Object.assign(m.userData, more); m.material.opacity = 0; m.visible = true; };
  return {
    make(big) { const m = new Mesh(shape, big ? bigFace : face); m.renderOrder = 5; return m; },
    // One ring from a small dot, three one after another and much wider from a big one.
    burst(at, size, calm, big) {
      const m = hits[nextHit++ % POOL]; place(m, at, { t: 0, size, calm, much: big ? 1.25 : 0.8 }); m.scale.setScalar(size); m.material.opacity = 1;
      if (!calm) for (let i = 0; i < (big ? 3 : 1); i++) place(rings[nextRing++ % RINGS], at, { t: -i * 0.16, size, reach: big ? 3.6 - i * 0.5 : 2.3 });
    },
    // Left alone, a dot gives a small wobble now and then, each at a time of its own.
    fidget(o, age, id) { const every = 1.3 + (id * 0.618 % 1) * 1.5, t = (age + id * 0.377 % 1 * every) % every / 0.46; if (t < 1) o.scale.set(1 + (jelly(t, 1) - 1) * 0.72, 1 + (jelly(t, 2) - 1) * 0.72, 1); else o.scale.setScalar(1); },
    step(dt) {
      for (const m of hits) if (m.visible) { const u = m.userData, t = u.t += dt / LIFE; if (t >= 1) { m.visible = false; continue; } const k = u.calm ? 0 : u.much; m.scale.set(u.size * (1 + (jelly(t, 1) - 1) * k), u.size * (1 + (jelly(t, 2) - 1) * k), 1); m.material.opacity = Math.min(1, (1 - t) / 0.4); }
      for (const m of rings) if (m.visible) { const u = m.userData, t = u.t += dt / WAVE; if (t >= 1) { m.visible = false; continue; } const k = Math.max(0, t); m.scale.setScalar(u.size * (1 + (u.reach - 1) * (1 - (1 - k) ** 2.2))); m.material.opacity = t < 0 ? 0 : (1 - k) ** 1.4; }
    }
  };
}
