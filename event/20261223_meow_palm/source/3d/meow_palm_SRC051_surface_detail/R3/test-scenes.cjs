const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const mode=process.argv[2]||'baseline', only=process.argv[3]||'gym'; fs.mkdirSync('surface-qa/'+mode,{recursive:true});
const browser=await chromium.launch({executablePath:'/tmp/r3chrome/usr/lib/chromium/chromium-headless-shell',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--disable-gpu-sandbox','--use-angle=swiftshader','--autoplay-policy=no-user-gesture-required']});
let audit=[];
for(const [index,label] of [[1,'gym'],[0,'street'],[2,'forest']].filter(x=>only==='all'||x[1]===only)){
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:label==='gym'?2:1,reducedMotion:'no-preference'});const p=await ctx.newPage(), errors=[],bad=[];
 p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,1200))});p.on('response',r=>{if(r.status()>=400)bad.push([r.status(),r.url()])});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||'8283')+'/event/20261223_meow_palm/?dev=1&coins=5&lang=zh-TW',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.MeowPalm?.view,null,{timeout:60000});
 await p.locator('#slot').tap();await p.waitForFunction(()=>MeowPalm.screen==='select');await p.locator('#thumbs button').nth(index).tap();await p.evaluate(()=>{MeowPalm.manual(true);MeowPalm.seed(100)});await p.locator('#start').tap();await p.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:120000});
 const r=await p.evaluate(()=>{const {view,round}=MeowPalm;view.clear();round.targets.length=0;const names=[],raw={};
 view.scene.traverse(o=>{if(o.isMesh){names.push([o.name,o.material?.name,o.userData.surfaceDetail,o.userData.surfaceRefine,o.geometry?.userData?.trophySurface35]);if(/^(Champions|Equipment|Grandstand|Ringside|NightLeague|Stereo_plain|Undergrowth|Orchids|Bell31|Canopy29|LeafLitter)/.test(o.name)){const g=o.geometry,p=g.attributes.position,c=g.attributes.color,n=g.attributes.normal;let verts=[],colors=[],norms=[];for(let i=0;i<p.count;i++){verts.push(p.getX(i),p.getY(i),p.getZ(i));if(c)colors.push(c.getX(i),c.getY(i),c.getZ(i));if(n)norms.push(n.getX(i),n.getY(i),n.getZ(i));}raw[o.name]={verts,colors,norms,indices:g.index?Array.from(g.index.array):null,mat:o.material.name,base:o.material.color?.toArray(),type:o.material.type};}}});return {names,stats:view.stats,raw}});
 fs.writeFileSync('surface-qa/'+mode+'/'+label+'-geometry.json',JSON.stringify(r.raw));delete r.raw;
 const views=label==='gym'?[['rear',0,2,Math.PI],['chairs',8,-6.6,0],['chairs-left',-8,-6.6,0]]:label==='street'?[['side',0,0,Math.PI/2],['near',5.5,0,Math.PI/2],['front',0,0,0]]:[['rear',0,1,Math.PI],['near',0,5,Math.PI],['front',0,0,0]];
 for (const [k,x,z,yaw] of views) {
 await p.evaluate(([x,z,yaw])=>{const v=MeowPalm.view;v.stand(x,z,-3);v.update(.01,yaw,true);v.render()},[x,z,yaw]);await p.screenshot({path:'surface-qa/'+mode+'/'+label+'-'+k+'.png'});
 }
 audit.push({label,...r,errors,bad});fs.writeFileSync('surface-qa/'+mode+'/audit.json',JSON.stringify(audit,null,2));console.log(label,errors.length,bad.length,r.names.length);await ctx.close();
}await browser.close()})().catch(e=>{console.error(e);process.exit(1)})
