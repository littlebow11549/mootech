// The crowd on the dance floor, danced on the beat of the music. Cats and mice have the same joints, so one set of steps serves both. Each kind has a few
// skeletons a few moves apart, shared by all its dancers: another dancer costs only its picture. Those further off are lighter copies with the same textures.
import { Group, Quaternion, Vector3 } from './vendor/three-gltf.min.js';
const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1), TAU = Math.PI * 2, plain = n => n.replace(/\W/g, '');
const turn = (axis, a) => new Quaternion().setFromAxisAngle(axis, a);
// models, light: { id: loaded GLB }, facing away as exported; tall: { id: metres from sole to ear }; groups: skeletons of each kind; `ahead`: beats between two of them.
export function createTroupe(models, light, { groups = 3, ahead = 10, tall = {} } = {}) {
  const kinds = {};
  for (const id in models) {
    const near = [], far = [], root = models[id].root; let look = null;
    models[id].root.traverse(o => { if (o.isSkinnedMesh) { near.push(o); look = o.material; } }); light[id].root.traverse(o => { if (o.isSkinnedMesh) { o.material = look; far.push(o); } });
    root.position.set(0, 0, 0); root.updateMatrixWorld(true); let low = Infinity, high = -Infinity;
    for (const o of near) { o.computeBoundingBox(); const b = o.boundingBox.clone().applyMatrix4(o.matrixWorld); low = Math.min(low, b.min.y); high = Math.max(high, b.max.y); }
    const size = (tall[id] || high - low) / (high - low), stand = new Group(); root.scale.multiplyScalar(size); root.rotation.y += Math.PI; root.position.y = -low * size; stand.add(root);
    kinds[id] = { near, far, rigs: Array.from({ length: groups }, (_, i) => createRig(stand.clone(true), near, far, i * ahead)) };
  }
  return {
    dance(beat) { for (const id in kinds) for (const r of kinds[id].rigs) if (r.used) r.dance(beat); },
    make(id, far = false, group = 0) {
      const g = new Group(), k = kinds[id], rig = k.rigs[group % groups]; rig.used = true;
      (far ? k.far : k.near).forEach((o, i) => { const m = new o.constructor(o.geometry, o.material); m.bindMode = 'detached'; m.bind((far ? rig.far : rig.near)[i], o.bindMatrix); m.frustumCulled = false; g.add(m); });
      return g;
    }
  };
}
function createRig(cat, near, far, offset) {
  // Every joint by name, with the pose the model rests in.
  const joints = {}, rest = {}; cat.updateMatrixWorld(true);
  cat.traverse(o => { if (o.isBone) { joints[plain(o.name)] = o; rest[plain(o.name)] = { world: o.getWorldQuaternion(new Quaternion()), at: o.position.clone(), local: o.quaternion.clone() }; } });
  const hang = o => new o.skeleton.constructor(o.skeleton.bones.map(b => joints[plain(b.name)]), o.skeleton.boneInverses);
  const order = ['Hips', 'Spine', 'Head', 'UpperArmL', 'ForearmL', 'HandL', 'UpperArmR', 'ForearmR', 'HandR', 'ThighL', 'ShinL', 'FootL', 'ThighR', 'ShinR', 'FootR', 'TailBase', 'TailTip'].filter(n => joints[n]), now = {}, back = new Quaternion();
  const along = new Vector3(), aim = (name, x, y, z) => new Quaternion().setFromUnitVectors(along.copy(Y).applyQuaternion(rest[name].world), new Vector3(x, y, z).normalize());
  // beat: counted from the start of the music. Eight beats of arms in the air, eight of pumping, and so on.
  function dance(beat) {
    const b = beat * TAU, step = b / 2, s = Math.sin(step), hop = Math.abs(Math.sin(step)), part = Math.floor(beat / 8) % 3, w = Math.sin(b), D = {};
    D.Hips = turn(Z, 0.17 * s).multiply(turn(Y, 0.3 * s)); D.Spine = turn(Z, -0.2 * s).multiply(turn(Y, -0.34 * s)).multiply(turn(X, 0.06 * w)); D.Head = turn(Z, 0.17 * Math.sin(step + 0.6)).multiply(turn(Y, 0.2 * Math.sin(step / 2))).multiply(turn(X, 0.12 * w));
    for (const [k, side] of [['L', 1], ['R', -1]]) {
      const up = side * s;
      if (part === 0) { D['UpperArm' + k] = aim('UpperArm' + k, side * 0.75, 0.75 + 0.2 * w, 0.2); D['Forearm' + k] = aim('Forearm' + k, side * (0.15 - 0.35 * up), 1, 0.15 + 0.1 * w); }
      else if (part === 1) { D['UpperArm' + k] = aim('UpperArm' + k, side * 0.85, -0.25 + 0.85 * up, 0.35); D['Forearm' + k] = aim('Forearm' + k, side * 0.12, 0.65 + 0.6 * up, 0.55); }
      else { D['UpperArm' + k] = aim('UpperArm' + k, side * 0.9, -0.45, 0.1 - 0.35 * up); D['Forearm' + k] = aim('Forearm' + k, side * (up > 0 ? 0.9 : -0.35), 0.35 + 0.5 * up, 0.55); }
      D['Hand' + k] = D['Forearm' + k]; const lift = Math.max(0, up); D['Thigh' + k] = turn(X, -0.6 * lift).multiply(turn(Z, 0.05 * side)); D['Shin' + k] = turn(X, 0.45 * lift); D['Foot' + k] = turn(X, 0.12 * lift);
    }
    D.TailBase = turn(Z, 0.5 * Math.sin(step - 0.8)); D.TailTip = turn(Z, 0.8 * Math.sin(step - 1.4));
    joints.Hips.position.copy(rest.Hips.at); joints.Hips.position.x += 0.045 * s; joints.Hips.position.y += 0.03 * hop - 0.015;
    for (const n of order) { const above = joints[n].parent, name = above.name.replace(/\W/g, ''); now[n] = (now[n] || new Quaternion()).copy(D[n]).multiply(rest[n].world); if (now[name]) back.copy(now[name]); else above.getWorldQuaternion(back); joints[n].quaternion.copy(back.invert().multiply(now[n])); }
    cat.updateMatrixWorld(true);
  }
  dance(0);
  return { used: false, near: near.map(hang), far: far.map(hang), dance: beat => dance(beat + offset) };
}
