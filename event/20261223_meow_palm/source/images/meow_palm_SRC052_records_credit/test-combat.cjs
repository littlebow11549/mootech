const {chromium}=require('playwright'),fs=require('fs');
(async()=>{
 const label=process.argv[2]||'street',idx=['street','gym','forest'].indexOf(label);
 const b=await chromium.launch({executablePath:'/tmp/uichrome/usr/lib/chromium/chromium-headless-shell',args:['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--disable-gpu-sandbox','--use-angle=swiftshader','--autoplay-policy=no-user-gesture-required']});
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});let errors=[],responses=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,800))});p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());if(/SFX02[789]|SFX009|3D039/.test(r.url()))responses.push([r.status(),r.url()]);});
 await p.addInitScript(()=>{window.__starts=[];const old=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){window.__starts.push({duration:this.buffer?.duration,rate:this.playbackRate.value,time:this.context.currentTime});return old.apply(this,a)};});
 await p.goto('http://localhost:8124/event/20261223_meow_palm/?from=game-center&dev=1&lang=zh',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.MeowPalm?.view,null,{timeout:60000});await p.evaluate(()=>MeowPalm.manual(true));await p.locator('#coin').click();await p.waitForSelector('#selectScreen:visible');await p.locator('#thumbs button').nth(idx).click();await p.locator('#start').click();await p.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:120000});await p.evaluate(async()=>await MeowPalm.audio.ready);
 const res=await p.evaluate(label=>{const m=MeowPalm,r=m.round,v=m.view,n=[];v.scene.traverse(o=>{if(o.isMesh&&o.userData.surfaceRefine&&o.visible)n.push({name:o.name,kind:o.userData.surfaceRefine,trophy:o.geometry?.userData?.trophySurface35||null});});
 const at=label==='gym'?[0,2,Math.PI]:label==='street'?[5.5,0,Math.PI/2]:[0,5,Math.PI];v.stand(at[0],at[1],-3);v.update(.01,at[2],true);v.render();
 return {stage:m.stage,refine:n,viewStats:v.stats};},label);
 await p.screenshot({path:'meow-ui-evidence/release-'+label+'-material.png'});
 let combat=null;if(label==='street'){
   combat=await p.evaluate(async()=>{const m=MeowPalm,r=m.round,v=m.view,lady=m.cfg.items.list.find(i=>i.id==='lady'),band='near';v.stand(0,0);v.update(.01,0,true);
     function spawn(target){r.targets.push(target);v.spawn(target);}const ts=r.t;
     spawn({id:99101,kind:'wood',band,x:-6,z:-2,yaw:-70,rider:false,born:ts,dies:ts+8,claimed:false});
     spawn({id:99102,kind:'wood',band,x:6,z:-2,yaw:70,rider:false,born:ts,dies:ts+8,claimed:false});m.step(.08);
     const arrows=['edgeL','edgeR'].map(id=>{const e=document.getElementById(id);return {id,hidden:e.hidden,art:e.dataset.art,pic:getComputedStyle(e).backgroundImage}});
     return {arrows};});
   await p.screenshot({path:'meow-ui-evidence/release-arrows.png'});
   const hits=await p.evaluate(async()=>{const m=MeowPalm,r=m.round,v=m.view,lady=m.cfg.items.list.find(i=>i.id==='lady');if(!lady.ready)throw Error('Missing lady');const band='near';
     function hit(target,part){r.targets.push(target);v.spawn(target);m.step(.12);const c=r.strike(target.id,part,{x:0,z:0,yaw:0});if(!c)throw Error('Contact refused');for(let i=0;i<20&&r.t<c.at+.02;i++)m.step(.04);}
     hit({id:99201,kind:'wood',band,x:-.8,z:-3.5,yaw:-12,rider:true,born:r.t,dies:r.t+5,claimed:false},'rat');await new Promise(r=>setTimeout(r,160));
     hit({id:99202,kind:'lady',item:lady,band,x:.8,z:-4.4,yaw:10,rider:false,born:r.t,dies:r.t+5,claimed:false},'box');
     r.mp=0;m.cast('flurry');const before=m.heard.filter(e=>e.name==='flurryVoice').length;
     m.fire();m.audio.play('waveVoice');r.mp=100;m.cast('flurry');m.audio.play('waveVoice');
     await new Promise(r=>setTimeout(r,240));return {heard:m.heard.filter(e=>['rat','lady','waveVoice','flurryVoice'].includes(e.name)),before,starts:window.__starts,counts:r.counts,mp:r.mp,audioLoaded:m.audio.loaded,context:m.audio.context.state};
   });combat={...combat,...hits};
 }
 const result={label,res,combat,responses,errors};console.log(JSON.stringify(result));await b.close();
 if(errors.length||!res.refine.length||res.stage!==label||combat&& (combat.arrows.some(a=>a.hidden||!a.pic.includes('IMG01'))||combat.before||combat.heard.filter(x=>x.name==='rat').length!==1||combat.heard.filter(x=>x.name==='lady').length!==1||combat.heard.filter(x=>x.name==='waveVoice').length!==1||combat.heard.filter(x=>x.name==='flurryVoice').length!==1))process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
