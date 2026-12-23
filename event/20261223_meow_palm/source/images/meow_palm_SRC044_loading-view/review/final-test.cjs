const {chromium}=require('playwright'),fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:'/tmp/icon-chrome/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader'],headless:true});
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,reducedMotion:'reduce'});
const p=await c.newPage(),errors=[],bad=[];p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.status()>=400)bad.push([r.status(),r.url()])});
await p.addInitScript(()=>sessionStorage.setItem('event-zh-preview','1'));
let hold; let gate = new Promise(r=>hold=r), fail=false;
await p.route('**/*_stage-*.glb',async r=>{await gate;try{if(fail) await r.fulfill({status:503,body:'QA forced failure'});else await r.continue()}catch{}});
await p.goto('http://127.0.0.1:8181/event/20261223_meow_palm/?dev=1&coins=5&lang=zh',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.MeowPalm?.view&&MeowPalm.art.has('gate-panel'),null,{timeout:45000});
await p.locator('#slot').tap();await p.waitForFunction(()=>document.body.dataset.screen==='select');await p.locator('#thumbs button').nth(1).tap();
await p.evaluate(()=>MeowPalm.manual(true));await p.locator('#start').tap();await p.waitForFunction(()=>document.body.dataset.screen==='load'&&document.querySelector('#gatePic img')?.complete);await p.waitForTimeout(150);
const read=()=>p.evaluate(()=>{const el=document.querySelector('#gate .mp-hex');return {title:document.querySelector('#gateTitle').textContent,lang:document.documentElement.lang,border:getComputedStyle(el).borderImageSource,pseudo:getComputedStyle(el,'::before').display,aria:document.querySelector('#gateBar').getAttribute('aria-valuenow')}});
let l=await read();if(l.lang!=='zh-Hant'||l.border!=='none'||l.pseudo!=='none')throw Error(JSON.stringify(l));await p.screenshot({path:'review/real-zh.png'});await p.locator('#gateBack').tap();await p.waitForFunction(()=>document.body.dataset.screen==='select');
await p.locator('#start').tap();await p.waitForFunction(()=>document.body.dataset.screen==='load');fail=true;hold();await p.waitForFunction(()=>document.querySelector('#gate').dataset.mode==='failed',null,{timeout:90000});let f=await read();if(f.border!=='none'||f.pseudo!=='none')throw Error(JSON.stringify(f));await p.screenshot({path:'review/failed-zh.png'});
fail=false;gate=Promise.resolve();await p.locator('#gateRetry').tap();await p.waitForFunction(()=>document.body.dataset.screen==='play',null,{timeout:90000});const key=p.locator('#viewKey');let states=[];for(let i=0;i<3;i++){states.push(await key.getAttribute('data-to'));await key.tap();await p.evaluate(()=>MeowPalm.step(.016));}const a={l,f,states,screen:await p.evaluate(()=>MeowPalm.screen),errors,bad};console.log(a);fs.writeFileSync('review/final-audit.json',JSON.stringify(a,null,2));await b.close();
})().catch(e=>{console.error(e);process.exit(1)})
