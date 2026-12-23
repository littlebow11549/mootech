// Crates, mice and hits as authored, from source/3d/meow_palm_SRC018_impacts/impact.js: material sheen, ground shade, faces,
// shards and the two light sheets. Only wiring differs from the source. It draws what the round reports and decides nothing.
import * as THREE from './vendor/three-gltf.min.js';
import { GEO } from './stages.js';
const { box } = GEO, ease = x => 1 - Math.pow(1 - x, 3), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
// env: { files: { star, arc }, canvas, scene, camera, props, live, project, drop, size() -> { W, H, scale }, calm }. Null when a sheet cannot be read.
export async function createImpact({ files, canvas, scene, camera, props, live, project, drop, size, calm }) {
const star15=new Image(), arc15=new Image();
star15.src=files.star;arc15.src=files.arc;
try { await Promise.all([star15.decode(),arc15.decode()]); } catch (e) { console.warn('Meow Palm: hit sheets failed, using the stand-in', e); return null; }
// Keep the keyed frames and original alpha. Compute the warm palette once,
// outside the render loop. The unmodified blue sheets are reserved for cuts.
function amber(original){
  const surface=document.createElement('canvas');
  surface.width=original.width; surface.height=original.height;
  const paint=surface.getContext('2d');
  paint.drawImage(original,0,0);
  const frame=paint.getImageData(0,0,surface.width,surface.height), data=frame.data;
  for(let i=0;i<data.length;i+=4){
    if(!data[i+3])continue;
    const hot=data[i]/255, mid=data[i+1], peak=data[i+2];
    data[i]=Math.min(255,peak*1.22);
    data[i+1]=mid*(.57+.37*hot);
    data[i+2]=peak*(.018+.68*hot**3);
  }
  paint.putImageData(frame,0,0);
  return surface;
}
const palmStar=amber(star15),palmArc=amber(arc15);
let W=0,H=0,pxPerMetreAt1=0,drawn=false;
const layer15=document.createElement('canvas'), ctx15=layer15.getContext('2d');
layer15.className='mp-hits';layer15.hidden=true;
layer15.setAttribute('aria-hidden','true');canvas.after(layer15);
const V15=THREE.Vector3, flashes15=[], pieces15=[], mice15=[];
const mats15={};
for(const name of ['wood','gold','rat'])props[name]?.traverse(o=>{
  if(!o.isMesh)return;
  const m=o.material;
  mats15[m.name]=m;
  if(m.map)m.map.anisotropy=4;
  if(name==='rat')return;
  const gold=name==='gold', trim=/Burnished|Steel/.test(m.name);
  if(m.name==='Bronze recess'||m.name==='Walnut grooves')return;
  m.customProgramCacheKey=()=>m.name+'15';
  m.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 item15;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nitem15=position;');
    s.fragmentShader='varying vec3 item15;\n'+s.fragmentShader.replace('#include <opaque_fragment>',(gold?`
      vec3 r=reflect(-normalize(vViewPosition),normal);
      float h=r.y*.71+r.x*.45+item15.y*.68-item15.x*.42;
      float key=pow(abs(cos(h*4.2+.45)),12.);
      float glint=pow(abs(sin(h*8.1)),47.);
      float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      outgoingLight*=.58+.29*smoothstep(-.25,.32,h);
      outgoingLight+=vec3(1.,.52,.061)*(.11+.26*key+rim*.26)+vec3(1.,.87,.48)*glint*.31;
    `:`
      vec3 p=abs(item15);
      float seam=max(max(min(p.x,p.y),min(p.x,p.z)),min(p.y,p.z));
      float grain=sin(352.*p.y+295.*p.z+sin(39.*p.x)*5.);
      float wear=smoothstep(.35,.477,seam)*smoothstep(.26,.86,grain);
      outgoingLight=outgoingLight*vec3(1.06,1.,.92)+wear*vec3(.21,.10,.042);
    `)+'\n#include <opaque_fragment>');
  };
});
const shadeGeo15=new THREE.CircleGeometry(1,28);
const shadeMat15=new THREE.MeshBasicMaterial({color:0x100c20,transparent:true,depthWrite:false,opacity:.56});
shadeMat15.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 radial15;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nradial15=position.xy;');
  s.fragmentShader='varying vec2 radial15;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=1.-smoothstep(.04,1.,length(radial15));\n#include <opaque_fragment>');
};
function shade15(p){
  const m=new THREE.Mesh(shadeGeo15,shadeMat15);
  m.rotation.x=-Math.PI/2;m.position.set(p.x,.035,p.z);scene.add(m);return m;
}
// Splinter cross sections include a torn point. Metal breaks into shorter, chamfered plates.
function chip15(gold,variant){
  const a=variant*.077;
  const rim=gold?[[-.52,-.22],[-.4,-.4+a],[.39,-.29+a],[.52,.11],[.25-a,.42],[-.37,.35-a]]:
    [[-.5,-.13],[.52,-.11],[.27-a,-.02],[.49,.04],[.33-a,.12],[-.37,.09],[-.55,.16]];
  const pos=[],tex=[],colors=[],n=rim.length,th=gold?.094:.067;
  function pt(i,s){const [x,y]=rim[i%n];return [x,y,s*th];}
  function tri(A,B,C,c){for(const p of [A,B,C]){pos.push(...p);tex.push(.5+.8*p[0],.5+.96*p[1]+p[2]);colors.push(c,c,c);}}
  for(let i=0;i<n;i++){
    const u=pt(i,1),v=pt(i+1,1),l=pt(i,-1),r=pt(i+1,-1);
    if(gold){
      const inset=p=>[p[0]*.84,p[1]*.81,p[2]*1.38];
      const A=inset(u),B=inset(v),C=inset(l),D=inset(r);
      tri(u,v,A,1);tri(A,v,B,1);tri(l,C,r,1);tri(C,D,r,1);
      tri([.08,.04,th*1.48],A,B,.82);tri([-.12,.04,-th*1.57],D,C,.76);
    }else{
      tri([0,0,th*1.1],u,v,1);tri([0,0,-th],r,l,.85);
    }
    tri(u,l,v,.46);tri(v,l,r,.49);
  }
  const geo=box.clone(),Attr=box.attributes.position.constructor;
  geo.clearGroups();geo.setIndex(null);geo.deleteAttribute('normal');
  for(const [key,arr,size] of [['position',pos,3],['uv',tex,2],['color',colors,3]])geo.setAttribute(key,new Attr(new Float32Array(arr),size));
  geo.computeVertexNormals();geo.computeBoundingSphere();return geo;
}
const chips15=[false,true].map(g=>[0,1,2].map(i=>chip15(g,i)));
const chipMats15=[new THREE.MeshStandardMaterial({map:mats15['Amber ash']?.map||null,color:0xffd0a2,roughness:.68,vertexColors:true}),
  new THREE.MeshStandardMaterial({color:0xffbc2e,metalness:.44,roughness:.24,emissive:0x813300,vertexColors:true})];
