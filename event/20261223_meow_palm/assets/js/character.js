import * as THREE from './vendor/three-gltf.min.js';
import { kit, GEO, loadModel } from './stages.js';
const { ball, cyl, cone } = GEO, MOUTH = ['mouthClose', 'jawOpen', 'mouthWide', 'mouthRound'];

// Stand-in with the node names the finished rig must have. Metres, Y up, faces +Z, origin between the feet.
function greybox(names, color) {
  const { add } = kit(color), root = new THREE.Group(), node = (name, parent, x, y, z) => { const g = new THREE.Group(); g.name = name; g.position.set(x, y, z); parent.add(g); return g; };
  add(root, ball, 'fur', [0, 0.5, 0], [0.36, 0.42, 0.32]); add(root, ball, 'paw', [0, 0.48, 0.1], [0.26, 0.33, 0.25]);
  for (const s of [-1, 1]) add(root, ball, 'fur', [s * 0.17, 0.1, 0.04], [0.13, 0.12, 0.18]);
  const head = node(names.head, root, 0, 1.08, 0); add(head, ball, 'fur', [0, 0.06, 0], [0.42, 0.35, 0.34]); add(head, ball, 'paw', [0, -0.06, 0.2], [0.2, 0.14, 0.16]);
  for (const s of [-1, 1]) { add(head, cone, 'fur', [s * 0.25, 0.4, 0], [0.12, 0.26, 0.08], [0, 0, -s * 0.3]); add(head, ball, 'dark', [s * 0.15, 0.08, 0.3], [0.045, 0.06, 0.03]); add(head, GEO.box, 'fur-dark', [s * 0.15, 0.18, 0.31], [0.14, 0.03, 0.03], [0, 0, s * 0.35]); }
  add(head, ball, 'pad', [0, 0, 0.36], [0.03, 0.02, 0.02]); const hole = add(head, ball, 'mouth', [0, -0.1, 0.32], [0.07, 0.01, 0.04]);
  const jaw = node(names.jaw, head, 0, -0.1, 0.12); add(jaw, ball, 'paw', [0, -0.05, 0.14], [0.13, 0.05, 0.1]);
  for (const s of [-1, 1]) {
    const L = s < 0 ? 'R' : 'L', up = node(names['upperArm' + L], root, s * 0.3, 0.76, 0.04); add(up, cyl, 'fur', [0, -0.17, 0], [0.085, 0.36, 0.085]);
    const hand = node(names['hand' + L], up, 0, -0.42, 0); add(hand, ball, 'paw', [0, 0, 0], [0.13, 0.13, 0.08]); add(hand, ball, 'pad', [0, -0.02, 0.06], [0.06, 0.05, 0.03]);
    for (const [x, y] of [[-0.08, -0.08], [-0.03, -0.12], [0.03, -0.12], [0.08, -0.08]]) add(hand, ball, 'pad', [x, y, 0.05], [0.024, 0.028, 0.025]); node(names['palm' + L], hand, 0, -0.02, 0.1);
  }
  return { root, hole };
}

