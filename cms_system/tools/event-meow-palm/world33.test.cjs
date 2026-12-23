const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
// node tools/event-meow-palm/world33.test.cjs http://127.0.0.1:3932 /tmp/review gym film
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
await p.goto(base+'/event/20261223_meow_palm/?trial=33&dev=1&coins=5&shop=page');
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
await shot('Entry');
console.log('stage',stage,await p.evaluate(()=>[v.stats,v.air,m.cfg.skills.map(s=>s.cost)]));
if(mode==='loop'){
  const initial=await p.evaluate(()=>{m.manual(false);return v.air});
  await p.waitForFunction(t=>v.air>t+.22,initial);
  await p.keyboard.press('Escape');
  await p.waitForFunction(()=>m.screen==='paused');
  const time=await p.evaluate(()=>v.air);
  await p.waitForTimeout(400);
  assert.equal(await p.evaluate(()=>v.air),time);
  await p.keyboard.press('Escape');
  await p.waitForFunction(t=>m.screen==='play'&&v.air>t,time);
  await p.evaluate(()=>{
    m.manual(true);
    const draw=v.render;
    try{
      v.render=()=>{};
      for(let i=0;i<610&&m.screen==='play';i++)m.step(.1);
    } finally {v.render=draw}
  });
  await p.waitForFunction(()=>m.screen==='result'&&!document.querySelector('#again').disabled);
  assert.equal(await p.evaluate(()=>m.round.score),0);
  await tap('#again');
  await p.waitForFunction(()=>m.screen==='coin');
  await tap('#coin');
  await p.waitForFunction(()=>m.screen==='select');
  await p.evaluate(()=>m.choose(0));
  await tap('#start');
  await p.waitForFunction(()=>m.screen==='play');
  assert.equal(await p.evaluate(()=>m.stage),'street');
  assert.deepEqual(errors,[]);
  console.log('PASS live clock, pause/resume, idle timeout, replay into street');
  return;
}
if(mode==='film'){
  const frames=stage==='forest'?100:65;
  await p.evaluate(stage=>{
    if(stage==='forest'){
      // Start the test on the approach to the pond. Stay inside the walker bounds.
      m.walker.z=-5.46;m.walker.x=.46;
      m.turner.tiltBy(-1);
    }
  },stage);
  for(let i=0;i<frames;i++){
    await p.evaluate(({stage,i})=>{
      const smooth=r=>{const t=Math.max(0,Math.min(1,r));return t*t*(3-2*t)};
      if(stage==='forest'){
        const progress=smooth((i-6)/33);
        const ease=smooth((i-67)/32);
        m.turner.tiltBy(-9-9*progress+15*ease-m.turner.pitch);
        m.turner.set(.055*progress-.106*ease);
        m.walker.push(0,.73*Math.sin(Math.PI*Math.min(1,Math.max(0,(i-6)/31))));
      }else{
        const focus=smooth((i-10)/19)-smooth((i-44)/19);
        m.turner.set(-.20944*focus+.11*smooth((i-44)/19));
        m.turner.tiltBy(-6.5-10*focus-m.turner.pitch);
        m.walker.push(0,.3*Math.sin(Math.PI*Math.min(1,i/22)));
        if(i===31)m.fire();
      }
      m.step(.04);
      for(const c of m.heard.splice(0))cues.push({...c,at:.04*i+c.delay});
    },{stage,i});
    await shot('F'+String(i).padStart(3,'0'));
    if(i%20===0)console.log(i,await p.evaluate(()=>[m.walker.z,m.round.score,v.air,document.querySelector('#view').width]));
  }
  const data=await p.evaluate(()=>({cues,music:m.cfg.music[m.stage],volume:m.cfg.volume,score:m.round.score,z:m.walker.z}));
  assert.ok(data.z<0);
  if(stage!=='forest')assert.ok(data.score>=1);
  fs.writeFileSync(path.join(dir,stage+'.json'),JSON.stringify({...data,frames}));
}
const test=await p.evaluate(()=>{
  const before=v.air;
  v.update(.2,0,true);
  const held=v.air;
  v.update(.4,0,false);
  return [before,held,v.air];
});
assert.equal(test[0],test[1]);assert.ok(test[2]>test[1]);
await p.emulateMedia({reducedMotion:'reduce'});
await p.waitForFunction(()=>m.calm());
assert.ok(await p.evaluate(()=>{const before=v.air;v.update(.25,0,false);return before===v.air}));
await p.emulateMedia({reducedMotion:'no-preference'});
await p.evaluate(()=>{m.turner.set(Math.PI);m.step(.05)});await shot('Rear');
for(const on of [true,false]){
  if(desktop)await p.keyboard.press('KeyV');else await tap('#viewKey');
  await p.waitForFunction(t=>v.third===t,on);
  await p.evaluate(()=>m.step(.04));
}
assert.deepEqual(errors,[]);
console.log('PASS',stage);
}finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,620));process.exitCode=1});
