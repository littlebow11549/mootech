const http=require('http'),fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const root=process.argv[2],stage=path.join(root,'stage'),prior=process.argv[3],base=fs.readFileSync(path.join(root,'base.txt'),'utf8').trim(),port=18918,debug=19465;
const mime={'.js':'application/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.mp3':'audio/mpeg','.glb':'model/gltf-binary','.json':'application/json','.woff2':'font/woff2','.mp4':'video/mp4'};
const served=new Map(),remote=new Map();
const server=http.createServer(async(req,res)=>{try{let u=new URL(req.url,'http://localhost'),rel=decodeURIComponent(u.pathname).replace(/^\//,'');if(rel.endsWith('/'))rel+='index.html';if(rel.includes('..')||!rel.startsWith('event/')){res.statusCode=404;return res.end()}
let local=path.join(stage,rel), cache=path.join(prior,'cache',rel);res.setHeader('Content-Type',mime[path.extname(rel)]||'application/octet-stream');
if(fs.existsSync(local)&&fs.statSync(local).isFile()){if(rel.includes('2d-v')){let b=fs.readFileSync(local);served.set(rel,{rel,bytes:b.length,sha:crypto.createHash('sha256').update(b).digest('hex')});}return fs.createReadStream(local).pipe(res)}
const previous=path.join("C:\\Users\\user\\AppData\\Local\\Temp\\ar066-host-2d-remaster-20261227\\stage",rel); if(fs.existsSync(previous)&&fs.statSync(previous).isFile())return fs.createReadStream(previous).pipe(res); if(fs.existsSync(cache)&&fs.statSync(cache).isFile())return fs.createReadStream(cache).pipe(res);
if(!remote.has(rel)){remote.set(rel,(async()=>{const r=await fetch('https://raw.githubusercontent.com/mootech-asia/cms_system/'+base+'/'+rel);if(!r.ok)return null;let b=Buffer.from(await r.arrayBuffer());return b})())}
let b=await remote.get(rel);if(b)res.end(b);else{res.statusCode=404;res.end('missing')}
}catch(e){res.statusCode=502;res.end(String(e))}});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{await new Promise(r=>server.listen(port,'127.0.0.1',r));const chrome=cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-first-run','--disable-background-networking','--disable-sync','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1','--remote-debugging-port='+debug,'--user-data-dir='+root+'/qa-profile-v6','about:blank'],{windowsHide:true,stdio:'ignore'});
let ws;const out={base,cases:[],errors:[],failed:[],console:[],served:[]};try{
let tabs;for(let i=0;i<80;i++){try{tabs=await(await fetch('http://127.0.0.1:'+debug+'/json/list')).json();break}catch(e){await sleep(200)}}if(!tabs)throw Error('debug unavailable');ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});let id=0,pending=new Map();
ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){let [r,j]=pending.get(m.id);pending.delete(m.id);m.error?j(m.error):r(m.result)}if(m.method==='Runtime.exceptionThrown')out.errors.push(m.params.exceptionDetails.text);if(m.method==='Runtime.consoleAPICalled'&&['warning','error'].includes(m.params.type))out.console.push(m.params.args.map(x=>x.value||x.description));if(m.method==='Network.responseReceived'&&m.params.response.status>=400)out.failed.push({url:m.params.response.url,status:m.params.response.status});};
const run=(method,params={})=>new Promise((r,j)=>{let k=++id;pending.set(k,[r,j]);ws.send(JSON.stringify({id:k,method,params}))});const ev=async expression=>{let x=await run('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(x.exceptionDetails)throw Error(JSON.stringify(x.exceptionDetails));return x.result.value};
await run('Page.enable');await run('Runtime.enable');await run('Network.enable');
async function wait(expr,limit=30000){let t=Date.now();while(Date.now()-t<limit){try{let v=await ev(expr);if(v)return v}catch{}await sleep(180)}return null}
async function shot(name){let data=await run('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,name+'.png'),Buffer.from(data.data,'base64'))}
const stateExpr="(()=>{let m=document.getElementById('mascot'),c=document.getElementById('mascotCanvas'),cfg=window.EVENT_CONFIG;let host=m?.parentElement,hs=host?getComputedStyle(host):null,shadow=host?getComputedStyle(host,host.classList.contains('ev-host')?'::after':'::before'):null;let r=host?.getBoundingClientRect(),b=document.getElementById('chances')?.parentElement?.getBoundingClientRect();return {hostClass:document.documentElement.className,host:r?{x:r.x,y:r.y,w:r.width,h:r.height,shadow:shadow?.content,shadowWidth:shadow?.width,shadowHeight:shadow?.height,shadowTop:shadow?.top,shadowBackground:shadow?.backgroundImage}:null,counter:b?{x:b.x,y:b.y,w:b.width,h:b.height}:null,poster:m?.src,clip:c?.dataset.clip,frame:c?.dataset.frame,canvasVisible:!!c&&!c.hidden,host3D:!!document.querySelector('.ar066-host-canvas'),config:cfg?.mascot?.poster,modal:!document.getElementById('modal')?.hidden,controls:[...document.querySelectorAll('#btnSpin,#btnSkipSpin,#btnQuick,#btnShop')].map(x=>({id:x.id,w:x.getBoundingClientRect().width,h:x.getBoundingClientRect().height,disabled:x.disabled})),w:innerWidth,scroll:document.documentElement.scrollWidth};})()";
for(const e of ['20261111_lucky_wheel','20261204_christmas_star']) {
 const isX=e.includes('christmas'),current=isX?"document.querySelector('#mascotCanvas')?.dataset.clip":"document.querySelector('#mascot')?.src";
 const id=state=>isX?(state==='idle'?'idle1':state==='spin'?'eyes':state==='win'?'yes':'lose'):(state==='idle'?'mascot-idle-2d-v5':state==='spin'?'mascot-spinning-2d-v6':state==='win'?'mascot-result-2d-v5':'mascot-lose-2d-v6');
 const expr=(s)=>"String("+current+").includes("+JSON.stringify(id(s))+")";
 for(const [w,h] of [[390,844],[320,640]]){
  await run('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false});
  await run('Page.navigate',{url:'http://127.0.0.1:'+port+'/event/'+e+'/index.html?host=2d-v6&lang=en'});
  let rec={event:e,w,h,preview:true,ready:!!await wait("window.EVENT_CONFIG && !document.body.classList.contains('is-loading') && document.getElementById('btnSpin') && !document.getElementById('btnSpin').disabled")};
  rec.idleOK=!!await wait(expr('idle'),40000);rec.idle=await ev(stateExpr);await shot(e+'-'+w+'-2d-idle');
  // Deterministic local mock: set Math.random to a non-rare win midpoint, then actual spin/skip.
  let win=await ev("(()=>{let ps=window.EVENT_CONFIG.defaultContent.prizes,total=ps.reduce((s,p)=>s+Number(p.weight),0),i=ps.findIndex(p=>!p.isLose&&p.weight>=15),before=ps.slice(0,i).reduce((s,p)=>s+Number(p.weight),0);return (before+ps[i].weight/2)/total})()");
  await ev("Math.random=()=>"+win+";document.getElementById('btnSpin').click();true");
  rec.spinOK=!!await wait(expr('spin'),30000);await sleep(650);rec.spin=await ev(stateExpr);
  if(rec.spinOK)await shot(e+'-'+w+'-2d-spin');
  await ev("document.getElementById('btnSkipSpin')?.click();true");
  // clip can already be cycling; capture exact act before closing modal.
  rec.winOK=!!await wait(isX?"String("+current+").includes('2d-v4-yes-atlas')":expr('win'),35000);await sleep(650);rec.win=await ev(stateExpr);await shot(e+'-'+w+'-2d-win');
  await wait("document.getElementById('btnClose')?.getClientRects().length>0",25000);await ev("document.getElementById('btnClose')?.click();true");
  rec.returnAfterWin=!!await wait(expr('idle'),35000);
  // Deterministic loss midpoint. Fast button is Lucky-only, verify it in real input; Christmas Skip.
  let lose=await ev("(()=>{let ps=window.EVENT_CONFIG.defaultContent.prizes,total=ps.reduce((s,p)=>s+Number(p.weight),0),i=ps.findIndex(p=>p.isLose),before=ps.slice(0,i).reduce((s,p)=>s+Number(p.weight),0);return (before+ps[i].weight/2)/total})()");
  if(!isX){await ev("document.getElementById('btnQuick')?.click();true");rec.fastPressed=await ev("document.getElementById('btnQuick')?.getAttribute('aria-pressed')");}
  await ev("Math.random=()=>"+lose+";document.getElementById('btnSpin').click();true");
  if(isX){await wait("document.getElementById('btnSkipSpin') && !document.getElementById('btnSkipSpin').disabled",12000);await ev("document.getElementById('btnSkipSpin')?.click();true")}
  rec.loseOK=!!await wait(expr('lose'),35000);await sleep(650);rec.lose=await ev(stateExpr);await shot(e+'-'+w+'-2d-lose');
  await wait("document.getElementById('btnClose')?.getClientRects().length>0",25000);await ev("document.getElementById('btnClose')?.click();true");rec.returnAfterLose=!!await wait(expr('idle'),35000);
  rec.final=await ev(stateExpr);out.cases.push(rec);console.log(JSON.stringify(rec));fs.writeFileSync(path.join(root,'qa-2dv6.json'),JSON.stringify(out,null,2));
 }
 // Formal default uses previous config, not candidate. No draw here.
 await run('Page.navigate',{url:'http://127.0.0.1:'+port+'/event/'+e+'/index.html?lang=en'});await wait("window.EVENT_CONFIG && !document.body.classList.contains('is-loading')",30000);await sleep(400);let d=await ev(stateExpr);out.cases.push({event:e,default:true,unchanged:!String(d.config).includes('2d-v'),actual:d});await shot(e+'-default-320');
 await run('Page.navigate',{url:'http://127.0.0.1:'+port+'/event/'+e+'/index.html?host=2d-v5&lang=en'}); await wait("window.EVENT_CONFIG && !document.body.classList.contains('is-loading')",30000); await sleep(500);let v5=await ev(stateExpr);out.cases.push({event:e,historical:true,unchanged:v5.hostClass.includes('host-2d-v5')&&!v5.hostClass.includes('host-2d-v6')&&String(v5.config).includes('2d-v'),actual:v5});await shot(e+'-v5-320');
}
out.served=[...served.values()];fs.writeFileSync(path.join(root,'qa-2dv6.json'),JSON.stringify(out,null,2));console.log(JSON.stringify({cases:out.cases.length,errors:out.errors,failed:out.failed,served:out.served.length}));
}finally{if(ws)ws.close();chrome.kill();server.close()}
})().catch(e=>{console.error(e);server.close();process.exit(1)});
