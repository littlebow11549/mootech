const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),val=require('gltf-validator');
const folder=path.join(__dirname,'review');
(async()=>{
fs.mkdirSync(folder,{recursive:true});
const stats={};
for(const f of fs.readdirSync(__dirname).filter(f=>f.endsWith('.glb'))){
 const src=fs.readFileSync(path.join(__dirname,f));
 const r=await val.validateBytes(src);
 const a=stats[f]={bytes:src.length,triangles:r.info.totalTriangleCount,errors:r.issues.numErrors,warnings:r.issues.numWarnings};
 console.log(f,a,r.issues.messages.filter(m=>m.severity<2).slice(0,2));
}
fs.writeFileSync(path.join(folder,'stats.json'),JSON.stringify(stats,null,2)+'\n');
const br=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
try {
 const p=await br.newPage();
 p.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(-320))});
 await p.route('**/check38',r=>r.fulfill({contentType:'text/html',body:'<body></body>'}));
 // Expose the very same contour shader in this diagnostic page only.
 await p.route('**/assets/js/scene.js',async r=>{
   const source=await r.fetch();
   await r.fulfill({response:source,body:(await source.text())+'\nexport {contour24};'});
 });
 await p.goto((process.argv[2]||'http://127.0.0.1:3932')+'/event/20261223_meow_palm/check38');
 const out=await p.evaluate(async()=>{
  const T=await import('./assets/js/vendor/three-gltf.min.js');
  const {contour24}=await import('./assets/js/scene.js');
  const {loadModel}=await import('./assets/js/stages.js');
  const {installMobile}=await import('./source/3d/meow_palm_SRC038_mobile/mobile.js');
  const {CONFIG}=await import('./assets/js/config.js');
  const asset={...CONFIG.props};
  history.replaceState({},'',location.pathname+'?lite=1');
  installMobile(CONFIG);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.01,20),r=new T.WebGLRenderer({antialias:true});
  r.setSize(360,360);
  scene.background=new T.Color(0x172747);
  const light=new T.DirectionalLight(0xffdcbe,2.5),rim=new T.DirectionalLight(0xe9f8ff,3.1);
  light.position.set(1,2,3);rim.position.set(-2,1,-2);scene.add(light,rim,new T.HemisphereLight(0xfff5dd,0xd4dae8,1.5));
  const result=document.createElement('canvas'),c=result.getContext('2d');result.width=1440;result.height=1080;
  const add=(obj,i,x,y,z,px,py,pz)=>{
   camera.position.set(x,y,z);camera.lookAt(px,py,pz);scene.add(obj);r.render(scene,camera);
   c.drawImage(r.domElement,i%4*360,Math.floor(i/4)*360);scene.remove(obj);
  };
  const leg=(await loadModel(CONFIG.props.kickFoot,CONFIG.load)).root;
  CONFIG.mobile38.foot(leg);
  add(leg,0,.02,.55,.26,0,-.05,.02);
  add(leg,1,.48,.1,.27,0,-.05,.04);
  add(leg,2,.22,-.3,-.48,0,-.05,.07);
  add(leg,3,1.22,-.18,.78,0,0,.34);
  for(const [j,name] of ['wood','gold','pawL','pawR'].entries()){
   const old=(await loadModel(asset[name],CONFIG.load)).root;
   const low=(await loadModel(CONFIG.props[name+'Far']||CONFIG.props[name],CONFIG.load)).root;
   if(j>=2){contour24(old);contour24(low);}
   for(const [i,obj] of [old,low].entries()){
     if(j<2)add(obj,4+4*i+j,1.46,.84,2.21,0,0,0);
     else add(obj,4+4*i+j,(j===2?-1:1)*.41,.43,.35,0,0,.07);
   }
  }
  return result.toDataURL('image/jpeg',.95);
 });
 fs.writeFileSync(path.join(folder,'comparison.jpg'),Buffer.from(out.split(',')[1],'base64'));
}finally{await br.close()}
if(Object.values(stats).some(d=>d.errors))throw Error('invalid GLB');
})();
