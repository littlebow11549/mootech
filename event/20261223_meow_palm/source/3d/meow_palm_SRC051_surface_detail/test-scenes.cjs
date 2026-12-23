const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const mode=process.argv[2]||'before';fs.mkdirSync('scene-texture/'+mode,{recursive:true});
const browser=await chromium.launch({executablePath:'/tmp/icon-chrome/chromium',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});let audit=[];
for(const [index,label] of [[1,'gym'],[0,'street'],[2,'forest']]){
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2,reducedMotion:'no-preference'});const p=await ctx.newPage(), errors=[],bad=[];
 p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,700))});p.on('response',r=>{if(r.status()>=400)bad.push([r.status(),r.url()])});
 await p.goto('http://127.0.0.1:8283/event/20261223_meow_palm/?dev=1&coins=5&lang=zh-TW',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.MeowPalm?.view,null,{timeout:60000});
 await p.locator('#slot').tap();await p.waitForFunction(()=>MeowPalm.screen==='select');await p.locator('#thumbs button').nth(index).tap();await p.evaluate(()=>{MeowPalm.manual(true);MeowPalm.seed(100)});await p.locator('#start').tap();await p.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:120000});
 const r=await p.evaluate(()=>{const {view,round}=MeowPalm;view.clear();round.targets.length=0; const names=[];view.scene.traverse(o=>{if(o.isMesh)names.push([o.name,o.material?.name,o.userData.surfaceDetail])});return {names,stats:view.stats}});
 for (const [k,x,z,yaw] of label==='gym'?[['front',0,0,0],['rear',0,2,Math.PI],['chairs',3,4,Math.PI],['side',0,0,Math.PI/2]]:[['front',0,0,0],['rear',0,1,Math.PI],['side',0,0,Math.PI/2]]) {
 await p.evaluate(([x,z,yaw])=>{const v=MeowPalm.view;v.stand(x,z,-3);v.update(.01,yaw,true);v.render()},[x,z,yaw]);
 await p.screenshot({path:'scene-texture/'+mode+'/'+label+'-'+k+'.png'});
 }
 audit.push({label,...r,errors,bad});fs.writeFileSync('scene-texture/'+mode+'/audit.json',JSON.stringify(audit,null,2));console.log(label,errors.length,bad.length,r.names.length);await ctx.close();
}await browser.close()})().catch(e=>{console.error(e);process.exit(1)})
