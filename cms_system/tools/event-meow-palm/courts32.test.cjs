const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
// node tools/event-meow-palm/courts32.test.cjs http://127.0.0.1:3932 /tmp/review gym film
const [base,dir,stage='gym',mode='inspect']=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
try{
const desktop=mode==='desktop';
const p=await browser.newPage({viewport:{width:desktop?1024:390,height:844},hasTouch:!desktop,isMobile:!desktop,deviceScaleFactor:desktop?1:1.2});
const tap=sel=>desktop?p.click(sel):p.tap(sel);
p.setDefaultTimeout(150000);
const errors=[];
p.on('pageerror',e=>{console.log(e.stack.slice(0,550));errors.push(e.message)});
p.on('console',m=>{if(['error','warning'].includes(m.type())&&!m.text().includes('ReadPixels')&&!m.text().includes('Canvas2D')){console.log(m.text().slice(0,840));if(m.type()==='error'||/stand-in|unavailable/.test(m.text()))errors.push(m.text())}});
p.on('response',r=>{if(r.status()>=400)console.log('missing',r.url().slice(-139))});
await p.addInitScript(()=>sessionStorage.setItem('event-zh-preview','1'));
await p.goto(base+'/event/20261223_meow_palm/?trial=32&dev=1&coins=5&shop=page');
await p.waitForFunction(()=>window.MeowPalm?.view&&document.body.dataset.cards==='ready');
const shot=name=>p.screenshot({path:path.join(dir,stage+name+'.jpg'),quality:97});
await p.evaluate(()=>{window.m=MeowPalm;window.v=m.view;m.manual(true);m.seed(224);});
await tap('#coin');await p.waitForFunction(()=>m.screen==='select');
await p.evaluate(i=>m.choose(i),['street','gym','forest'].indexOf(stage));
if(stage==='gym')await shot('Select');
await p.evaluate(()=>{m.manual(false); const o=new MutationObserver(()=>{if(m.screen==='ready'){m.manual(true);m.view.update(.04,0,false);m.view.render();o.disconnect()}});o.observe(document.body,{attributes:true,attributeFilter:['data-screen']})});
await tap('#start');
await shot('Load');
await p.waitForFunction(()=>m.screen==='ready');
await p.waitForTimeout(330);await shot('Ready');
console.log('ready',await p.evaluate(()=>[m.stage,m.count,m.cfg.skills.map(x=>x.cost),v.air]));
await p.evaluate(film=>{
  m.step(1);m.step(1);m.step(1);m.step(.5);m.step(.45);
  if(!film)return;
  // A controlled visual test. Targets use the live scene, score rules, impact positions and timers.
  v.clear();m.round.targets.length=0;
  for(const [i,[kind,band,yaw]] of [['wood','mid',-17],['gold','mid',0],['wood','mid',17],['wood','far',-6],['wood','near',12]].entries()){
    const x={id:900+i,kind,band,yaw,rider:false,born:0,dies:90,claimed:false};
    m.round.targets.push(x);v.spawn(x);
  }
  v.update(.33,0,false);v.render();
},mode==='film');
await shot('Play');
assert.equal(await p.locator('#viewKey').isVisible(),!desktop);
if(desktop){
  for(const third of [true,false]){
    await p.keyboard.press('KeyV');await p.waitForFunction(t=>v.third===t,third);
    await p.evaluate(()=>m.step(.01));await shot(third?'V3':'V1');
  }
  assert.deepEqual(errors,[]);console.log('PASS desktop V 1->3->1, no visible camera button');return;
}
assert.equal(await p.locator('#viewKey').textContent(),'');
assert.ok(await p.locator('#viewKey').getAttribute('aria-label'));
assert.deepEqual(await p.evaluate(()=>m.cfg.skills.map(x=>x.cost)),[0,50,100]);
assert.equal(await p.evaluate(()=>m.screen),'play');
assert.ok(await p.evaluate(()=>{m.round.mp=49;m.step(0);m.cast('beam');return document.querySelector('#skills [data-skill=beam]').disabled&&m.round.mp===49&&m.round.freeze===0}));
await p.evaluate(async()=>{m.round.mp=50;m.step(0);await m.audio.ready;m.heard.length=0;window.cues=[]});
await p.tap('#skills [data-skill=beam]');
assert.equal(await p.evaluate(()=>m.round.mp),0);
assert.equal(await p.evaluate(()=>document.querySelector('.mp-moves').dataset.blend),'screen');
if(mode==='depth'){
  await p.evaluate(()=>m.step(.36));
  const result=await p.evaluate(()=>{
    const {camera,renderer,scene}=v;
    const models=camera.children.filter(o=>o.visible&&(o.isGroup||o.name==='KickFootPreview'));
    const plane=scene.getObjectByName('Occluded-mp-moves');
    if(!plane?.visible||plane.material.blendDst!==203)throw Error('Missing Screen layer');
    const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    const {width:w,height:h}=renderer.domElement;
    ctx.canvas.width=w;ctx.canvas.height=h;
    function capture(foreground,effects){
      for(const o of models)o.visible=foreground;
      plane.visible=effects;
      renderer.render(scene,camera);
      ctx.drawImage(renderer.domElement,0,0);
      return ctx.getImageData(0,0,w,h).data;
    }
    const base=capture(false,false),light=capture(false,true),paw=capture(true,false),all=capture(true,true);
    let overlaps=0,covered=0,darker=0;
    for(let i=0;i<base.length;i+=4){
      const delta=(a,b)=>Math.max(...[0,1,2].map(j=>a[i+j]-b[i+j]));
      if(delta(base,light)>4)darker++;
      if(delta(light,base)>35 && Math.max(delta(base,paw),delta(paw,base))>50){
        overlaps++;
        if(Math.max(delta(all,paw),delta(paw,all))<4)covered++;
      }
    }
    return {overlaps,covered,darker};
  });
  console.log('depth',result);
  assert.ok(result.covered>80&&result.covered>result.overlaps*.90);
  assert.equal(result.darker,0);
  assert.deepEqual(errors,[]);console.log('PASS foreground and Screen');return;
}
if(mode==='film'){
 for(let i=0;i<51;i++){
  await p.evaluate(i=>{if(i===36)m.fire();if(i===46)m.fire();m.step(.04);for(const c of m.heard.splice(0))cues.push({...c,at:i*.04+c.delay})},i);
  await shot('F'+String(i).padStart(3,'0'));
  if(i===13)assert.equal(await p.evaluate(()=>document.querySelector('.mp-moves').dataset.blend),'screen');
  if(i===31)assert.equal(await p.evaluate(()=>m.round.score),12);
 }
 const data=await p.evaluate(()=>({cues,music:m.cfg.music[m.stage],volume:m.cfg.volume}));
 fs.writeFileSync(path.join(dir,'sound.json'),JSON.stringify(data));
}else{
 for(const [dt,n] of [[.36,'Leg'],[.16,'Blade'],[.18,'Hit']]){await p.evaluate(dt=>m.step(dt),dt);await shot(n)}
 await p.evaluate(()=>{m.step(.65);m.fire();m.step(.10)});await shot('Palm');
}
await p.evaluate(()=>m.step(.55));await p.tap('#viewKey');await p.waitForFunction(()=>v.third);await p.evaluate(()=>m.step(.1));await shot('Third');
await p.evaluate(()=>{m.turner.set(Math.PI);m.step(.03)});await shot('Rear');
await p.tap('#viewKey');await p.waitForFunction(()=>!v.third);
await p.evaluate(()=>{m.turner.set(0);m.round.mp=100;m.step(.01);m.heard.length=0;m.cast('flurry');m.step(.4);m.step(.147)});await shot('Flurry');
const results=await p.evaluate(()=>{const draw=v.render;v.render=()=>{};for(let i=0;i<15;i++)m.step(.1);v.render=draw;return [m.heard.filter(x=>x.name==='duelHit').length,m.round.mp,m.round.score]});console.log('hits',results);assert.deepEqual(results.slice(0,2),[14,0]);
await p.evaluate(()=>{m.walker.push(0,1);m.step(.097);m.walker.stop()});
assert.ok(await p.evaluate(()=>Math.abs(m.walker.z)>.001));
assert.equal(errors.length,0);console.log('PASS',stage);
}finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,550));process.exitCode=1});
