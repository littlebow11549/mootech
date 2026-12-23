const { chromium } = require('playwright'); const OUT=process.env.OUT; require('fs').mkdirSync(OUT, { recursive: true });
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.stack.slice(0,400)));
await p.goto('http://127.0.0.1:8931/event/20261223_meow_palm/?dev=1&lang=ko&coins=2');await p.waitForFunction(()=>document.body.dataset.cards==='ready',null,{timeout:90000});
const st=()=>p.evaluate(()=>({...MeowPalm.wallet.state,scr:MeowPalm.screen}));
let k=await p.locator('#coin').boundingBox();const cx=k.x+38,cy=k.y+38;
await p.mouse.move(cx,cy);await p.mouse.down();await p.mouse.move(cx+120,cy-10,{steps:5});await p.mouse.up();await p.waitForTimeout(600);console.log('coin dragged away',JSON.stringify(await st()));
await p.mouse.move(cx,cy);await p.mouse.down();await p.mouse.move(cx,cy-90,{steps:6});await p.mouse.up();await p.waitForFunction(()=>MeowPalm.screen==='select',null,{timeout:15000});console.log('coin dropped in',JSON.stringify(await st()));
const w=await p.locator('.mp-window').boundingBox();await p.mouse.move(w.x+250,w.y+60);await p.mouse.down();await p.mouse.move(w.x+60,w.y+60,{steps:6});await p.mouse.up();console.log('swiped to',await p.evaluate(()=>MeowPalm.stage));
await p.dblclick('#start');await p.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:30000});console.log('double start',JSON.stringify(await st()));
const y0=await p.evaluate(()=>MeowPalm.view.yaw);await p.mouse.move(300,250);await p.mouse.down();await p.mouse.move(120,250,{steps:8});await p.waitForTimeout(400);await p.mouse.up();await p.waitForTimeout(300);
console.log('drag yaw',y0,await p.evaluate(()=>[+MeowPalm.view.yaw.toFixed(1),MeowPalm.round.score]));
await p.evaluate(()=>{const M=MeowPalm;M.manual(true);M.turner.set(0);M.round.targets.length=0;M.view.clear();const x={id:900,kind:'gold',band:'mid',yaw:10,rider:false,born:0,dies:999,claimed:false};M.round.targets.push(x);M.view.spawn(x);for(let i=0;i<20;i++)M.step(.03)});
const g=await p.evaluate(()=>{const M=MeowPalm,q=M.view.project(M.view.anchorPos('mid',10));return[q.x*390,q.y*844]});await p.mouse.click(g[0],g[1]);await p.evaluate(()=>{for(let i=0;i<8;i++)MeowPalm.step(.03)});console.log('tap gold score',await p.evaluate(()=>MeowPalm.round.score));
await p.evaluate(()=>{MeowPalm.round.score=42;MeowPalm.round.t=59.99;MeowPalm.step(.05)});await p.waitForTimeout(700);await p.screenshot({path:OUT+'/a.png'});
await p.click('#toDraw');await p.waitForTimeout(200);for(const act of ['#drawMain','#drawMain','#drawKeep','#vaultClose','#drawMain']){await p.click(act);await p.waitForTimeout(600);await p.screenshot({path:OUT+`/b${Date.now()}.png`});}
console.log('after draws',JSON.stringify(await st()));console.log(errs);await b.close()})();