chipMats15[1].onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 reflection=reflect(-normalize(vViewPosition),normal);
    float glint=pow(abs(sin(6.2*reflection.x+3.6*reflection.y)),8.);
    float band=smoothstep(.03,.14,reflection.y-.24*reflection.x);
    outgoingLight=outgoingLight*(.43+.55*band)+glint*vec3(.98,.73,.27)+vec3(.11,.023,.001);
    #include <opaque_fragment>`);
};
function face15(m,blink,shock){
  m.traverse(o=>{if(o.morphTargetInfluences){o.morphTargetInfluences[0]=blink;o.morphTargetInfluences[1]=shock;}});
}
function watch15(x){
  const r=x.rat?.children[0];if(!r||calm())return;
  const t=x.age,cycle=(t+.24)%1.93,peek=ease(clamp((t-.05)/.23,0,1));
  r.position.y=-.19*(1-peek)+.016*Math.sin(6*t);
  r.rotation.set(.072*Math.sin(5*t),.32*Math.sin(t*3.8)-.15,.085*Math.sin(4.6*t));
  face15(r,Math.max(0,1-Math.abs(cycle-1.1)/.085),x.target.claimed?.9:0);
}
function flee15(x){
  const m=x.rat;
  drop(x,x.areas.filter(a=>a.userData.part==='rat'));
  scene.attach(m);x.rat=null;
  const right=new V15(1,0,0).applyQuaternion(camera.quaternion);
  right.y=0;right.normalize().multiplyScalar(x.target.id%2?1:-1);
  face15(m,0,1);
  mice15.push({m,right,t:0,start:m.position.clone(),q:m.quaternion.clone(),size:m.scale.clone()});
}
function break15(x,kind,at){
  const gold=kind==='gold',size=x.size;
  if(!calm()){
    const n=gold?14:12;
    for(let i=0;i<n;i++){
      if(pieces15.length>=56)scene.remove(pieces15.shift().m);
      const a=6.283*(i/n+.017*Math.sin(i*17)),u=Math.sin(i*8.1+at.y)*.5+.5;
      const m=new THREE.Mesh(chips15[+gold][i%3],chipMats15[+gold]);
      m.position.set(.26*Math.cos(a),.24*Math.sin(a),.12*(i%3-1)).multiplyScalar(size).applyQuaternion(camera.quaternion).add(at);
      m.rotation.set(i*.53,camera.rotation.y,a+.27);
      m.scale.setScalar(size*(gold?.19+.24*u:.22+.45*u));scene.add(m);
      const v=new V15(Math.cos(a)*(1.67+u*2.46),1.23+Math.sin(a)*(2.2+u*1.45),.92*Math.cos(i*7.4)-.56).applyQuaternion(camera.quaternion);
      pieces15.push({m,v,t:0,life:.72+u*.31,spin:8+u*10,scale:m.scale.x,settled:false});
    }
  }
  flashes15.push({p:at.clone(),gold,t:0,size,beam:false});
}
function move15(dt,elapsed){
  for(let i=mice15.length-1;i>=0;i--){
    const a=mice15[i],m=a.m,t=a.t+=elapsed;
    const u=clamp(t/.62,0,1),fade=calm()?clamp(1-t/.14,0,1):clamp((.79-t)/.16,0,1);
    if(fade<=0){scene.remove(m);mice15.splice(i,1);continue;}
    if(!calm()){
      m.position.copy(a.start).addScaledVector(a.right,1.58*u+.41*Math.max(0,t-.62)*4);
      m.position.y=a.start.y*(1-u)+.036*u+3.1*u*(1-u);
      m.quaternion.copy(a.q);m.rotateY((a.right.x>0?1:-1)*1.15*ease(u));m.rotateZ(.22*Math.sin(u*6.28));
      face15(m,Math.max(0,1-Math.abs(t-.62)*19),1-u);
    }
    m.scale.copy(a.size).multiplyScalar(fade);
  }
  for(let i=pieces15.length-1;i>=0;i--){
    const a=pieces15[i],m=a.m,t=a.t+=dt;
    if(t>=a.life){scene.remove(m);pieces15.splice(i,1);continue;}
    if(!a.settled){
      a.v.y-=13*dt;m.position.addScaledVector(a.v,dt);
      m.rotation.x+=dt*a.spin;m.rotation.z+=dt*a.spin*.59;
      if(m.position.y<.075&&a.v.y<0){
        m.position.y=.075;a.v.multiplyScalar(.52);a.v.y*=-.65;a.spin*=.45;
        m.rotation.set(Math.PI/2,0,m.rotation.z);a.settled=a.v.y<.83;
      }
    }
    m.scale.setScalar(a.scale*clamp((a.life-t)/.21,0,1));
  }
  for(let i=flashes15.length-1;i>=0;i--)if((flashes15[i].t+=elapsed)>.64)flashes15.splice(i,1);
}
function clean15(){
  for(const a of [...pieces15,...mice15])scene.remove(a.m);
  pieces15.length=mice15.length=flashes15.length=0;
  ctx15.clearRect(0,0,layer15.width,layer15.height);layer15.hidden=true;drawn=false;
}
// Original giantHitStar cadence (8 steps over 320ms, last tile held to 360ms).
// Giant battle view.js k-slice / kjWave expressed in local canvas coordinates.
// The same camera projection as the nine-frame star keeps these on the crate.
const cut = new Path2D('M0 73 L23 48 4 50 49 29 36 33 88 9 72 25 100 8 86 47 64 65 79 62 39 90Z');
function recoil(c, span, age, gold, beam) {
  const wave = age / .64;
  const edge = beam ? '#35cfff' : gold ? '#ffba32' : '#ff752e';
  c.save();
  c.rotate(-.07);
  const radius = span * (.28 + 1.02 * ease(wave)) * .48;
  c.globalAlpha = .7 * Math.min(1, wave/.2) * (1-wave);
  c.lineWidth = Math.max(1, .013*span*(1-wave));
  c.strokeStyle = edge;
  c.shadowColor = edge;
  c.shadowBlur = 9;
  c.beginPath();
  c.ellipse(0, 0, radius, radius/2.9, 0, 0, Math.PI*2);
  c.stroke();
  c.restore();
  if (age >= .48) return;
  const u = age / .48, k = ease(u);
  c.save();
  c.globalAlpha = .92 * Math.min(u/.29, (1-u)/.71);
  c.rotate(-Math.PI/10);
  c.scale(span*(.32+.76*k)/100, span*.00165);
  c.translate(-75+31*k, -40-21*k);
  const streak = c.createLinearGradient(4,0,92,0);
  streak.addColorStop(0,'#ff752e00');
  streak.addColorStop(.30, edge);
  streak.addColorStop(.61,beam?'#e2ffff':'#fff1aa');
  streak.addColorStop(.76,'#ffffff55');
  streak.addColorStop(1,'#ffffff00');
  c.fillStyle = streak;
  c.fill(cut);
  c.restore();
}

