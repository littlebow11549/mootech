import * as THREE from './vendor/three-gltf.min.js';
import { loadModel } from './stages.js';

// Plain stand-ins for the items, loaded only with ?items=demo, to try the rules before the models arrive.
const paint = (color, glow = 0.25) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1, emissive: color, emissiveIntensity: glow });
const part = (g, geometry, material, x = 0, y = 0, z = 0, turn = null) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); if (turn) m.rotation.set(...turn); m.castShadow = true; g.add(m); return m; };
const flat = [Math.PI / 2, 0, 0];
const shapes = {
  time(g) {
    const blue = paint(0x2f8fff), white = paint(0xffffff, 0.4), dark = paint(0x14233f, 0);
    part(g, new THREE.CylinderGeometry(0.3, 0.3, 0.14, 28), blue, 0, -0.02, 0, flat); part(g, new THREE.CylinderGeometry(0.24, 0.24, 0.16, 28), white, 0, -0.02, 0, flat);
    part(g, new THREE.BoxGeometry(0.03, 0.17, 0.02), dark, 0, 0.05, 0.09); part(g, new THREE.BoxGeometry(0.12, 0.03, 0.02), dark, 0.05, -0.02, 0.09);
    for (const s of [-1, 1]) part(g, new THREE.SphereGeometry(0.1, 16, 12), blue, s * 0.19, 0.27, 0);
  },
  mp(g) {
    const glass = paint(0x36c8ff, 0.55), cork = paint(0x9b6334, 0.1);
    part(g, new THREE.SphereGeometry(0.25, 24, 18), glass, 0, -0.1, 0); part(g, new THREE.CylinderGeometry(0.09, 0.12, 0.2, 18), glass, 0, 0.17, 0); part(g, new THREE.CylinderGeometry(0.1, 0.1, 0.09, 18), cork, 0, 0.31, 0);
  },
  score(g) {
    const gold = paint(0xffc21f, 0.35), deep = paint(0xe07a00, 0.3);
    part(g, new THREE.CylinderGeometry(0.33, 0.33, 0.09, 32), gold, 0, 0, 0, flat); part(g, new THREE.TorusGeometry(0.31, 0.035, 10, 32), deep);
    for (const z of [-0.05, 0.05]) { part(g, new THREE.SphereGeometry(0.11, 16, 12), deep, 0, -0.07, z).scale.set(1.15, 0.9, 0.35); for (const [x, y] of [[-0.16, 0.05], [-0.06, 0.13], [0.06, 0.13], [0.16, 0.05]]) part(g, new THREE.SphereGeometry(0.05, 12, 10), deep, x, y, z).scale.z = 0.5; }
  }
};
export const standIns = cfg => async item => {
  if (shapes[item.id]) { const root = new THREE.Group(); shapes[item.id](root); return { root, clips: [] }; }
  // The character borrows Miao's body, bleached, on a present that lifts her above the crates.
  const { root: body, clips } = await loadModel(cfg.fighter.glb, cfg.load), root = new THREE.Group(), idle = clips.find(c => c.name === cfg.fighter.clips.idle); if (idle) idle.name = item.clips.idle;
  body.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.map = null; o.material.color.set(0xffffff); o.castShadow = true; o.frustumCulled = false; } }); root.add(body);
  body.position.y = 0.8; part(root, new THREE.BoxGeometry(0.76, 0.8, 0.76), paint(0xff86bd, 0.3), 0, 0.4, 0); part(root, new THREE.BoxGeometry(0.8, 0.82, 0.16), paint(0xffffff, 0.3), 0, 0.4, 0); part(root, new THREE.BoxGeometry(0.16, 0.82, 0.8), paint(0xffffff, 0.3), 0, 0.4, 0);
  const bow = new THREE.Group(), pink = paint(0xff5fa8, 0.4); for (const s of [-1, 1]) part(bow, new THREE.SphereGeometry(0.12, 16, 12), pink, s * 0.12, 0, 0).scale.set(1.1, 0.75, 0.5); part(bow, new THREE.SphereGeometry(0.06, 12, 10), pink); bow.position.set(0, 1.86, 0.1); root.add(bow);
  return { root, clips };
};
