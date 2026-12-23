import * as THREE from './vendor/three-gltf.min.js';
import { createCharacter } from './character.js';
import { locate } from './state.js';
import { ambience } from './ambience.js';
import { createImpact } from './impact.js';
import { loadFlurry } from './flurry.js';
import { createMoves } from './moves.js';
import { polar, kit, GEO, buildGreybox, loadModel } from './stages.js';
const RAD = Math.PI / 180, { box, cyl, cone, ball } = GEO;
const ease = x => 1 - Math.pow(1 - x, 3), clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export async function createScene(canvas, cfg, { calm = () => false, onJab = null } = {}) {
  const css = getComputedStyle(document.documentElement);
  const color = name => new THREE.Color(css.getPropertyValue('--ev-3d-' + name).trim());
  const { add } = kit(color), c = cfg.camera;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.shadowMap.enabled = true;
  const scene = new THREE.Scene(); scene.background = color('street-sky'); scene.fog = new THREE.Fog(color('street-sky'), 26, 110);
  const camera = new THREE.PerspectiveCamera(c.fov, 390 / 844, c.near, c.far);
  camera.rotation.order = 'YXZ'; camera.position.set(0, c.height, 0); camera.rotation.x = c.pitch * RAD; scene.add(camera);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.9), sun = new THREE.DirectionalLight(0xffffff, 2.6);
  sun.position.set(-4, 16, 2); sun.target.position.set(0, 0, -6); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -9, near: 1, far: 30 });
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0015; scene.add(hemi, sun, sun.target);

  // --- stages and shared models
  let W = 390, H = 844; const stages = {}, props = {}; let stage = null;
  // Callers asking for the same stage share one download; the latest caller gets the progress.
  const coming = {};
  function loadStage(id, onProgress) {
    if (stages[id]) return Promise.resolve(stages[id]); const c = coming[id] || (coming[id] = {}); c.report = onProgress || c.report;
    return c.job || (c.job = fetchStage(id, p => { if (c.report) c.report(p); }).finally(() => { delete coming[id]; }));
  }
  async function fetchStage(id, onProgress) {
    const def = cfg.stages.find(s => s.id === id), s = def.glb ? await loadModel(def.glb, cfg.load, onProgress) : buildGreybox(id, color);
    s.root.visible = false; scene.add(s.root); s.root.updateMatrixWorld(true);
    if (s.clips && s.clips.length) { s.mixer = new THREE.AnimationMixer(s.root); s.clips.forEach(k => s.mixer.clipAction(k).play()); }
    if (def.ambience && def.glb) s.air = ambience(s.root, id);
    return stages[id] = s;
  }
  const loadProps = () => Promise.all(Object.entries(cfg.props).filter(([, url]) => url).map(async ([k, url]) => { try { props[k] = (await loadModel(url, cfg.load)).root; } catch (e) { console.warn('Meow Palm: ' + k + ' model failed, using the stand-in', e); } }));
  await loadProps();
  // The cabinet picture is its own small scene, drawn into the open area of the coin screen.
  const lobby = new THREE.Scene(), lens = new THREE.PerspectiveCamera(32, 1, 0.1, 20), character = await createCharacter(cfg, color); lobby.background = color('lobby'); lobby.add(new THREE.HemisphereLight(0xffffff, 0x667799, 2.2), character.root);
  { const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-2, 3, 4); lobby.add(key); } lens.position.set(0, 1.0, 3.3); lens.lookAt(0, 0.86, 0);
  function renderLobby(dt, top, height) {
    character.update(dt); if (height < 1) return; lens.aspect = W / height; lens.updateProjectionMatrix();
    const y = H - top - height; renderer.setViewport(0, y, W, height); renderer.setScissor(0, y, W, height); renderer.setScissorTest(true); renderer.render(lobby, lens); renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H);
  }
  function useStage(id) {
    stage = stages[id]; stand(0, 0); for (const k in stages) stages[k].root.visible = k === id;
    scene.background = color(id + '-sky'); scene.fog.color.copy(scene.background);
    hemi.color.copy(color(id + '-sky')); hemi.groundColor.copy(color(id + '-ground')); sun.color.copy(color(id + '-sun'));
    hemi.visible = sun.visible = !stage.lights;
  }

  // Where the player is and how far the view tilts; `free` means the stage can be walked and turned all round.
  let pitch = c.pitch, free = false;
  function stand(x, z, tilt = null) { camera.position.set(x, c.height, z); free = tilt != null; pitch = free ? tilt : c.pitch; }

  // --- targets
  const live = new Map(), bits = [], hitAreas = [];
  const invisible = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const anchorPos = (band, yaw) => new THREE.Vector3(...polar(yaw, cfg.bands[band].r, cfg.bands[band].y));
  const spot = x => { locate(x, cfg); return new THREE.Vector3(x.x, cfg.bands[x.band].y, x.z); };
  function crate(g, kind) {
    if (props[kind]) return g.add(props[kind].clone(true));
    const gold = kind === 'gold', trim = gold ? 'gold-dark' : 'wood-dark';
    add(g, box, kind, [0, 0, 0], [0.92, 0.92, 0.92], undefined, true);
    for (const s of [-1, 1]) for (const t of [-1, 1]) { add(g, box, trim, [s * 0.44, 0, t * 0.44], [0.14, 1, 0.14]); add(g, box, trim, [0, s * 0.44, t * 0.44], [1, 0.14, 0.14]); add(g, box, trim, [t * 0.44, s * 0.44, 0], [0.14, 0.14, 1]); }
    if (gold) { add(g, cyl, trim, [0, -0.06, 0.47], [0.17, 0.06, 0.14], [Math.PI / 2, 0, 0]); for (const [x, y] of [[-0.2, 0.09], [-0.07, 0.18], [0.07, 0.18], [0.2, 0.09]]) add(g, cyl, trim, [x, y, 0.47], [0.055, 0.06, 0.07], [Math.PI / 2, 0, 0]); }
    else for (const r of [0.785, -0.785]) add(g, box, trim, [0, 0, 0.46], [0.1, 1.1, 0.05], [0, 0, r]);
  }
  function mouse() {
    const g = new THREE.Group(); if (props.rat) { g.add(props.rat.clone(true)); return g; }
    add(g, ball, 'rat', [0, 0.17, 0], [0.19, 0.17, 0.17], undefined, true); add(g, cone, 'rat', [0, 0.13, 0.2], [0.09, 0.18, 0.09], [Math.PI / 2, 0, 0]); add(g, ball, 'rat-ear', [0, 0.13, 0.3], [0.035, 0.035, 0.035]);
    for (const x of [-0.17, 0.17]) { add(g, ball, 'rat', [x, 0.33, 0], [0.13, 0.13, 0.04], undefined, true); add(g, ball, 'rat-ear', [x, 0.33, 0.025], [0.09, 0.09, 0.03]); add(g, ball, 'dark', [x * 0.45, 0.22, 0.15], [0.03, 0.035, 0.03]); }
    add(g, cyl, 'rat-ear', [-0.34, 0.2, -0.1], [0.02, 0.4, 0.02], [0, 0, 0.7]); return g;
  }
  let pxPerMetreAt1 = 660;
  const grow = (size, r) => Math.max(1.12, cfg.minHitPx / (size * pxPerMetreAt1 / r));
  function area(x, parent, part, p, s) { const m = add(parent, box, invisible, p, s); m.receiveShadow = false; m.userData = { id: x.target.id, part }; hitAreas.push(m); x.areas.push(m); }
  function build(target) {
    const b = cfg.bands[target.band], g = new THREE.Group(), x = { g, target, size: b.size, base: spot(target), areas: [], age: 0, leaving: -1, spin: (target.id % 2 ? 1 : -1) * 0.3 };
    crate(g, target.kind); const k = grow(b.size, b.r); area(x, g, 'box', [0, 0, 0], [k, k, 1]); x.k = k;
    if (target.rider) { x.rat = mouse(); x.rat.position.y = 0.5; g.add(x.rat); area(x, x.rat, 'rat', [0, 0.22, 0], [0.56 * Math.max(1, k * 0.9), 0.5, 0.4]); }
    if (impact) x.shadow = impact.shade(x.base); g.position.copy(x.base); g.scale.setScalar(0.001); scene.add(g); live.set(target.id, x);
  }
  const drop = (x, list) => list.forEach(a => { hitAreas.splice(hitAreas.indexOf(a), 1); x.areas.splice(x.areas.indexOf(a), 1); });
  function remove(id) { const x = live.get(id); if (x) { scene.remove(x.g); if (x.shadow) scene.remove(x.shadow); drop(x, x.areas.slice()); live.delete(id); } }
  const toss = (m, v, life) => bits.push({ m, v, life, s: m.scale.clone() });
  function flee(x) {
    if (impact) return impact.flee(x);
    const at = x.rat.getWorldPosition(new THREE.Vector3()), m = x.rat; drop(x, x.areas.filter(a => a.userData.part === 'rat'));
    x.g.remove(m); m.position.copy(at); m.scale.setScalar(x.size); scene.add(m); x.rat = null; toss(m, new THREE.Vector3(1.6, 3, -0.5), 0.8);
  }
  function hit(target, kind) {
    const x = live.get(target.id); if (!x) return null;
    if (kind === 'rat') { const p = x.rat.getWorldPosition(new THREE.Vector3()); flee(x); return p; }
    const at = x.g.position.clone(); if (x.rat) flee(x); remove(target.id);
    if (moves && moves.split(x, kind, at)) return at;
    if (impact) { impact.smash(x, kind, at); return at; }
    const n = calm() ? 4 : 14;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, m = add(scene, box, i % 3 ? target.kind : target.kind + '-dark', [at.x + Math.cos(a) * 0.2, at.y + Math.sin(a) * 0.2, at.z], [0.34 * x.size, 0.08 * x.size, 0.13 * x.size], [a, a * 2, a]);
      toss(m, new THREE.Vector3(Math.cos(a) * 2.6, 1.8 + Math.sin(a) * 2.4, -0.8 - (i % 3)).applyAxisAngle(new THREE.Vector3(0, 1, 0), -target.yaw * RAD), 0.75);
    }
    burst(at, x.size); return at;
  }

  // --- paws. The model points along -Z with the forearm behind it, so the player sees the back of the paw.
  const paws = [-1, 1].map(side => {
    const root = new THREE.Group(), arm = new THREE.Group(), own = props[side < 0 ? 'pawL' : 'pawR'];
    if (own) root.add(own); else {
      add(root, ball, 'paw', [0, 0, 0], [0.09, 0.078, 0.1]); for (const x of [-0.055, -0.018, 0.018, 0.055]) add(root, ball, 'paw', [x, 0.005, -0.075], [0.026, 0.04, 0.04]);
      add(root, ball, 'paw', [-side * 0.08, -0.03, -0.01], [0.03, 0.035, 0.05]); root.add(arm);
      for (let i = 0; i < 7; i++) add(arm, cyl, i % 2 ? 'fur-dark' : 'fur', [0, -0.004, 0.13 + i * 0.13], [0.066 + i * 0.006, 0.132, 0.062 + i * 0.006], [Math.PI / 2, 0, 0]);
    }
    camera.add(root);
    return { root, arm, side, t: -1, contact: 0.1, home: new THREE.Vector3(side * 0.2, -0.17, -1.05), shoulder: new THREE.Vector3(side * 0.36, -0.86, -0.42), aim: new THREE.Vector3() };
  });
  const forward = new THREE.Vector3(0, 0, -1), dir = new THREE.Vector3(); let turn = 1;
  const palm = add(scene, new THREE.TorusGeometry(1, 0.14, 8, 24), new THREE.MeshBasicMaterial({ color: color('palm-fx'), transparent: true, opacity: 0.75, depthWrite: false }), [0, 0, 0], [1, 1, 1]); palm.visible = false;
  const gust = { t: -1, time: 0.1, from: new THREE.Vector3(), to: new THREE.Vector3() };
  function strike(point, contact) {
    const paw = turn > 0 ? paws[1] : paws[0]; turn = -turn; camera.updateMatrixWorld();
    const local = camera.worldToLocal(point.clone()); local.multiplyScalar(1.5 / Math.max(1.5, -local.z)); paw.aim.copy(local); paw.t = 0; paw.contact = contact;
    gust.t = 0; gust.time = contact; gust.to.copy(point); gust.from.copy(camera.localToWorld(paw.home.clone()));
    return paw.side < 0 ? 'L' : 'R';
  }
  function posePaw(p, dt) {
    let k = 0; const hold = 0.05, back = cfg.strike.recover;
    if (p.t >= 0) { p.t += dt; k = p.t < p.contact ? ease(p.t / p.contact) : p.t < p.contact + hold ? 1 : 1 - ease(clamp((p.t - p.contact - hold) / back, 0, 1)); if (p.t >= p.contact + hold + back) p.t = -1; }
    p.root.position.copy(p.home).lerp(p.aim, k); if (!calm() && k === 0) p.root.position.y += Math.sin(clock * 2.2 + p.side) * 0.004;
    dir.copy(p.root.position).sub(p.shoulder); const len = dir.length(); p.root.quaternion.setFromUnitVectors(forward, dir.normalize()); p.arm.scale.z = len / 0.98;
  }

  // --- effects: each skill has its own outline, not a recolour of another.
  const fx = (name, o = 0.85) => new THREE.MeshBasicMaterial({ color: color(name), transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
  const stars = []; const starMat = fx('palm-fx', 0.95);
  function burst(at, size) { const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; add(g, cone, starMat, [Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0], [0.1, i % 2 ? 0.7 : 0.45, 0.03], [0, 0, a - Math.PI / 2]); } g.position.copy(at); g.lookAt(camera.position); g.userData = { t: 0, size }; scene.add(g); stars.push(g); }
  // A cat print facing the player: the wave is one large print, the flurry leaves a small one at every slap.
  const PRINT = [[0, -0.2, 0.72, 0.6], [-0.78, 0.42, 0.24, 0.32], [-0.28, 0.76, 0.25, 0.34], [0.28, 0.76, 0.25, 0.34], [0.78, 0.42, 0.24, 0.32]];
  const print = name => { const g = new THREE.Group(), m = fx(name); g.visible = false; scene.add(g); for (const [x, y, sx, sy] of PRINT) add(g, cyl, m, [x, y, 0], [sx, 0.12, sy], [Math.PI / 2, 0, 0]); return { g, m, t: -1, size: 1 }; };
  const wave = print('wave-fx'), prints = Array.from({ length: 6 }, () => print('flurry-fx')); let nextPrint = 0;
  // Thin at the paws and wide at the row, so the beam covers what it hits and not the player's view.
  const taper = new THREE.CylinderGeometry(1, 0.1, 1, 20, 1, true).rotateX(Math.PI / 2), beam = new THREE.Group(), beamHot = fx('palm-fx', 0.95); beam.visible = false; scene.add(beam);
  const beamA = add(beam, taper, fx('beam-fx', 0.7), [0, 0, 0], [0.4, 0.4, 1]), beamB = add(beam, taper, beamHot, [0, 0, 0], [0.17, 0.17, 1]), flare = add(scene, ball, fx('beam-fx', 0.55), [0, 0, 0], [0.5, 0.5, 0.5]); flare.visible = false;
  const play = { wave: -1, beam: -1, flurry: -1 }; let beamBand = 'near', jabs = [], castYaw = 0;
  function skills(dt) {
    if (play.wave >= 0) {
      // Same clock as the rules: the print passes each row exactly when that row breaks.
      const w = cfg.skills[0], t = play.wave += dt, reach = cfg.bands.far.r, d = reach * (t - w.launch) / (w.impact - w.launch), out = clamp((t - w.impact) / 0.25, 0, 1);
      wave.g.visible = d > 1.2 && out < 1; wave.m.opacity = 0.8 * (1 - out); const at = Math.min(d, reach * 1.3);
      wave.g.scale.setScalar(at * (0.07 + 0.11 * Math.min(1, at / reach))); wave.g.position.set(...polar(castYaw / RAD, at, 0.9 + at * 0.09)).add(new THREE.Vector3(camera.position.x, 0, camera.position.z)); wave.g.rotation.y = -castYaw; if (out >= 1) play.wave = -1;
    }
    if (play.beam >= 0) {
      const k = cfg.skills[1], t = play.beam += dt, b = cfg.bands[beamBand], u = clamp((t - k.impact) / k.sweep, 0, 1), end = clamp((t - k.impact - k.sweep) / 0.12, 0, 1), grow = clamp((t - k.impact * 0.6) / (k.impact * 0.4), 0, 1);
      beam.visible = flare.visible = grow > 0 && end < 1; const from = camera.localToWorld(new THREE.Vector3(0, -0.12, -1.5)), to = new THREE.Vector3(...polar((free ? castYaw / RAD : 0) - 52 + 104 * u, b.r, b.y)).add(new THREE.Vector3(camera.position.x, 0, camera.position.z)), wide = (1 - end) * (calm() ? 1 : 1 + Math.sin(t * 60) * 0.06);
      to.lerpVectors(from, to, grow); beam.position.copy(from).lerp(to, 0.5); beam.lookAt(to); beamA.scale.set(b.size * 0.42 * wide, b.size * 0.42 * wide, from.distanceTo(to)); beamB.scale.set(b.size * 0.17 * wide, b.size * 0.17 * wide, from.distanceTo(to));
      flare.position.copy(to); flare.scale.setScalar(b.size * 0.62 * wide); if (t > k.freeze) play.beam = -1;
    }
    if (play.flurry >= 0) {
      const t = play.flurry += dt; while (jabs.length && jabs[0].at <= t) jab(jabs.shift());
      if (t > cfg.skills[2].freeze) play.flurry = -1;
    }
    for (const p of prints) { if (p.t < 0) continue; p.t += dt; const k = p.t / 0.32; p.g.visible = k < 1; if (k >= 1) { p.t = -1; continue; } p.m.opacity = 0.85 * (1 - k * k); p.g.scale.setScalar(p.size * (0.7 + 0.45 * ease(k))); }
  }
  const JAB = 0.05;
  function jab({ point }) {
    strike(point, JAB); const p = prints[nextPrint = (nextPrint + 1) % prints.length], far = point.distanceTo(camera.position);
    p.t = 0; p.size = far * 0.085; p.g.position.copy(point).lerp(camera.position, 0.7 / far); p.g.lookAt(camera.position); if (onJab) onJab();
  }
  const inFront = p => camera.worldToLocal(p.clone()).z < -0.5;
  // Slaps land on the crates that break, a contact early; the gaps between them are filled around the view.
  function planJabs(hits) {
    const k = cfg.skills[2], list = hits.map(h => ({ at: Math.max(0, h.at - JAB), point: spot(h.target) })).filter(j => !free || inFront(j.point)), end = k.impact + k.sweep;
    for (let t = 0.12, i = 1; t < end; t += 0.1, i++) if (!list.some(j => Math.abs(j.at - t) < 0.07)) list.push({ at: t, point: camera.localToWorld(new THREE.Vector3(((i * 37) % 11 / 10 - 0.5) * 1.7, ((i * 53) % 9 / 8 - 0.35) * 1.5, -4)) });
    return list.sort((a, b) => a.at - b.at);
  }
  function cast(id, band, hits = []) { if (moves) return moves.cast(id, band, hits); play[id] = 0; castYaw = yaw; if (band) beamBand = band; if (id === 'flurry') jabs = planJabs(hits); else for (const p of paws) { p.t = 0; p.contact = 0.16; p.aim.set(p.side * 0.11, -0.02, -1.35); } }

  let yaw = 0, clock = 0, trauma = 0, hitStop = 0;
  function update(dt, angle, frozen) {
    clock += dt; yaw = angle; trauma = Math.max(0, trauma - dt * 1.8);
    const shake = calm() ? 0 : trauma * trauma * 0.02;
    camera.rotation.set(pitch * RAD + Math.sin(clock * 51) * shake, -yaw + Math.sin(clock * 37) * shake * 0.6, 0); camera.updateMatrixWorld();
    if (stage && stage.mixer && !calm()) stage.mixer.update(dt);
    if (stage && stage.air && !calm() && !frozen) stage.air.value += dt;
    for (const [id, x] of live) {
      if (!frozen) x.age += dt; let k = x.age < 0.18 ? ease(x.age / 0.18) : 1;
      if (x.leaving >= 0) { x.leaving += dt; k = 1 - x.leaving / 0.16; if (k <= 0) { remove(id); continue; } }
      // Walking away from a crate keeps its tap area at the minimum finger size.
      if (free) { const r = grow(x.size, Math.max(1, x.g.position.distanceTo(camera.position))); for (const a of x.areas) if (a.userData.part === 'box' && r > x.k) a.scale.set(r, r, 1); }
      const bob = calm() || x.target.claimed ? 0 : Math.sin(x.age * 2.6 + id) * 0.05;
      x.g.position.copy(x.base); x.g.position.y += bob - (1 - k) * x.size * 0.5; x.g.rotation.set(0.05, -x.target.yaw * RAD + x.spin * (impact ? 0.69 : 1), calm() ? 0 : Math.sin(x.age * 1.7 + id) * 0.06); x.g.scale.setScalar(Math.max(0.001, k * x.size));
      if (impact) { x.shadow.scale.set(x.size * k * 1.21, x.size * k * 0.96, 1); impact.watch(x); }
    }
    if (moves) moves.step(dt); else skills(dt);
    // Hit-stop holds the picture only; round time and scoring keep running.
    const whole = dt, held = Math.min(hitStop, dt); hitStop -= held; dt -= held;
    if (impact) impact.move(dt, whole);
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i]; b.life -= dt; if (b.life <= 0) { scene.remove(b.m); bits.splice(i, 1); continue; }
      b.v.y -= 11 * dt; b.m.position.addScaledVector(b.v, dt); if (b.m.position.y < 0.05 && b.v.y < 0) { b.m.position.y = 0.05; b.v.y *= -0.35; b.v.x *= 0.6; b.v.z *= 0.6; }
      b.m.rotation.x += dt * 9; b.m.rotation.z += dt * 6; b.m.scale.copy(b.s).multiplyScalar(Math.min(1, b.life / 0.3));
    }
    for (let i = stars.length - 1; i >= 0; i--) { const g = stars[i], u = g.userData; u.t += dt; const k = u.t / 0.22; if (k >= 1) { scene.remove(g); stars.splice(i, 1); } else g.scale.setScalar(u.size * (0.4 + ease(k) * 0.9)); }
    paws.forEach(p => posePaw(p, dt)); if (moves) moves.pose();
    if (gust.t >= 0) { gust.t += dt; const k = gust.t / gust.time; palm.visible = k < 1 && !impact; if (k >= 1) gust.t = -1; palm.position.lerpVectors(gust.from, gust.to, Math.min(1, k)); palm.lookAt(camera.position); palm.scale.setScalar(0.1 + 0.3 * k); }
  }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  // The nearest surface wins, so scenery in front of a crate stops the palm.
  function pick(x, y) {
    ndc.set(x * 2 - 1, 1 - y * 2); camera.updateMatrixWorld(); scene.updateMatrixWorld(); ray.setFromCamera(ndc, camera);
    const open = o => { const l = live.get(o.userData.id); return l && l.leaving < 0 && !l.target.claimed; };
    const h = ray.intersectObjects([...hitAreas.filter(open), ...(stage ? stage.colliders : [])], false)[0];
    if (!h) return { id: null, point: ray.ray.at(9, new THREE.Vector3()) };
    if (h.object.userData.id == null) return { id: null, blocked: true, point: h.point };
    const l = live.get(h.object.userData.id), part = h.object.userData.part;
    return { id: l.target.id, part, rayPoint: h.point, point: (part === 'rat' ? l.rat : l.g).getWorldPosition(new THREE.Vector3()) };
  }
  const project = v => { const p = v.clone().project(camera); return { x: (p.x + 1) / 2, y: (1 - p.y) / 2, front: p.z < 1 }; };
  const idle = on => { for (const p of paws) p.root.visible = !on; };
  function resize(w, h) { W = w; H = h; if (moves) moves.resize(); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); camera.fov = c.fov; camera.aspect = w / h; camera.updateProjectionMatrix(); pxPerMetreAt1 = h / (2 * Math.tan(c.fov * RAD / 2)); }
  const impact = cfg.impact ? await createImpact({ files: cfg.impact, canvas, scene, camera, props, live, project, drop, calm, size: () => ({ W, H, scale: pxPerMetreAt1 }) }) : null;
  const moves = cfg.moves ? createMoves({ flurry: await loadFlurry(cfg.impact), cfg, canvas, scene, camera, props, paws, project, spot, calm, onJab, flash: (p, kind, size) => { if (impact) impact.flash(p, kind, size); else burst(p, size); }, size: () => ({ W, H, scale: pxPerMetreAt1 }) }) : null;
  let maskOn = false;
  return {
    character, renderLobby, loadStage, useStage, update, strike, cast, pick, project, hit, spawn: build, anchorPos, camera, scene, renderer, idle, resize,
    stand, render: () => { renderer.render(scene, camera); if (impact) impact.light(); if (moves) moves.paint(); }, get moves() { return moves; }, get impact() { return !!impact; }, get air() { return stage && stage.air ? stage.air.value : null; },
    leave(id) { const x = live.get(id); if (x) x.leaving = 0; },
    // Draws each kind of target, and every side of a stage that can be walked, once behind the loading screen, so that
    // neither the first crate nor the first turn stalls on shaders and textures.
    warm() { ['wood', 'gold'].forEach((kind, i) => { build({ id: -1 - i, kind, band: 'near', yaw: i ? 8 : -8, rider: true }); live.get(-1 - i).g.scale.setScalar(1); }); for (const turn of free ? [0, 1, 2, 3] : [0]) { camera.rotation.set(0, turn * Math.PI / 2, 0); renderer.render(scene, camera); } if (moves) moves.warm(() => renderer.render(scene, camera)); remove(-1); remove(-2); },
    clear() { [...live.keys()].forEach(remove); bits.splice(0).forEach(b => scene.remove(b.m)); if (impact) impact.clear(); if (moves) moves.clear(); stars.splice(0).forEach(g => scene.remove(g)); wave.g.visible = beam.visible = flare.visible = palm.visible = false; prints.forEach(p => { p.t = -1; p.g.visible = false; }); jabs = []; play.wave = play.beam = play.flurry = gust.t = -1; paws.forEach(p => { p.t = -1; }); trauma = hitStop = 0; },
    bump(kind) { trauma = Math.min(1, trauma + (kind === 'gold' ? 0.7 : 0.4)); if (!calm()) hitStop = kind === 'gold' ? 0.08 : 0.045; },
    get yaw() { return yaw / RAD; }, get stats() { return { ...renderer.info.render, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }; },
    // Landscape still of a loaded stage for the select screen, drawn from the real scene.
    snapshot(id, target) {
      const was = [W, H]; useStage(id); idle(true); renderer.setPixelRatio(1); renderer.setSize(target.width, target.height, false);
      camera.fov = 48; camera.aspect = target.width / target.height; camera.updateProjectionMatrix(); camera.rotation.set(-4 * RAD, 0, 0); renderer.render(scene, camera);
      target.getContext('2d').drawImage(canvas, 0, 0); idle(false); resize(...was);
    },
    // White paws on black, used only by the capture tool.
    pawMask(on) {
      if (on === maskOn) return; maskOn = on; const white = pawMask.white || (pawMask.white = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }));
      scene.traverse(o => { if (!o.isMesh) return; let p = o; while (p && !paws.some(q => q.root === p)) p = p.parent; if (p) { if (on) { o.userData.m = o.material; o.material = white; } else o.material = o.userData.m; } else if (on) { o.userData.v = o.visible; o.visible = false; } else o.visible = o.userData.v; });
      scene.background = on ? new THREE.Color(0x000000) : scene.fog.color.clone();
    }
  };
}
const pawMask = {};
