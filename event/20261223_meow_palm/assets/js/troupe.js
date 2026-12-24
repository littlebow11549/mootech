// The crowd on the dance floor. All cats share one skeleton that is danced here, on the beat of the music, and all mice share the motion of ratlife.js,
// so another dancer costs only its picture. Meshes are lighter copies; the materials are those of the full models.
import { Group, Quaternion, Vector3 } from './vendor/three-gltf.min.js';
const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1), TAU = Math.PI * 2;
const turn = (axis, a) => new Quaternion().setFromAxisAngle(axis, a);
export function createTroupe(models, light, full) {
  const looks = {}; for (const id in full) full[id].traverse(o => { if (o.isMesh) looks[o.material.name] = o.material; });
  const gather = from => { const all = {}; for (const id in from) { all[id] = []; from[id].root.updateMatrixWorld(true); from[id].root.traverse(o => { if (o.isMesh) { if (looks[o.material.name]) o.material = looks[o.material.name]; all[id].push(o); } }); } return all; };
  const meshes = gather(models), distant = gather(light);
  // The cat: every joint by name, with the pose the model rests in.
  const cat = models.lady.root, joints = {}, rest = {}; cat.position.set(0, 0, 0); cat.updateMatrixWorld(true);
  cat.traverse(o => { if (o.isBone) { joints[o.name.replace(/\W/g, '')] = o; rest[o.name.replace(/\W/g, '')] = { world: o.getWorldQuaternion(new Quaternion()), at: o.position.clone(), local: o.quaternion.clone() }; } });
  // The lighter cat hangs on the joints of the first one, so both dance the same steps.
  for (const o of distant.lady) if (o.isSkinnedMesh) o.skeleton = new o.skeleton.constructor(o.skeleton.bones.map(b => joints[b.name.replace(/\W/g, '')] || b), o.skeleton.boneInverses);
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
  return {
    dance,
    make(id, far = false) {
      const g = new Group();
      for (const o of (far ? distant : meshes)[id]) {
        const m = o.isSkinnedMesh ? new o.constructor(o.geometry, o.material) : o.clone(false); if (o.isSkinnedMesh) { m.bindMode = 'detached'; m.bind(o.skeleton, o.bindMatrix); } else m.applyMatrix4(o.parent.matrixWorld);
        m.frustumCulled = false; g.add(m);
      }
      return g;
    }
  };
}
