const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const gym27=process.argv.includes('--gym27'),strike=gym27||process.argv.includes('--strike25');
const html=path.resolve(process.argv[2]),dir=path.resolve(process.argv[3]);
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
 let errors=[];
 try{
 for(const [index,id] of (process.argv.includes("--all")?[[1,"gym"],[0,"street"],[2,"forest"]]:[[1,"gym"]])){
 const p=await b.newPage({viewport:process.argv.includes('--reference')||strike?{width:450,height:800}:{width:390,height:844},deviceScaleFactor:process.argv.includes('--reference')?2:gym27?1.2:1});
 p.on('pageerror',e=>errors.push(String(e)));
 p.on('console',m=>{if(m.type()==="error"||m.text().includes('using the stand-in')){console.log(m.text().slice(-470));errors.push(m.text())}});
 await p.route('http://localhost:3917/**',r=>r.fulfill({path:html,contentType:'text/html'}));await p.goto('http://localhost:3917/?dev=1');
 await p.waitForFunction(()=>window.MeowPalm?.view);
 await p.evaluate(i=>{window.m=MeowPalm;window.v=m.view;m.manual(true);m.seed(5268);m.choose(i)},index);
 await p.click('#coin');await p.waitForFunction(()=>m.screen==='select');await p.evaluate(i=>m.choose(i),index);await p.click('#start');
 await p.waitForFunction(()=>m.screen==='play');
 console.log(id,await p.evaluate(()=>{
   const orig=v.render;v.render=()=>{};window.hits=[];
   window.attack=t=>{
     if(!t)return;
     const q=v.project(v.camera.position.clone().set(t.x,m.cfg.bands[t.band].y,t.z));
     if(!q.front||q.x<0||q.x>1||q.y>.79||v.pick(q.x,q.y)?.part!=='box')return;
     if(m.hitAt(q.x,q.y)?.claimed)hits.push(t.id);
   };
   for(let j=0;j<553;j++){
     if(j<552&&j>=456&&j%16===8)attack(m.round.targets.find(t=>t.band==='near'&&Math.abs(t.yaw)<18&&!t.claimed&&!t.rider&&m.round.t-t.born>.22));
     m.step(1/24)
   }v.render=orig;v.render();
   return [hits,m.round.combo,v.camera.fov,m.round.targets.length,v.renderer.info.render.calls,v.renderer.info.render.triangles]
 }));
 if(await p.evaluate(()=>m.stage)!==id)throw Error(id);
 const shot=n=>p.screenshot({path:path.join(dir,id+n+'.jpg'),quality:95});
 await p.waitForTimeout(950);
 if(strike)await p.waitForFunction(()=>m.audio.playing===m.stage);
 await shot('Play');
 console.log(await p.evaluate(()=>[m.round.score,m.art.failed.length,getComputedStyle(document.getElementById('hudTop'),'::before').backgroundImage.slice(0,40)]));
 if(id==='gym'&&process.argv.includes('--movie'))await film(p,id);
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
   window.cues=[];window.trace=[];window.fps=24;
 });
 for(let i=0;i<(process.argv.includes('--reference')?17:gym27?144:96);i++){
   await p.evaluate(i=>{
     m.walker.push(i<12?-.031:i<22?0:i<38?.16:i<56?-.17:0,i<12?.43:i<23?0:i<47?.67:i<64?.28:i>=78?-.49:0);
     m.turner.set(i<16?.076*Math.sin(i*Math.PI/32):.076+.16*Math.sin((i-16)*Math.PI/40));
     if([12,24,39,52,65,78,92].includes(i)){
       const sorted=[...m.round.targets].sort((a,b)=>Number(b.kind==='gold')-Number(a.kind==='gold')||b.x-a.x);
       for(const t of sorted){
         if(t.claimed||Math.hypot(t.x-m.walker.x,t.z-m.walker.z)>3.2||m.round.t-t.born<.2)continue;
         const n=hits.length;attack(t);if(hits.length>n)break;
       }
     }
     if(i>=96){
       m.walker.push(i<123?-.3:0,i<115?-.28:i<136?.54:0);
       m.turner.set(.076-.16*Math.sin((i-96)*Math.PI/53));
       if([108,124].includes(i))for(const t of m.round.targets){
         if(t.claimed||Math.hypot(t.x-m.walker.x,t.z-m.walker.z)>3.2||m.round.t-t.born<.2)continue;
         const n=hits.length;attack(t);if(hits.length>n)break;
       }
     }
     m.step(1/fps);
     for(const el of document.querySelectorAll('#pops .mp-pop'))for(const a of el.getAnimations()){
       if(!a.__held){a.pause();a.__held=true;a.currentTime=0}
       else a.currentTime+=1000/fps;
       if(a.currentTime>=a.effect.getTiming().duration)a.finish();
     }
     for(const a of m.heard.splice(0))cues.push({...a,at:i/fps+a.delay});
     trace.push([i,m.round.score,m.round.mp,m.walker.x,m.walker.z,m.turner.angle]);
   },i);
   await p.screenshot({path:path.join(dir,id+'F'+String(i).padStart(2,'0')+'.jpg'),quality:gym27?98:94});
 }
 const info=await p.evaluate(async()=>{
   const ctx=new OfflineAudioContext(m.cfg.score25?2:1,Math.ceil(trace.length/fps*44100),44100),bank={};
   if(m.cfg.score25){
     const spec=m.cfg.score25[m.stage];
     const track=ctx.createBufferSource(),gain=ctx.createGain();
     track.buffer=await ctx.decodeAudioData(await (await fetch(spec.src)).arrayBuffer());
     gain.gain.value=spec.level*m.cfg.volume;track.connect(gain).connect(ctx.destination);
     track.loop=true;track.loopStart=spec.start;track.loopEnd=spec.end;track.start(0,553/24);
   }
   for(const a of cues){
     const clip=bank[a.file]??=await ctx.decodeAudioData(await (await fetch(a.file)).arrayBuffer());
     const node=ctx.createBufferSource(),g=ctx.createGain();node.buffer=clip;node.playbackRate.value=a.rate;
     g.gain.value=a.gain*(m.cfg.score25?m.cfg.volume:1);node.connect(g).connect(ctx.destination);node.start(a.at);
   }
   const rendered=await ctx.startRendering();
   let pcm=rendered.getChannelData(0);
   if(rendered.numberOfChannels===2){
     const left=pcm,right=rendered.getChannelData(1);pcm=new Float32Array(left.length*2);
     for(let i=0;i<left.length;i++){pcm[i*2]=left[i];pcm[i*2+1]=right[i]}
   }
   let raw='';for(let i=0;i<pcm.length;i+=8192)raw+=String.fromCharCode(...new Uint8Array(pcm.buffer,i*4,Math.min(8192,pcm.length-i)*4));
   return {trace,score:m.round.score,sounds:cues.map(({at,name})=>[at,name]),raw:btoa(raw)};
 });
 fs.writeFileSync(path.join(dir,id+'.raw'),Buffer.from(info.raw,'base64'));delete info.raw;
 fs.writeFileSync(path.join(dir,id+'.json'),JSON.stringify(info));
 console.log(id,info.score,info.sounds.length);
 if(info.score<=6||!info.sounds.length)throw Error('no impact');
}
