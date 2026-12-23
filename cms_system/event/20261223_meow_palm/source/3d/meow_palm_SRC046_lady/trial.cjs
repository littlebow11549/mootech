const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch({executablePath:'/tmp/icon-chrome/chromium',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});let audit=[];
for(const [index,label] of [[0,'street'],[1,'gym'],[2,'forest']]){
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,reducedMotion:'no-preference'});const p=await ctx.newPage(), errors=[],bad=[],loaded=[];
 p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.url().match(/SRC04[67]/))loaded.push([r.status(),r.url().split('/').pop()]);if(r.status()>=400)bad.push([r.status(),r.url()])});
 await p.goto('http://127.0.0.1:8183/event/20261223_meow_palm/?dev=1&coins=5&lang=en',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.MeowPalm?.view,null,{timeout:60000});
 await p.locator('#slot').tap();await p.waitForFunction(()=>MeowPalm.screen==='select');await p.locator('#thumbs button').nth(index).tap();await p.evaluate(()=>{MeowPalm.manual(true);MeowPalm.seed(100)});await p.locator('#start').tap();await p.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:120000});
 const r=await p.evaluate(()=>{
  const {view,round,cfg}=MeowPalm;view.clear();round.targets.length=0;const item=cfg.items.list.find(x=>x.id==='lady');
  const a={id:801,kind:'lady',item,rider:false,band:'mid',yaw:-8,x:-.8,z:-4.7,born:round.t,dies:round.t+20,claimed:false};
  const b={id:802,kind:'wood',rider:true,band:'mid',yaw:5,x:1,z:-4.7,born:round.t,dies:round.t+20,claimed:false};
  view.spawn(a);view.spawn(b);for(let j=0;j<15;j++)view.update(.04,0,false);view.render();
  let skinned=0,morphs=0;view.scene.traverse(o=>{if(o.isSkinnedMesh&&o.name.includes('lady'))skinned++;if(o.morphTargetInfluences?.length===2&&o.name.includes('rat'))morphs++});
  return {ready:item.ready,skinned,morphs,where:[view.where(801),view.where(802)],render:view.stats}
 });await p.screenshot({path:'game-review/'+label+'.png'});
 audit.push({label,...r,loaded,errors,bad});fs.writeFileSync('game-review/audit.json',JSON.stringify(audit,null,2));console.log(JSON.stringify(audit.at(-1)));await ctx.close();
}
await browser.close()})().catch(e=>{console.error(e);process.exit(1)})