// One interface for the stand-in and the Tripo model. Left and right are the character's own.
export async function createCharacter(cfg, color) {
  const spec = cfg.character, file = spec.glb ? await loadModel(spec.glb, cfg.load).catch(e => { console.warn('Meow Palm: character model failed, using the stand-in', e); return null; }) : null, made = file ? { root: file.root } : greybox(spec.bones, color), root = made.root;
  const bone = {}, missing = []; for (const k in spec.bones) { bone[k] = root.getObjectByName(spec.bones[k]) || null; if (!bone[k]) missing.push(spec.bones[k]); }
  const morphs = []; root.traverse(o => { if (o.morphTargetDictionary) morphs.push(o); });
  const has = k => morphs.some(m => spec.mouth[k] in m.morphTargetDictionary); if (file) MOUTH.forEach(k => { if (!has(k) && !(k === 'jawOpen' && bone.jaw)) missing.push(spec.mouth[k]); });
  const rest = {}; for (const k in bone) if (bone[k]) rest[k] = bone[k].quaternion.clone();
  const mixer = file ? new THREE.AnimationMixer(root) : null, clips = {}; if (file) for (const k in spec.clips) { const c = (file.clips || []).find(x => x.name === spec.clips[k]); if (c) clips[k] = mixer.clipAction(c); else missing.push('clip:' + spec.clips[k]); }
  if (clips.idle) clips.idle.play();
  const mouth = { mouthClose: 1, jawOpen: 0, mouthWide: 0, mouthRound: 0 }, turnBy = new THREE.Quaternion(), axis = new THREE.Vector3(); let track = null, trackT = 0, strikeT = -1, clock = 0;
  const pose = (k, x, y, z, angle) => { if (bone[k]) bone[k].quaternion.copy(rest[k]).multiply(turnBy.setFromAxisAngle(axis.set(x, y, z), angle)); };
  function applyMouth() {
    for (const m of morphs) for (const k of MOUTH) { const i = m.morphTargetDictionary[spec.mouth[k]]; if (i != null) m.morphTargetInfluences[i] = mouth[k]; }
    // Jaw bone and jawOpen morph would open the chin twice, so the bone is used only without the morph.
    if (!has('jawOpen')) pose('jaw', 1, 0, 0, mouth.jawOpen * 0.45);
    if (made.hole) made.hole.scale.set(0.05 + mouth.mouthWide * 0.05 - mouth.mouthRound * 0.02, 0.008 + mouth.jawOpen * 0.06 + mouth.mouthRound * 0.02, 0.04);
  }
  applyMouth();
  return {
    root, missing,
    // World position the palm wave leaves from; side is 'L' or 'R'.
    palm(side, out = new THREE.Vector3()) { const b = bone['palm' + side] || bone['hand' + side]; root.updateMatrixWorld(true); return b ? b.getWorldPosition(out) : out.set(0, 1, 0.4); },
    setMouth(w) { for (const k of MOUTH) if (w[k] != null) mouth[k] = Math.min(1, Math.max(0, w[k])); applyMouth(); },
    get mouth() { return { ...mouth }; },
    // Rows are [seconds, mouthClose, jawOpen, mouthWide, mouthRound]; pass audio to follow its clock.
    say(rows, audio = null) { track = { rows, audio }; trackT = 0; if (clips.say) clips.say.reset().setLoop(THREE.LoopRepeat, 1).play(); },
    play(name) { if (clips[name]) clips[name].reset().setLoop(THREE.LoopRepeat, 1).play(); else if (name === 'strike') strikeT = 0; },
    update(dt) {
      clock += dt; if (mixer) mixer.update(dt);
      if (!clips.idle) { pose('head', 0, 0, 1, Math.sin(clock * 1.3) * 0.03); pose('upperArmL', 1, 0, 0, -0.5 + Math.sin(clock * 1.6) * 0.04); }
      if (!clips.strike) {
        let k = 0; if (strikeT >= 0) { strikeT += dt; const t = strikeT; k = t < 0.14 ? -0.25 * t / 0.14 : t < 0.24 ? -0.25 + 1.25 * (t - 0.14) / 0.1 : t < 0.4 ? 1 : Math.max(0, 1 - (t - 0.4) / 0.25); if (t > 0.65) strikeT = -1; }
        pose('upperArmR', 1, 0, 0, -0.5 - 1.15 * k); pose('handR', 1, 0, 0, -1.4 * k);
      }
      if (track) {
        trackT = track.audio ? track.audio.currentTime : trackT + dt; const r = track.rows; let i = 0; while (i < r.length - 1 && r[i + 1][0] <= trackT) i++;
        const a = r[i], b = r[Math.min(i + 1, r.length - 1)], u = b[0] > a[0] ? Math.min(1, (trackT - a[0]) / (b[0] - a[0])) : 0; MOUTH.forEach((k, n) => { mouth[k] = a[n + 1] + (b[n + 1] - a[n + 1]) * u; }); applyMouth(); if (i === r.length - 1) track = null;
      }
    }
  };
}
