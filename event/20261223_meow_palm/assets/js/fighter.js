import * as THREE from './vendor/three-gltf.min.js';
import { loadModel } from './stages.js';
import { director34 } from './miao.js';

// The cat seen from behind. The round decides every hit; this only follows it.
export async function createFighter(cfg, onProgress) {
  const root = new THREE.Group(), body = director34(await loadModel(cfg.fighter.glb, cfg.load, onProgress), { ...cfg.fighter, breath: cfg.breath }, root), { place, update } = body;
  root.traverse(o => { if (o.isSkinnedMesh) o.castShadow = true; });
  // Only the visible body turns at a limited rate; aim, hits and walking stay on the game's clock.
  let heading = body.heading;
  body.place = (...a) => { place(...a); heading = body.heading; };
  body.update = (dt, ...a) => {
    update(dt, ...a); const off = body.heading - heading, most = dt * (/^(Palm_|Kick)/.test(body.current) ? 11 : 8);
    heading += Math.max(-most, Math.min(most, Math.atan2(Math.sin(off), Math.cos(off)))); root.rotation.y = Math.PI - heading;
  };
  return body;
}
