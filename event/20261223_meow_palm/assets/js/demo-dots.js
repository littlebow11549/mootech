// Stand-ins for the dots of the party, only for ?party=demo. The delivered pictures replace this file.
import { CircleGeometry, Group, Mesh, MeshBasicMaterial, TorusGeometry } from './vendor/three-gltf.min.js';
export function createDots(scene, camera) {
  const disc = new CircleGeometry(0.4, 28), ring = new TorusGeometry(0.45, 0.05, 8, 32), core = new MeshBasicMaterial({ color: 0xff3fa4, fog: false }), edge = new MeshBasicMaterial({ color: 0xfff27a, fog: false });
  const pool = Array.from({ length: 10 }, () => { const m = new Mesh(ring, new MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, fog: false })); m.visible = false; scene.add(m); return m; }); let next = 0;
  return {
    make() { const g = new Group(); g.add(new Mesh(disc, core), new Mesh(ring, edge)); return g; },
    burst(at, calm) { if (calm) return; const m = pool[next++ % pool.length]; m.position.copy(at); m.quaternion.copy(camera.quaternion); m.userData.t = 0; m.visible = true; },
    step(dt) { for (const m of pool) if (m.visible) { const t = m.userData.t += dt / 0.28; m.scale.setScalar(0.6 + t * 1.3); m.material.opacity = Math.max(0, 1 - t); m.visible = t < 1; } }
  };
}
