const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
// node tools/event-meow-palm/field36.test.cjs http://127.0.0.1:3932 /tmp/review gym film
const [base,dir,stage='gym',mode='inspect']=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
try{
const desktop=mode==='desktop',small=mode==='small';
const p=await browser.newPage({viewport:{width:desktop?1024:small?360:390,height:small?740:844},hasTouch:!desktop,isMobile:!desktop,deviceScaleFactor:mode==="film"?1.25:mode==="meter"?3:1});
const tap=sel=>desktop?p.click(sel):p.tap(sel);
p.setDefaultTimeout(150000);
const errors=[];
p.on('pageerror',e=>{console.log(e.stack.slice(0,550));errors.push(e.message)});
p.on('console',m=>{if(['error','warning'].includes(m.type())&&!m.text().includes('ReadPixels')&&!m.text().includes('Canvas2D')){console.log(m.text().slice(0,840));if(m.type()==='error'||/stand-in|unavailable/.test(m.text()))errors.push(m.text())}});
p.on('response',r=>{if(r.status()>=400)errors.push('missing',r.url().slice(-139))});
await p.addInitScript(()=>sessionStorage.setItem('event-zh-preview','1'));
await p.goto(base+'/event/20261223_meow_palm/?trial=36&dev=1&coins=5&shop=page&lang=zh-TW');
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
await p.waitForFunction(id=>document.querySelector('#gatePic img')?.src.includes('SRC033_world/'+id+'.webp'),stage);
assert.equal(await p.locator('#viewKey').isVisible(),!desktop);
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
if(mode==='meter'){
 const c=await p.context().newCDPSession(p);
 const touch=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
 const center=async(sel,id)=>{
   const box=await p.locator(sel).boundingBox();
   return {x:box.x+box.width/2,y:box.y+box.height/2,id};
 };
 const stick=await center('#stick',1),button=await center('#skills button:first-child',2);
 const start=await p.evaluate(()=>{
   const normal=v.stats.triangles;
   if(v.plantLOD){v.plantLOD(v.camera.position,true);v.render();}
   const high=v.stats.triangles;
   if(v.plantLOD){v.plantLOD(v.camera.position);v.render();}
   console.log('LOD',normal,high);
   return {normal,high,position:m.walker.z,air:v.air};
 });
 if(stage==='forest')assert.ok(start.normal<start.high,JSON.stringify(start));
 await touch('touchStart',stick);
 stick.y-=16;
 await touch('touchMove',stick);
 await p.evaluate(()=>m.step(.08));
 await touch('touchStart',stick,button);
 button.x+=38;
 await p.evaluate(()=>new Promise(requestAnimationFrame));
 await touch('touchMove',stick,button);
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const dual=await p.evaluate(()=>{
    const z=m.walker.z;
    m.step(.05);
    return {pose:v.body.current,delta:m.walker.z-z,turn:v.yaw,air:v.air,step:document.getElementById('stick').classList.contains('is-held')};
 });
 console.log('touch',dual);
 console.log(start);
 assert.ok(dual.pose.startsWith('Palm_')&&dual.delta<0&&dual.turn>0&&dual.step&&dual.air>start.air);
 await touch('touchEnd');
 if(process.env.WAIT_FOR)while(!fs.existsSync(process.env.WAIT_FOR))await new Promise(done=>setTimeout(done,500));
 await touch('touchStart',stick);
 const result=await p.evaluate(async()=>{
   const {sample}=await import('./source/3d/meow_palm_SRC036_field/meter.js');
   m.manual(false);
   try{return await sample(m,20);}finally{m.manual(true);}
 });
 await touch('touchEnd');
 assert.ok(result.rows.some(t=>t.pose==='Run')&&result.rows[0].z!==result.rows.at(-1).z);
 assert.deepEqual(errors,[]);
 console.log(stage,result.fps,result.p95,result.maxTriangles);
 fs.writeFileSync(path.join(dir,stage+'-meter.json'),JSON.stringify({...result,dual,start},null,2)+'\n');
 return;
}
const frames=86,trace=[];
for(let i=0;i<frames;i++){
 const info=await p.evaluate(i=>{
    const smooth=r=>{const t=Math.max(0,Math.min(1,r));return t*t*(3-2*t)};
    const walk=smooth(i/5)*(1-smooth((i-24)/6)),run=smooth((i-30)/7)*(1-smooth((i-59)/6));
    const yaw=.53*smooth((i-6)/17)-.74*smooth((i-24)/17)+.46*smooth((i-60)/15);
    m.walker.push(0,-.27*walk+.67*run);
    m.turner.set(yaw);
    m.turner.tiltBy(-7-9*smooth((i-32)/12)+9*smooth((i-55)/14)-m.turner.pitch);
    const {x,z}=m.walker;
    if(i===44||i===56)m.fire();
    m.step(.04);
    for(const c of m.heard.splice(0))cues.push({...c,at:.04*i+c.delay});
    const b=v.body;
    return {i,action:b.current,x:m.walker.x,z:m.walker.z,d:Math.hypot(x-m.walker.x,z-m.walker.z),angle:Math.PI-b.root.rotation.y,yaw:v.yaw,score:m.round.score,ground:b.root.position.y,tri:v.stats.triangles,calls:v.stats.calls};
 },i);
 trace.push(info);
 if(mode==='film'||[0,17,37,46,58,82].includes(i))await shot('F'+String(i).padStart(3,'0'));
 if(i%15===0)console.log(i,info.action,info.z,info.tri,info.score);
}
const data=await p.evaluate(()=>({cues,music:m.cfg.music[m.stage],volume:m.cfg.volume,score:m.round.score,z:m.walker.z}));
const states=new Set(trace.map(t=>t.action));
console.log([...states],data.cues.map(c=>c.name),data.score);
fs.writeFileSync(path.join(dir,stage+'.json'),JSON.stringify({...data,frames,trace}));
for(const k of ['Idle','Walk','Run'])assert.ok(states.has(k),k);
assert.ok(trace.some(t=>t.d>.015&&t.action.startsWith('Palm_')));
assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
