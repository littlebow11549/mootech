const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
const base=process.env.CHECK_BASE||'http://127.0.0.1:3000',event='20261202_sweet_kingdom';
const out=process.env.CHECK_OUTPUT||'/tmp/sweet-kingdom';fs.mkdirSync(out,{recursive:true});
const args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
async function open(b,{locale='en',width=390,height=844,mode='',old=false,slow=false,eventName=event}={}){
 const p=await b.newPage({viewport:{width,height}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.addInitScript(({mode})=>{
  window.audioStarts=[];const start=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(...a){audioStarts.push(this.buffer?.duration);return start.apply(this,a)};
  if(mode==='storage')Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}});
  Object.defineProperty(window,'EVENT_CONFIG',{configurable:true,set(c){
   Object.defineProperty(window,'EVENT_CONFIG',{value:c});
   if(mode==='zero'||mode==='empty')window.EVENT_CONTENT={...c.defaultContent,freeOpens:mode==='zero'?0:1,prizes:mode==='empty'?[]:c.defaultContent.prizes};
  }});
  window.EVENT_RESOLVE=async()=>{if(mode==='reject')throw new Error('Test backend unavailable');return[EVENT_CONFIG.defaultContent.prizes[4]]};
 },{mode});
 let cdp;
 if(slow){cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:6});await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,downloadThroughput:1.6e6/8,uploadThroughput:750000/8,latency:150})}
 const start=Date.now();await p.goto(`${base}/event/${old?'20261118_card_pack':eventName}/?lang=${locale}`,{waitUntil:'domcontentloaded',timeout:90000});await p.locator('#loading').waitFor({state:'hidden',timeout:90000});
 return {p,errors,loadMs:Date.now()-start,cdp};
}
async function rects(p){return p.evaluate(()=>Object.fromEntries(['.ev-title','.ev-period-wrap','#scene','#btnPrev','#btnNext','#pickLabel','.ev-chances','#btnAction','#btnSound'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return[s,{x:r.x,y:r.y,w:r.width,h:r.height}]})))}
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium',args});const report={screens:[],layout:[],flows:[],performance:{}};
try{
 for(const width of [360,390,1440])for(const locale of ['en','ko','th']){
  const {p,errors}=await open(b,{width,locale,height:width===360?640:900});
  assert(!await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'horizontal overflow');
  const text=await p.locator('body').innerText();assert(!/[\u3400-\u9fff]/.test(text),'public Chinese text');
  assert.equal(await p.title(),'Sweet Kingdom Drop — Rainbow Festival');
  await p.screenshot({path:`${out}/${width}-${locale}.png`,fullPage:true});
  if(locale==='en'){
   const {p:q}=await open(b,{width,old:true,height:width===360?640:900});const current=await rects(p),reference=await rects(q);
   for(const [key,v] of Object.entries(current))for(const axis of ['x','y','w','h'])assert(Math.abs(v[axis]-reference[key][axis])<1,`layout ${width} ${key}.${axis}: ${v[axis]} / ${reference[key][axis]}`);
   report.layout.push({width,matched:true});await q.close();
  }
  assert.deepEqual(errors,[]);report.screens.push({width,locale,errors});await p.close();
 }
 console.log('PASS 9 locale/viewport combinations and 3 original-layout comparisons');
 for(const eventName of ['20261118_card_pack','20261118_blind_box']){
  const q=await open(b,{eventName});await q.p.locator('#btnNext').click();await q.p.locator('#scene').press('Enter');await q.p.locator('#stage[data-state="ready"]').waitFor();
  if(eventName.endsWith('card_pack')){const box=await q.p.locator('#scene canvas').boundingBox();await q.p.mouse.move(box.x+box.width/2,box.y+box.height/2);await q.p.mouse.down();await q.p.mouse.move(box.x+box.width/2+75,box.y+box.height/2,{steps:8});await q.p.mouse.up();assert.equal(await q.p.locator('#chances').innerText(),'20')}
  await q.p.locator('#btnAction').click();await q.p.locator('#reveal').waitFor();if(eventName.endsWith('card_pack'))await q.p.locator('#revealCard').click();else assert(await q.p.locator('#treasureDisplay').isVisible());await q.p.waitForTimeout(800);await q.p.screenshot({path:out+'/'+eventName+'-legacy.png'});await q.p.locator('#btnReveal').click();assert.equal(await q.p.locator('#chances').innerText(),'19');assert.equal(await q.p.locator('.ev-record').count(),1);assert.deepEqual(q.errors,[]);await q.p.close();report.flows.push(eventName+': original single-string crimp, select/open/reveal/collect 20→19');
 }
 console.log('PASS original card-pack and blind-box single-string seal regression');

 const {p,errors}=await open(b);await p.locator('#btnNext').click();await p.locator('#scene').press('Enter');
 await p.locator('#stage[data-state="ready"]').waitFor();await p.screenshot({path:out+'/ready.png'});
 await p.locator('#btnAction').click();await p.locator('#reveal').waitFor({state:'visible'});await p.locator('#revealCard').click();
 await p.waitForTimeout(800);await p.screenshot({path:out+'/revealed.png'});await p.locator('#btnReveal').click();
 assert.equal(await p.locator('#chances').innerText(),'19');assert.equal(await p.locator('.ev-record').count(),1);
 assert(await p.evaluate(()=>audioStarts.length>0));
 const decoded=await p.evaluate(async()=>{const a=new AudioContext();const result=[];for(const [event,path] of Object.entries(EVENT_CONFIG.sounds)){if(!path)continue;const data=await(await fetch(path)).arrayBuffer();const decoded=await a.decodeAudioData(data);result.push({event,seconds:decoded.duration})}await a.close();return result});
 assert(decoded.length>=12);report.audio=decoded;
 await p.evaluate(()=>EventSound.setEnabled(false));const before=await p.evaluate(()=>audioStarts.length);await p.evaluate(()=>EventSound.play('reward'));await p.waitForTimeout(100);assert.equal(await p.evaluate(()=>audioStarts.length),before);
 await p.reload();await p.locator('#loading').waitFor({state:'hidden'});assert.equal(await p.locator('#chances').innerText(),'19');
 report.flows.push('choose, open, flip, collect, persist, decode supplied audio, mute');assert.deepEqual(errors,[]);await p.close();
 const batch=await open(b);await batch.p.locator('#btnAction').click();await batch.p.locator('#reveal').waitFor();assert.equal(await batch.p.locator('#revealGrid > li').count(),10);await batch.p.screenshot({path:out+'/batch.png'});await batch.p.locator('#btnReveal').click();assert.equal(await batch.p.locator('#chances').innerText(),'10');assert.deepEqual(batch.errors,[]);await batch.p.close();report.flows.push('batch 10 results and deduction');
 for(const mode of ['zero','empty','storage','reject']){
  const q=await open(b,{mode});
  if(mode==='zero'||mode==='empty')assert(await q.p.locator('#btnAction').isDisabled());
  if(mode==='storage')assert.equal(await q.p.locator('#chances').innerText(),'20');
  if(mode==='reject'){await q.p.locator('#btnAction').click();await q.p.waitForTimeout(1500);assert.equal(await q.p.locator('#chances').innerText(),'20')}
  assert.deepEqual(q.errors,[]);await q.p.close();report.flows.push(mode);
 }
 const slow=await open(b,{slow:true});report.performance={conditions:'Chromium SwiftShader, 6x CPU throttle, 1.6Mbps down / 150ms latency; simulated, not device measurement',loadingMs:slow.loadMs};await slow.p.locator('#scene').press('Enter');await slow.p.locator('#stage[data-state="ready"]').waitFor({timeout:30000});assert.deepEqual(slow.errors,[]);await slow.p.close();
 const reduced=await open(b);await reduced.p.emulateMedia({reducedMotion:'reduce'});await reduced.p.screenshot({path:out+'/reduced.png'});await reduced.p.close();
 fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log('PASS single/batch opening, persistence, sound decode/mute, empty/zero/storage/rejected backend, reduced motion and throttled loading');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
