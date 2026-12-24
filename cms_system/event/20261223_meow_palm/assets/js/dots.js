// The dots of the party: one flat shape and one picture shared by all of them, always facing the player. A dot that is hit flares up in its second picture.
import { CircleGeometry, Mesh, MeshBasicMaterial } from './vendor/three-gltf.min.js';
const FLARE = 0.26, POOL = 12;
export async function createDots(scene, camera, props, files) {
  let Texture = null; for (const m of Object.values(props)) m && m.traverse(o => { const map = o.material && o.material.map; if (map && map.isTexture && !Texture) Texture = map.constructor; });
  const look = async src => { const i = new Image(); i.src = src; await i.decode(); const t = new Texture(i); t.colorSpace = 'srgb'; t.needsUpdate = true; return t; };
  const [plain, struck] = await Promise.all([look(files.dot), look(files.hit)]);
  const shape = new CircleGeometry(0.5, 32), paint = (map, more) => new MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, toneMapped: false, ...more }), face = paint(plain);
  const pool = Array.from({ length: POOL }, () => { const m = new Mesh(shape, paint(struck)); m.visible = false; m.renderOrder = 6; scene.add(m); return m; }); let next = 0;
  return {
    make() { const m = new Mesh(shape, face); m.renderOrder = 5; return m; },
    burst(at, size, calm) { const m = pool[next++ % POOL]; m.position.copy(at); m.quaternion.copy(camera.quaternion); m.userData.t = 0; m.userData.size = size; m.userData.calm = calm; m.scale.setScalar(size); m.visible = true; },
    step(dt) { for (const m of pool) if (m.visible) { const t = m.userData.t += dt / FLARE; m.scale.setScalar(m.userData.size * (m.userData.calm ? 1 : 1 + 0.75 * Math.sqrt(Math.min(1, t)))); m.material.opacity = Math.max(0, 1 - t * t); m.visible = t < 1; } }
  };
}
