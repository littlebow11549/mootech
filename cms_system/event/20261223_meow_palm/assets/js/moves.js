import { palmLight } from './palm-light.js';
import { createWave } from './wave.js';
import { flashAt, loopsFor, plan, recoilAt } from './flurry.js';
// The attacks as authored, from source/effects/meow_palm_SRC019_skills/moves.js: the energy palm, here the basic attack, the kick with
// its half-moon blade that slices a row, and the chasing slaps, each with its speed lines. Only wiring differs from the source.
// The round has already decided what breaks and when; this shows it.
import * as THREE from './vendor/three-gltf.min.js';
import { GEO } from './stages.js';
const { box } = GEO, ease = x => 1 - Math.pow(1 - x, 3), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), forward = new THREE.Vector3(0, 0, -1);
// env: spot(target) world place of a crate, flash(point, kind, size) the hit light, size() -> { W, H, scale }, onJab for each slap.
// The paws' own size on screen.
const PAW=1.39;
// The hind leg of the first-person kick, drawn at the depth of the paws. The striped coat runs on from the ankle in the leg's own coordinates.
function coat(model){
  model.traverse(o=>{
    if(!o.isMesh)return;
    o.renderOrder=990;
    // Among the see-through things and last, so the light of the blade never tints it.
    const mat=o.material=o.material.clone();mat.transparent=true;const fur=mat.name==='Miao_Mobile_PBR';
    if(fur&&mat.normalScale)mat.normalScale.multiplyScalar(.52);
    mat.customProgramCacheKey=()=>fur?'hind38-fur':'hind38-pads';
    mat.onBeforeCompile=s=>{
      s.vertexShader='varying vec3 leg38;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nleg38=position;gl_Position.z=mix(-gl_Position.w,gl_Position.z,.095);');
      if(!fur)return;
      s.fragmentShader='varying vec3 leg38;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        float root=leg38.z;
        float a=atan(leg38.y,leg38.x);
        float stripe=cos((root-.137)*41.+.84*sin(a*2.+root*3.)+.21*sin(7.*a-5.*root));
        float wave=a+.019*cos(7.*a+root*17.)+.011*sin(9.*a+root*24.);
        float strand=sin(121.*wave+12.*root)*.064+sin(213.*wave-46.*root)*.077+.054*sin(336.*wave+.29);
        float highlight=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.3);
        vec3 tone=mix(vec3(.97,.229,.017),vec3(.34,.047,.006),smoothstep(-.34,.68,stripe+strand));
        float wrap=.66+.33*dot(normal,normalize(vec3(.45,.77,.55)));
        vec3 light=vec3(1.,.72,.42)*.17*highlight;
        outgoingLight=mix(outgoingLight,tone*(1.+strand)*wrap,smoothstep(.048,.166,root)) + light;
        #include <opaque_fragment>`);
    };
  });
}
export function createMoves({ flurry, meteor, cfg, canvas, scene, camera, props, paws, project, spot, flash, size, calm, onJab }) {
// body: the cat of the third-person view, or null; its palms and foot are then where the pictures start.
let W=390,H=844,pxPerMetreAt1=660,body=null;
const sat16=x=>clamp(x,0,1), smooth16=x=>sat16(x)**2*(3-2*sat16(x));
const tau16=Math.PI*2, halves16=[], material16=new Map();
const foot16=props.kickFoot;coat(foot16);foot16.name='MiaoKickFoot';foot16.visible=false;camera.add(foot16);
const edge16=new THREE.Vector3(),surface16=document.createElement('canvas'),brush16=surface16.getContext('2d');
surface16.className='mp-moves';surface16.hidden=true;
surface16.setAttribute('aria-hidden','true');(document.querySelector('.mp-hits')||canvas).after(surface16);
const projectile=palmLight(camera,project), wave=createWave(scene,camera), look=new THREE.Vector3(), foot=new THREE.Vector3();
// Where the blade starts: the kicking foot, or a step ahead in first person.
function launch(){camera.getWorldDirection(look);look.y=0;look.normalize();return body?body.foot(foot):foot.copy(camera.position).addScaledVector(look,1.15).setY(.5);}
let move16=null,limits16=null,dirty16=false;
// The basic attack: one palm of light flies from where the paw was when it fired to the point; duration is how long it takes.
function shoot(point,duration,from=null){projectile.fire(from?from().clone():paws[1].root.getWorldPosition(new THREE.Vector3()),point.clone(),duration);}
function resetSize16(){limits16=null;}
const veil16=document.getElementById('flash');
function veil(tone){if(!veil16)return;veil16.hidden=!tone;if(tone)veil16.style.background=tone;}
function clear16(){
  veil(null);
  recoil(null);projectile.clear();wave.clear();
  move16=null;foot16.visible=false;limits16=null;
  for(const hand of paws)hand.root.scale.setScalar(1);
  for(const h of halves16)scene.remove(h.g);
  halves16.length=0;
  brush16.clearRect(0,0,surface16.width,surface16.height);surface16.hidden=true;dirty16=false;
}
function slicedMaterial16(base,side){
  const key=base.uuid+':'+side;
  if(material16.has(key))return material16.get(key);
  const m=base.clone();
  m.customProgramCacheKey=()=>key;
  m.onBeforeCompile=(s,r)=>{
    base.onBeforeCompile(s,r);
    s.vertexShader='varying float planeY16;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplaneY16=position.y;');
    s.fragmentShader='varying float planeY16;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(planeY16*'+side+'.0 < 0.)discard;');
  };
  material16.set(key,m);return m;
}
const seam16=[0xb5ffff,0x8b4623,0xffbe4a].map(color=>new THREE.MeshBasicMaterial({color}));
function split16(x,kind,point){
  const a=move16;
  if(calm()||a?.id!=='beam'||!a.hits.some(h=>h.target===x.target)||!props[kind])return false;
  for(const sign of [-1,1]){
    const g=props[kind].clone(true);
    g.traverse(o=>{if(o.isMesh){o.material=slicedMaterial16(o.material,sign);o.castShadow=false;}});
    const cap=new THREE.Mesh(box,seam16[0]);cap.scale.set(.955,.027,.955);cap.position.y=.01*sign;g.add(cap);
    g.position.copy(point);g.scale.setScalar(x.size);g.quaternion.copy(x.g.quaternion);
    scene.add(g);
    halves16.push({g,sign,cap,t:0,q:g.quaternion.clone(),p:point.clone(),size:x.size,gold:kind==='gold',
      right:new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion),dir:x.target.id%2?1:-1});
  }
  flash(point,kind,x.size*.74);
  return true;
}
function cast(id,band,hits,seconds){
  const config={...cfg.skills.find(k=>k.id===id)};if(seconds)config.freeze=seconds;
  const list=hits.map(h=>({...h,point:spot(h.target)})).sort((a,b)=>a.at-b.at);
  const a=move16={id,t:0,hits:list,config,band,beats:[],next:0};
  if(id==='flurry'){
    // Screen choreography is independent of how many boxes the game awards.
    a.loops=loopsFor(config.freeze);a.beats=plan(a.loops).beats;
  }
  if(id==='beam'&&!calm()){
    const at=launch(),flat=p=>Math.hypot(p.x-at.x,p.z-at.z),reach=list.length?list.reduce((v,h)=>v+flat(h.point),0)/list.length:cfg.bands[band||'mid'].r;
    wave.fire(at,Math.atan2(look.x,-look.z),config.leave,config.impact+config.sweep/2,Math.max(1.5,reach));
  }
  for(const p of paws)p.t=-1;
  limits16=null;
}
function step16(dt){
  projectile.advance(dt);wave.advance(dt,move16?.id==='beam'?launch():null);
  for(let i=halves16.length-1;i>=0;i--){
    const h=halves16[i],t=h.t+=dt;
    if(t>.67){scene.remove(h.g);halves16.splice(i,1);continue;}
    h.g.position.copy(h.p).addScaledVector(h.right,t*(h.sign*.86+.53*h.dir));
    h.g.position.y=Math.max(.16,h.p.y+h.sign*(.023+t*1.89)-3.8*t*t);
    h.g.quaternion.copy(h.q);h.g.rotateX(t*h.sign*1.73);h.g.rotateZ(t*(-1.65*h.sign+h.dir*.74));
    h.g.scale.setScalar(h.size*sat16((.67-t)/.23));
    h.cap.material=seam16[t<.14?0:h.gold?2:1];
  }
  const a=move16;if(!a)return;
  a.t+=dt;
  if(a.t>a.config.freeze){move16=null;return;}
  if(a.id==='flurry'){
    while(a.next<a.beats.length && a.beats[a.next][0]<=a.t){
      const [,heavy]=a.beats[a.next++];
      if(body&&!calm())body.strike(a.next%2?'R':'L',.083);
      if(onJab) onJab(heavy);
    }
  }
}
function pose16(){
  foot16.visible=false;
  for(const p of paws)p.root.scale.setScalar(PAW);
  const a=move16;if(!a||body||calm())return;
  const t=a.t;
  if(a.id==='beam'){
    // Chamber the left hind leg, rotate at the hip, extend across the body and fold back.
    const up=smooth16(t/.29),sweep=smooth16((t-.25)/.405),back=smooth16((t-.69)/.46);
    const strength=up*(1-back),arc=Math.sin(Math.PI*sweep);
    for(const p of paws){
      p.root.position.x+=p.side*.171*strength;p.root.position.y+=.127*strength;
      p.root.rotateZ(-p.side*strength*.62);p.root.scale.setScalar(PAW*(1-strength*.26));
    }
    const leg=foot16;
    leg.visible=t>.04&&t<1.14;
    leg.position.set(-.484+.61*sweep-.28*back,-.86+strength*(.656+.107*arc+.045*sweep),-1.18-.26*arc+.34*back);
    const axis=leg.position.clone().sub(new THREE.Vector3(-.33,-.67,.05));
    leg.quaternion.setFromUnitVectors(forward,axis.clone().normalize());
    leg.rotateZ(.73+1.26*sweep);
    leg.scale.set(1.38,1.43,axis.length());
  }
}
const reduceFlash=matchMedia('(prefers-reduced-motion: reduce)');
let shaking=false;
function recoil(time,loops){
  const offset=time==null || calm() || reduceFlash.matches ? null : recoilAt(time,loops);
  if(!offset&&!shaking)return;
  shaking=!!offset;
  canvas.style.transform=offset?'translate('+offset[0]*100+'%,'+offset[1]*100+'%) scale('+offset[2]+')':'';
}
function paint16(){
  const c=brush16,a=move16;
  recoil(a?.id==='flurry'?a.t:null,a?.loops);
  ({W,H,scale:pxPerMetreAt1}=size());
  if(!a||a.id!=='flurry')veil(null);
  if(!a){if(dirty16){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,surface16.width,surface16.height);surface16.hidden=true;}dirty16=false;return;}
  surface16.hidden=false;
  const d=Math.min(devicePixelRatio||1,2);
  if(!limits16){
    const panel=canvas.getBoundingClientRect();
    const top=document.getElementById('hudTop').getBoundingClientRect().bottom-panel.top;
    const end=document.getElementById('hudBottom').getBoundingClientRect().top-panel.top;
    limits16=[Math.max(0,top),end>top?end:H];
    surface16.width=Math.round(W*d);surface16.height=Math.round(H*d);
  }
  const [top,end]=limits16,t=a?a.t:0,mid=W/2,s=W/390;
  dirty16=true;
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
  // The rails have slanted edges, so the picture runs on behind them to the edges of the screen.
  c.save();c.beginPath();c.rect(0,0,W,H);c.clip();
  const stick=document.getElementById('stick');
  if(stick?.offsetWidth){
    c.beginPath();c.rect(0,0,W,H);
    c.moveTo(stick.offsetLeft+stick.offsetWidth*1.02,stick.offsetTop+stick.offsetHeight/2);c.arc(stick.offsetLeft+stick.offsetWidth/2,stick.offsetTop+stick.offsetHeight/2,stick.offsetWidth*.52,0,tau16);
    c.clip('evenodd');
  }
  function screen(point){
    const p=project(point);
    return [p.x*W,p.y*H,p.front];
  }
  const targets=(a?a.hits:[]).map(h=>screen(h.point)).filter(([x,y,f])=>f&&x>-.1*W&&x<1.1*W&&y>top&&y<end);
  const cy=targets.length?targets.reduce((v,p)=>v+p[1],0)/targets.length:(top+end)*.53;
  const accent={beam:'#16cdff',wave:'#ff7c16',flurry:'#ffab1c'}[a.id];
  const envelope=smooth16(t/.12)*smooth16((a.config.freeze-t)/.29);
  function glow(x,y,r,col,alpha){
    if(!(r>0))return;
    c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=sat16(alpha);
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'#fff9e6');g.addColorStop(.19,col+'cc');g.addColorStop(1,col+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
  }
  function edge(path,width,color){
    c.strokeStyle=color;c.lineWidth=width;c.stroke(path);
  }
  function taper(x,y,dx,dy,w,color){
    const l=Math.max(1,Math.hypot(dx,dy)),nx=dy*w/l,ny=-dx*w/l;
    c.fillStyle=color;c.beginPath();c.moveTo(x+nx,y+ny);c.lineTo(x+dx,y+dy);c.lineTo(x-nx,y-ny);c.fill();
  }
  function trace(path,w){
    edge(path,w*3,accent+'31');edge(path,w,accent);edge(path,w*.32,'#fffed9');
  }
  function mark(x,y,r,angle,many){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(r,r);
    const p=new Path2D();p.moveTo(0,-.205);
    p.bezierCurveTo(.245,-.205,.7,.285,.56,.54);p.bezierCurveTo(.43,.79,.16,.595,0,.615);
    p.bezierCurveTo(-.2,.61,-.48,.78,-.575,.54);p.bezierCurveTo(-.69,.24,-.21,-.205,0,-.205);
    for(let k of [-1.5,-.5,.5,1.5]){
      const xx=k*.43,yy=-.579+.151*k*k;
      p.moveTo(xx+.167*Math.cos(.38*k),yy+.167*Math.sin(.38*k));p.ellipse(xx,yy,.167,.222,.38*k,0,tau16);
    }
    const g=c.createLinearGradient(0,-.77,.14,.69);
    for(const [i,color] of (many?['#ffffed','#ffe684','#ffad08','#b23c00']:['#fffacc','#ffdc4e','#ff6504','#c71e09']).entries())g.addColorStop(i/3,color);
    c.shadowBlur=Math.min(20,r*.19);c.shadowColor=accent;c.fillStyle=g;c.fill(p);c.shadowBlur=0;
    edge(p,.088,many?'#ff9c16':'#ff8205');edge(p,.033,'#fffbdc');
    c.clip(p);taper(-.8,.49,1.59,-1.13,.17,'#ffffff57');c.restore();
  }
  // Adapt the 42 perimeter wedges from giant battle, anchored at the projected strike.
  function speed(x,y,phase,amp,side=0){
    if(calm()||amp<=0)return;
    c.save();c.globalCompositeOperation='screen';
    for(let i=0;i<42;i++){
      const angle=(i+.17*(i%4))*Math.PI/21,dx=Math.cos(angle),dy=Math.sin(angle);
      const rim=Math.min((dx>0?W-x:x)/Math.max(.001,Math.abs(dx)),(dy>0?end-y:y-top)/Math.max(.001,Math.abs(dy)));
      const age=(i*7%11/11+phase+12)%1;
      const size=(.115+(i*19%23)/92)*rim;
      const start=rim*(.78+.42*age);
      c.globalAlpha=sat16(amp*(.23+(i*7%13)/20)*(1+side*dx*.78));
      taper(x+dx*start,y+dy*start,-dx*size,-dy*size,(i%7===1?3.4:1.25)*s,i%3===0?accent:'#fff9f1');
    }
    c.restore();
  }
  if(calm() || (a.id==='flurry' && reduceFlash.matches)){
    c.globalAlpha=.54*envelope;
    if(a.id==='beam'){const line=new Path2D();line.moveTo(.08*W,cy+24*s);line.quadraticCurveTo(mid,cy-38*s,.92*W,cy+24*s);trace(line,4*s);}
    else mark(mid,cy,W*.122,0,a.id==='flurry');
    c.restore();return;
  }
  c.fillStyle='rgba(12,6,39,'+(.2*envelope)+')';c.fillRect(0,0,W,H);
  if(a.id==='beam'){
    const sw=smooth16((t-.25)/.405),lift=smooth16(t/.29);
    const toe=foot16.position.clone().applyMatrix4(camera.projectionMatrix);
    const kick=body&&screen(body.foot()),tx=kick?kick[0]:(1+toe.x)*mid+.195*W,ty=kick?kick[1]:(1-toe.y)*H/2;
    speed(mid,cy,t*3.2,envelope*.66,1-2*sw);
    if(t<.52){
      c.save();c.globalAlpha=lift*smooth16((.52-t)/.2);
      for(let i=0;i<5;i++){
        const line=new Path2D();line.moveTo(-W*.14,ty+H*.155+i*7*s);
        line.quadraticCurveTo(mid*.53,ty+H*.21+i*6*s,tx,ty+i*3*s);
        if(!i)trace(line,s*6);else edge(line,s*(1+i%2),'#9ffaffad');
      }
      glow(tx,ty,W*.205,accent,.75);c.restore();
    }
  }
  if(a.id==='beam'){
    // Three shooting stars ride the leading edge of the blade, one after the other, and turn with it.
    const stars=meteor(),shine=stars?wave.power:0;
    if(shine>.02)for(let i=0;i<3;i++){
      const frame=Math.floor((wave.age-i*.11)/.04),u=[-.53,.12,.74][i];if(frame<0||frame>=14)continue;
      const [x,y,front]=screen(wave.edge(u,edge16)),[x0,y0]=screen(wave.edge(u-.2,edge16)),[x1,y1]=screen(wave.edge(u+.2,edge16));if(!front)continue;
      const w=Math.min(W*1.1,Math.hypot(x1-x0,y1-y0)*3.5);
      c.save();c.translate(x,y);c.rotate(Math.atan2(y1-y0,x1-x0)-2.17);c.scale(w/512,w/512);c.globalAlpha=shine*.94;c.globalCompositeOperation='lighter';
      c.drawImage(stars,512*(frame%4),512*Math.floor(frame/4),512,512,-130,-468,512,512);c.restore();
    }
    for(const h of a.hits){
      // Fourteen frames of 40 ms; the fourth lands on the crate as it splits.
      const drops=meteor(),age=t-h.at+.12,frame=Math.floor(age/.04);
      if(drops&&frame>=0&&frame<14){
        const [x,y,front]=screen(h.point);
        if(front&&x>-.18*W&&x<1.18*W){
          const w=pxPerMetreAt1*2.6/Math.max(2,camera.position.distanceTo(h.point));
          c.save();c.translate(x,y);c.rotate(-.09);c.scale(w/512,w/512);c.globalCompositeOperation='lighter';
          c.drawImage(drops,512*(frame%4),512*Math.floor(frame/4),512,512,-130,-468,512,512);c.restore();
        }
      }
      const u=(t-h.at)/.214;
      if(u<0||u>=1)continue;
      const [x,y,front]=screen(h.point);
      if(!front)continue;
      const w=pxPerMetreAt1*cfg.bands[h.target.band].size/camera.position.distanceTo(h.point);
      c.save();c.globalAlpha=(1-u)**2;c.globalCompositeOperation='lighter';
      glow(x,y,w*.91,accent,.89);
      for(let sign of [-1,1])taper(x,y,sign*w*(1.19+u),-sign*w*.084,4.4*s,'#e0ffff');
      c.restore();
    }
  }
  if(a.id==='flurry'){
    flurry(c,t,W,top,end,speed,mark,a.loops);
    const tone=flashAt(t,a.loops);
    veil(tone);
  }
  c.restore();
}
// Shows every material of the skills for one picture, so the first cast does not stall.
function warm(draw){
  const all=[];
  for(const kind of ['wood','gold'])if(props[kind])for(const sign of [-1,1]){
    const g=props[kind].clone(true);g.traverse(o=>{if(o.isMesh)o.material=slicedMaterial16(o.material,sign);});
    g.position.copy(camera.localToWorld(new THREE.Vector3(sign*.5,0,-4)));scene.add(g);all.push(g);
  }
  foot16.position.set(0,-.3,-1.5);foot16.visible=true;projectile.warm(draw);wave.warm(draw);foot16.visible=false;all.forEach(g=>scene.remove(g));
}
return { wave, get body() { return body; }, set body(b) { body = b; clear16(); }, cast, shoot, step: step16, pose: pose16, paint: paint16, split: split16, clear: clear16, resize: resetSize16, warm, get active() { return move16 && move16.id; }, get foot() { return foot16; }, get layer() { return surface16; }, palms: projectile.meshes };
}
