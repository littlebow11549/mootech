const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [base,dir,compare]=process.argv.slice(2);
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage();
 p.on('console',m=>{if(!m.text().includes('ReadPixels'))console.log(m.text().slice(0,500))});
 p.on('pageerror',e=>console.log(e.message));
 await p.route('**/stage35',r=>r.fulfill({contentType:'text/html',body:'<canvas></canvas>'}));
 await p.goto(''+base+'/event/20261223_meow_palm/stage35');
 await p.evaluate(async old=>{
  const T=await import('./assets/js/vendor/three-gltf.min.js');
  const canvas=document.querySelector('canvas'),r=new T.WebGLRenderer({canvas,antialias:true}),s=new T.Scene(),c=new T.PerspectiveCamera(27,1,.025,10);
  s.background=new T.Color(0x14243e);
  r.setSize(640,640);
  const {url,coat}=old?await import('./source/3d/meow_palm_SRC034_miao/motion.js'):await import('./source/3d/meow_palm_SRC035_stride/motion.js');
  const {scene:root,animations}=await new T.GLTFLoader().loadAsync(url);
  coat(root);
  let Texture;root.traverse(o=>{if(o.material?.map)Texture=o.material.map.constructor});
  function fromCanvas(c){const t=new Texture(c);t.needsUpdate=true;return t;}
  const canvasBG=document.createElement('canvas');
  canvasBG.width=canvasBG.height=768;
  const ctx=canvasBG.getContext('2d');
  const g=ctx.createRadialGradient(326,304,50,336,300,530);
  g.addColorStop(0,'#466182');g.addColorStop(.64,'#1e304d');g.addColorStop(1,'#090f20');
  ctx.fillStyle=g;ctx.fillRect(0,0,768,768);
  const bg=fromCanvas(canvasBG);bg.colorSpace=T.SRGBColorSpace;s.background=bg;
  const floorCanvas=document.createElement('canvas');floorCanvas.width=floorCanvas.height=128;
  const fc=floorCanvas.getContext('2d'),fall=fc.createRadialGradient(64,64,6,64,64,64);
  fall.addColorStop(0,'rgba(0,0,8,.82)');fall.addColorStop(1,'rgba(0,0,8,0)');
  fc.fillStyle=fall;fc.fillRect(0,0,128,128);
  const floor=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshBasicMaterial({map:fromCanvas(floorCanvas),transparent:true,depthWrite:false}));
  floor.rotation.x=-Math.PI/2;floor.scale.set(.56,.31,1);s.add(floor);
  s.add(root,new T.HemisphereLight(0xfff8ef,0xb2bde2,1.62));
  function key(col,x,y,z,n){const l=new T.DirectionalLight(col,n);l.position.set(x,y,z);s.add(l)}
  key(0xffefdd,-3,4,3,2.31);key(0x85cfff,2,2,-3,3.3);key(0xffba7d,-2,1,-2,2.16);
  const mix=new T.AnimationMixer(root),all={};
  for(let a of animations)all[a.name.slice(5)]=mix.clipAction(a);
  console.log(Object.keys(all));
  root.traverse(o=>{if(o.isMesh)console.log(o.name,o.material.name,JSON.stringify(o.morphTargetDictionary))});
  window.frame=([name,t,x,y,z,d,yaw,blink,brow,tilt=0,say=0])=>{
   mix.stopAllAction();const act=all[name];act.reset().play();act.time=t+.03333333;mix.update(0);
   root.traverse(o=>{if(!o.morphTargetDictionary)return;for(let k of ['L','R'])for(let [a,w] of [['blink',blink],['brow',brow]]){
     let i=o.morphTargetDictionary[a+k];if(i!=null)o.morphTargetInfluences[i]=w||0;
   }});
   const cue=[[0,0,0,0],[.16,0,0,0],[.24,.22,.6,0],[.36,.79,.13,0],[.48,.16,0,.72],[.57,.08,.1,.05],[.69,.55,.39,0],[.82,.15,.45,0],[.9,.04,.04,.35],[1.03,.42,.33,.1],[1.18,.25,.14,.13],[1.31,.04,0,.32],[1.49,.86,.12,0],[1.59,.34,.16,0],[1.67,0,0,0]];
   if (say>0&&say<1.67) {
     const j=cue.findIndex(a=>a[0]>=say),a=cue[j-1],b=cue[j],t=(say-a[0])/(b[0]-a[0]);
     root.traverse(o=>{if(o.morphTargetDictionary?.jawOpen==null)return;
       ['jawOpen','mouthWide','mouthRound'].forEach((k,i)=>o.morphTargetInfluences[o.morphTargetDictionary[k]]=a[i+1]+t*(b[i+1]-a[i+1]));
     });
   }else root.traverse(o=>{if(o.morphTargetDictionary?.jawOpen!=null)o.morphTargetInfluences.fill(0,0,4)});
   c.position.set(x+d*Math.sin(yaw),y+d*tilt,z+d*Math.cos(yaw));c.lookAt(x,y,z);r.render(s,c);
   return canvas.toDataURL('image/jpeg',.98);
  };
 },compare==='v9');
 fs.mkdirSync(dir,{recursive:true});
 const shots={};
 const take=(frames,pose)=>{
   for(let i=0;i<frames;i++)shots['M'+String(Object.keys(shots).length).padStart(3,'0')]=pose(i/30,i/frames);
 };
 const wink=t=>Math.pow(Math.max(0,1-Math.abs(t-.2)/.126),.65);
 if (compare) {
   Object.assign(shots,{
      charge:['Charge',.65,0,.50,0,2.33,0,0,.36,.024],
      walk:['Walk',.133333,0,.46,0,2.38,1.20,0,.28,.09],
      run:['Run',1/3,0,.47,0,2.36,1.24,0,.24,.08],
      kick:['Sweep',.60,0,.49,.026,2.5,.86,0,.74,.10]
   });
 } else {
   take(60,(t,u)=>['Charge',Math.min(1.499,Math.max(0,t-.23)),0,.50,.03,2.38,.06*Math.sin(u*Math.PI),wink(t),.33,.024,t-.20]);
   take(60,(t,u)=>['Walk',t%1,0,.49,0,2.38,.15+1.19*u,0,.1,.07]);
   take(40,(t,u)=>['Run',t%(2/3),0,.49,0,2.47,1.52-.76*u,0,.28,.085]);
   take(40,(t,u)=>['Sweep',t,0,.49,.04,2.51,.97-.35*u,0,.66,.083]);
   take(40,(t,u)=>['Sweep',t,0,.49,.055,2.52,-1.17+.37*u,0,.66,.104]);
 }
 for(let [n,arg] of Object.entries(shots)){
 const jpeg=await p.evaluate(arg=>frame(arg),arg);fs.writeFileSync(path.join(dir,n+'.jpg'),Buffer.from(jpeg.split(',')[1],'base64'));
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
