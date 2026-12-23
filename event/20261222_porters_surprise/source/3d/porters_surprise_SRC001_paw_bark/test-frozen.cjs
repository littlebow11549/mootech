const fs=require('fs'),{chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/tmp/icon-chrome/chromium',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'no-preference'});const errors=[],bad=[];p.on('pageerror',e=>{errors.push(String(e));console.log('pageerror',String(e))});p.on('response',r=>{if(r.status()>=400)bad.push([r.status(),r.url()])});await p.goto('http://127.0.0.1:8189/event/20261222_porters_surprise/?lang=zh',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__porterQA?.mode==='idle',null,{timeout:120000});
await p.evaluate(()=>__porterQA.freeze());await p.screenshot({path:'frozen-rest.png'});
const info=await p.evaluate(()=>({pads:__porterQA.pads,audio:__porterQA.audio,mode:__porterQA.mode}));
await p.touchscreen.tap(195,438);const clicked=await p.evaluate(()=>__porterQA.greeting);console.log('clicked',clicked);
if(!clicked)throw Error('actual dog click missed');
await p.evaluate(()=>__porterQA.advance());
const trace=await p.evaluate(async()=>{let samples=[];const t=performance.now();while(performance.now()-t<2800){samples.push({jaw:__porterQA.jaw,barkTime:__porterQA.barkTime});await new Promise(r=>setTimeout(r,20))}return samples});
console.log('AUDIO',JSON.stringify({peak:Math.max(...trace.map(x=>x.jaw)),samples:trace.length,active:trace.filter(x=>x.barkTime!==null).length}));
await p.evaluate(()=>__porterQA.pose(.49,0));await p.screenshot({path:'frozen-mouth-rest.png'});
await p.evaluate(()=>__porterQA.pose(.49,.93));await p.screenshot({path:'frozen-mouth-bark.png'});
await p.evaluate(()=>__porterQA.pose(1.23,.93));await p.screenshot({path:'frozen-paws.png'});
fs.writeFileSync('frozen-audit.json',JSON.stringify({info,clicked,errors,bad,trace},null,2));console.log('DONE',JSON.stringify({info,clicked,errors,bad,peak:Math.max(...trace.map(x=>x.jaw))}));await b.close()})().catch(e=>{console.error(e);process.exit(1)})
