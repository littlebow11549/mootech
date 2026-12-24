import { enliven } from './ratlife.js';
import { createTroupe } from './troupe.js';
import * as THREE from './vendor/three-gltf.min.js';
import { createGlow } from './glow.js';
import { locate } from './state.js';
import { edges } from './walk.js';
import { ambience, surfaces, textures31 } from './ambience.js';
import { world } from './world/world.js';
import { createImpact } from './impact.js';
import { loadFlurry } from './flurry.js';
import { createMoves } from './moves.js';
import { createOverlay } from './overlay.js';
import { createFighter } from './fighter.js';
import { polar, GEO, loadModel } from './stages.js';
const RAD = Math.PI / 180, { box } = GEO;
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

export async function createScene(canvas, cfg, { calm = () => false, still = calm, onJab = null, beat = () => null } = {}) {
  const css = getComputedStyle(document.documentElement);
  const color = name => new THREE.Color(css.getPropertyValue('--ev-3d-' + name).trim());
  const c = cfg.camera;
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
  let W = 390, H = 844; const stages = {}, props = {}; let stage = null, riders = null, mouse = null;
  // Callers asking for the same stage share one download; the latest caller gets the progress.
  const coming = {}, scenery = cfg.world ? world(cfg.world) : null;
  function loadStage(id, onProgress) {
    if (stages[id]) { (id === cfg.party.stage.id ? troupeIn : goodsIn)(); return Promise.resolve(stages[id]); } const c = coming[id] || (coming[id] = {}); c.report = onProgress || c.report;
    return c.job || (c.job = fetchStage(id, p => { if (c.report) c.report(p); }).finally(() => { delete coming[id]; }));
  }
  async function fetchStage(id, onProgress) {
    const sheets = flurryIn(), def = cfg.stages.find(s => s.id === id), pictures = def.ambience ? surfaces(id, cfg.surfaces || {}) : null, s = await loadModel(def.glb, cfg.load, onProgress);
    const items = id === cfg.party.stage.id ? troupeIn() : goodsIn(); await sheets; await Promise.race([items, new Promise(r => setTimeout(r, cfg.items ? cfg.items.wait : 0))]);
    s.root.visible = false; scene.add(s.root); s.root.updateMatrixWorld(true);
    if (s.clips && s.clips.length) { s.mixer = new THREE.AnimationMixer(s.root); s.clips.forEach(k => s.mixer.clipAction(k).play()); }
    if (def.ambience) {
      const base = textures31(s.root, await pictures); let art = null, maps = base;
      // Without its pictures the stage is still there, only plainer.
      if (scenery) try { maps = await scenery.dress(base, id); art = scenery; } catch (e) { console.warn('Meow Palm: planting and water of ' + id + ' failed to load', e); }
      s.air = ambience(s.root, id, maps, art);
    }
    // Without its light show the stage is only darker.
    if (def.lasers) try { const { createLasers } = await import('./lasers.js'); s.lasers = createLasers(s.root, camera, def.lasers); s.power = def.lasers.power; } catch (e) { console.warn('Meow Palm: the lasers failed to load', e); }
    return stages[id] = s;
  }
  // Crates, mouse and paws are in every round, so a file that did not come is asked for again until it does; START stays off meanwhile.
  await Promise.all(Object.entries(cfg.props).map(async ([k, url]) => {
    for (let wait = 2000; !props[k]; wait = Math.min(30000, wait * 2)) try { const { root } = await loadModel(url, cfg.load); if (k === 'rat') riders = enliven(root); props[k] = root; } catch (e) { console.warn('Meow Palm: ' + k + ' model failed, trying again', e); await new Promise(r => setTimeout(r, wait)); }
  }));
  // Models of the items. One that does not arrive is left out of the round and asked for again with the next stage.
  const goods = {}; let goodsJob = null;
  // An item gives off a share of its own colours, so it never sinks into the shade of a stage.
  const lightUp = (root, share) => root.traverse(o => { const m = o.material; if (!share || !m || !m.emissive || m.emissiveMap) return; m.emissiveMap = m.map; m.emissive.set(m.map ? 0xffffff : m.color).multiplyScalar(share); m.needsUpdate = true; });
  // Dancers are baked from the full-resolution masters. While they are missing, the party plays with one mouse or cat at a time.
  let troupe = null, troupeJob = null; const show = cfg.party.dancers;
  const troupeIn = () => troupeJob || (troupeJob = (async () => {
    const items = goodsIn(true), [rat, lady, ratFar, ladyFar] = await Promise.all([show.glb.rat, show.glb.lady, show.far.rat, show.far.lady].map(f => loadModel(f, cfg.load)));
    show.kinds = ['rat', 'lady'].map(id => [...cfg.items.list, ...cfg.party.extraItems].find(i => i.id === id)); for (const [i, m] of [[0, rat], [1, lady]]) lightUp(m.root, show.kinds[i].lit || 0); troupe = createTroupe({ rat, lady }, { rat: ratFar, lady: ladyFar }, show.troupe); show.ready = true; await items;
  })().catch(e => { troupeJob = null; goodsIn(); console.warn('Meow Palm: dancers failed to load', e); }));
  const goodsIn = (dancing = false) => goodsJob || (goodsJob = Promise.all((cfg.items ? [...cfg.items.list, ...(cfg.party.open ? cfg.party.extraItems : [])] : []).filter(i => !i.ready && i.glb && !(dancing && i.penalty)).map(async i => {
    try { goods[i.id] = await loadModel(i.glb, cfg.load); lightUp(goods[i.id].root, i.lit || 0); if (i.id === 'rat') mouse = enliven(goods.rat.root); i.ready = true; } catch (e) { console.warn('Meow Palm: item ' + i.id + ' failed to load', e); }
  })).finally(() => { goodsJob = null; }));
  // Gives back the memory of every other stage; coming back to one reads it again from the browser's cache.
  function keepOnly(id) {
    for (const k in stages) {
      if (k === id) continue; const { root, mixer } = stages[k]; delete stages[k]; scene.remove(root); if (mixer) mixer.stopAllAction();
      root.traverse(o => { if (o.geometry && o.geometry !== GEO.box) o.geometry.dispose(); for (const m of [].concat(o.material || [])) { if (m.map) m.map.dispose(); if (m.emissiveMap) m.emissiveMap.dispose(); m.dispose(); } });
    }
  }
  function useStage(id) {
    stage = stages[id]; stand(0, 0); for (const k in stages) stages[k].root.visible = k === id;
    scene.background = color(id + '-sky'); scene.fog.color.copy(scene.background);
    hemi.color.copy(color(id + '-sky')); hemi.groundColor.copy(color(id + '-ground')); sun.color.copy(color(id + '-sun'));
    hemi.visible = sun.visible = !stage.lights;
  }

  // Third person: the cat stands where the player is and the camera follows behind it. `back` is the room it has there.
  let from = cfg.views.third, third = false, body = null, bodyJob = null, back = 0, room = null; const here = new THREE.Vector3(), sight = new THREE.Vector3(), lookBack = new THREE.Raycaster();
  function loadBody(onProgress) { return bodyJob || (bodyJob = createFighter(cfg, onProgress).then(b => { body = b; b.root.visible = false; scene.add(b.root); return b; }, e => { bodyJob = null; throw e; })); }
  // area: the walk area of the stage; the camera stays inside its edges.
  function setThird(on, area, mode = 'third') { from = cfg.views[mode] || cfg.views.third; room = area ? edges(area.crates) : null; third = !!(on && body); if (body) { body.root.visible = third; body.place(here.x, here.z, yaw); } for (const p of paws) p.root.visible = !third; moves.body = third ? body : null; if (third) body.floor(stage.root); }
  function follow() {
    const v = from; sight.set(0, 0, 1).applyQuaternion(camera.quaternion); back = v.back; const eye = here.y;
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
  function stand(x, z, tilt = null) { here.set(x, third ? from.height : c.height, z); camera.position.copy(here); free = tilt != null; pitch = free ? tilt : c.pitch; }

  // --- targets
  const live = new Map(), hitAreas = [];
  const invisible = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const anchorPos = (band, yaw) => new THREE.Vector3(...polar(yaw, cfg.bands[band].r, cfg.bands[band].y));
  const spot = x => { locate(x, cfg); return new THREE.Vector3(x.x, x.item ? x.item.y : x.y ?? cfg.bands[x.band].y, x.z); };
  let pxPerMetreAt1 = 660;
  const grow = (size, r) => Math.max(1.12, cfg.minHitPx / (size * pxPerMetreAt1 / r));
  function area(x, parent, part, p, s) { const m = new THREE.Mesh(box, invisible); m.position.set(...p); m.scale.set(...s); parent.add(m); m.userData = { id: x.target.id, part }; hitAreas.push(m); x.areas.push(m); }
  // The lighter crate shares the materials of the full one.
  const matched = new Set();
  function distant(kind) {
    const model = props[kind + 'Far']; if (matched.has(kind)) return model; matched.add(kind); const own = {};
    props[kind].traverse(o => { if (o.isMesh) own[o.material.name] = o.material; }); model.traverse(o => { if (o.isMesh && own[o.material.name]) o.material = own[o.material.name]; }); return model;
  }
  // An item keeps the size it was modelled in: its own scale undoes that of the group. A character stands on its feet, a thing floats around its middle.
  function buildItem(target) {
    const item = target.item, { root, clips } = goods[item.id], g = new THREE.Group(), x = { g, target, item, size: item.size, base: spot(target), areas: [], age: 0, leaving: -1, spin: 0, near: new THREE.Group() };
    // Only one item is on stage at a time, so its model needs no copy.
    root.scale.setScalar((item.scale || 1) / item.size); root.position.y = item.penalty ? -item.y / item.size : 0; x.near.add(root); x.far = x.near; g.add(x.near);
    x.k = item.penalty ? Infinity : grow(item.size, cfg.bands[target.band].r); area(x, g, 'box', [0, 0, 0], item.penalty ? [item.wide, 1, item.wide] : [x.k, x.k, 1]);
    if (clips && clips.length && item.clips) { x.mixer = new THREE.AnimationMixer(root); x.play = (name, once) => { const c = clips.find(c => c.name === name); if (!c) return; const a = x.mixer.clipAction(c); x.mixer.stopAllAction(); if (once) { a.setLoop(THREE.LoopRepeat, 1); a.clampWhenFinished = true; } a.reset().play(); }; x.play(item.clips.idle); x.mixer.update(0); }
    if (impact) { x.shadow = impact.shade(x.base); x.shadow.position.y = stage === stages.gym ? 0.098 : 0.056; } g.position.copy(x.base); g.scale.setScalar(0.001); scene.add(g); live.set(target.id, x);
  }
  function buildDancer(target) {
    const { item } = target, g = new THREE.Group(), floor = new THREE.Vector3(target.x, 0, target.z), x = { g, target, item, dancer: true, size: 1, base: floor, areas: [], age: 0, leaving: -1, spin: 0, near: troupe.make(item.id, Math.hypot(target.x - camera.position.x, target.z - camera.position.z) > show.far.from, target.id) }, tall = item.id === 'rat' ? 1 : item.size;
    x.near.scale.setScalar(item.scale || 1); x.far = x.near; g.add(x.near); x.k = Infinity; area(x, g, 'box', [0, tall / 2, 0], [item.wide, tall, item.wide]); if (impact) { x.shadow = impact.shade(x.base); x.shadow.position.y = 0.056; }
    g.position.copy(floor); g.scale.setScalar(0.001); scene.add(g); live.set(target.id, x);
  }
  function build(target) {
    if (target.dancer) return buildDancer(target); if (target.item) return buildItem(target); if (target.kind === 'dot') return buildDot(target);
    const b = cfg.bands[target.band], g = new THREE.Group(), x = { g, target, size: b.size, base: spot(target), areas: [], age: 0, leaving: -1, spin: (target.id % 2 ? 1 : -1) * 0.3 };
    x.near = props[target.kind].clone(true); x.far = distant(target.kind).clone(true); x.far.visible = false; g.add(x.near, x.far); const k = grow(b.size, b.r); area(x, g, 'box', [0, 0, 0], [k, k, 1]); x.k = k;
    if (target.rider) { x.rat = new THREE.Group(); x.rat.add(props.rat.clone(true)); x.rat.position.y = 0.5; g.add(x.rat); area(x, x.rat, 'rat', [0, 0.22, 0], [0.56 * Math.max(1, k * 0.9), 0.5, 0.4]); }
    if (impact) { x.shadow = impact.shade(x.base); x.shadow.position.y = stage === stages.gym ? 0.098 : 0.056; x.shadow.position.x -= 0.14 * x.base.y; x.shadow.position.z += 0.09 * x.base.y; } g.position.copy(x.base); g.scale.setScalar(0.001); scene.add(g); live.set(target.id, x);
  }
  // A dot always faces the player; all of them share one shape and one material. Its picture comes with the party art.
  let dots = null; if (cfg.party.open) import('./dots.js').then(m => m.createDots(scene, camera, props, cfg.party.dots.art)).then(d => { dots = d; }, e => console.warn('Meow Palm: dots failed', e));
  function buildDot(target) {
    const size = target.size || cfg.party.dots.size, g = new THREE.Group(), x = { g, target, dot: true, size, base: spot(target), areas: [], age: 0, leaving: -1, spin: 0, near: new THREE.Group() }; x.far = x.near; if (dots) x.near.add(dots.make(target.big)); g.add(x.near);
    x.k = grow(size, cfg.bands[target.band].r); area(x, g, 'box', [0, 0, 0], [x.k, x.k, 0.2]); g.position.copy(x.base); g.scale.setScalar(0.001); scene.add(g); live.set(target.id, x);
  }
  const drop = (x, list) => list.forEach(a => { hitAreas.splice(hitAreas.indexOf(a), 1); x.areas.splice(x.areas.indexOf(a), 1); });
  function remove(id) { const x = live.get(id); if (x) { scene.remove(x.g); if (x.shadow) scene.remove(x.shadow); drop(x, x.areas.slice()); live.delete(id); } }
  function flee(x) { if (impact) return impact.flee(x); drop(x, x.areas.filter(a => a.userData.part === 'rat')); x.g.remove(x.rat); x.rat = null; }
  const glow = cfg.items ? createGlow(scene, camera) : null;
  // One item is out at a time, so one light is enough.
  function shine(dt) {
    let lit = null; for (const x of live.values()) if (x.item && !x.dancer && x.g.visible) lit = x; if (!lit) return glow.hide();
    const { item } = lit, k = lit.leaving >= 0 ? Math.max(0, 1 - lit.leaving / 0.34) : ease(Math.min(1, lit.age / 0.35)); center.copy(lit.g.position); center.y += item.glowUp || 0;
    glow.show(center, item.glow, item.glowSize, k, calm() ? 0 : dt);
  }
  const center = new THREE.Vector3();
  function hit(target, kind) {
    const x = live.get(target.id); if (!x) return null;
    if (x.item) {
      const p = x.g.position.clone(); drop(x, x.areas.slice()); if (impact) impact.flash(p, x.item.penalty ? 'wood' : 'gold', 0.6);
      if (x.dancer) p.y += 0.6; if (x.item.penalty) { x.hurt = x.item.hurt; if (x.play) x.play(x.item.clips.hit, true); } else { x.leaving = 0; x.taken = true; } return p;
    }
    if (x.dot) { const p = x.g.position.clone(); remove(target.id); if (dots) dots.burst(p, x.size, calm(), target.big); return p; }
    if (kind === 'rat') { const p = x.rat.getWorldPosition(new THREE.Vector3()); flee(x); return p; }
    const at = x.g.position.clone(); if (x.rat) flee(x); remove(target.id);
    if (moves.split(x, kind, at)) return at;
    if (impact) {
      // The paw that hits is lit by what it broke.
      if (!calm()) for (const p of paws) { const light = p.root.children[0].impactLight; if (light && p.t >= 0 && Math.abs(p.t - p.contact) < 0.086) light.value = 1; }
      impact.smash(x, kind, at);
    }
    return at;
  }

  // --- paws. The model points along -Z with the forearm behind it, so the player sees the back of the paw.
  const paws = [-1, 1].map(side => {
    const root = new THREE.Group(), own = props[side < 0 ? 'pawL' : 'pawR']; contour24(own); root.add(own);
    root.scale.setScalar(1.39);camera.add(root);
    return { root, side, t: -1, contact: 0.1, home: new THREE.Vector3(side * 0.337, -0.646, -1.02), shoulder: new THREE.Vector3(side * 0.791, -1.104, -0.614), aim: new THREE.Vector3() };
  });
  // Swaps in the lighter paws, once, when the picture has turned out to be slow.
  let lightened = false;
  async function lighten() {
    if (lightened) return; lightened = true;
    try { const list = await Promise.all([cfg.lite.pawL, cfg.lite.pawR].map(url => loadModel(url, cfg.load))); list.forEach(({ root }, i) => { contour24(root); const old = paws[i].root.children[0]; paws[i].root.remove(old); paws[i].root.add(root); }); }
    catch (e) { lightened = false; console.warn('Meow Palm: lighter paws failed to load', e); }
  }
  const forward = new THREE.Vector3(0, 0, -1), dir = new THREE.Vector3();
  // A paw pushes out towards the aim and stops short of it, so the crosshair and the palm of light stay in the open.
  function swat(point, contact, paw) {
    camera.updateMatrixWorld(); const local = camera.worldToLocal(point.clone());
    local.multiplyScalar(0.98 / Math.max(0.98, -local.z)); paw.aim.copy(local); paw.aim.lerp(paw.home, 0.5); paw.aim.z = -1.16; paw.t = 0; paw.contact = contact; return paw;
  }
  // The basic attack, one hand after the other. flight: seconds until the palm reaches the point.
  let hand = 'L';
  function strike(point, flight) {
    const side = hand = hand === 'L' ? 'R' : 'L';
    if (third) { body.strike(side, 0.05); moves.shoot(point, flight, () => body.palm(side)); return side; }
    const paw = paws[side === 'L' ? 0 : 1]; if (!calm()) swat(point, 0.05, paw); moves.shoot(point, flight, () => paw.root.getWorldPosition(new THREE.Vector3())); return side;
  }
  // 0 empty, 1 full: in a little faster than out.
  const breath = time => { const u = ((time / cfg.breath.seconds) % 1 + 1) % 1, i = cfg.breath.inhale; return 0.5 - 0.5 * Math.cos(Math.PI * (u < i ? u / i : 1 + (u - i) / (1 - i))); };
  function posePaw(p, dt) {
    let k = 0; const hold = 0.082, back = cfg.strike.recover;
    if (p.t >= 0) { p.t += dt; k = p.t < p.contact ? ease(p.t / p.contact) : p.t < p.contact + hold ? 1 : 1 - ease(clamp((p.t - p.contact - hold) / back, 0, 1)); if (p.t >= p.contact + hold + back) p.t = -1; }
    // The breath fades out as the paw leaves for a strike and is back by the time it rests, so neither end jumps.
    const b = calm() ? 0 : (breath(clock - (p.side > 0 ? 0.09 : 0)) - 0.35) * (1 - k), rest = cfg.breath;
    p.root.position.copy(p.home).lerp(p.aim, k); p.root.position.x += p.side * rest.out * b; p.root.position.y += rest.rise * b; p.root.position.z -= rest.reach * b;
    dir.copy(p.root.position).sub(p.shoulder); p.root.quaternion.setFromUnitVectors(forward, dir.normalize()); if (b) p.root.rotateX(rest.tilt * b);
    const hot=p.root.children[0].impactLight;
    if(hot)hot.value=calm()?0:hot.value*Math.exp(-13*dt);
  }

  function cast(id, band, hits = [], seconds = 0) { if (third && id === 'beam') body.kick(); moves.cast(id, band, hits, seconds); }

  const ahead = new THREE.Vector3(), forwardOf = cam => ahead.set(0, 0, -1).applyQuaternion(cam.quaternion);
  let yaw = 0, clock = 0, trauma = 0, hitStop = 0;
  // Things turn on the spot and rise when taken; a character stands still, facing the player.
  // In time with the others: a slide from side to side, a turn of its own now and then, and a shiver when struck.
  const beatNow = () => (beat() ?? clock) * show.bpm / 60; let danced = -1;
  function groove(x, dt) {
    const b = beatNow(), way = x.target.id % 2 ? 1 : -1, facing = Math.atan2(camera.position.x - x.base.x, camera.position.z - x.base.z), bar = (b / 16 + x.target.id * 0.29) % 1, round = bar < 0.125 ? ease(bar / 0.125) * Math.PI * 2 : 0;
    if (x.hurt > 0 && (x.hurt -= dt) <= 0) x.leaving = 0; const still = calm();
    x.g.position.copy(x.base); x.g.rotation.set(0, facing + (still ? 0 : way * round), 0); if (still) return; const s = Math.sin(b * Math.PI / 2 + x.target.id) * show.slide; x.g.position.x += Math.cos(facing) * s; x.g.position.z -= Math.sin(facing) * s; x.g.position.y = Math.abs(Math.sin(b * Math.PI)) * (x.item.id === 'rat' ? 0.1 : 0.035);
    if (x.hurt > 0) x.g.position.x += Math.sin(x.age * 70) * 0.05; if (x.shadow) { x.shadow.position.x = x.g.position.x; x.shadow.position.z = x.g.position.z; }
    if (danced !== b) { danced = b; troupe.dance(b); }
  }
  function turnItem(x, dt, k) {
    const facing = Math.atan2(camera.position.x - x.g.position.x, camera.position.z - x.g.position.z);
    if (x.item.penalty) { x.g.position.y = x.base.y - (1 - k) * x.size * 0.5; if (x.hurt > 0 && (x.hurt -= dt) <= 0) x.leaving = 0; }
    else if (x.taken) x.g.position.y = x.base.y + x.leaving * 2.4;
    x.g.rotation.set(0, facing + (calm() || x.item.penalty ? 0 : x.taken ? x.leaving * 18 : Math.sin(x.age * 2.2) * 0.62), 0); if (x.mixer && !calm()) x.mixer.update(dt);
    if (mouse && x.item.id === 'rat') mouse.step(calm() ? 0 : dt, [x.g], x.hurt > 0 || x.leaving >= 0);
  }
  function update(dt, angle, frozen) {
    clock += dt; yaw = angle; trauma = Math.max(0, trauma - dt * 1.8);
    const shake = calm() ? 0 : trauma * trauma * 0.02;
    camera.rotation.set(pitch * RAD + Math.sin(clock * 51) * shake, -yaw + Math.sin(clock * 37) * shake * 0.6, 0); camera.updateMatrixWorld();
    if (third) { body.update(dt, here.x, here.z, yaw, calm()); follow(); }
    if (stage && stage.mixer && !still()) stage.mixer.update(dt);
    if (stage && stage.air && stage.air.lod) stage.air.lod(camera.position);
    if (stage && stage.air && !still() && !frozen) stage.air.value += dt;
    if (stage && stage.lasers) { const t = beat() ?? clock; stage.lasers.update(t, { reducedMotion: calm(), intensity: stage.power.find(p => t < p[0])[1] }); }
    for (const [id, x] of live) {
      if (!frozen || x.target.claimed) x.age += dt; let k = x.age < 0.18 ? ease(x.age / 0.18) : 1;
      if (x.leaving >= 0) { x.leaving += dt; k = 1 - x.leaving / (x.taken ? 0.34 : 0.16); if (k <= 0) { remove(id); continue; } }
      // Walking away from a crate keeps its tap area at the minimum finger size.
      if (free) { const r = grow(x.size, Math.max(1, x.g.position.distanceTo(camera.position))); for (const a of x.areas) if (a.userData.part === 'box' && r > x.k) a.scale.set(r, r, 1); }
      // Switches a little later coming back, so a crate at the edge does not flicker between the two.
      const away = x.far !== x.near && x.g.position.distanceTo(camera.position) > cfg.quality.far - (x.far.visible ? 0.4 : 0); x.far.visible = away; x.near.visible = !away;
      const bob = calm() || x.target.claimed ? 0 : Math.sin(x.age * 2.6 + id) * 0.05;
      x.g.position.copy(x.base); x.g.position.y += bob - (1 - k) * x.size * 0.5; if (x.dot) x.g.quaternion.copy(camera.quaternion); else x.g.rotation.set(0.05, -x.target.yaw * RAD + x.spin * (impact ? 0.69 : 1), calm() ? 0 : Math.sin(x.age * 1.7 + id) * 0.157); if (x.dancer) groove(x, frozen ? 0 : dt); else if (x.item) turnItem(x, dt, k); else if (x.dot) { x.g.position.copy(x.base); if (dots && !calm()) dots.fidget(x.near, x.age, id); } else if (impact && x.target.kind === 'gold') x.g.rotation.set(-0.052, -x.target.yaw * RAD - 0.382 + (calm() ? 0 : 0.061 * Math.sin(x.age * 1.33)), 0.181 + (calm() ? 0 : 0.029 * Math.sin(x.age * 2.1))); x.g.scale.setScalar(Math.max(0.001, k * x.size));
      // Crates between the camera and the cat would hide both the cat and the aim.
      if (third) { sight.copy(x.g.position).sub(camera.position); const deep = sight.dot(forwardOf(camera)); x.g.visible = deep > back * 0.8 || sight.length() > back + 1; } else x.g.visible = true;
      if (impact) { if (!x.item && !x.dot) impact.watch(x); if (x.shadow && x.dancer) x.shadow.scale.set(k * 1.1, k * 0.8, 1); else if (x.shadow) x.shadow.scale.set(x.size * k * 1.21, x.size * k * 0.96, 1); }
    }
    if (glow) shine(frozen ? 0 : dt); if (dots) dots.step(dt);
    if (riders && !calm() && !frozen) riders.step(dt, [...live.values()].map(x => x.rat));
    moves.step(dt);
    // Hit-stop holds the picture only; round time and scoring keep running.
    const whole = dt, held = Math.min(hitStop, dt); hitStop -= held; dt -= held;
    if (impact) impact.move(dt, whole);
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
      if (!open(l) || !l.g.visible || (l.item && l.item.penalty)) continue; const far = l.g.position.distanceTo(camera.position); if (far > wall + 0.6 || (third && far < back)) continue;
      const s = project(l.g.position); if (!s.front) continue; const half = l.size * 0.46 * pxPerMetreAt1 / far, d = Math.hypot(Math.max(0, Math.abs(s.x - x) * W - half), Math.max(0, Math.abs(s.y - y) * H - half) * 0.6);
      if (d < least) { least = d; best = l; }
    }
    if (!best) return p; const point = best.g.getWorldPosition(new THREE.Vector3());
    // The palm still goes to the crosshair itself, as deep as the crate it reaches.
    return { id: best.target.id, part: 'box', point, rayPoint: ray.ray.at(point.distanceTo(ray.ray.origin), new THREE.Vector3()) };
  }
  function pick(x, y) {
    ndc.set(x * 2 - 1, 1 - y * 2); camera.updateMatrixWorld(); scene.updateMatrixWorld(); ray.setFromCamera(ndc, camera); ray.near = third ? back : 0;
    const h = ray.intersectObjects([...hitAreas.filter(o => open(live.get(o.userData.id))), ...(stage ? stage.colliders : [])], false)[0];
    // The floor is no collider, so a shot at it ends where the line of sight meets it; one at the sky ends far off.
    if (!h) { const { origin: o, direction: d } = ray.ray, reach = d.y < 0 ? Math.min(40, -o.y / d.y) : 40; return { id: null, point: ray.ray.at(reach, new THREE.Vector3()) }; }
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
  let flurry = null, meteor = null, flurryJob = null; const picture = async src => { if (!src) return null; const i = new Image(); i.src = src; try { await i.decode(); return i; } catch (e) { console.warn('Picture unavailable', src); return null; } }; const flurryIn = () => flurryJob || (flurryJob = Promise.all([loadFlurry(cfg.impact || {}).then(f => { flurry = f; }), picture(cfg.impact && cfg.impact.meteor).then(i => { meteor = i; })]));
  const moves = createMoves({ flurry: (...a) => flurry && flurry(...a), meteor: () => meteor, cfg, canvas, scene, camera, props, paws, project, spot, calm, onJab, flash: (p, kind, size) => { if (impact) impact.flash(p, kind, size); }, size: () => ({ W, H, scale: pxPerMetreAt1 }) });
  let maskOn = false;
  const overlay = createOverlay({ renderer, scene, camera, props, canvases: [impact && impact.layer, moves.layer], palms: moves.palms });
  return {
    loadStage, useStage, keepOnly, update, strike, cast, pick, aim, loadBody, setThird, get third() { return third; }, get body() { return body; }, project, where: id => project(live.get(id).g.getWorldPosition(new THREE.Vector3())), hit, spawn: build, anchorPos, camera, scene, renderer, idle, resize,
    stand, render: () => { scene.updateMatrixWorld(); if (impact) impact.light(); moves.paint(); if (overlay) overlay(third ? body.root : null); else renderer.render(scene, camera); }, get moves() { return moves; }, get impact() { return !!impact; }, get air() { return stage && stage.air ? stage.air.value : null; },
    // One step fewer pixels in the 3D picture; the interface above it is untouched. False once at the lowest.
    coarser(steps = 1) { lighten(); const now = Math.min(devicePixelRatio || 1, detail); if (now <= cfg.quality.min) return false; detail = Math.max(cfg.quality.min, now - steps * cfg.quality.step); resize(W, H); return true; }, get detail() { return Math.min(devicePixelRatio || 1, detail); },
    leave(id) { const x = live.get(id); if (x) x.leaving = 0; },
    // Draws each kind of target, and every side of a stage that can be walked, once behind the loading screen, so that
    // neither the first crate nor the first turn stalls on shaders and textures.
    lighten, get light() { return lightened; },
    warm() { const things = Object.values(goods).map(o => o.root).filter(o => !o.parent); if (glow) glow.show(new THREE.Vector3(camera.position.x, 1.6, camera.position.z - 5), 0xffffff, 1, 1, 0); things.forEach((o, i) => { o.scale.setScalar(1); o.position.set(camera.position.x + i - 1, 1.6, camera.position.z - 5); scene.add(o); }); ['wood', 'gold'].forEach((kind, i) => { build({ id: -1 - i, kind, band: 'near', yaw: i ? 8 : -8, rider: true }); const x = live.get(-1 - i); x.g.scale.setScalar(1); x.far.visible = true; }); for (const turn of free ? [0, 1, 2, 3] : [0]) { camera.rotation.set(0, turn * Math.PI / 2, 0); renderer.render(scene, camera); } moves.warm(() => renderer.render(scene, camera)); remove(-1); remove(-2); things.forEach(o => { scene.remove(o); o.position.set(0, 0, 0); }); if (glow) glow.hide(); },
    clear() { [...live.keys()].forEach(remove); if (impact) impact.clear(); moves.clear(); paws.forEach(p => { p.t = -1; const hot = p.root.children[0].impactLight; if (hot) hot.value = 0; }); trauma = hitStop = 0; },
    bump(kind) { trauma = Math.min(1, trauma + (kind === 'rat' ? 1 : kind === 'gold' ? 0.7 : 0.4)); if (!calm()) hitStop = kind === 'wood' ? 0.045 : 0.08; },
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
