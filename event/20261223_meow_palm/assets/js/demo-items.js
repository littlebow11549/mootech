import * as THREE from './vendor/three-gltf.min.js';
import { loadModel } from './stages.js';

// Plain stand-in for the item whose model has not arrived, loaded only with ?items=demo.
const paint = (color, glow = 0.25) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1, emissive: color, emissiveIntensity: glow });
const part = (g, geometry, material, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
export const standIns = cfg => async item => {
  // The character borrows Miao's body, bleached, on a present that lifts her above the crates.
  const { root: body, clips } = await loadModel(cfg.fighter.glb, cfg.load), root = new THREE.Group(), idle = clips.find(c => c.name === cfg.fighter.clips.idle); if (idle) idle.name = item.clips.idle;
  body.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.map = null; o.material.color.set(0xffffff); o.castShadow = true; o.frustumCulled = false; } }); root.add(body);
  body.position.y = 0.8; part(root, new THREE.BoxGeometry(0.76, 0.8, 0.76), paint(0xff86bd, 0.3), 0, 0.4, 0); part(root, new THREE.BoxGeometry(0.8, 0.82, 0.16), paint(0xffffff, 0.3), 0, 0.4, 0); part(root, new THREE.BoxGeometry(0.16, 0.82, 0.8), paint(0xffffff, 0.3), 0, 0.4, 0);
  const bow = new THREE.Group(), pink = paint(0xff5fa8, 0.4); for (const s of [-1, 1]) part(bow, new THREE.SphereGeometry(0.12, 16, 12), pink, s * 0.12, 0, 0).scale.set(1.1, 0.75, 0.5); part(bow, new THREE.SphereGeometry(0.06, 12, 10), pink); bow.position.set(0, 1.86, 0.1); root.add(bow);
  return { root, clips };
};
