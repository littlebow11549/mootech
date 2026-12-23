// Optional SRC035 character director. Same state, timing and scoring as the existing game.
import * as T from '../../../assets/js/vendor/three-gltf.min.js';
export const url = new URL('Miao_V10.glb', import.meta.url).href;
const sat = t => Math.min(1, Math.max(0, t));
const smooth = t => sat(t) ** 2 * (3 - 2 * sat(t));
const ease = (t, rate) => 1 - Math.exp(-rate * t);

// Keep highlights attached to the rest-space fur, even during spine twists.
// Soften the normal map on the face. Keep the baked stripes and iris pigment.
export function coat(model) {
  model.traverse(o => {
    if (!o.isMesh) return;
    o.frustumCulled = false;
    // Keep the cavity in shadow, even under the blue backlight in the gym.
    if (['mouth_cavity','Palate'].includes(o.material.name)) {
      o.material = new T.MeshBasicMaterial({color:0x330e18,side:T.DoubleSide});
      return;
    }
    const lid = o.material.name.startsWith('Lid ');
    if (o.material.name !== 'Miao_Mobile_PBR' && !lid) return;
    const mat = o.material = o.material.clone();
    if (mat.normalScale) mat.normalScale.multiplyScalar(.64);
    mat.customProgramCacheKey = () => 'MP01-v10-' + lid;
    mat.onBeforeCompile = s => {
      s.vertexShader = 'varying vec3 bind34;\n' + s.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        bind34=position;`);
      s.fragmentShader = 'varying vec3 bind34;\n' + s.fragmentShader.replace('#include <opaque_fragment>', lid ? `
        float grain = fract(sin(dot(floor(bind34.xy*vec2(1200.,275.)),vec2(41.1,17.7)))*17731.);
        outgoingLight *= .86+.25*grain;
        outgoingLight += vec3(.088,.022,.006);
        #include <opaque_fragment>` : `
        float edge = pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
        vec3 warm = mix(vec3(.41,.58,.86),vec3(1.,.65,.32),smoothstep(-.7,.5,normal.x));
        vec2 eye = vec2(abs(bind34.x)-.056,bind34.y-.795);
        float iris = (1.-smoothstep(.011,.023,length(eye)))*smoothstep(.13,.17,bind34.z);
        float fine = sin(2300.*bind34.x+410.*sin(bind34.y*1.4)+16.*sin(bind34.z*68.));
        // Wrap the cream tuft around the underside. Blend in bind space so that the
        // ventral albedo seam stays covered through every curl and camera angle.
        float tuft = smoothstep(.083,.099,-bind34.z)*(1.-smoothstep(.171,.214,bind34.y));
        float lightness=dot(outgoingLight,vec3(.44,.40,.16));
        vec3 cream=vec3(1.,.843,.701)*(.081+.83*lightness+.14*max(0.,normal.y));
        outgoingLight=mix(outgoingLight,cream,tuft*(.27+.73*smoothstep(.12,.41,diffuseColor.r-diffuseColor.b)));
        float detail = 1.-smoothstep(.0004,.0022,length(fwidth(bind34)));
        outgoingLight += (1.-iris)*(.24*edge*warm + diffuseColor.rgb*(.074+.038*fine*detail));
        vec2 spot = eye - vec2(.010,.008);
        float shine = (1.-smoothstep(.0018,.0046,length(spot))) + .61*(1.-smoothstep(.0007,.002,length(eye+vec2(.009,.006))));
        outgoingLight += iris*(vec3(1.,.95,.83)*shine + vec3(.16,.066,.01)*smoothstep(.005,.017,length(eye)));
        #include <opaque_fragment>`);
    };
  });
}

