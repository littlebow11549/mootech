const {chromium}=require('playwright'),path=require('path');
require('node:fs').mkdirSync(process.argv[3],{recursive:true});
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
try{
const p=await b.newPage({viewport:{width:450,height:800},deviceScaleFactor:1.2,hasTouch:true});
p.on('pageerror',e=>console.log(String(e).slice(-200)));
await p.route('http://localhost:3917/**',r=>r.fulfill({path:path.resolve(process.argv[2]),contentType:'text/html'}));await p.goto('http://localhost:3917/?dev=1');
await p.waitForFunction(()=>window.MeowPalm?.view);
await p.evaluate(()=>{window.m=MeowPalm;window.v=m.view;m.manual(true);m.seed(5268);m.choose(1)});
await p.tap('#coin');await p.waitForFunction(()=>m.screen==='select');await p.evaluate(()=>m.choose(1));await p.tap('#start');await p.waitForFunction(()=>m.screen==='play');
const assert=require('node:assert/strict');
const snap=name=>p.screenshot({path:path.resolve(process.argv[3],name+'.jpg'),quality:95});
assert.deepEqual(await p.evaluate(()=>{
 const draw=v.render;v.render=()=>{};for(let i=0;i<102;i++)m.step(1/30);v.render=draw;v.render();
 return m.cfg.skills.map(s=>s.cost);
}),[0,50,100]);
await snap('HUD');
await p.evaluate(()=>{m.round.mp=49;m.step(0);m.cast('beam')});
assert(await p.evaluate(()=>m.round.mp===49&&m.round.freeze===0&&document.querySelector('[data-skill=beam]').disabled));
await p.evaluate(()=>{m.round.mp=50;m.step(0)});
assert(await p.evaluate(()=>!document.querySelector('[data-skill=beam]').disabled&&document.querySelector('[data-skill=beam] small').textContent==='50'));
await p.tap('[data-skill=beam]');
assert.deepEqual(await p.evaluate(()=>{m.step(.43);return [m.round.mp,v.moves.active,v.moves.foot.visible]}),[0,'beam',true]);
await snap('Kick');
await p.evaluate(()=>{
 const draw=v.render;v.render=()=>{};
 for(let i=0;i<96;i++)m.step(1/30);
 const t=m.round.targets.find(x=>!x.claimed&&!x.rider);
 m.turner.set(Math.atan2(t.x,-t.z));
 for(let n=0;n<4;n++){
   m.step(.001);
   const q=v.project(v.camera.position.clone().set(t.x,m.cfg.bands[t.band].y,t.z));
   m.turner.tiltBy((.43-q.y)*98);
 }
 v.render=draw;m.step(.001);
 if(!v.pick(.5,.43).id)throw Error('aim');
});
await p.keyboard.down('KeyW');
await p.tap('[data-skill=wave]');
assert.deepEqual(await p.evaluate(()=>{
 const {x,z}=m.walker;m.step(.082);
 return [m.round.targets.filter(t=>t.claimed).length,Math.hypot(m.walker.x-x,m.walker.z-z)>.001,m.round.freeze,m.hitAt(.1,.1)===null];
}),[1,true,0,true]);
await snap('Palm');
if (process.argv.includes('--depth')) {
 const report=await p.evaluate(()=>{
   const light=v.camera.getObjectByName('PalmLight'),gl=v.renderer.getContext();
   const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
   function pixels(){
     v.render();
     const out=new Uint8Array(w*h*4);
     gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,out);
     return out;
   }
   const shot=pixels();
   light.visible=false;
   const noShot=pixels();
   light.visible=true;light.material.depthTest=false;
   const through=pixels();
   light.material.depthTest=true;v.render();
   let occluded=0,lit=0,darker=0;
   for(let i=0;i<shot.length;i+=4){
     if(through[i]-noShot[i]>5 && shot[i]===noShot[i])occluded++;
     if(shot[i]-noShot[i]>5)lit++;
     if(shot[i]+2<noShot[i])darker++;
   }
   return {occluded,lit,darker};
 });
 console.log('Foreground mask and screen RGB',report);
 assert(report.occluded>100 && report.lit>100 && report.darker===0);
 await p.evaluate(()=>m.step(.036));await snap('Flight');
 await p.evaluate(()=>m.step(.08));await snap('Contact');
}

await p.keyboard.up('KeyW');
assert(await p.evaluate(()=>{m.step(.18);return m.round.mp>0}));
await p.mouse.move(215,330);await p.mouse.down();await p.mouse.move(335,330,{steps:3});await p.mouse.up();
assert(await p.evaluate(()=>!m.round.targets.some(x=>x.claimed)&&m.turner.angle!==m.turner.goal));
console.log('PASS 0/50/100, kick, moving single shot, MP gain, drag');
}finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(-320));process.exitCode=1})
