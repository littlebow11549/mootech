const {chromium}=require('playwright'), fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:'/tmp/uichrome/usr/lib/chromium/chromium-headless-shell',args:['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--disable-gpu-sandbox','--use-angle=swiftshader','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});let errors=[],responses=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url()); if(/SFX009|SFX027/.test(r.url()))responses.push([r.status(),r.url()]);});
await p.addInitScript(()=>{window.__qaStarts=[];const start=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...args){window.__qaStarts.push({duration:this.buffer?.duration,rate:this.playbackRate.value,time:this.context.currentTime});return start.apply(this,args)};});
await p.goto('http://localhost:8124/event/20261223_meow_palm/?from=game-center&dev=1&lang=zh',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.MeowPalm?.view&&document.body.dataset.cards==='ready',{timeout:60000});
await p.evaluate(()=>MeowPalm.manual(true));await p.locator('#coin').click();await p.waitForSelector('#selectScreen:visible');await p.locator('#start').click();await p.waitForFunction(()=>MeowPalm.screen==='play',{timeout:60000});await p.evaluate(async()=>await MeowPalm.audio.ready);
const result=await p.evaluate(async()=>{
 const m=MeowPalm,r=m.round,view=m.view;
 const lady=m.cfg.items.list.find(i=>i.id==='lady');if(!lady.ready)throw Error('Lady model not loaded');
 // Inject deterministic targets into the real stage. This is isolated dev QA, no change to gameplay code or player saves.
 const band=Object.keys(m.cfg.bands)[0];
 function hit(target,part){r.targets.push(target);view.spawn(target);m.step(.12); const c=r.strike(target.id,part,{x:0,z:0,yaw:0});if(!c)throw Error('Target contact refused');for(let i=0;i<20&&r.t<c.at+.02;i++)m.step(.04)}
 const at=r.t; hit({id:99001,kind:'wood',band,x:-.8,z:-3.5,yaw:-12,rider:true,born:at,dies:at+5,claimed:false},'rat');
 await new Promise(r=>setTimeout(r,260));
 hit({id:99002,kind:'lady',item:lady,band,x:.8,z:-4.4,yaw:10,rider:false,born:r.t,dies:r.t+5,claimed:false},'box');
 await new Promise(r=>setTimeout(r,250));return {heard:m.heard.filter(e=>e.name==='rat'||e.name==='lady'),starts:window.__qaStarts.slice(),counts:r.counts,loaded:m.audio.loaded,context:m.audio.context.state,gains:[m.cfg.sounds.rat.gain,m.cfg.sounds.lady.gain],source:m.cfg.items.list.find(i=>i.id==='lady').sound};
});
await p.screenshot({path:'meow-ui-evidence/hit-lady.png'});
// Complete a controlled isolated round with a test score, then open the real draw screen.
await p.evaluate(()=>{const m=MeowPalm;m.round.score=450;m.round.t=m.cfg.round.seconds-.05;m.step(.12)});await p.waitForSelector('#toDraw:visible');await p.locator('#toDraw').click();await p.waitForSelector('#draw:visible');await p.screenshot({path:'meow-ui-evidence/draw-zh.png'});
const draw=await p.locator('#draw').innerText();console.log(JSON.stringify({result,draw,responses,errors}));await b.close();if(errors.length||result.heard.length!==2||result.counts.rat!==1||result.counts.lady!==1||/試玩|示例|真實/.test(draw))process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
