const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const html=path.resolve(process.argv[2]),dir=path.resolve(process.argv[3]);
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
 let errors=[];
 try{
 for(const [index,id] of [[1,'gym'],[0,'street'],[2,'forest']]){
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
 p.on('pageerror',e=>errors.push(String(e)));
 p.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(-500));errors.push(m.text())}});
 await p.route('http://localhost:3917/**',r=>r.fulfill({path:html,contentType:'text/html'}));await p.goto('http://localhost:3917/?dev=1');
 await p.waitForFunction(()=>window.MeowPalm?.portrait);
 await p.evaluate(i=>{window.m=MeowPalm;window.v=m.view;m.portrait.manual(true);m.manual(true);m.seed(316);m.portrait.close();m.choose(i)},index);
 await p.click('#coin');await p.waitForFunction(()=>m.screen==='select');await p.evaluate(i=>m.choose(i),index);await p.click('#start');
 await p.waitForFunction(()=>m.screen==='play');
 console.log(id,await p.evaluate(()=>{
   const orig=v.render;v.render=()=>{};for(let j=0;j<25;j++)m.step(1/30);v.render=orig;v.render();
   return [v.camera.fov,m.round.targets.length,v.renderer.info.render.calls,v.renderer.info.render.triangles]
 }));
 if(await p.evaluate(()=>m.stage)!==id)throw Error(id);
 const shot=n=>p.screenshot({path:path.join(dir,id+n+'.jpg'),quality:95});
 await shot('Play');
 if(process.argv.includes('--movie'))await film(p,id);
 await p.evaluate(()=>{
   v.clear();
   v.idle(true);
 });
 for(let i=0;i<+(process.argv[4]||8);i++){
 const img=await p.evaluate(i=>{
   v.stand(i?2:0,i?-1:0,m.cfg.walk.pitch.start);v.update(.04,i*Math.PI/4,false);v.render();
   return v.renderer.domElement.toDataURL('image/jpeg',.95);
 },i);
 fs.writeFileSync(path.join(dir,id+i+'.jpg'),Buffer.from(img.split(',')[1],'base64'));
 }
 await p.close();
 }
 if(errors.length)throw Error(errors[0].slice(-500));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

async function film(p,id){
 await p.evaluate(async()=>{
   m.audio.unlock();await m.audio.ready;m.heard.length=0;
   window.cues=[];window.trace=[];window.fps=20;
 });
 for(let i=0;i<60;i++){
   await p.evaluate(i=>{
     m.walker.push(i<12?.28:i<25?-.28:0,i<14?.35:i<26?-.24:0);
     m.turner.set(.14*Math.sin(i*Math.PI/29.5));
     if([13,26,39,50].includes(i)){
       for(const t of m.round.targets){
         if(t.claimed||Math.hypot(t.x-m.walker.x,t.z-m.walker.z)>3.2||m.round.t-t.born<.24)continue;
         const q=v.project(v.camera.position.clone().set(t.x,m.cfg.bands[t.band].y,t.z));
         if(!q.front||q.x<0||q.x>1||q.y>.79||v.pick(q.x,q.y)?.part!=='box')continue;
         if(m.hitAt(q.x,q.y)?.claimed)break;
       }
     }
     m.step(1/fps);
     for(const a of m.heard.splice(0))cues.push({...a,at:i/fps+a.delay});
     trace.push([i,m.round.score,m.round.mp,m.walker.x,m.walker.z,m.turner.angle]);
   },i);
   await p.screenshot({path:path.join(dir,id+'F'+String(i).padStart(2,'0')+'.jpg'),quality:94});
 }
 const info=await p.evaluate(async()=>{
   const ctx=new OfflineAudioContext(1,Math.ceil(trace.length/fps*44100),44100),bank={};
   for(const a of cues){
     const clip=bank[a.file]??=await ctx.decodeAudioData(await (await fetch(a.file)).arrayBuffer());
     const node=ctx.createBufferSource(),g=ctx.createGain();node.buffer=clip;node.playbackRate.value=a.rate;
     g.gain.value=a.gain;node.connect(g).connect(ctx.destination);node.start(a.at);
   }
   const pcm=(await ctx.startRendering()).getChannelData(0);
   let raw='';for(let i=0;i<pcm.length;i+=8192)raw+=String.fromCharCode(...new Uint8Array(pcm.buffer,i*4,Math.min(8192,pcm.length-i)*4));
   return {trace,score:m.round.score,sounds:cues.map(({at,name})=>[at,name]),raw:btoa(raw)};
 });
 fs.writeFileSync(path.join(dir,id+'.raw'),Buffer.from(info.raw,'base64'));delete info.raw;
 fs.writeFileSync(path.join(dir,id+'.json'),JSON.stringify(info));
 console.log(id,info.score,info.sounds.length);
 if(!info.score||!info.sounds.length)throw Error('no impact');
}