export function director34(file, f, root) {
  const model = file.root, actions = {}, moved = new Set(), faces = [];
  model.scale.setScalar(f.scale);
  root.add(model);
  coat(model);
  const mix = new T.AnimationMixer(model);
  model.traverse(o => { if (o.morphTargetDictionary) faces.push(o); });
  const missing = [];
  for (const k of ['Idle','Walk','Run','Sweep','Palm_L','Palm_R','Charge']) {
    const clip = file.clips.find(c => c.name === 'Miao_' + k);
    if (!clip) { missing.push(k); continue; }
    const first = Math.min(...clip.tracks.map(t => t.times[0]));
    for (const tr of clip.tracks) if (!moved.has(tr.times)) {
      moved.add(tr.times);
      tr.shift(-first);
    }
    const lower = t => /^(root|hips|thigh|shin|foot|tail)/.test(t.name);
    if (k.startsWith('Palm_')) clip.tracks = clip.tracks.filter(t => !lower(t));
    if (['Walk','Run','Idle'].includes(k)) {
      const legs=clip.clone();
      legs.tracks=legs.tracks.filter(lower);
      legs.resetDuration();
      actions[k+'Legs']=mix.clipAction(legs).play();
      clip.tracks=clip.tracks.filter(t=>!lower(t));
    }
    clip.resetDuration();
    actions[k] = mix.clipAction(clip).play();
  }
  const node = key => {
    const b = model.getObjectByName(f.bones[key]);
    if (!b) missing.push(key);
    return b;
  };
  const socket = { L:node('socketL'), R:node('socketR') }, toe = node('footL');
  if (missing.length) throw new Error('MP01 V10 ' + missing.join(', '));
  // Stage floors have different thicknesses. Sample once at stage entry,
  // then follow the two ankle joints with individual soft contact shadows.
  let ground=0;
  function floor(stage) {
    stage.updateMatrixWorld(true);
    const ray = new T.Raycaster(new T.Vector3(.17,.23,.09),new T.Vector3(0,-1,0),0,.4);
    ground = ray.intersectObject(stage,true).find(h=>h.object.material?.colorWrite)?.point.y ?? 0;
  }
  function shadow(w,h) {
    const mat=new T.MeshBasicMaterial({color:0x09071a,transparent:true,depthWrite:false});
    mat.onBeforeCompile=s=>{
      s.vertexShader='varying vec2 foot34;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfoot34=position.xy;');
      s.fragmentShader='varying vec2 foot34;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=1.-smoothstep(.08,.99,length(foot34));\n#include <opaque_fragment>');
    };
    const mesh=new T.Mesh(new T.CircleGeometry(1,32),mat);
    mesh.rotation.x=-Math.PI/2;
    mesh.scale.set(w,h,1);
    root.add(mesh);
    return mesh;
  }
  const pool=shadow(.53,.37),feet=['L','R'].map(k=>[model.getObjectByName('foot'+k),shadow(.185,.24)]);
  const point=new T.Vector3();
  // Interpolated bones can put the sole a few millimetres below the floor
  // between two valid poses. Correct the displayed mesh, never the walker.
  const skin=model.getObjectByName('Miao_MobileMesh');
  const vertices=skin.geometry.attributes.position, pads=[];
  let anchor=-1;
  for (let i=0;i<vertices.count;i++) {
    if(vertices.getY(i)<.012) pads.push(i);
    if(vertices.getX(i)<0&&(anchor<0||vertices.getY(i)<vertices.getY(anchor))) anchor=i;
  }
  const rest=new T.Vector3().fromBufferAttribute(vertices,anchor);
  const offset=new T.Vector3();
  function settle(weight) {
    model.position.set(0,0,0);
    root.updateMatrixWorld(true);
    let low=Infinity;
    for(const i of pads) {
      // No face or digit morph reaches the sole.
      point.fromBufferAttribute(vertices,i);
      skin.applyBoneTransform(i,point);
      low=Math.min(low,point.y);
      if(i===anchor) offset.subVectors(rest,point);
    }
    // Keep airborne phases. Stabilise horizontal support only while kicking.
    model.position.set(offset.x*weight,Math.max(0,-low),offset.z*weight).multiplyScalar(f.scale);
  }
  function contactShadows(){
    pool.position.set(.044,.014,-.019);
    pool.material.opacity=.52;
    root.updateMatrixWorld(true);
    for (const [foot,mark] of feet) {
      root.worldToLocal(foot.localToWorld(point.set(0,.049,0)));
      mark.position.set(point.x,.015,point.z);
      mark.material.opacity=.84*(1-smooth((point.y-.065)/.115));
    }
  }
  // Lift the tail clear of the heels. Delay the tip relative to the pelvis.
  const tail=model.getObjectByName('tail_01'), tip=model.getObjectByName('tail_02');
  const local=new T.Quaternion(), world=new T.Quaternion(), axis=new T.Vector3();
  function curl(b,angle,x,y,z) {
    local.identity();
    for (let p=b.parent;p&&p!==model;p=p.parent) local.premultiply(p.quaternion);
    world.setFromAxisAngle(axis.set(x,y,z),angle);
    b.quaternion.premultiply(local.clone().invert().multiply(world).multiply(local));
  }
  let x0, z0, heading, phase, speed, clock, kickT, shotT, aimT, running, current;
  let side = 'R', contact = .05;
  function place(x,z,yaw) {
    x0=x; z0=z; heading=yaw; phase=speed=clock=aimT=running=0;
    kickT=shotT=Infinity;
    current='Idle';
  }
  place(0,0,0);
  function strike(which,at) {
    side=which;
    contact=Math.max(.04,at);
    shotT=0;
    aimT=f.aimHold;
  }
  function kick() {
    kickT=0;
    shotT=Infinity;
    aimT=actions.Sweep.getClip().duration;
  }
  function blend(k,time,weight) {
    const a=actions[k];
    if (actions[k+'Legs']) {
      blend(k+'Legs',time,weight);
      weight*=1-smooth(shotT/contact)*(1-smooth((shotT-contact-.07)/.19));
    }
    a.enabled=weight>0;
    if (!a.enabled) return;
    a.setEffectiveWeight(weight);
    a.time=Math.min(a.getClip().duration-1e-5,Math.max(0,time));
  }
  function update(dt,x,z,yaw,calm) {
    const dx=x-x0, dz=z-z0, d=Math.hypot(dx,dz), v=dt>0?d/dt:0;
    x0=x; z0=z; clock+=dt; shotT+=dt; kickT+=dt; aimT=Math.max(0,aimT-dt);
    const going=v>.1?Math.atan2(dx,-dz):yaw, want=aimT>0?yaw:going;
    heading+=Math.atan2(Math.sin(want-heading),Math.cos(want-heading))*ease(dt,aimT>0?40:13);
    speed+=(Math.min(3.6,v)-speed)*ease(dt,17);
    running=smooth(speed/.39);
    const fast=smooth((speed-1.02)/1.19), backward=Math.cos(going-heading)<-.2;
    phase=(phase+(backward?-1:1)*Math.min(d,.32)/(f.scale*(.424+.476*fast))+1)%1;
    const sweep=smooth(kickT/.09)*(1-smooth((kickT-1.07)/.23));
    const shot=smooth(shotT/contact)*(1-smooth((shotT-contact-.07)/.19))*(1-sweep);
    const time=shotT<contact?f.hit-f.lead*(1-shotT/contact):f.hit+(shotT-contact)*1.44;
    blend('Idle',clock%actions.Idle.getClip().duration,(1-running)*(1-sweep));
    blend('Walk',phase*actions.Walk.getClip().duration,running*(1-fast)*(1-sweep));
    blend('Run',phase*actions.Run.getClip().duration,running*fast*(1-sweep));
    blend('Sweep',kickT,sweep);
    blend('Charge',0,0);
    for (const hand of ['L','R']) blend('Palm_'+hand,time,side===hand?shot:0);
    mix.update(0);
    current=sweep>.01?'Sweep':shot>.01?'Palm_'+side:running<.2?'Idle':fast>.5?'Run':'Walk';
    const u=(clock+1.86)%3.49;
    const blink=calm?0:smooth((u-2.55)/.074)*(1-smooth((u-2.64)/.104))*(1-sweep)*(1-shot);
    for (const o of faces) {
      const dict=o.morphTargetDictionary, values=o.morphTargetInfluences;
      for (const k of ['L','R']) {
        if (dict['blink'+k]!=null) values[dict['blink'+k]]=blink;
        if (dict['brow'+k]!=null) values[dict['brow'+k]]=(.13+.09*Math.sin(clock*3.1)+.46*sweep+.4*shot*(k===side?1:.28))*(1-blink);
      }
    }
    // Travel and sweep already include tail follow-through in the GLB.
    const free=(1-running)*(1-sweep);
    const sway=calm?0:Math.sin(clock*2.7)*.16;
    curl(tail,(.24+sway)*free,0,1,0);
    curl(tail,.24*free,1,0,0);
    curl(tip,(.32-.56*sway)*free,0,1,0);
    root.position.set(x,ground,z);
    root.rotation.y=Math.PI-heading;
    settle(sweep);
    contactShadows();
  }
  const at = (bone,out,offset) => {
    root.updateMatrixWorld(true);
    return bone.localToWorld(out.set(0,offset,0));
  };
  return {root,missing,floor,place,strike,kick,update,standIn:false,
    get running(){return running;}, get heading(){return heading;}, get side(){return side;},get current(){return current;},
    palm:(k=side,out=new T.Vector3())=>at(socket[k],out,0),
    axis:(k=side,out=new T.Vector3())=>at(socket[k],out,1).sub(at(socket[k],new T.Vector3(),0)).normalize(),
    foot:(out=new T.Vector3())=>at(toe,out,.135)
  };
}
