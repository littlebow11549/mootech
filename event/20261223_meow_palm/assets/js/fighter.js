import * as THREE from './vendor/three-gltf.min.js';
import { createCharacter } from './character.js';
import { loadModel } from './stages.js';
const ease = x => 1 - Math.pow(1 - x, 3), sat = x => Math.min(1, Math.max(0, x)), smooth = x => sat(x) ** 2 * (3 - 2 * sat(x));
const X = new THREE.Vector3(1, 0, 0);

// The cat seen from behind in the third-person view. The round decides every hit; this only follows it.
// The rig has standing and palm clips but none for walking or kicking, so both of those are posed on the leg bones here.
export async function createFighter(cfg, color, onProgress) {
  const f = cfg.fighter, root = new THREE.Group(), file = f.glb ? await loadModel(f.glb, cfg.load, onProgress).catch(e => { console.warn('Meow Palm: fighter model failed, using the stand-in', e); return null; }) : null;
  if (file && f.director34) return f.director34(file, f, root);
  const stand = file ? null : await createCharacter({ ...cfg, character: { ...cfg.character, glb: null } }, color), model = file ? file.root : stand.root;
  model.scale.setScalar(file ? f.scale : f.scale * 0.72); root.add(model); model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
  const bone = {}, missing = []; for (const k in f.bones) { bone[k] = file && model.getObjectByName(f.bones[k]) || null; if (file && !bone[k]) missing.push(f.bones[k]); }
  const clean = Object.values(bone).filter(Boolean).map(b => [b, b.quaternion.clone()]);
  const mixer = file ? new THREE.AnimationMixer(model) : null, clips = {}, moved = new Set();
  // Exported tracks start at frame 1; tracks may share one time array, which must move only once.
  if (file) for (const k in f.clips) {
    const c = file.clips.find(c => c.name === f.clips[k]); if (!c) { missing.push('clip:' + f.clips[k]); continue; }
    const first = Math.min(...c.tracks.map(t => t.times[0])); for (const t of c.tracks) if (!moved.has(t.times)) { moved.add(t.times); t.shift(-first); } c.resetDuration(); clips[k] = mixer.clipAction(c);
  }
  if (clips.idle) clips.idle.play();
  for (const k of ['palmL', 'palmR']) if (clips[k]) { clips[k].setLoop(THREE.LoopOnce, 1); clips[k].clampWhenFinished = false; }

  const s = { x: 0, z: 0, speed: 0, run: 0, phase: 0, heading: 0, aimT: 0, kick: -1, clock: 0 };
  let act = null, actT = 0, contact = 0.1, side = 'R';
  const q = new THREE.Quaternion(), p = new THREE.Quaternion(), r = new THREE.Quaternion();
  // Turns a bone about an axis of the whole model, whatever its own axes are.
  function swing(b, angle, axis = X) {
    if (!b || !angle) return; p.identity(); for (let o = b.parent; o && o !== model; o = o.parent) p.premultiply(o.quaternion);
    r.setFromAxisAngle(axis, angle); b.quaternion.premultiply(q.copy(p).invert().multiply(r).multiply(p));
  }
  // `at` seconds from now the palm is fully out.
  function strike(which, at) {
    side = which; contact = Math.max(0.04, at); actT = 0; s.aimT = f.aimHold;
    if (stand) stand.play('strike'); else { const next = clips['palm' + which]; for (const k of ['palmL', 'palmR']) if (clips[k] && clips[k] !== next) clips[k].fadeOut(0.08); if (next) { next.reset().setEffectiveWeight(1).fadeIn(0.03).play(); next.time = Math.max(0, f.hit - f.lead); act = next; } }
  }
  function kick() { s.kick = 0; s.aimT = 1.3; act = null; for (const k of ['palmL', 'palmR']) if (clips[k]) clips[k].fadeOut(0.1); }
  function update(dt, x, z, yaw, calm) {
    const dx = x - s.x, dz = z - s.z, v = dt > 0 ? Math.hypot(dx, dz) / dt : 0; s.x = x; s.z = z; s.clock += dt; s.aimT = Math.max(0, s.aimT - dt);
    s.speed += (Math.min(v, 6) - s.speed) * (1 - Math.exp(-14 * dt)); s.run += ((s.speed > 0.5 ? 1 : 0) - s.run) * (1 - Math.exp(-12 * dt));
    // Free running faces the way it goes; aiming and striking face the crosshair.
    const going = v > 0.4 ? Math.atan2(dx, -dz) : yaw, want = s.aimT > 0 || v <= 0.4 ? yaw : going, turn = Math.atan2(Math.sin(want - s.heading), Math.cos(want - s.heading));
    s.heading += turn * (1 - Math.exp(-(s.aimT > 0 ? 40 : 11) * dt)); const back = Math.cos(going - s.heading) < -0.2 ? -1 : 1; s.phase += back * s.speed * f.stride * dt;
    if (act) { const was = actT; actT += dt; act.timeScale = was < contact ? f.lead / contact : 1.5; if (actT > contact + 0.12) { act.fadeOut(0.16); act = null; } }
    // The mixer writes a bone only when its clip changes it, so what was posed on top last time is taken off first.
    for (const [b, own] of clean) b.quaternion.copy(own); if (mixer) mixer.update(dt); else stand.update(dt); for (const [b, own] of clean) own.copy(b.quaternion);
    let spin = 0, lean = 0;
    if (file) {
      const k = s.run, w = Math.sin(s.phase), c = Math.cos(s.phase), arms = s.aimT > 0 ? 0 : k;
      swing(bone.thighL, -w * 0.85 * k); swing(bone.thighR, w * 0.85 * k); swing(bone.shinL, Math.max(0, c) * 1.05 * k); swing(bone.shinR, Math.max(0, -c) * 1.05 * k);
      swing(bone.upperArmL, w * 0.7 * arms); swing(bone.upperArmR, -w * 0.7 * arms); swing(bone.spine, 0.16 * k); swing(bone.tail, Math.sin(s.clock * 2.1) * 0.12);
    }
    if (s.kick >= 0) {
      const t = s.kick += dt, up = smooth(t / 0.24) * (1 - smooth((t - 0.72) / 0.3)); if (t > 1.1) s.kick = -1;
      if (!calm) spin = Math.PI * 2 * smooth((t - 0.2) / 0.52); lean = -0.28 * up; if (file) { swing(bone.thighL, -1.5 * up); swing(bone.shinL, -0.2 * up); }
    }
    const bob = calm ? 0 : Math.abs(Math.sin(s.phase)) * 0.06 * s.run; root.position.set(x, bob, z); root.rotation.set(0, Math.PI - s.heading - spin, 0); model.rotation.x = lean;
  }
  const spot = (b, y, out) => { root.updateMatrixWorld(true); return b ? b.getWorldPosition(out) : root.localToWorld(out.set(0, y, 0.4)); };
  return {
    root, missing, strike, kick, update, get side() { return side; }, get heading() { return s.heading; }, get running() { return s.run; }, standIn: !file,
    palm: (which = side, out = new THREE.Vector3()) => stand ? stand.palm(which, out) : spot(bone['socket' + which], 0.7, out), foot: (out = new THREE.Vector3()) => spot(bone.footL, 0.5, out),
    place(x, z, yaw) { Object.assign(s, { x, z, heading: yaw, speed: 0, run: 0, aimT: 0, kick: -1 }); if (act) act.stop(); act = null; }
  };
}
