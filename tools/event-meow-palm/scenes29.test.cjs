const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const html=path.resolve(process.argv[2]),dir=path.resolve(process.argv[3]);
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
 let errors=[];
 try{
 for(const [index,id] of (process.argv.includes("--all")?[[1,"gym"],[0,"street"],[2,"forest"]]:[[1,"gym"]])){
 const p=await b.newPage({viewport:{width:450,height:800},deviceScaleFactor:process.argv.includes('--reference')?2:1.2});
 p.on('pageerror',e=>errors.push(String(e)));
 p.on('console',m=>{if(m.type()==="error"||m.text().includes('using the stand-in')){console.log(m.text().slice(0,480));errors.push(m.text())}});
 await p.route('http://localhost:3917/**',r=>r.fulfill({path:html,contentType:'text/html'}));await p.goto('http://localhost:3917/?dev=1');
 await p.waitForFunction(()=>window.MeowPalm?.view);
 await p.evaluate(i=>{window.m=MeowPalm;window.v=m.view;m.manual(true);m.seed(224);m.choose(i)},index);
 await p.click('#coin');await p.waitForFunction(()=>m.screen==='select');await p.evaluate(i=>m.choose(i),index);await p.click('#start');
 await p.waitForFunction(()=>m.screen==='play',null,{timeout:90000});
 const shot=name=>p.screenshot({path:path.join(dir,id+name+'.jpg'),quality:97});
 const pauseRender=await p.evaluate(()=>{
   const draw=v.render;v.render=()=>{};
   window.advance=(s)=>{for(let t=0;t<s;t++)m.step(1/30)};
   window.focusBox=(t,xi=.5,yi=.43)=>{
     m.turner.set(Math.atan2(t.x-m.walker.x,m.walker.z-t.z));
     for(let k=0;k<5;k++){
       m.step(.0001);
       const q=v.project(v.camera.position.clone().set(t.x,m.cfg.bands[t.band].y,t.z));
       m.turner.set(m.turner.angle+(q.x-xi)*v.camera.aspect*1.68);
       m.turner.tiltBy((yi-q.y)*95);
     }
     m.step(.0001);
   };
   // Play eight real aimed shots before returning the camera to the middle of the court.
   for(let j=0;j<8;j++){
     advance(j===0?391:18);
     const t=m.round.targets.filter(t=>!t.claimed&&!t.rider&&t.kind==='wood'&&m.round.t-t.born>.26).sort((a,b)=>Math.abs(a.yaw)-Math.abs(b.yaw))[0];
     if(t){focusBox(t);m.cast('wave')}
     m.turner.set(0);m.turner.tiltBy(-8-m.turner.pitch);
   }
   advance(11+56*3);
   window.coinBox=null;
   for(let j=0;j<182;j++){
     const t=m.round.targets.find(t=>t.kind==='gold'&&t.yaw===12&&m.round.t-t.born>.3&&t.dies-m.round.t>1.16);
     if(t){window.coinBox=t;break}
     advance(3);
   }
   if(coinBox){
     m.turner.set(coinBox.yaw*Math.PI/180-.22);
     m.turner.tiltBy((coinBox.band==='near'?-10:-5)-m.turner.pitch);
   }
   v.render=draw;m.step(.001);
   return [m.stage,m.round.t,m.round.score,m.round.mp,coinBox?.band,coinBox?.yaw,v.renderer.info.render.calls,v.renderer.info.render.triangles];
 });
 console.log(id,pauseRender);
 if(errors.length)throw Error(errors[0].slice(0,400));
 await p.waitForFunction(()=>!document.querySelector("#pops .mp-pop"));await shot('Play');
 const gold=await p.evaluate(()=>{
   if(!coinBox)return false;
   const draw=v.render;v.render=()=>{};
   focusBox(coinBox);v.render=draw;m.step(.001);
   const t=v.pick(.5,.43);return t.id===coinBox.id;
 });
 if(!gold)throw Error(id+' missed the seeded gold target');
 {
   await p.click('[data-skill=wave]');
   const result=await p.evaluate(()=>{const before=m.round.score; m.step(.23);return m.round.score-before});
   if(result!==10)throw Error('Gold score delta '+result);
   console.log(id,'+10');
 }
 await p.evaluate(()=>{v.clear();v.idle(true);v.stand(0,0,-8);v.update(.52,0,false);v.render()});
 const capture=async(name,theta=0,time=0,dx=0,z=0,tilt=-8)=>{
   const url=await p.evaluate(([yaw,dt,x,z,tilt])=>{
     v.stand(x,z,tilt);v.update(dt,yaw,false);v.render();
     return v.renderer.domElement.toDataURL('image/jpeg',.96);
   },[theta,time,dx,z,tilt]);
   fs.writeFileSync(path.join(dir,id+name+'.jpg'),Buffer.from(url.split(',')[1],'base64'));
 };
 await capture('Front');
 await capture('Breeze',0,.79);
 if(process.argv.includes('--turn')){
   for(let i=1;i<8;i++)await capture('Turn'+i,i*Math.PI/4,.13,1.3,-.57,-6);
   await capture('Home',Math.PI*2,.1);
 }
 if(process.argv.includes('--motion')){
   await p.evaluate(()=>v.resize(300,534));
   for(let i=0;i<42;i++){
     const a=i/41;
     await capture('-'+String(i).padStart(3,'0'),.087*Math.sin(a*6.283),1/14,.41*a,-1.29*a,-8+1.6*a);
   }
 }
 if(errors.length)throw Error(errors[0].slice(0,400));
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(-430));process.exitCode=1});
