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
 await require('./trial-page.cjs')(p,process.argv[2]);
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
 const assert=require('node:assert/strict');
 console.log('focus',await p.evaluate(async()=>{
  const t=m.round.targets.find(t=>t.kind==='wood'&&t.yaw===-12);
  focusBox(t);
  await m.audio.ready;
  window.trace=[];window.cues=[];window.fps=30;m.heard.length=0;
  window.aim=m.turner.angle;
  window.sheets=new Set();
  const draw=CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage=function(img,...a){
    if(this.canvas.className==='mp-hits'&&img.width>=2448)sheets.add(img.tagName+'-'+img.width);
    return draw.call(this,img,...a);
  };
  return [t.id,v.pick(.5,.43).id,m.round.score];
 }));
 for(let i=0;i<66;i++){
  const record=await p.evaluate(i=>{
    if(i===4)m.cast('wave');
    if(i>=15&&i<=23)m.turner.set(aim+.425*(.5-.5*Math.cos((i-14)*Math.PI/9)));
    if(i===24)m.cast('beam');
    sheets.clear();m.step(1/fps);
    const orb=v.camera.getObjectByName('PalmLight');
    for(const el of document.querySelectorAll('#pops .mp-pop'))for(const a of el.getAnimations()){
      if(!a.__held){a.pause();a.__held=true;a.currentTime=0}
      else a.currentTime+=1000/fps;
      if(a.currentTime>=a.effect.getTiming().duration)a.finish();
    }
    for(const a of m.heard.splice(0))cues.push({...a,at:i/fps+a.delay});
    const f=[i,m.round.score,m.round.mp,orb.visible,[...sheets]];
    trace.push(f);return f;
  },i);
  if([4,9,12,35,44,58].includes(i))console.log(record);
  await shot('F'+String(i).padStart(3,'0'));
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
 const single=info.trace.slice(4,24), sweep=info.trace.slice(24);
 assert(single.some(r=>r[4].includes('CANVAS-2448')) && !single.some(r=>r[4].includes('IMG-2448')));
 assert(sweep.some(r=>r[4].includes('IMG-2448')) && !sweep.some(r=>r[4].includes('CANVAS-2448')));
 assert.equal(single.at(-1)[1],9);
 assert.equal(sweep.at(-1)[2],50);
 assert(!single.at(-1)[3]);
 console.log('PASS orange palm / blue kick',id,info.score,info.sounds.length);
 if(errors.length)throw Error(errors[0].slice(0,400));
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(-430));process.exitCode=1});
