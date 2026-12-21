const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
const base=process.env.CHECK_BASE||'http://127.0.0.1:3000',out=process.env.CHECK_OUTPUT||'/tmp/sweet-qa/states';fs.mkdirSync(out,{recursive:true});
const event='20261202_sweet_kingdom',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
async function prepare(b,{width=390,height=844,locale='en',secret=false,long=false,zero=false,empty=false,block=false,touch=false}={}){
 const p=await b.newPage({viewport:{width,height},deviceScaleFactor:2,isMobile:touch,hasTouch:touch});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({secret,long,zero,empty,block})=>{
  if(secret)localStorage.setItem('event_20261202_sweet_kingdom_secret_cycle',JSON.stringify({total:99,nextAt:100,fixedEvery:100,notifiedAt:0}));
  Object.defineProperty(window,'EVENT_CONFIG',{configurable:true,set(c){Object.defineProperty(window,'EVENT_CONFIG',{value:c});if(block)c.loadingTimeoutMs=2500;window.EVENT_CONTENT={...c.defaultContent,freeOpens:zero?0:20,prizes:empty?[]:c.defaultContent.prizes.map(p=>({...p,name:long?{en:'Royal Rainbow Festival Collector Edition — Strawberry Candy Castle Celebration Reward',ko:'레인보우 페스티벌 특별 한정판 딸기 캔디 왕국 수집 보상',th:'รางวัลสะสมรุ่นพิเศษเทศกาลสายรุ้งแห่งปราสาทลูกกวาดสตรอว์เบอร์รี',zh:'彩虹慶典特別收藏獎勵'}:p.name}))};}});
  window.EVENT_RESOLVE=request=>{const a=EVENT_CONTENT.prizes;return request.edition==='secret'?[a[4],a[4],a[5]]:[a[4]]};
 },{secret,long,zero,empty,block});
 if(block)await p.route('**/*pack-front-1.webp*',r=>r.abort());
 await p.goto(`${base}/event/${event}/?lang=${locale}`,{waitUntil:'domcontentloaded'});
 if(!block)await p.locator('#loading').waitFor({state:'hidden',timeout:60000});return {p,errors};
}
async function read(p,name){await p.waitForTimeout(350);await p.screenshot({path:`${out}/${name}.png`,fullPage:true});return p.evaluate(()=>{
 const problems=[];for(const e of document.querySelectorAll('.ev-rarity-tag,.ev-prize-name,#actionText,.ev-shop-label,#period')){
  const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!r.width||!r.height||s.visibility==='hidden')continue;
  if(e.scrollWidth>e.clientWidth+1)problems.push({text:e.textContent,kind:'horizontal text overflow',selector:e.className});
  const frame=e.closest('.ev-prize-face');if(frame){const f=frame.getBoundingClientRect();if(r.top<f.top-2||r.bottom>f.bottom+2)problems.push({text:e.textContent,kind:'outside card'});}
 }
 return {width:innerWidth,horizontalOverflow:document.documentElement.scrollWidth>innerWidth,problems};
})}
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium',args});const rows=[];try{
 for(const [width,height,locale]of [[320,568,'en'],[360,640,'th'],[390,844,'ko'],[430,932,'en'],[768,1024,'th'],[1440,900,'en']]){
  const {p,errors}=await prepare(b,{width,height,locale});rows.push({name:`initial-${width}-${locale}`,...await read(p,`initial-${width}-${locale}`),errors});await p.close();
 }
 for(const locale of ['en','ko','th']){
  const {p,errors}=await prepare(b,{width:320,height:568,locale,long:true});await p.locator('#scene').press('Enter');await p.locator('#stage[data-state="ready"]').waitFor();await p.locator('#btnAction').click();await p.locator('#reveal').waitFor();await p.locator('#revealCard').click();await p.waitForTimeout(650);rows.push({name:`long-single-${locale}`,...await read(p,`long-single-${locale}`),errors});await p.close();
  const q=await prepare(b,{width:360,height:640,locale,long:true});await q.p.locator('#btnAction').click();await q.p.locator('#reveal').waitFor();rows.push({name:`long-batch-${locale}`,...await read(q.p,`long-batch-${locale}`),errors:q.errors});await q.p.close();
 }
 const secret=await prepare(b,{width:390,locale:'th',secret:true,long:true});await secret.p.locator('#scene').press('Enter');await secret.p.locator('#stage[data-state="ready"]').waitFor();await secret.p.locator('#btnAction').click();await secret.p.locator('#secretFan button').first().waitFor();for(let n=0;n<3;n++){await secret.p.locator('#btnReveal').click();await secret.p.waitForTimeout(n===2?1150:700)}rows.push({name:'secret-th',...await read(secret.p,'secret-th'),errors:secret.errors});await secret.p.locator('#btnReveal').click();assert.equal(await secret.p.locator('#chances').innerText(),'19');await secret.p.close();
 for(const mode of ['zero','empty']){const q=await prepare(b,{width:320,locale:'th',[mode]:true});assert(await q.p.locator('#btnAction').isDisabled());rows.push({name:mode,...await read(q.p,mode),errors:q.errors});await q.p.close();}
 const landscape=await prepare(b,{width:844,height:390,touch:true});assert(await landscape.p.locator('.ev-rotate').isVisible());rows.push({name:'landscape',...await read(landscape.p,'landscape'),errors:landscape.errors});await landscape.p.close();
 const blocked=await prepare(b,{block:true});await blocked.p.waitForTimeout(4000);rows.push({name:'blocked-art',loadingVisible:await blocked.p.locator('#loading').isVisible(),retryVisible:await blocked.p.locator('#loadingRetry').count()>0,...await read(blocked.p,'blocked-art'),errors:blocked.errors});await blocked.p.close();
 fs.writeFileSync(out+'/report.json',JSON.stringify(rows,null,2));console.log(JSON.stringify(rows.map(({errors,...r})=>({...r,errors})),null,2));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
