import * as THREE from './vendor/three-gltf.min.js';
import { createCharacter } from './character.js';
import { locate } from './state.js';
import { edges } from './walk.js';
import { ambience, surfaces } from './ambience.js';
import { createImpact } from './impact.js';
import { loadFlurry } from './flurry.js';
import { createMoves } from './moves.js';
import { createFighter } from './fighter.js';
import { polar, kit, GEO, buildGreybox, loadModel } from './stages.js';
const RAD = Math.PI / 180, { box, cyl, cone, ball } = GEO;
const ease = x => 1 - Math.pow(1 - x, 3), clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// The original 26,700 triangular tufts per arm follow the same curl as the skin.
// Keep the colour coordinates in object space so stripes follow the forearm.
// Source paw UVs belong to the pads. Use cylindrical coordinates for the coat,
// with colour fixed at each hair root. This keeps the cuffs from swimming.
function contour24(own){
  const heat=own.impactLight={value:0};
  own.traverse(o=>{
    if(!o.isMesh)return;
    if(!o.geometry.attributes.color){o.visible=false;return}
    const g=o.geometry.clone(),p=g.attributes.position,n=g.attributes.normal;
    const hair=p.count>10000,attr=new Float32Array(p.count*4);
    let state=817;
    const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
    for(let i=0;i<p.count;i+=hair?3:1){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(y,x);
      const roll=random(),shade=.77+.38*random(),root=z+.005*(random()-.5);
      const group=Math.sin(31*a+51*z)+.47*Math.sin(23*a-94*z);
      if(hair){
        const j=i+2;
        const lift=.0004+.0023*roll*roll+.0007*group;
        const curl=.0017*group+.0019*(random()-.5);
        p.setXYZ(j,p.getX(j)+n.getX(j)*lift-Math.sin(a)*curl,
          p.getY(j)+n.getY(j)*lift+Math.cos(a)*curl,p.getZ(j)+.0003+roll*.003);
      }
      for(let k=0;k<(hair?3:1);k++)attr.set([root,shade+.067*group,k===2?1:0,a],4*(i+k));
    }
    g.setAttribute('filament',new p.constructor(attr,4));o.geometry=g;
    o.material=o.material.clone();
    o.material.customProgramCacheKey=()=>'coat27'+hair;
    o.material.onBeforeCompile=s=>{
      s.uniforms.heat27=heat;
      s.vertexShader='attribute vec4 filament;varying vec4 guard27;varying vec3 coat27,axis27;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        guard27=filament;coat27=position;axis27=normal;
        float z=position.z;
        float curl=smoothstep(.021,.128,-z),palm=1.-smoothstep(-.01,.084,z);
        float side=smoothstep(.025,.102,abs(position.x));
        transformed.y+=palm*(.29*position.y+.021-.046*side)-.060*curl;
        transformed.z+=palm*(.021*side+.026*curl);
        transformed.x*=1.+.045*palm-.091*curl;
        transformed.y+=.009*exp(-168.*z*z);
        transformed.xy*=1.+.105*smoothstep(.064,.39,z);
      `);
      // The player can stand close enough to overlap a board. Reserve the
      // front depth interval for the viewmodel, keeping its own z ordering.
      // No change to screen XY, aiming, the ray test or world-space sockets.
      s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        gl_Position.z=mix(-gl_Position.w,gl_Position.z,.095);
      `);
      s.fragmentShader='uniform float heat27; varying vec4 guard27;varying vec3 coat27,axis27;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        float a=atan(coat27.y,coat27.x),z=coat27.z;
        float root=${hair?'guard27.x':'z'};
        float flow=a+.015*sin(a*7.+z*31.)+.013*sin(21.*a-18.*z);
        float grain=.041*sin(101.*flow+44.*z)+.036*sin(165.*flow-29.*z)+.021*sin(283.*flow+11.*z);
        float white=1.-smoothstep(.032,.062,root+.004*cos(a*3.)+.002*sin(5.*a)+grain*.017);
        float band=cos((root-.088)*105.+.43*cos(a*2.+z*7.)+.24*sin(a*4.-z*12.)+1.31*grain);
        float umber=smoothstep(-.36,.8,band);
        vec3 orange=mix(vec3(1.,.245,.014),vec3(.324,.048,.003),umber);
        vec3 fur=mix(orange,vec3(1.,.832,.713),white);
        vec3 ball=normalize(vec3(coat27.xy,(z+.034)*.84));
        vec3 N=normalize(mix(axis27,ball,.59*white));
        float rim=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
        float tip=guard27.z;
        float wrap=.5+.5*dot(N,normalize(vec3(.56,.92,-.53)));
        float shade=.13+.94*wrap*wrap+.075*smoothstep(-.04,.08,N.y);
        float silk=${hair?'guard27.y*(.88+.28*tip)':'1.'};
        float seam=pow(abs(cos(coat27.x*65.)),8.)*smoothstep(.022,.093,-z);
        vec3 ambient=vec3(.083,.031,.012)*white+.03;
        outgoingLight=fur*silk*(1.+grain)*(shade+ambient)*(1.-.32*seam);
        outgoingLight+=vec3(1.,.74,.49)*rim*rim*(.054+.19*tip);
        outgoingLight+=vec3(.91,.57,.26)*tip*(.09+.09*white)*wrap;
        float heat=heat27*exp(-12.*max(0.,z));
        outgoingLight+=vec3(1.24,.365,.038)*heat*silk*(.076+.62*rim+.31*max(0.,N.y));
        #include <opaque_fragment>`);
    };
  });
}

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
  sun.position.set(9, 14, 3); sun.target.position.set(0, 0, -6); sun.castShadow = true;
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
    const def = cfg.stages.find(s => s.id === id), pictures = def.ambience && def.glb ? surfaces(id, cfg.surfaces || {}) : null, s = def.glb ? await loadModel(def.glb, cfg.load, onProgress) : buildGreybox(id, color);
    await flurryIn;
    s.root.visible = false; scene.add(s.root); s.root.updateMatrixWorld(true);
    if (s.clips && s.clips.length) { s.mixer = new THREE.AnimationMixer(s.root); s.clips.forEach(k => s.mixer.clipAction(k).play()); }
    if (def.ambience && def.glb) s.air = ambience(s.root, id, await pictures);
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

  // Third person: the cat stands where the player is and the camera follows behind it. `back` is the room it has there.
  let third = false, body = null, bodyJob = null, back = 0, room = null; const here = new THREE.Vector3(), sight = new THREE.Vector3(), lookBack = new THREE.Raycaster();
  function loadBody(onProgress) { return bodyJob || (bodyJob = createFighter(cfg, color, onProgress).then(b => { body = b; b.root.visible = false; scene.add(b.root); return b; }, e => { bodyJob = null; throw e; })); }
  // The same ground shade as the crates, under the cat; it stays down while the body bobs.
  let bodyShade = null;
  function shadeBody() {
    if (!impact) return; if (!bodyShade) { bodyShade = impact.shade(here); bodyShade.scale.set(0.98, 0.82, 1); }
    bodyShade.visible = third; bodyShade.position.set(here.x - 0.09, stage === stages.gym ? 0.098 : 0.056, here.z + 0.05);
  }
  // area: the walk area of the stage; the camera stays inside its edges.
  function setThird(on, area) { room = area ? edges(area.crates) : null; third = !!(on && body); if (body) { body.root.visible = third; body.place(here.x, here.z, yaw); } for (const p of paws) p.root.visible = !third; moves.body = third ? body : null; shadeBody(); }
  function follow() {
    const v = cfg.views.third; sight.set(0, 0, 1).applyQuaternion(camera.quaternion); back = v.back; const eye = here.y;
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion), start = new THREE.Vector3(here.x, eye, here.z);
    if (sight.y < 0) back = Math.min(back, (eye - v.low) / -sight.y);
    const way = sight.clone().multiplyScalar(back).addScaledVector(right, v.side), reach = way.length(); way.normalize();
    if (stage && stage.colliders.length) { lookBack.set(start, way); lookBack.far = reach + v.wall; const wall = lookBack.intersectObjects(stage.colliders, false)[0]; if (wall) back *= Math.max(0.05, Math.min(1, (wall.distance - v.wall) / reach)); }
    if (room) { const lim = (p, d, lo, hi) => Math.abs(d) < 1e-6 ? Infinity : Math.max(0, ((d < 0 ? -lo : hi) - p) / d); back = Math.min(back, lim(here.x, sight.x, room.x + v.edge, room.x + v.edge), lim(here.z, sight.z, room.north + v.edge, room.south + v.edge)); }
    // With its back to a wall the camera rises over the cat instead of sitting inside it.
    const k = back / v.back; camera.position.copy(start).addScaledVector(sight, back).addScaledVector(right, v.side * Math.min(1, k * 1.4)); camera.position.y += v.lift * (1 - Math.min(1, k * 1.5)); camera.updateMatrixWorld();
  }

  // Where the player is and how far the view tilts; `free` means the stage can be walked and turned all round.
  let pitch = c.pitch, free = false;
  function stand(x, z, tilt = null) { here.set(x, third ? cfg.views.third.height : c.height, z); camera.position.copy(here); free = tilt != null; pitch = free ? tilt : c.pitch; }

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
    if (impact) { x.shadow = impact.shade(x.base); x.shadow.position.y = stage === stages.gym ? 0.098 : 0.056; x.shadow.position.x -= 0.14 * x.base.y; x.shadow.position.z += 0.09 * x.base.y; } g.position.copy(x.base); g.scale.setScalar(0.001); scene.add(g); live.set(target.id, x);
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
    if (moves.split(x, kind, at)) return at;
    if (impact) {
      // The paw that hits is lit by what it broke.
      if (!calm()) for (const p of paws) { const light = p.root.children[0].impactLight; if (light && p.t >= 0 && Math.abs(p.t - p.contact) < 0.086) light.value = 1; }
      impact.smash(x, kind, at); return at;
    }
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
    if(own){contour24(own);root.add(own);} else {
      add(root, ball, 'paw', [0, 0, 0], [0.09, 0.078, 0.1]); for (const x of [-0.055, -0.018, 0.018, 0.055]) add(root, ball, 'paw', [x, 0.005, -0.075], [0.026, 0.04, 0.04]);
      add(root, ball, 'paw', [-side * 0.08, -0.03, -0.01], [0.03, 0.035, 0.05]); root.add(arm);
      for (let i = 0; i < 7; i++) add(arm, cyl, i % 2 ? 'fur-dark' : 'fur', [0, -0.004, 0.13 + i * 0.13], [0.066 + i * 0.006, 0.132, 0.062 + i * 0.006], [Math.PI / 2, 0, 0]);
    }
    root.scale.setScalar(1.39);camera.add(root);
    return { root, arm, side, t: -1, contact: 0.1, home: new THREE.Vector3(side * 0.337, -0.646, -1.02), shoulder: new THREE.Vector3(side * 0.791, -1.104, -0.614), aim: new THREE.Vector3() };
  });
  const forward = new THREE.Vector3(0, 0, -1), dir = new THREE.Vector3(); let turn = 1;
  // One paw after the other pushes out along the aim, for the flurry.
  function swat(point, contact) {
    camera.updateMatrixWorld(); const local = camera.worldToLocal(point.clone()), paw = (Math.abs(local.x) < 0.05 ? turn : local.x) > 0 ? paws[1] : paws[0]; turn = -paw.side;
    local.multiplyScalar(0.98 / Math.max(0.98, -local.z)); paw.aim.copy(local); paw.aim.y -= 0.09; paw.aim.x -= paw.side * 0.01; paw.t = 0; paw.contact = contact; return paw;
  }
  // The basic attack. flight: seconds until the palm reaches the point.
  let hand = 'L';
  function strike(point, flight) {
    if (third) { const side = hand = hand === 'L' ? 'R' : 'L'; body.strike(side, 0.05); moves.shoot(point, flight, () => body.palm(side)); return side; }
    moves.shoot(point, flight); return 'R';
  }
  function posePaw(p, dt) {
    let k = 0; const hold = 0.082, back = cfg.strike.recover;
    if (p.t >= 0) { p.t += dt; k = p.t < p.contact ? ease(p.t / p.contact) : p.t < p.contact + hold ? 1 : 1 - ease(clamp((p.t - p.contact - hold) / back, 0, 1)); if (p.t >= p.contact + hold + back) p.t = -1; }
    p.root.position.copy(p.home).lerp(p.aim, k); if (!calm() && k === 0) p.root.position.y += Math.sin(clock * 2.2 + p.side) * 0.004;
    dir.copy(p.root.position).sub(p.shoulder); const len = dir.length(); p.root.quaternion.setFromUnitVectors(forward, dir.normalize()); p.arm.scale.z = len / 0.98;
    const hot=p.root.children[0].impactLight;
    if(hot)hot.value=calm()?0:hot.value*Math.exp(-13*dt);
  }

  // --- effects: each skill has its own outline, not a recolour of another.
  const fx = (name, o = 0.85) => new THREE.MeshBasicMaterial({ color: color(name), transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
  const stars = []; const starMat = fx('palm-fx', 0.95);
  function burst(at, size) { const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; add(g, cone, starMat, [Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0], [0.1, i % 2 ? 0.7 : 0.45, 0.03], [0, 0, a - Math.PI / 2]); } g.position.copy(at); g.lookAt(camera.position); g.userData = { t: 0, size }; scene.add(g); stars.push(g); }
  function cast(id, band, hits = []) { if (third && id === 'beam') body.kick(); moves.cast(id, band, hits); }

  const ahead = new THREE.Vector3(), forwardOf = cam => ahead.set(0, 0, -1).applyQuaternion(cam.quaternion);
  let yaw = 0, clock = 0, trauma = 0, hitStop = 0;
  function update(dt, angle, frozen) {
    clock += dt; yaw = angle; trauma = Math.max(0, trauma - dt * 1.8);
    const shake = calm() ? 0 : trauma * trauma * 0.02;
    camera.rotation.set(pitch * RAD + Math.sin(clock * 51) * shake, -yaw + Math.sin(clock * 37) * shake * 0.6, 0); camera.updateMatrixWorld();
    if (third) { body.update(dt, here.x, here.z, yaw, calm()); shadeBody(); follow(); }
    if (stage && stage.mixer && !calm()) stage.mixer.update(dt);
    if (stage && stage.air && !calm() && !frozen) stage.air.value += dt;
    for (const [id, x] of live) {
      if (!frozen) x.age += dt; let k = x.age < 0.18 ? ease(x.age / 0.18) : 1;
      if (x.leaving >= 0) { x.leaving += dt; k = 1 - x.leaving / 0.16; if (k <= 0) { remove(id); continue; } }
      // Walking away from a crate keeps its tap area at the minimum finger size.
      if (free) { const r = grow(x.size, Math.max(1, x.g.position.distanceTo(camera.position))); for (const a of x.areas) if (a.userData.part === 'box' && r > x.k) a.scale.set(r, r, 1); }
      const bob = calm() || x.target.claimed ? 0 : Math.sin(x.age * 2.6 + id) * 0.05;
      x.g.position.copy(x.base); x.g.position.y += bob - (1 - k) * x.size * 0.5; x.g.rotation.set(0.05, -x.target.yaw * RAD + x.spin * (impact ? 0.69 : 1), calm() ? 0 : Math.sin(x.age * 1.7 + id) * 0.157); if (impact && x.target.kind === 'gold') x.g.rotation.set(-0.052, -x.target.yaw * RAD - 0.382 + (calm() ? 0 : 0.061 * Math.sin(x.age * 1.33)), 0.181 + (calm() ? 0 : 0.029 * Math.sin(x.age * 2.1))); x.g.scale.setScalar(Math.max(0.001, k * x.size));
      // Crates between the camera and the cat would hide both the cat and the aim.
      if (third) { sight.copy(x.g.position).sub(camera.position); const deep = sight.dot(forwardOf(camera)); x.g.visible = deep > back * 0.8 || sight.length() > back + 1; } else x.g.visible = true;
      if (impact) { x.shadow.scale.set(x.size * k * 1.21, x.size * k * 0.96, 1); impact.watch(x); }
    }
    moves.step(dt);
    // Hit-stop holds the picture only; round time and scoring keep running.
    const whole = dt, held = Math.min(hitStop, dt); hitStop -= held; dt -= held;
    if (impact) impact.move(dt, whole);
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i]; b.life -= dt; if (b.life <= 0) { scene.remove(b.m); bits.splice(i, 1); continue; }
      b.v.y -= 11 * dt; b.m.position.addScaledVector(b.v, dt); if (b.m.position.y < 0.05 && b.v.y < 0) { b.m.position.y = 0.05; b.v.y *= -0.35; b.v.x *= 0.6; b.v.z *= 0.6; }
      b.m.rotation.x += dt * 9; b.m.rotation.z += dt * 6; b.m.scale.copy(b.s).multiplyScalar(Math.min(1, b.life / 0.3));
    }
    for (let i = stars.length - 1; i >= 0; i--) { const g = stars[i], u = g.userData; u.t += dt; const k = u.t / 0.22; if (k >= 1) { scene.remove(g); stars.splice(i, 1); } else g.scale.setScalar(u.size * (0.4 + ease(k) * 0.9)); }
    if (third) for (const p of paws) p.root.visible = false; paws.forEach(p => posePaw(p, dt)); moves.pose();
  }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  // The nearest surface wins, so scenery in front of a crate stops the palm.
  const open = l => l && l.leaving < 0 && !l.target.claimed;
  // The crate under the crosshair, or the nearest one within `assist` pixels of it that nothing stands in front of. Height is forgiven more than direction.
  // `short`: metres missing to a crate that is farther than `range` from the player.
  function aim(x, y, assist, range = Infinity) {
    const p = nearest(x, y, assist); if (!p.id) return p;
    const at = live.get(p.id).g.position, over = Math.hypot(at.x - here.x, at.z - here.z) - range; return over > 0 ? { ...p, short: over } : p;
  }
  function nearest(x, y, assist) {
    const p = pick(x, y); if (p.id) return p; const wall = p.blocked ? p.point.distanceTo(camera.position) : Infinity; let best = null, least = assist;
    for (const l of live.values()) {
      if (!open(l) || !l.g.visible) continue; const far = l.g.position.distanceTo(camera.position); if (far > wall + 0.6 || (third && far < back)) continue;
      const s = project(l.g.position); if (!s.front) continue; const half = l.size * 0.46 * pxPerMetreAt1 / far, d = Math.hypot(Math.max(0, Math.abs(s.x - x) * W - half), Math.max(0, Math.abs(s.y - y) * H - half) * 0.6);
      if (d < least) { least = d; best = l; }
    }
    return best ? { id: best.target.id, part: 'box', point: best.g.getWorldPosition(new THREE.Vector3()) } : p;
  }
  function pick(x, y) {
    ndc.set(x * 2 - 1, 1 - y * 2); camera.updateMatrixWorld(); scene.updateMatrixWorld(); ray.setFromCamera(ndc, camera); ray.near = third ? back : 0;
    const h = ray.intersectObjects([...hitAreas.filter(o => open(live.get(o.userData.id))), ...(stage ? stage.colliders : [])], false)[0];
    if (!h) return { id: null, point: ray.ray.at(9, new THREE.Vector3()) };
    if (h.object.userData.id == null) return { id: null, blocked: true, point: h.point };
    const l = live.get(h.object.userData.id), part = h.object.userData.part;
    return { id: l.target.id, part, rayPoint: h.point, point: (part === 'rat' ? l.rat : l.g).getWorldPosition(new THREE.Vector3()) };
  }
  const project = v => { const p = v.clone().project(camera); return { x: (p.x + 1) / 2, y: (1 - p.y) / 2, front: p.z < 1 }; };
  const idle = on => { for (const p of paws) p.root.visible = !on && !third; };
  // The horizon sits above the middle, clear of the controls below.
  let detail = cfg.quality.max;
  function resize(w, h) { W = w; H = h; if (moves) moves.resize(); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, detail)); renderer.setSize(w, h, false); camera.fov = c.fov; camera.aspect = w / h; camera.setViewOffset(w, h, 0, c.lower * h, w, h); camera.updateProjectionMatrix(); pxPerMetreAt1 = h / (2 * Math.tan(c.fov * RAD / 2)); }
  const impact = cfg.impact ? await createImpact({ files: cfg.impact, canvas, scene, camera, props, live, project, drop, calm, size: () => ({ W, H, scale: pxPerMetreAt1 }) }) : null;
  // Its pictures come with the first stage, not before the menu.
  let flurry = null; const flurryIn = loadFlurry(cfg.impact || {}).then(f => { flurry = f; });
  const moves = createMoves({ flurry: (...a) => flurry && flurry(...a), cfg, canvas, scene, camera, props, paws, project, spot, calm, onJab, flash: (p, kind, size) => { if (impact) impact.flash(p, kind, size); else burst(p, size); }, size: () => ({ W, H, scale: pxPerMetreAt1 }) });
  let maskOn = false;
  return {
    character, renderLobby, loadStage, useStage, update, strike, cast, pick, aim, loadBody, setThird, get third() { return third; }, get body() { return body; }, project, hit, spawn: build, anchorPos, camera, scene, renderer, idle, resize,
    stand, render: () => { renderer.render(scene, camera); if (impact) impact.light(); moves.paint(); }, get moves() { return moves; }, get impact() { return !!impact; }, get air() { return stage && stage.air ? stage.air.value : null; },
    // One step fewer pixels in the 3D picture; the interface above it is untouched. False once at the lowest.
    coarser() { const now = Math.min(devicePixelRatio || 1, detail); if (now <= cfg.quality.min) return false; detail = Math.max(cfg.quality.min, now - cfg.quality.step); resize(W, H); return true; }, get detail() { return Math.min(devicePixelRatio || 1, detail); },
    leave(id) { const x = live.get(id); if (x) x.leaving = 0; },
    // Draws each kind of target, and every side of a stage that can be walked, once behind the loading screen, so that
    // neither the first crate nor the first turn stalls on shaders and textures.
    warm() { ['wood', 'gold'].forEach((kind, i) => { build({ id: -1 - i, kind, band: 'near', yaw: i ? 8 : -8, rider: true }); live.get(-1 - i).g.scale.setScalar(1); }); for (const turn of free ? [0, 1, 2, 3] : [0]) { camera.rotation.set(0, turn * Math.PI / 2, 0); renderer.render(scene, camera); } moves.warm(() => renderer.render(scene, camera)); remove(-1); remove(-2); },
    clear() { [...live.keys()].forEach(remove); bits.splice(0).forEach(b => scene.remove(b.m)); if (impact) impact.clear(); moves.clear(); stars.splice(0).forEach(g => scene.remove(g)); paws.forEach(p => { p.t = -1; const hot = p.root.children[0].impactLight; if (hot) hot.value = 0; }); trauma = hitStop = 0; },
    bump(kind) { trauma = Math.min(1, trauma + (kind === 'gold' ? 0.7 : 0.4)); if (!calm()) hitStop = kind === 'gold' ? 0.08 : 0.045; },
    get yaw() { return yaw / RAD; }, get stats() { return { ...renderer.info.render, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }; },
    // Landscape still of a loaded stage for the select screen, drawn from the real scene.
    snapshot(id, target) {
      const was = [W, H]; useStage(id); idle(true); renderer.setPixelRatio(1); renderer.setSize(target.width, target.height, false);
      camera.clearViewOffset(); camera.fov = 48; camera.aspect = target.width / target.height; camera.updateProjectionMatrix(); camera.rotation.set(-4 * RAD, 0, 0); renderer.render(scene, camera);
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
