/*
 * 3D 守衛：載入完成後蓋過原本的角色圖，失敗時原圖照舊。
 * 動作跟著轉盤狀態走，由 wheel.js 呼叫 window.EventHost.react(state, detail)。
 */
import * as THREE from '../../../20261223_meow_palm/assets/js/vendor/three-gltf.min.js';
import { MeshoptDecoder } from '../../../20261223_meow_palm/assets/js/vendor/meshopt_decoder.min.js';

const LOOP_ONCE = 2200;
const LOOPS = ['idle', 'anticipate'];

export async function mount(host, files) {
  const near = matchMedia('(pointer: fine)').matches;
  const canvas = document.createElement('canvas');
  canvas.className = 'ev-guard';
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  await MeshoptDecoder.ready;
  const gltf = await new THREE.GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
    .loadAsync(new URL(near ? files.near : files.far, document.baseURI).href);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 20);
  camera.position.set(0, 1.05, 6);
  camera.lookAt(new THREE.Vector3(0, 0.92, 0));
  // 舞台主光在前上方偏左，右後方補一道綠光把暗處輪廓拉出來
  const key = new THREE.DirectionalLight('#fff1e4', 2.7); key.position.set(-2.2, 3.4, 3);
  const rim = new THREE.DirectionalLight('#5fe3c2', 1.5); rim.position.set(2.6, 2, -2.4);
  scene.add(key, rim, new THREE.HemisphereLight('#ffe0ee', '#1c4a40', 1.5));
  const guard = gltf.scene;
  guard.rotation.y = -0.42;
  scene.add(guard);
  guard.traverse(function (node) { if (node.isMesh) node.frustumCulled = false; });

  const mixer = new THREE.AnimationMixer(guard);
  const actions = {};
  gltf.animations.forEach(function (clip) {
    const action = actions[clip.name] = mixer.clipAction(clip);
    if (!LOOPS.includes(clip.name)) { action.setLoop(LOOP_ONCE, 1); action.clampWhenFinished = true; }
  });

  let current = null, queue = [], state = '', calm = 0, turns = 0, grand = false;
  function play(name) {
    const next = actions[name];
    if (!next || next === current) return;
    next.reset().play();
    if (current) next.crossFadeFrom(current, 0.22, false);
    current = next;
    canvas.dataset.motion = name;
  }
  function run(...names) { queue = names.slice(1); play(names[0]); }
  mixer.addEventListener('finished', function (event) { if (event.action === current) play(queue.shift() || 'idle'); });

  function react(next, detail) {
    if (next === 'idle') {
      if (state === 'idle') return;
      const cheer = grand; grand = false;
      if (state === '') run('wave', 'idle');
      else if (cheer) run('dance', 'idle');
      else if (LOOPS.includes(canvas.dataset.motion)) run('idle');
    } else if (next === 'spinning') run('point', 'anticipate');
    else if (next === 'result' && detail) {
      grand = detail.tier >= 3;
      const act = detail.tier === 0 ? 'sad' : grand ? 'joy_big' : 'joy_small';
      run(act, detail.floor ? 'salute' : 'idle', 'idle');
    }
    state = next;
    calm = 0;
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true, last = 0;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    last = 0;
  }
  function frame(time) {
    requestAnimationFrame(frame);
    if (document.hidden || !visible) { last = time; return; }
    if (last && (time - last < 21 || still.matches)) return;
    const step = last ? Math.min((time - last) / 1000, 0.1) : 0;
    last = time;
    calm += step;
    if (state === 'idle' && canvas.dataset.motion === 'idle' && calm > 8) { calm = 0; run(turns++ % 3 === 2 ? 'wave' : 'idle_look', 'idle'); }
    mixer.update(step);
    renderer.render(scene, camera);
  }

  canvas.addEventListener('webglcontextlost', function () { canvas.remove(); host.classList.remove('has-guard'); delete window.EventHost; });
  host.appendChild(canvas);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }).observe(canvas);
  resize();
  play('idle');
  mixer.update(0);
  renderer.render(scene, camera);
  host.classList.add('has-guard');
  window.EventHost = { react };
  if (document.getElementById('loading').hidden) react('idle');
  requestAnimationFrame(frame);
}
