// Writes tiny GLB files in memory, only to prove the loader and the names in STAGE_CONTRACT.md.
function glb(json, chunks) {
  let bin = Buffer.concat(chunks.map(c => Buffer.from(c.buffer, c.byteOffset, c.byteLength))), at = 0;
  json.buffers = [{ byteLength: bin.length }]; json.bufferViews = chunks.map(c => { const v = { buffer: 0, byteOffset: at, byteLength: c.byteLength }; at += c.byteLength; return v; });
  const pad = (b, f) => Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4, f)]), text = pad(Buffer.from(JSON.stringify({ asset: { version: '2.0' }, scene: 0, ...json })), 0x20); bin = pad(bin, 0);
  const head = (n, t) => { const h = Buffer.alloc(8); h.writeUInt32LE(n, 0); h.writeUInt32LE(t, 4); return h; }, top = Buffer.alloc(12); top.write('glTF'); top.writeUInt32LE(2, 4); top.writeUInt32LE(28 + text.length + bin.length, 8);
  return Buffer.concat([top, head(text.length, 0x4E4F534A), text, head(bin.length, 0x004E4942), bin]);
}
const P = [], N = [], I = [];
[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach((n, f) => { const u = [n[1], n[2], n[0]], v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { for (let k = 0; k < 3; k++) P.push((n[k] + a * u[k] + b * v[k]) / 2); N.push(...n); } I.push(...[0, 1, 2, 0, 2, 3].map(i => i + f * 4)); });
const cube = [new Float32Array(P), new Float32Array(N), new Uint16Array(I)], bounds = { min: [-.5, -.5, -.5], max: [.5, .5, .5] };
const acc = [{ bufferView: 0, componentType: 5126, count: 24, type: 'VEC3', ...bounds }, { bufferView: 1, componentType: 5126, count: 24, type: 'VEC3' }, { bufferView: 2, componentType: 5123, count: 36, type: 'SCALAR' }];
const paint = c => ({ pbrMetallicRoughness: { baseColorFactor: [...c, 1], metallicFactor: 0 } }), times = new Float32Array([0, .5, 1]), quats = new Float32Array([0, 0, 0, 1, 0, .7071, 0, .7071, 0, 0, 0, 1]);
const clipAcc = [{ bufferView: 3, componentType: 5126, count: 3, type: 'SCALAR', min: [0], max: [1] }, { bufferView: 4, componentType: 5126, count: 3, type: 'VEC4' }];
const spin = (name, node) => ({ name, samplers: [{ input: 3, output: 4 }], channels: [{ sampler: 0, target: { node, path: 'rotation' } }] });
// Floor, a spinning marker, and a collider that hides nothing but blocks the palm at yaw +10 in front of the middle row.
exports.stage = () => glb({ scenes: [{ nodes: [0, 1, 2] }], nodes: [{ name: 'floor', mesh: 0, translation: [0, -.1, -10], scale: [40, .2, 40] }, { name: 'marker', mesh: 1, translation: [0, 4, -12], scale: [3, 1, .3] }, { name: 'COLLIDER_wall', mesh: 0, translation: [.69, 1.2, -3.94], scale: [.9, 1.4, .1] }], meshes: [0, 1].map(m => ({ primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: m }] })), materials: [paint([.2, .5, .5]), paint([.9, .3, .6])], accessors: [...acc, ...clipAcc], animations: [spin('turn', 1)] }, [...cube, times, quats]);
exports.prop = c => glb({ scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }], meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: 0 }] }], materials: [paint(c)], accessors: acc }, cube);
exports.character = (skip = []) => {
  const names = ['head', 'jaw', 'upperArm_L', 'upperArm_R', 'hand_L', 'hand_R', 'palm_L', 'palm_R'].filter(n => !skip.includes(n)), move = new Float32Array(72).fill(0); for (let i = 1; i < 72; i += 3) move[i] = -.2;
  const targets = ['mouthClose', 'jawOpen', 'mouthWide', 'mouthRound'];
  return glb({ scenes: [{ nodes: [0] }], nodes: [{ name: 'body', mesh: 0, translation: [0, .8, 0], scale: [.7, 1.4, .5], children: names.map((_, i) => i + 1) }, ...names.map((name, i) => ({ name, translation: [name.endsWith('_L') ? .5 : name.endsWith('_R') ? -.5 : 0, i * .05, .5] }))], meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: 0, targets: targets.map(() => ({ POSITION: 5 })) }], weights: [0, 0, 0, 0], extras: { targetNames: targets } }], materials: [paint([.95, .6, .25])], accessors: [...acc, ...clipAcc, { bufferView: 5, componentType: 5126, count: 24, type: 'VEC3', min: [0, -.2, 0], max: [0, -.2, 0] }], animations: ['idle', 'say', 'strike'].map(n => spin(n, 1)) }, [...cube, times, quats, move]);
};
