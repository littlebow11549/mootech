const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
// node tools/event-meow-palm/cabinet37.test.cjs http://127.0.0.1:3932 /tmp/review gym film
const [base,dir,stage='gym',mode='inspect']=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
try{
const desktop=mode==='desktop',small=mode==='small';
const p=await browser.newPage({viewport:{width:desktop?1024:small?360:390,height:small?740:844},hasTouch:!desktop,isMobile:!desktop,deviceScaleFactor:mode==="film"?1.25:mode==="meter"?3:1});
const tap=sel=>desktop?p.click(sel):p.tap(sel);
p.setDefaultTimeout(80000);
const errors=[];
p.on('pageerror',e=>{console.log(e.stack.slice(0,550));errors.push(e.message)});
p.on('console',m=>{if(['error','warning'].includes(m.type())&&!m.text().includes('ReadPixels')&&!m.text().includes('Canvas2D')){console.log(m.text().slice(0,840));if(m.type()==='error'||/stand-in|unavailable/.test(m.text()))errors.push(m.text())}});
p.on('response',r=>{if(r.status()>=400)errors.push('missing',r.url().slice(-139))});
await p.addInitScript(()=>sessionStorage.setItem('event-zh-preview','1'));
await p.goto(base+'/event/20261223_meow_palm/?trial=37&dev=1&coins=5&shop=page&lang=zh-TW'+(mode==='lite'?'&lite=1':''));
await p.waitForFunction(()=>window.MeowPalm?.view&&document.body.dataset.cards==='ready');
const shot=name=>p.screenshot({path:path.join(dir,stage+name+'.jpg'),quality:96});
await p.evaluate(()=>{window.m=MeowPalm;m.seed(224)});
await shot('Home');await tap('#coin');await p.waitForFunction(()=>m.screen==='select');
await p.evaluate(i=>m.choose(i),['street','gym','forest'].indexOf(stage));
await tap('#start');await p.waitForFunction(()=>m.screen==='load');await shot('Load');
await p.waitForFunction(()=>m.screen==='ready');await p.evaluate(()=>m.manual(true));await shot('Ready');
const data=await p.evaluate(()=>{for(let i=0;i<4&&m.screen==='ready';i++)m.step(1.01);m.step(.22);return [m.screen,m.heard.map(c=>c.name),m.view.moves.foot.name]});
console.log(data);await shot('Battle');
await p.evaluate(()=>{m.round.mp=50;m.cast('beam');m.step(.31);m.step(.1)});await shot('Kick');
assert.equal(data[0],'play');assert.ok(data[1].includes('count37')&&data[1].includes('start'));assert.equal(data[2],'MiaoKickFoot');
assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
