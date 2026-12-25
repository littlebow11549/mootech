// Shi Po's rock shell is a separate prop. It rides on the back harness and
// moves to the left forearm only while a shield move is playing.
import * as T from 'three';

const ARM = { guard_up:[.07,9], guard_hold:[0,9], guard_bash:[0,.40], arrival:[0,9], invoke:[.10,9] };
const SWING = .13; // seconds between the two sockets
const ONE = new T.Vector3(1,1,1);

export function mountShield(model, source) {
  const back = model.getObjectByName('Shield_Back'), arm = model.getObjectByName('Shield_Arm');
  if (!back || !arm || !source) return null;
  const prop = source.clone(true);
  prop.name = 'Shipo_RockShield';
  prop.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  model.add(prop);
  return { model, prop, back, arm, blend:0, fall:0, from:null,
    a:{p:new T.Vector3(),q:new T.Quaternion()}, b:{p:new T.Vector3(),q:new T.Quaternion()} };
}
const m = new T.Matrix4(), inv = new T.Matrix4(), scale = new T.Vector3();
function local(s, socket, out) {
  m.multiplyMatrices(inv, socket.matrixWorld).decompose(out.p, out.q, scale);
}
/** Call after the mixer. clip/time are the visible action; dt drives the swing. */
export function updateShield(s, clip, time, dt, snap = false) {
  if (!s) return;
  s.model.updateWorldMatrix(true, true);
  inv.copy(s.model.matrixWorld).invert();
  local(s, s.back, s.a);
  if (clip === 'fall' && time > .8) {
    // The harness lets go. The shell lands next to him instead of under him.
    if (!s.from) s.from = { p:s.prop.position.clone(), q:s.prop.quaternion.clone() };
    const t = Math.min(1, (time-.8)/.5);
    s.prop.position.set(s.from.p.x+(-.35-s.from.p.x)*t, .37+(s.from.p.y-.37)*(1-t*t), s.from.p.z+(-1.15-s.from.p.z)*t);
    s.prop.quaternion.copy(s.from.q).slerp(new T.Quaternion().setFromEuler(new T.Euler(1.35,.3,0)), t);
    return;
  }
  s.from = null;
  const span = ARM[clip], goal = span && time >= span[0] && time <= span[1] ? 1 : 0;
  s.blend = snap ? goal : T.MathUtils.clamp(s.blend + Math.sign(goal - s.blend) * dt / SWING, 0, 1);
  const k = s.blend*s.blend*(3-2*s.blend);
  if (k <= 0) { s.prop.position.copy(s.a.p); s.prop.quaternion.copy(s.a.q); }
  else {
    local(s, s.arm, s.b);
    s.prop.position.lerpVectors(s.a.p, s.b.p, k);
    // Sweep around the left side, never through the chest.
    s.prop.position.x += Math.sin(Math.PI*k)*.75;
    s.prop.quaternion.copy(s.a.q).slerp(s.b.q, k);
  }
  s.prop.scale.copy(ONE);
}
