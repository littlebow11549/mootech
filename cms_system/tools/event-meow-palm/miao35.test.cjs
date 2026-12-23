const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
// node tools/event-meow-palm/miao35.test.cjs http://127.0.0.1:3932 /tmp/review gym film
const [base,dir,stage='gym',mode='inspect']=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
try{
const desktop=mode==='desktop',small=mode==='small';
const p=await browser.newPage({viewport:{width:desktop?1024:small?360:390,height:small?740:844},hasTouch:!desktop,isMobile:!desktop,deviceScaleFactor:mode==='film'?1.25:1});
const tap=sel=>desktop?p.click(sel):p.tap(sel);
p.setDefaultTimeout(150000);
const errors=[];
p.on('pageerror',e=>{console.log(e.stack.slice(0,550));errors.push(e.message)});
p.on('console',m=>{if(['error','warning'].includes(m.type())&&!m.text().includes('ReadPixels')&&!m.text().includes('Canvas2D')){console.log(m.text().slice(0,840));if(m.type()==='error'||/stand-in|unavailable/.test(m.text()))errors.push(m.text())}});
p.on('response',r=>{if(r.status()>=400)errors.push('missing',r.url().slice(-139))});
await p.addInitScript(()=>sessionStorage.setItem('event-zh-preview','1'));
await p.goto(base+'/event/20261223_meow_palm/?trial=35&dev=1&coins=5&shop=page');
await p.waitForFunction(()=>window.MeowPalm?.view&&document.body.dataset.cards==='ready');
const shot=name=>p.screenshot({path:path.join(dir,stage+name+'.jpg'),quality:97});
await p.evaluate(()=>{window.m=MeowPalm;window.v=m.view;m.manual(true);m.seed(224);});
await tap('#coin');await p.waitForFunction(()=>m.screen==='select');
await p.evaluate(i=>m.choose(i),['street','gym','forest'].indexOf(stage));
await tap('#start');
await p.waitForFunction(()=>m.screen==='play');
await p.evaluate(async()=>{await m.audio.ready;m.heard.length=0;window.cues=[];m.step(.04)});
assert.deepEqual(errors,[]);
assert.equal(await p.evaluate(()=>m.stage),stage);
assert.equal(await p.locator('#viewKey').isVisible(),!desktop);
assert.ok(await p.evaluate(()=>getComputedStyle(document.getElementById('gatePic')).backgroundImage.includes('SRC033_world')));
if(desktop) await p.keyboard.press('KeyV');else await tap('#viewKey');
await p.waitForFunction(()=>v.third);
const setup=await p.evaluate(()=>{
  const b=v.body;
  b.place(0,0,0);
  m.step(.04);
  return [b.missing,b.standIn,b.current,b.axis().length(),m.cfg.skills.map(s=>s.cost)];
});
console.log('loaded',setup);
assert.deepEqual(setup.slice(0,3),[[],false,'Idle']);
assert.ok(Math.abs(setup[3]-1)<1e-5);
assert.deepEqual(setup[4],[0,50,100]);
if(mode==="check"||desktop){
  await p.evaluate(()=>{m.walker.push(0,.27);m.step(.08)});
  await shot("Walk");
  await p.evaluate(()=>{m.walker.stop();m.round.mp=50;m.cast("beam");for(let i=0;i<4;i++)m.step(.12)});
  assert.equal(await p.evaluate(()=>v.body.current),"Sweep");
  await shot("Sweep");
  await p.evaluate(()=>{for(let i=0;i<6 && m.round.freeze>0;i++)m.step(.2)});
  if(desktop)await p.keyboard.press("KeyV");else await tap("#viewKey");
  await p.waitForFunction(()=>!v.third);
  assert.deepEqual(errors,[]);return;
}
const frames=142,states=new Set();
for(let i=0;i<frames;i++){
 const info=await p.evaluate(i=>{
    const smooth=r=>{const t=Math.max(0,Math.min(1,r));return t*t*(3-2*t)};
    const walk=smooth((i-1)/6)*(1-smooth((i-31)/6)),run=smooth((i-37)/6),stop=smooth((i-61)/5);
    m.walker.push(0,(-.27*walk+.79*run)*(1-stop));
    m.turner.set(-.205*smooth((i-54)/13)+.205*smooth((i-74)/11));
    m.turner.tiltBy(-6.5-9*smooth((i-56)/15)+10*smooth((i-73)/12)-m.turner.pitch);
    if(i===70)m.fire();
    if(i===87){m.round.mp=50;m.cast('beam');}
    m.step(.04);
    for(const c of m.heard.splice(0))cues.push({...c,at:.04*i+c.delay});
    return [v.body.current,v.body.root.position.y,m.walker.z,m.round.score,m.round.mp,v.body.foot().y];
 },i);
 states.add(info[0]);
 if(mode==='film'||[0,23,49,70,88,97,100,106,123].includes(i))await shot('F'+String(i).padStart(3,'0'));
 if(i%20===0)console.log(i,info);
}
const data=await p.evaluate(()=>({cues,music:m.cfg.music[m.stage],volume:m.cfg.volume,score:m.round.score,z:m.walker.z}));
console.log([...states],data.cues.map(c=>c.name));
fs.writeFileSync(path.join(dir,stage+'.json'),JSON.stringify({...data,frames}));
for(const k of ['Idle','Walk','Run','Sweep'])assert.ok(states.has(k),k);
assert.ok([...states].some(k=>k.startsWith('Palm_')));
assert.ok(data.cues.find(c=>c.name==='beam'));
assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
