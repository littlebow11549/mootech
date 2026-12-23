import { palmLight } from './palm-light.js';
import { flashAt, recoilAt } from './flurry.js';
// The three skills as authored, from source/effects/meow_palm_SRC019_skills/moves.js: the wave of one large print, the kick with
// its half-moon blade that slices a row, and the chasing slaps, each with its speed lines. Only wiring differs from the source.
// The round has already decided what breaks and when; this shows it. The kicking leg is a stand-in made from the left paw.
import * as THREE from './vendor/three-gltf.min.js';
import { GEO } from './stages.js';
const { box } = GEO, ease = x => 1 - Math.pow(1 - x, 3), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), forward = new THREE.Vector3(0, 0, -1);
// env: spot(target) world place of a crate, flash(point, kind, size) the hit light, size() -> { W, H, scale }, onJab for each slap.
export function createMoves({ flurry, cfg, canvas, scene, camera, props, paws, project, spot, flash, size, calm, onJab }) {
let W=390,H=844,pxPerMetreAt1=660;
const sat16=x=>clamp(x,0,1), smooth16=x=>sat16(x)**2*(3-2*sat16(x));
const tau16=Math.PI*2, halves16=[], material16=new Map();
const foot16=(props.pawL||paws[0].root).clone(true);
// Repose the distal section of the archived paw in model space, including the four pads.
// Ankle pivot and gradual bend leave the proximal shaft attached to the hip.
foot16.updateMatrixWorld(true);
foot16.traverse(o=>{
  if(!o.isMesh)return;
  const geo=o.geometry=o.geometry.clone(),v=geo.attributes.position,n=geo.attributes.normal;
  const q=new THREE.Vector3(),axis=new THREE.Vector3(1,0,0),inv=o.matrixWorld.clone().invert();
  for(let i=0;i<v.count;i++){
    q.fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld);
    const angle=-1.16*smooth16((.245-q.z)/.237);
    q.z-=.107;q.y*=1.08;q.applyAxisAngle(axis,angle);q.z+=.107;
    q.applyMatrix4(inv);v.setXYZ(i,q.x,q.y,q.z);
    q.fromBufferAttribute(n,i).transformDirection(o.matrixWorld).applyAxisAngle(axis,angle).transformDirection(inv);
    n.setXYZ(i,q.x,q.y,q.z);
  }
  geo.computeBoundingSphere();
});
foot16.name='KickFootPreview';foot16.visible=false;camera.add(foot16);
const surface16=document.createElement('canvas'),brush16=surface16.getContext('2d');
surface16.className='mp-moves';surface16.hidden=true;
surface16.setAttribute('aria-hidden','true');(document.querySelector('.mp-hits')||canvas).after(surface16);
const projectile=palmLight(camera,project);
let move16=null,limits16=null,dirty16=false;
function shoot(point, duration) {
  // A projectile, never a melee reach. Save the muzzle when fired, not every frame.
  const source = paws[1].root.getWorldPosition(new THREE.Vector3());
  projectile.fire(source,point.clone(),duration);
  move16 = {id:'wave', shot:true, t:0, hits:[], point:point.clone(), duration, config:{freeze:duration+.025}};
  limits16 = null;
}
function resetSize16(){limits16=null;}
function clear16(){
  recoil(null);projectile.clear();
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
function cast(id,band,hits){
  const config=cfg.skills.find(k=>k.id===id);
  const list=hits.map(h=>({...h,point:spot(h.target)})).sort((a,b)=>a.at-b.at);
  const a=move16={id,t:0,hits:list,config,band,beats:[],next:0};
  if(id==='flurry'){
    // Screen choreography is independent of how many boxes the game awards.
    a.beats=[.095,.182,.278,.365,.455,.536,.618,.697,.776,.862,1.04,1.36,1.6,1.74];
  }
  for(const p of paws)p.t=-1;
  limits16=null;
}
function step16(dt){
  projectile.advance(dt);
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
    while(a.next<a.beats.length && a.beats[a.next]<=a.t){
      const beat=a.beats[a.next++];
      if(onJab) onJab(beat>=1.04);
    }
  }
}
function pose16(){
  foot16.visible=false;

  for(const p of paws)p.root.scale.setScalar(1);
  const a=move16;if(!a||calm())return;
  const t=a.t;
  if(a.shot) return;
  if(a.id==='beam'){
    // Chamber the left hind leg, rotate at the hip, extend across the body and fold back.
    const up=smooth16(t/.29),sweep=smooth16((t-.25)/.405),back=smooth16((t-.69)/.46);
    const strength=up*(1-back),arc=Math.sin(Math.PI*sweep);
    for(const p of paws){
      p.root.position.x+=p.side*.171*strength;p.root.position.y+=.127*strength;
      p.root.rotateZ(-p.side*strength*.62);p.root.scale.setScalar(1-strength*.26);
    }
    const leg=foot16;
    leg.visible=t>.04&&t<1.14;
    leg.position.set(-.484+.61*sweep-.28*back,-.86+strength*(.656+.107*arc+.045*sweep),-1.18-.26*arc+.34*back);
    const axis=leg.position.clone().sub(new THREE.Vector3(-.33,-.67,.05));
    leg.quaternion.setFromUnitVectors(forward,axis.clone().normalize());
    leg.rotateZ(.73+1.26*sweep);
    leg.scale.set(1.38,1.43,axis.length());
  }else if(a.id==='wave'){
    const draw=smooth16(t/.1)*(1-smooth16((t-.10)/.1)),push=smooth16((t-.09)/.135)*(1-smooth16((t-.30)/.36));
    for(const p of paws){
      const swing=p.side>0?push:.19*push;
      p.root.position.x+=p.side*(draw*.05-.141*swing);p.root.position.y+=.117*swing-.04*draw;
      p.root.position.z+=.065*draw-.24*swing;p.root.rotateZ(swing*2.94+.37*draw);p.root.rotateX(-.52*swing);
      p.root.scale.setScalar(1+.21*swing);
    }
  }
}
const reduceFlash=matchMedia('(prefers-reduced-motion: reduce)');
let shaking=false;
function recoil(time){
  const offset=time==null || calm() || reduceFlash.matches ? null : recoilAt(time);
  if(!offset&&!shaking)return;
  shaking=!!offset;
  canvas.style.transform=offset?'translate('+offset[0]*100+'%,'+offset[1]*100+'%) scale('+offset[2]+')':'';
}
function paint16(){
  const c=brush16,a=move16?.shot ? null : move16;
  recoil(a?.id==='flurry'?a.t:null);
  ({W,H,scale:pxPerMetreAt1}=size());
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
  const [top,end]=limits16,t=a.t,mid=W/2,s=W/390;
  dirty16=true;
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
  c.save();c.beginPath();c.rect(0,top,W,end-top);c.clip();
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
  const targets=a.hits.map(h=>screen(h.point)).filter(([x,y,f])=>f&&x>-.1*W&&x<1.1*W&&y>top&&y<end);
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
  c.fillStyle='rgba(12,6,39,'+(.2*envelope)+')';c.fillRect(0,top,W,end-top);
  if(a.id==='beam'){
    const sw=smooth16((t-.25)/.405),lift=smooth16(t/.29);
    const toe=foot16.position.clone().applyMatrix4(camera.projectionMatrix);
    const tx=(1+toe.x)*mid+.195*W,ty=(1-toe.y)*H/2;
    const slash=smooth16((t-.295)/.28),fade=smooth16((.89-t)/.31);
    speed(mid,cy,t*3.2,envelope*.66,1-2*sw);
    if(t<.72){
      c.save();c.globalAlpha=lift*smooth16((.72-t)/.18);
      for(let i=0;i<5;i++){
        const line=new Path2D();line.moveTo(-W*.14,ty+H*.155+i*7*s);
        line.quadraticCurveTo(mid*.53,ty+H*.21+i*6*s,tx,ty+i*3*s);
        if(!i)trace(line,s*6);else edge(line,s*(1+i%2),'#9ffaffad');
      }
      glow(tx,ty,W*.205,accent,.75);c.restore();
    }
    if(t>.295&&t<1.02){
      const x=tx*(1-slash)+mid*slash,y=ty*(1-slash)+cy*slash-H*.112*smooth16((t-.614)/.305);
      const R=W*(.09+.38*slash+.12*smooth16((t-.57)/.29));
      c.save();c.translate(x,y);c.rotate((sw-.6)*.23);c.globalAlpha=fade;
      function crescent(offset,thick,opacity){
        c.save();c.translate(0,offset);c.globalAlpha*=opacity;
        const b=new Path2D(),rim=new Path2D(),bend=.39*R;
        for(let j=-48;j<=48;j++){
          const u=j/48,v=bend*(u*u*1.14-.48);
          b.lineTo(R*u,v);rim.lineTo(R*u,v);
        }
        for(let j=48;j>=-48;j--){
          const u=j/48;b.lineTo(R*u,bend*(u*u*1.14-.48)+thick*(1-u*u));
        }
        b.closePath();
        const g=c.createLinearGradient(0,-.19*R,0,.24*R);
        ['#fffffa','#96ffff','#19dfff','#136af6','#261cce'].forEach((v,i)=>g.addColorStop(i/4,v));
        c.shadowColor='#0fcfff';c.shadowBlur=20;c.fillStyle=g;c.fill(b);c.shadowBlur=0;
        trace(rim,5*s);c.restore();
      }
      crescent(.19*R,.28*R,.23);crescent(.084*R,.26*R,.46);crescent(0,.32*R,1);
      c.globalCompositeOperation='lighter';
      for(let i=0;i<46;i++){
        const u=Math.sin(i*47.13+t*1.88);
        taper(u*R,.39*R*(u*u*1.14-.48),-u*12*s,(1-u*u)*R*(.08+i%7*.031),s,'#77fcff96');
      }
      c.restore();
      c.save();c.globalAlpha=fade*slash;
      for(let j=0;j<21;j++){
        const xx=W*((j*.618+t*1.62)%1);
        taper(xx,cy+Math.sin(48*j)*H*.128,-W*(.08+.06*(j%4)),s*(j%5-2)*2,s*.92,'#9dfdffb0');
      }
      c.restore();
    }
  }
  if(a.id==='beam'){
    for(const h of a.hits){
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
  if(a.id==='wave'){
    const release=a.config.launch,launch=smooth16((t-.09)/.155),travel=sat16((t-release)/.36);
    const origin=screen(paws[1].root.getWorldPosition(new THREE.Vector3()));
    const x=origin[0]*(1-launch)+mid*launch,y=origin[1]*(1-launch)+cy*launch;
    const fade=smooth16((.68-t)/.32),radius=W*(.105+.236*launch-.185*travel)*smooth16(t/.12);
    speed(x,y,t<release?-.9*t/release:(t-release)*4.6,envelope);
    if(radius>.5&&fade>0){
      c.save();c.globalAlpha=fade;
      glow(x,y,radius*1.86,accent,.77);
      for(let j=0;j<28;j++){
        const theta=j*2.4+t*.44,dist=radius*(1.02+.49*((j*.618+t*3)%1));
        const dx=Math.cos(theta),dy=Math.sin(theta);
        taper(x+dx*dist,y+dy*dist,dx*radius*.52,dy*radius*.52,s*(1.2+j%3),'#ffab358f');
      }
      for(let i=0;i<3;i++){
        const path=new Path2D();
        for(let j=0;j<36;j++){
          const theta=t*8+i*tau16/3+j*.054,dist=radius*(.925+.016*Math.sin(j*3+i*4)+.107*j/36);
          path.lineTo(x+Math.cos(theta)*dist,y+Math.sin(theta)*dist);
        }
        trace(path,4.6*s);
      }
      mark(x,y,radius,-.27+.43*travel,false);c.restore();
    }
    for(const h of a.hits){
      const u=(t-h.at)/.31;if(u<0||u>=1)continue;
      const [px,py,f]=screen(h.point);if(!f)continue;
      c.save();c.globalAlpha=(1-u)**2;
      const p=new Path2D();p.ellipse(px,py,W*(.15+.51*ease(u)),W*(.05+.17*ease(u)),-.07,0,tau16);
      trace(p,5*s);c.restore();
    }
  }
  if(a.id==='flurry'){
    flurry(c,t,W,top,end,speed,mark);
    const tone=flashAt(t);
    if(tone){c.fillStyle=tone;c.fillRect(0,top,W,end-top);}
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
  foot16.position.set(0,-.3,-1.5);foot16.visible=true;projectile.warm(draw);foot16.visible=false;all.forEach(g=>scene.remove(g));
}
return { shoot, cast, step: step16, pose: pose16, paint: paint16, split: split16, clear: clear16, resize: resetSize16, warm, get active() { return move16 && move16.id; }, get foot() { return foot16; } };
}
