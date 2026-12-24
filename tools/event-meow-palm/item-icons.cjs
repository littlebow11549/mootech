// Pictures of the bonus items for the guide, taken from the models the game itself uses.
// node item-icons.cjs <base url> <out dir>
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [base, out] = process.argv.slice(2), ROOT = '/event/20261223_meow_palm/';
// turn: degrees around the upright axis; y: height of the middle of the view, in the units of the model.
const SHOTS = { time: { turn: 18, y: 0 }, mp: { turn: 18, y: 0 }, score: { turn: 18, y: 0 }, lady: { turn: 0, y: 0.75, clip: 'Lady_Pose', at: 0.6 } };
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); p.on('pageerror', e => { throw e; });
  await p.goto(base + ROOT + '?dev=1&shop=page'); await p.waitForFunction(() => window.MeowPalm && MeowPalm.view, null, { timeout: 60000 }); fs.mkdirSync(out, { recursive: true });
  for (const [id, shot] of Object.entries(SHOTS)) {
    const url = await p.evaluate(async ([id, shot, size]) => {
      const THREE = await import('./assets/js/vendor/three-gltf.min.js'), { loadModel } = await import('./assets/js/stages.js'), { CONFIG } = await import('./assets/js/config.js'), item = CONFIG.items.list.find(i => i.id === id);
      const { root, clips } = await loadModel(item.glb, CONFIG.load), scene = new THREE.Scene(), r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
      r.setSize(size, size, false); r.setClearColor(0, 0); scene.add(root, new THREE.HemisphereLight(0xffffff, 0x9a90a8, 2.2)); const sun = new THREE.DirectionalLight(0xffffff, 2.6); sun.position.set(-2, 3, 4); scene.add(sun);
      // Lit up by the same share as in the round (lightUp in scene.js).
      if (item.lit) root.traverse(o => { const m = o.material; if (!m || !m.emissive || m.emissiveMap) return; m.emissiveMap = m.map; m.emissive.set(m.map ? 0xffffff : m.color).multiplyScalar(item.lit); m.needsUpdate = true; });
      root.rotation.y = shot.turn * Math.PI / 180;
      if (shot.clip) { const m = new THREE.AnimationMixer(root); m.clipAction(clips.find(c => c.name === shot.clip)).play(); m.update(shot.at); }
      // A wide view; the empty part around the item is cut off afterwards.
      const cam = new THREE.PerspectiveCamera(14, 1, 0.1, 100); cam.position.set(0, shot.y, 11); r.render(scene, cam); return r.domElement.toDataURL('image/png');
    }, [id, shot, 1600]);
    fs.writeFileSync(path.join(out, id + '.png'), Buffer.from(url.split(',')[1], 'base64')); console.log(id);
  }
  await b.close();
})().catch(e => { console.log('STOP', e.message.slice(0, 400)); process.exit(1); });
