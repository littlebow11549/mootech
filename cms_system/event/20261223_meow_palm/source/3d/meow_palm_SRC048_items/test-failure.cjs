const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:'/tmp/icon-chrome/chromium',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 let audit=[];
 for(const [index,label] of [[0,'failure']]){
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,reducedMotion:'reduce'});
  const p=await ctx.newPage();const errors=[],requests=[],bad=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>{if(r.url().includes('SRC048_items'))requests.push(r.url().split('/').pop())});p.on('response',r=>{if(r.status()>=400)bad.push([r.status(),r.url()])});
  if(label==='failure')await p.route('**/SRC048_items/time.glb',r=>r.fulfill({status:503,body:'fixture'})); // path below handles real source folder
  if(label==='failure')await p.route('**/meow_palm_SRC048_items/time.glb',r=>r.fulfill({status:503,body:'fixture'}));
  await p.goto('http://127.0.0.1:8182/event/20261223_meow_palm/?dev=1&coins=5&lang=en',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.MeowPalm?.view,null,{timeout:60000});
  await p.locator('#slot').tap();await p.waitForFunction(()=>MeowPalm.screen==='select');
  await p.locator('#thumbs button').nth(index).tap();
  await p.evaluate(()=>{MeowPalm.manual(true);MeowPalm.seed(100);});
  await p.locator('#start').tap();await p.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:120000});
  const ready=await p.evaluate(()=>MeowPalm.cfg.items.list.map(i=>[i.id,!!i.ready,!!i.shown])); 
  if(label!=='failure'){
   if(!ready.slice(0,3).every(i=>i[1]))throw Error(JSON.stringify(ready));
   // actual normal round spawn using unchanged game rules, manually advance elapsed time
   const a=await p.evaluate(()=>{for(let n=0;n<100;n++){MeowPalm.round.tick(.1,{x:0,z:0,yaw:0});const x=MeowPalm.round.targets.find(t=>t.item);if(x)return {id:x.kind,t:MeowPalm.round.t,x:x.x,z:x.z}}return null});
   // Fixed placement for a size/composition comparison, not simultaneous rule-state: actual runtime GLBs, perspective, HUD.
   const fixture=await p.evaluate(()=>{
    const {view,round,cfg}=MeowPalm;view.clear();round.targets.length=0;
    const ids=[];
    for(let n=0;n<3;n++){const item=cfg.items.list[n];const target={id:800+n,kind:item.id,item,rider:false,band:'mid',yaw:[-11,0,11][n],x:[-1.11,0,1.11][n],z:-5.2,born:round.t,dies:round.t+20,claimed:false};view.spawn(target);ids.push(target.id)}
    for(let j=0;j<10;j++)view.update(.04,0,false);view.render();return ids.map(id=>view.where(id));
   });
   await p.screenshot({path:'trial-review/'+label+'.png'});
   audit.push({label,ready,normalItem:a,fixture,errors,requests,bad,screen:await p.evaluate(()=>MeowPalm.screen)});
  }else{
   const firstRequests=requests.slice();await p.unroute('**/meow_palm_SRC048_items/time.glb');await p.unroute('**/SRC048_items/time.glb');const retry=await p.evaluate(async()=>{await MeowPalm.view.loadStage('gym');return MeowPalm.cfg.items.list.map(i=>[i.id,!!i.ready,!!i.shown]);});
   audit.push({label,ready,retry,firstRequests,errors,requests,bad,screen:await p.evaluate(()=>MeowPalm.screen)});
  }
  console.log(JSON.stringify(audit.at(-1)));fs.writeFileSync('trial-review/failure-recover.json',JSON.stringify(audit,null,2));await ctx.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)})