function light15(){
  // The overlay covers the whole view, so it is left out of the page while nothing on it is lit.
  const lit=!calm()&&(flashes15.length>0||[...live.values()].some(x=>x.target.kind==='gold'&&x.leaving<0));
  if(!lit){if(drawn){ctx15.setTransform(1,0,0,1,0,0);ctx15.clearRect(0,0,layer15.width,layer15.height);layer15.hidden=true;drawn=false;}return;}
  layer15.hidden=false;drawn=true;({W,H,scale:pxPerMetreAt1}=size());
  const c=ctx15,dpr=Math.min(devicePixelRatio||1,2);
  if(layer15.width!==Math.round(W*dpr)||layer15.height!==Math.round(H*dpr)){
    layer15.width=Math.round(W*dpr);layer15.height=Math.round(H*dpr);
  }
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  c.globalCompositeOperation='screen';
  for(const x of live.values()){
    if(x.target.kind!=='gold'||x.leaving>=0)continue;
    const p=project(x.g.position);if(!p.front)continue;
    const r=pxPerMetreAt1*x.g.scale.x/camera.position.distanceTo(x.g.position);
    for(let i=0;i<3;i++){
      const a=Math.pow(.5+.5*Math.sin(x.age*6.5+i*4),6);
      if(a<.02)continue;
      const pt=project(x.g.localToWorld(new V15(i===1?-.436:.436,i===2?-.436:.436,.49)));
      c.save();c.translate(pt.x*W,pt.y*H);c.scale(r*a*.16,r*a*.16);
      c.fillStyle='#fffbbc';c.beginPath();
      for(let j=0;j<8;j++){let t=j*Math.PI/4,s=j%2?.14:1;c.lineTo(Math.cos(t)*s,Math.sin(t)*s*1.43);}
      c.fill();c.restore();
    }
  }
  for(const {p,gold,t,size,beam} of flashes15){
    const at=project(p);if(!at.front)continue;
    const r=Math.min(W*.92,pxPerMetreAt1*size/camera.position.distanceTo(p));
    c.save();c.translate(at.x*W,at.y*H);
    function sheet(img,index,w,h,alpha){
      c.globalAlpha=alpha;
      c.drawImage(img,img.width/9*index,0,img.width/9,img.height,-w/2,-h/2,w,h);
    }
    if (at.x < -.45 || at.x > 1.45 || at.y < -.35 || at.y > 1.35) { c.restore(); continue; }
    const diameter = Math.min(W*(gold ? .51 : .42), Math.max(.23*W, r*1.72));
    if(t<.36){
      const span=diameter;
      sheet(beam?star15:palmStar,Math.min(8,Math.floor(t/.04)),span,span,1);
      if(gold)sheet(beam?arc15:palmArc,Math.min(8,Math.floor(t/.04)),span*1.3,span*1.3*290/384,.94);
      c.globalAlpha=1;
      const glow=c.createRadialGradient(0,0,0,0,0,r*(.6+t*2));
      glow.addColorStop(0,beam?'#c7f9ff':gold?'#fffada':'#ffe5b1');glow.addColorStop(.39,beam?'#06aeffbb':gold?'#ffb119aa':'#ff672776');glow.addColorStop(1,'#ff662000');
      c.fillStyle=glow;c.globalAlpha=.52*Math.max(0,1-t*5.5);c.fillRect(-r*2,-r*2,r*4,r*4);
    }
    recoil(c, diameter*1.33, t, gold, beam);
    for(let i=0;i<(gold?18:12);i++){
      const a=i*2.4,u=.5+.5*Math.sin(i*76.3),k=t/(.23+.32*u);
      if(k>=1)continue;
      const dist=r*(.19+(.6+.93*u)*ease(k));
      c.save();c.translate(Math.cos(a)*dist,Math.sin(a)*dist+r*t*t*2.7);c.rotate(a);
      c.globalAlpha=1-k*k;c.fillStyle=beam?'#88f6ff':gold?'#ffe65b':'#ffa13d';
      const l=r*(.05+.26*u)*(1-k),w=r*.012;
      c.beginPath();c.moveTo(-l,0);c.lineTo(0,-w);c.lineTo(w*2,0);c.lineTo(0,w);c.fill();
      c.fillStyle='#fffddd';c.fillRect(-l*.33,-w*.4,l*.4,w*.8);c.restore();
    }
    c.restore();
  }
}
// A hit light without shards, for a crate that a skill has already taken apart.
const flash = (point, kind, size) => { flashes15.push({ p: point.clone(), gold: kind === 'gold', size, t: 0, beam: true }); };
return { flash, shade: shade15, watch: watch15, flee: flee15, smash: break15, move: move15, clear: clean15, light: light15 };
}
