const {chromium}=require('playwright'),path=require('path');
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
try{
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.4,hasTouch:true});
p.setDefaultTimeout(100000);const issues=[];p.on("pageerror",e=>issues.push(String(e)));
await p.route('http://localhost:3917/**',r=>r.fulfill({path:path.resolve(process.argv[2]),contentType:'text/html'}));await p.goto('http://localhost:3917/?dev=1&lang=en');
await p.waitForFunction(()=>window.MeowPalm?.view);
const assert=require('node:assert/strict');
const shot=name=>p.screenshot({path:path.join(process.argv[3],name+'.jpg'),quality:96});
await p.evaluate(()=>{window.m=MeowPalm;m.manual(true);m.seed(224);m.choose(1)});
await p.tap('#coin');await p.waitForFunction(()=>m.screen==='select');
await p.evaluate(()=>m.choose(1));await p.tap('#tour');await p.waitForFunction(()=>m.screen==='tour');
await p.evaluate(()=>{m.view.update(.04,0,false);m.view.render()});
await shot('Tour');
const stick=await p.locator('#stick').boundingBox();
await p.mouse.move(stick.x+41,stick.y+41);await p.mouse.down();await p.mouse.move(stick.x+55,stick.y+14);
await shot('Drag');await p.mouse.up();
await p.tap('#tourBack');await p.waitForFunction(()=>m.screen==='select');
await p.evaluate(()=>{
  m.manual(false);
  const o=new MutationObserver(()=>{if(m.screen==='ready'){m.manual(true);m.view.update(.04,0,false);m.view.render();o.disconnect()}});
  o.observe(document.body,{attributes:true,attributeFilter:['data-screen']});
});
await p.tap('#start');await p.waitForFunction(()=>m.screen==='ready');
for(const c of [3,2,1]){
 await p.waitForFunction(()=>document.getElementById('gateCount').getAnimations().every(a=>a.playState==='finished'));
 assert.equal(await p.locator('#gateCount').innerText(),String(c));
 await shot('Ready'+c);
 await p.evaluate(()=>m.step(1));
}
assert.equal(await p.evaluate(()=>m.screen),'play');
assert.deepEqual(issues,[]);
console.log('PASS tour/back, 3/2/1, play',stick);
}finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(-440));process.exitCode=1})
