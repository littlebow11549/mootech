import * as THREE from './vendor/three-gltf.min.js';
const RAD = Math.PI / 180;
export const polar = (yaw, r, y) => [Math.sin(yaw * RAD) * r, y, -Math.cos(yaw * RAD) * r];
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), cone = new THREE.CylinderGeometry(0, 1, 1, 9), ball = new THREE.SphereGeometry(1, 14, 10);
export const GEO = { box, cyl, cone, ball };

export function kit(color) {
  const mats = {};
  const mat = (name, flat) => mats[name + !!flat] || (mats[name + !!flat] = flat ? new THREE.MeshBasicMaterial({ color: color(name) }) : new THREE.MeshStandardMaterial({ color: color(name), roughness: 0.85, metalness: 0 }));
  const add = (parent, geo, material, p, s, r = [0, 0, 0], shadow = false) => {
    const m = new THREE.Mesh(geo, typeof material === 'string' ? mat(material) : material);
    m.position.set(...p); m.scale.set(...s); m.rotation.set(...r); m.castShadow = shadow; m.receiveShadow = true;
    parent.add(m); return m;
  };
  return { mat, add };
}

// Greybox stages. Shapes only mark size, depth and blocked zones; the authored GLB replaces all of it.
export function buildGreybox(id, color) {
  const c = n => color(id + '-' + n), { add, mat } = kit(c), root = new THREE.Group(), colliders = [];
  const at = (yaw, r, y = 0) => { const g = new THREE.Group(); g.position.set(...polar(yaw, r, y)); g.rotation.y = -yaw * RAD; root.add(g); return g; };
  const solid = m => { colliders.push(m); return m; };
  const rnd = (() => { let n = 11; return () => (n = (n * 16807) % 2147483647) / 2147483647; })();
  // Floor wedges start in front of the viewpoint: one triangle passing behind the camera loses depth precision.
  const floor = (rIn, rOut, name, y = 0) => { for (let i = -9; i <= 9; i++) add(root, box, name, polar(i * 10, (rIn + rOut) / 2, y - 0.1 + (i & 1) * 0.002), [2 * rOut * Math.tan(5 * RAD) + 0.04, 0.2, rOut - rIn], [0, -i * 10 * RAD, 0]); };
  const ring = (z, r, w, name) => { for (let i = 0; i < 40; i++) { const a = i * 9 * RAD; add(root, box, mat(name, true), [Math.sin(a) * r, 0.012, z + Math.cos(a) * r], [2 * r * Math.tan(4.5 * RAD), 0.01, w], [0, a, 0]); } };
  const pawMark = (z, s, name) => { for (const [x, y, sx, sy] of [[0, 0.35, 0.8, 0.6], [-0.95, -0.45, 0.3, 0.38], [-0.35, -0.85, 0.32, 0.4], [0.35, -0.85, 0.32, 0.4], [0.95, -0.45, 0.3, 0.38]]) add(root, cyl, mat(name, true), [x * s, 0.014, z + y * s], [sx * s, 0.01, sy * s]); };
  const wall = (yaw, r, w, h, d, name) => solid(add(at(yaw, r), box, name, [0, h / 2, 0], [w, h, d], undefined, true));

  floor(0.6, 6, 'ground'); floor(6, 24, 'ground');
  ring(-8, 3, 0.1, 'line'); pawMark(-8, 0.9, 'line');

  if (id === 'street') {
    for (const s of [-1, 1]) {
      for (const [y, r] of [[34, 15.5], [50, 13.5], [68, 12.5], [86, 12]]) wall(s * y, r, 4.6, 2.6, 0.4, s < 0 ? 'wall' : 'container');
      const tower = at(s * 27, 21); for (const x of [-1.2, 1.2]) add(tower, box, 'steel', [x, 3, 0], [0.2, 6, 0.2]); add(tower, cyl, 'tank', [0, 7.4, 0], [1.9, 3, 1.9]); add(tower, cone, 'steel', [0, 9.4, 0], [2.1, 1.1, 2.1]);
      const lamp = at(s * 20, 17); add(lamp, cyl, 'steel', [0, 3.6, 0], [0.08, 7.2, 0.08]); add(lamp, box, mat('lamp', true), [0, 7.2, 0.1], [1.5, 0.7, 0.2]);
    }
    const hoop = at(-24, 12.5); solid(add(hoop, cyl, 'steel', [0, 2, 0], [0.12, 4, 0.12], undefined, true)); add(hoop, box, 'board', [0.7, 4.3, 0.5], [2.2, 1.5, 0.1], undefined, true); add(hoop, cyl, 'line', [0.7, 3.8, 1], [0.4, 0.05, 0.4]);
    for (let i = -6; i <= 6; i++) { const f = at(i * 4.6, 18.5); add(f, box, 'steel', [0, 1.6, 0], [0.09, 3.2, 0.09]); add(f, box, 'steel', [0, 3.1, 0], [1.55, 0.07, 0.07]); add(f, box, 'steel', [0, 1.6, 0], [1.55, 0.05, 0.05]); }
    solid(add(at(-15, 16.5), box, 'container-b', [0, 1.2, 0], [3, 2.4, 1.6], undefined, true)); solid(add(at(13, 17), box, 'steel', [0, 0.6, 0], [2, 1.2, 0.7], undefined, true));
    for (let i = 0; i < 40; i++) { const yaw = -95 + i * 4.9, h = 9 + rnd() * 17; add(at(yaw, 58 + rnd() * 16), box, i % 3 ? 'city' : 'city-b', [0, h / 2 - 3, 0], [5 + rnd() * 2, h, 4]); }
    add(at(5, 62), box, 'city-b', [0, 15, 0], [5, 36, 4]); add(at(5, 62), cone, 'city-b', [0, 38, 0], [1.2, 10, 1.2]);
  }
  if (id === 'gym') {
    for (let i = -9; i <= 9; i++) { const g = at(i * 10, 20); solid(add(g, box, 'wall', [0, 2, 0], [3.7, 4, 0.4])); add(g, box, 'steel', [0, 4.1, 0.3], [3.7, 0.15, 0.6]); add(g, box, i > 2 ? mat('window', true) : 'wall-b', [0, 7, 0], [3.3, 5.2, 0.3]); add(g, box, 'steel', [1.8, 5, 0.2], [0.25, 10, 0.4]); }
    for (let i = -4; i <= 4; i++) add(root, box, 'steel', [i * 5, 9.6, -11], [0.25, 0.4, 20]); 
    for (let i = 0; i < 4; i++) add(root, box, 'steel', [0, 9.3, -4 - i * 5], [44, 0.3, 0.3]);
    for (const [yaw, r] of [[-40, 6.9], [-27, 12], [27, 12], [44, 7]]) { const g = at(yaw, r); solid(add(g, cyl, 'bag', [0, 2.6, 0], [0.42, 2, 0.42], undefined, true)); add(g, cyl, 'steel', [0, 6.6, 0], [0.03, 6, 0.03]); }
    for (const s of [-1, 1]) { const g = at(s * 13, 16.5); solid(add(g, box, 'ring', [0, 0.45, 0], [5.6, 0.9, 3])); for (const x of [-2.7, 2.7]) add(g, cyl, 'bag', [x, 1.5, 1.4], [0.1, 1.4, 0.1]); for (const y of [1.3, 1.65, 2]) add(g, box, 'rope', [0, y, 1.4], [5.4, 0.05, 0.05]); }
    for (const [yaw, w, h, n] of [[0, 2.6, 4.4, 'bag'], [-15, 1.7, 3, 'ring'], [15, 1.7, 3, 'ring']]) add(at(yaw, 15.5), box, n, [0, 7.4, 0], [w, h, 0.08]);
  }
  if (id === 'forest') {
    for (const [yaw, r, s] of [[-25, 10.5, 1.5], [26, 11.5, 1.4], [-58, 9, 1.2], [60, 9.5, 1.3], [-82, 10, 1.3], [84, 10, 1.2]]) { const g = at(yaw, r); solid(add(g, cyl, 'trunk', [0, 7, 0], [s, 14, s], undefined, true)); for (const a of [-1, 0, 1]) add(g, cone, 'moss', [a * s, 0.35, s * 0.6], [0.6, 1.1, 0.9], [0.3, 0, -a * 0.6]); }
    for (let i = 0; i < 40; i++) { const yaw = -95 + i * 4.9; if (Math.abs(yaw - 6) < 7) continue; const r = 21 + rnd() * 20, h = 13 + rnd() * 10, g = at(yaw, r); add(g, cyl, 'trunk-b', [0, h / 2, 0], [0.45, h, 0.45]); for (let k = 0; k < 3; k++) add(g, cone, k & 1 ? 'leaf' : 'leaf-b', [0, h * (0.45 + k * 0.22), 0], [3 - k * 0.6, h * 0.34, 3 - k * 0.6]); }
    const fall = at(6, 34); add(fall, box, 'rock', [0, 6, -1], [15, 14, 2]); add(fall, box, mat('water', true), [0, 6.2, 0.2], [3, 13.4, 0.4]); add(at(6, 21), cyl, mat('water', true), [0, 0.03, 0], [3.4, 0.05, 2]);
    for (const [yaw, r, s] of [[-15, 15, 1.3], [17, 14.5, 1], [-46, 6.2, 0.55], [48, 6.6, 0.6], [-34, 13, 0.9]]) solid(add(at(yaw, r), ball, 'rock', [0, s * 0.3, 0], [s * 1.3, s * 0.8, s], undefined, true));
    for (let i = 0; i < 34; i++) { const s = i & 1 ? 1 : -1, g = at(s * (30 + rnd() * 55), 7 + rnd() * 8); for (const a of [-0.6, 0, 0.6]) add(g, cone, 'leaf', [a * 0.4, 0.35, 0], [0.16, 1, 0.16], [0, 0, -a]); }
  }
  return { root, colliders };
}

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
      const gltf = await new THREE.GLTFLoader().parseAsync(data, new URL('.', new URL(url, document.baseURI)).href);
      const colliders = [];
      gltf.scene.traverse(o => { if (!o.isMesh) return; let p = o; while (p && !/^COLLIDER_/.test(p.name)) p = p.parent; if (p) { colliders.push(o); o.material = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); } else o.castShadow = o.receiveShadow = !o.material.isMeshBasicMaterial; });
      let lights = false; gltf.scene.traverse(o => { if (o.isLight) lights = true; });
      if(gltf.scenes[1]?.name==="Fracture")gltf.scene.hitModel=gltf.scenes[1];return { root: gltf.scene, colliders, lights, clips: gltf.animations };
    } catch (e) { last = e; } finally { clearTimeout(timer); }
  }
  throw last;
}
