import * as THREE from './vendor/three-gltf.min.js';
import { MeshoptDecoder } from './vendor/meshopt_decoder.min.js';
const RAD = Math.PI / 180;
export const polar = (yaw, r, y) => [Math.sin(yaw * RAD) * r, y, -Math.cos(yaw * RAD) * r];
export const GEO = { box: new THREE.BoxGeometry(1, 1, 1) };

// Loads an authored file with retries. Nodes named COLLIDER_* block the palm and are never drawn.
export async function loadModel(url, opt, onProgress = () => {}) {
  let last;
  for (let i = 0; i < opt.tries; i++) {
    // The limit is on silence, not on the whole download: a slow line may take as long as it keeps moving.
    const stop = new AbortController(); let timer; const wait = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), opt.timeoutMs); }; wait();
    try {
      const res = await fetch(url, { signal: stop.signal }); if (!res.ok) throw new Error('HTTP ' + res.status);
      const total = +res.headers.get('content-length') || 0, parts = []; let got = 0;
      for (const reader = res.body.getReader(); ;) { const { done, value } = await reader.read(); if (done) break; wait(); parts.push(value); got += value.length; if (total) onProgress(Math.min(1, got / total)); }
      const data = await new Blob(parts).arrayBuffer();
      const gltf = await new THREE.GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data, new URL('.', new URL(url, document.baseURI)).href);
      const colliders = [];
      gltf.scene.traverse(o => { if (!o.isMesh) return; let p = o; while (p && !/^COLLIDER_/.test(p.name)) p = p.parent; if (p) { colliders.push(o); o.material = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); } else o.castShadow = o.receiveShadow = !o.material.isMeshBasicMaterial; });
      let lights = false; gltf.scene.traverse(o => { if (o.isLight) lights = true; });
      if(gltf.scenes[1]?.name==="Fracture")gltf.scene.hitModel=gltf.scenes[1];return { root: gltf.scene, colliders, lights, clips: gltf.animations };
    } catch (e) { last = e; } finally { clearTimeout(timer); }
  }
  throw last;
}
