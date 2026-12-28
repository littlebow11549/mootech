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

  // Decorative, solid game-stage prop. It has no gameplay, aiming or firing behavior.
  // Keep the existing model and animation data; retarget the right arm only for a held pose.
  const bone = name => guard.getObjectByName('mixamorig' + name) || guard.getObjectByName('mixamorig:' + name);
  const upper = bone('RightArm'), lower = bone('RightForeArm'), hand = bone('RightHand'), chest = bone('Spine2');
  const oldLayout = new URLSearchParams(location.search).get('host') === 'guard-old';
  host.classList.toggle('guard-old', oldLayout);
  const useProp = !oldLayout && upper && lower && hand && chest;
  const leftUpper = bone('LeftArm'), leftLower = bone('LeftForeArm'), leftHand = bone('LeftHand');
  let prop, chestNeutral, handNeutral, leftNeutral, gripNeutral;
  const V = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
  const Q = () => new THREE.Quaternion();
  function solidOutline(points, material, depth = .039) {
    // Build the decorative extruded silhouette using the existing trimmed renderer's geometry class.
    const geo = new THREE.BoxGeometry(1,1,1), Attr=geo.attributes.position.constructor;
    const n=points.length, pos=[], idx=[], ring=points.map((_,i)=>i);
    const area=points.reduce((a,p,i)=>a+p[0]*points[(i+1)%n][1]-p[1]*points[(i+1)%n][0],0);
    if (area<0) ring.reverse();
    const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    const faces=[];
    for(let k=0;ring.length>3&&k<n*n;k++) {
      const i=k%ring.length,a=ring[(i+ring.length-1)%ring.length],b=ring[i],c=ring[(i+1)%ring.length];
      if(cross(points[a],points[b],points[c])<=0)continue;
      if(ring.some(j=>j!==a&&j!==b&&j!==c&&cross(points[a],points[b],points[j])>=0&&cross(points[b],points[c],points[j])>=0&&cross(points[c],points[a],points[j])>=0))continue;
      faces.push([a,b,c]);ring.splice(i,1);k=-1;
    }
    if(ring.length===3)faces.push(ring.slice());
    for(const z of [-depth/2,depth/2])for(const [x,y] of points)pos.push(x,y,z);
    for(const [a,b,c] of faces)idx.push(c,b,a,a+n,b+n,c+n);
    for(let i=0;i<n;i++){let j=(i+1)%n;if(area>0)idx.push(i,j,j+n,i,j+n,i+n);else idx.push(i,j+n,j,i,i+n,j+n);}
    geo.clearGroups();geo.deleteAttribute('uv');geo.deleteAttribute('normal');geo.setAttribute('position',new Attr(pos,3));geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();
    return new THREE.Mesh(geo,material);
  }
  if (useProp) {
    prop = new THREE.Group(); prop.name = 'GuardStageAccessory';
    const satin = new THREE.MeshStandardMaterial({color:0x30353a,metalness:.42,roughness:.48});
    const edge = new THREE.MeshStandardMaterial({color:0x4e555b,metalness:.32,roughness:.55});
    const matte = new THREE.MeshStandardMaterial({color:0x25282b,metalness:.12,roughness:.72});
    // A stylised silhouette based on the approved character costume artwork, not a mechanical model.
    prop.add(solidOutline([[-.33,.067],[-.24,.067],[-.17,.032],[-.13,.046],[.10,.05],[.15,.027],[.29,.027],[.32,.016],[.43,.016],[.43,-.017],[.32,-.017],[.29,-.030],[.15,-.035],[.08,-.038],[.045,-.062],[.028,-.101],[-.045,-.105],[-.065,-.042],[-.15,-.035],[-.25,-.075],[-.33,-.07]],satin));
    const trim = solidOutline([[-.15,.035],[.09,.038],[.125,.016],[.09,-.016],[-.13,-.018]],edge,.009);trim.position.z=.022;prop.add(trim);
    const inset = solidOutline([[-.105,.016],[.08,.02],[.095,.008],[.067,-.004],[-.10,-.004]],matte,.008);inset.position.z=.029;prop.add(inset);
    const accent=solidOutline([[.15,.016],[.27,.016],[.28,.002],[.15,.002]],edge,.006);accent.position.z=.024;prop.add(accent);
    const end = solidOutline([[-.31,.056],[-.245,.056],[-.19,.027],[-.24,-.041],[-.31,-.054]],matte,.009);end.position.z=.024;prop.add(end);
    scene.add(prop);
  }
  function worldRotation(node, worldQ) {
    node.quaternion.copy(node.parent.getWorldQuaternion(Q()).invert().multiply(worldQ));
    node.updateMatrixWorld(true);
  }
  function directBone(node, child, target) {
    const origin=node.getWorldPosition(V()), old=child.getWorldPosition(V()).sub(origin).normalize();
    const desired=target.clone().sub(origin).normalize();
    worldRotation(node,Q().setFromUnitVectors(old,desired).multiply(node.getWorldQuaternion(Q())));
  }
  function heldPose() {
    if (!useProp) return;
    guard.updateMatrixWorld(true);
    const rootQ=guard.getWorldQuaternion(Q()), chestQ=chest.getWorldQuaternion(Q());
        if (!chestNeutral) {
      chestNeutral=chestQ.clone(); handNeutral=hand.getWorldQuaternion(Q()); leftNeutral=leftHand?.getWorldQuaternion(Q());
      gripNeutral=[]; hand.traverse(node=>{if(node.isBone&&node!==hand)gripNeutral.push([node,node.quaternion.clone()]);});
    }
    // Save the animated right-arm gesture before retargeting. The right hand keeps holding the prop.
    const priorUpper=lower.getWorldPosition(V()).sub(upper.getWorldPosition(V())).normalize().applyQuaternion(rootQ.clone().invert());
    const priorLower=hand.getWorldPosition(V()).sub(lower.getWorldPosition(V())).normalize().applyQuaternion(rootQ.clone().invert());
    const delta=chestQ.clone().multiply(chestNeutral.clone().invert());
    const orientation=delta.clone().multiply(rootQ);
    const pivot=chest.getWorldPosition(V());
    const shoulder=upper.getWorldPosition(V());
    const target=pivot.clone().add(V(-.13,-.09,.205).applyQuaternion(orientation));
    // Standard two-bone pose for the decorative prop hand; left arm retains the original gestures.
    const a=shoulder.distanceTo(lower.getWorldPosition(V())), b=lower.getWorldPosition(V()).distanceTo(hand.getWorldPosition(V()));
    const axis=target.clone().sub(shoulder), d=Math.min(axis.length(),a+b-.001);axis.normalize();
    target.copy(shoulder).addScaledVector(axis,d);
    const along=(a*a-b*b+d*d)/(2*d), height=Math.sqrt(Math.max(0,a*a-along*along));
    const bend=V(-.85,-.6,-.05).applyQuaternion(orientation);bend.addScaledVector(axis,-bend.dot(axis)).normalize();
    const elbow=shoulder.clone().addScaledVector(axis,along).addScaledVector(bend,height);
    directBone(upper,lower,elbow);directBone(lower,hand,target);
    const want=V(.93,-.30,.12).applyQuaternion(orientation).normalize();
    const hq=delta.clone().multiply(handNeutral), from=V(0,1,0).applyQuaternion(hq);
    worldRotation(hand,Q().setFromUnitVectors(from,want).multiply(hq));
    for(const [node,rotation] of gripNeutral) node.quaternion.copy(rotation);
    hand.updateMatrixWorld(true);
    // Pose the palm over the painted prop face so it visibly holds rather than floats.
    const palm=hand.getWorldPosition(V()).addScaledVector(want,.092);
    prop.position.copy(palm).add(V(.004,.018,-.025).applyQuaternion(orientation));
    prop.quaternion.copy(orientation).multiply(Q().setFromAxisAngle(V(0,0,1),-.67));
    // The original wave and salute are now performed with the free hand.
    // Point becomes an open-handed presentation toward the wheel, not a prop movement.
    if (leftUpper && leftLower && leftHand && ['wave','salute','point'].includes(canvas.dataset.motion)) {
      const isPoint=canvas.dataset.motion==='point';
      const gesture=Math.max(0,Math.min(1,(Math.abs(priorUpper.x)-.38)/.45));
      let d1=V(-priorUpper.x,priorUpper.y,priorUpper.z),d2=V(-priorLower.x,priorLower.y,priorLower.z);
      if(isPoint){ d1.lerp(V(.32,-.30,.72).normalize(),gesture); d2.lerp(V(-.82,.55,.14).normalize(),gesture); }
      d1.applyQuaternion(rootQ).normalize();d2.applyQuaternion(rootQ).normalize();
      const fromL=leftUpper.getWorldPosition(V());directBone(leftUpper,leftLower,fromL.add(d1));
      directBone(leftLower,leftHand,leftLower.getWorldPosition(V()).add(d2));
    }
    // In calm and anticipation clips, the free palm supports the stage accessory.
    // Gesture clips keep their original left-arm performance.
    if (leftUpper && leftLower && leftHand && leftNeutral && ['idle','idle_look','anticipate','sad'].includes(canvas.dataset.motion)) {
      const grip=V(.22,0,.02).applyQuaternion(prop.quaternion).add(prop.position);
      const shoulderL=leftUpper.getWorldPosition(V());
      const facing=V(-.55,-.72,.10).applyQuaternion(orientation).normalize();
      const targetL=grip.clone().addScaledVector(facing,-.075);
      const aL=shoulderL.distanceTo(leftLower.getWorldPosition(V())), bL=leftLower.getWorldPosition(V()).distanceTo(leftHand.getWorldPosition(V()));
      const axisL=targetL.clone().sub(shoulderL), dL=Math.min(axisL.length(),aL+bL-.001);axisL.normalize();
      targetL.copy(shoulderL).addScaledVector(axisL,dL);
      const alongL=(aL*aL-bL*bL+dL*dL)/(2*dL), heightL=Math.sqrt(Math.max(0,aL*aL-alongL*alongL));
      const bendL=V(.8,-.65,-.05).applyQuaternion(orientation);bendL.addScaledVector(axisL,-bendL.dot(axisL)).normalize();
      directBone(leftUpper,leftLower,shoulderL.clone().addScaledVector(axisL,alongL).addScaledVector(bendL,heightL));
      directBone(leftLower,leftHand,targetL);
      const lq=delta.clone().multiply(leftNeutral), ly=V(0,1,0).applyQuaternion(lq);
      worldRotation(leftHand,Q().setFromUnitVectors(ly,facing).multiply(lq));
    }
    canvas.dataset.accessory='held';
  }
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
    heldPose();
    renderer.render(scene, camera);
  }

  canvas.addEventListener('webglcontextlost', function () { canvas.remove(); host.classList.remove('has-guard'); delete window.EventHost; });
  host.appendChild(canvas);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }).observe(canvas);
  resize();
  play('idle');
  mixer.update(0);
  heldPose();
  renderer.render(scene, camera);
  host.classList.add('has-guard');
  window.EventHost = { react };
  if (document.getElementById('loading').hidden) react('idle');
  requestAnimationFrame(frame);
}
