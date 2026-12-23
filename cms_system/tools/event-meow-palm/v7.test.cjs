const {chromium}=require('playwright'),fs=require('fs');
const path=require('node:path'),html=path.resolve(process.argv[2]),dir=path.resolve(process.argv[3]);
fs.mkdirSync(path.join(dir,'film7'),{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844}});
 p.on('pageerror',e=>console.log('ERR',String(e).slice(0,170),e.stack?.slice(-250)));p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(0,130))});
 await p.route('http://localhost:3917/**',r=>r.fulfill({path:html,contentType:'text/html'}));await p.goto('http://localhost:3917/?dev=1');
 await p.waitForFunction(()=>window.MeowPalm?.portrait,null,{timeout:20000});
 const ev=(fn,arg)=>p.evaluate(fn,arg),shot=async name=>p.screenshot({path:path.join(dir,name+'.jpg'),quality:92});
 await ev(()=>{const m=MeowPalm;window.m=m;window.r=m.view.character;window.v=m.portrait;v.manual(true);m.manual(true);m.seed(316);});
 const assert=require('node:assert/strict');
 await ev(()=>{v.manual(false);r.say()});
 await p.waitForFunction(()=>r.mouth.jawOpen>.1,null,{timeout:5000});
 await ev(()=>r.silence());assert.equal(await ev(()=>Object.values(r.mouth).some(Boolean)),false);
 await ev(()=>r.say()); await p.waitForFunction(()=>r.voice.ended,null,{timeout:6500});
 assert.equal(await ev(()=>Object.values(r.mouth).some(Boolean)),false);console.log('voice',await ev(()=>[r.voice.duration,r.mouth]));
 await ev(()=>{v.manual(true);r.play('Idle')});
 const save=async i=>shot('film7/f'+String(i).padStart(3,'0'));
 for(let i=0;i<240;i++){
 const info=await ev(i=>{
   if(i===23)v.setView(0,1);
   if(i===83){v.setView(0,0);r.play('Charge')}
   if(i===130){v.setView(-.32,0);r.play('Palm_L')}
   if(i===165){v.setView(.25,0);r.play('Palm_R')}
   if(i===200){v.setView(.14,1);r.play('Paw_Test_L')}
   v.draw([83,130,165,200].includes(i)?0:1/30,Math.max(0,(i-23)/30));
   if([0,34,80,110,146,147,164,181,182,199,215].includes(i))return [i,r.pose,r.mouth];
 },i);
 if(info)console.log(JSON.stringify(info));
 if([146,181].includes(i))assert.equal(info[1].pulse,null);
 if([147,182].includes(i)){assert.ok(info[1].pulse.d.z>.999);assert.equal(info[1].pulse.side,i===147?'L':'R');}
 if([164,199].includes(i))assert.equal(info[1].name,'Idle');
 await save(i);
 }
 for(const [key,a] of [['Paw_Test_R',-.45],['Palm_R',.25],['Palm_L',-.25],['Charge',1.35],['Idle',Math.PI]]){
 console.log(await ev(([key,a])=>{r.play(key);v.setView(a,key==='Idle'?0:1);v.draw(17/30);return r.pose},[key,a]));
 await shot('q7'+key)}
 await ev(()=>{v.close();m.choose(0)});
 await p.click('#coin',{timeout:5000});await p.waitForFunction(()=>m.screen==='select',null,{timeout:7000});await p.click('#start',{timeout:5000});
 await p.waitForFunction(()=>m.screen==='play',null,{timeout:12000});
 for(let i=240;i<360;i++){
 const data=await ev(i=>{
   if(i===265||i===279){
    const t=m.round.targets.find(t=>t.band==='near'&&Math.abs(t.yaw)<=13);
    const point=m.view.camera.position.clone().set(t.x,.62,t.z);
    const pos=m.view.project(point);const hit=m.hitAt(pos.x,pos.y);
    if(!hit?.claimed)throw Error('not claimed '+JSON.stringify(hit));
   }
   if(i===300)m.cast('wave');
   m.step(i===300?0:1/30);
   if([240,279,299,300,316,317,335,359].includes(i))return [i,r.pose,m.round.score,m.round.mp];
 },i);
 if(data)console.log(JSON.stringify(data));
 if(i===316)assert.ok(!data[1].pulse&&data[2]===2);
 if(i===317)assert.ok(data[1].pulse&&data[2]>2);
 if(i===335)assert.equal(data[1].name,'Idle');
 await save(i);
 }
 console.log('PASS');
 }finally{await b.close()}
})().catch(e=>{console.log(String(e).slice(0,400));process.exitCode=1})
