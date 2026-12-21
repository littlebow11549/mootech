const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
const base=process.env.CHECK_BASE||'http://127.0.0.1:3000',out=process.env.CHECK_OUTPUT||'/tmp/sweet-qa/gestures';fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const rows=[];try{
for(const event of ['20261118_card_pack','20261202_sweet_kingdom'])for(const test of ['jitter-tap','left-swipe','diagonal-swipe','fast-release','cancel','double-tap','body-rotate','fallback']){
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({fallback})=>{window.drawRequests=0;window.EVENT_RESOLVE=async()=>{drawRequests++;await new Promise(r=>setTimeout(r,150));return [EVENT_CONFIG.defaultContent.prizes[4]]};if(fallback){const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...args){if(kind.includes('webgl'))return null;return original.call(this,kind,...args)}}},{fallback:test==='fallback'});
 await p.goto(`${base}/event/${event}/?lang=en`,{waitUntil:'domcontentloaded'});await p.locator('#loading').waitFor({state:'hidden',timeout:60000});
 const c=await p.context().newCDPSession(p);const scene=await p.locator('#scene').boundingBox();
 const touch=async(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'||type==='touchCancel'?[]:[{x,y,id:1}]});
 if(test==='jitter-tap'){
  let x=scene.x+scene.width/2,y=scene.y+scene.height/2;await touch('touchStart',x,y);await touch('touchMove',x+14,y+2);await touch('touchEnd',x+14,y+2);
 }else await p.locator('#scene').press('Enter');
 await p.locator('#stage[data-state="ready"]').waitFor();await p.waitForTimeout(700);
 let x,y;if(test==='fallback'){const f=await p.locator('#sceneFallback').boundingBox();x=f.x+f.width/2;y=f.y+f.height*.12;}else {const cue=await p.locator('#packSealCue').boundingBox();x=cue.x+cue.width/2;y=cue.y+cue.height*.2;}
 if(test==='fast-release'){
  await c.send('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});await c.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:x+48,y:y+10,button:'left',clickCount:1});
 }else if(test==='body-rotate'){
  y=scene.y+scene.height*.6;await touch('touchStart',x,y);await touch('touchMove',x+75,y);await touch('touchEnd',x+75,y);
 }else{
  await touch('touchStart',x,y);
  if(['left-swipe','diagonal-swipe','cancel'].includes(test)){
   const dx=test==='left-swipe'?-22:22,dy=test==='diagonal-swipe'?30:3;
   await touch('touchMove',x+dx,y+dy);await p.waitForTimeout(120);
   if(test==='cancel')await p.screenshot({path:`${out}/${event}-curl.png`});
   await touch(test==='cancel'?'touchCancel':'touchEnd',x+dx,y+dy);
  }else{await touch('touchEnd',x,y);if(test==='double-tap'){await touch('touchStart',x,y);await touch('touchEnd',x,y)}}
 }
 if(['cancel','body-rotate'].includes(test)){
  await p.waitForTimeout(500);assert.equal(await p.locator('#chances').innerText(),'20');assert.equal(await p.evaluate(()=>drawRequests),0);assert.equal(await p.locator('#stage').getAttribute('data-state'),'ready');
  if(test==='cancel'){await touch('touchStart',x,y);await touch('touchEnd',x,y);await p.locator('#reveal').waitFor({timeout:15000});assert.equal(await p.evaluate(()=>drawRequests),1)}
 }else{await p.locator('#reveal').waitFor({timeout:15000});assert.equal(await p.locator('#chances').innerText(),'19');assert.equal(await p.evaluate(()=>drawRequests),1)}
 assert.deepEqual(errors,[]);rows.push({event,test,pass:true});console.log(event,test,'PASS');await p.close();
}
}finally{await b.close();fs.writeFileSync(out+'/report.json',JSON.stringify(rows,null,2))}})().catch(e=>{console.error(e);process.exitCode=1});
