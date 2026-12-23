// Local trial only. Camera, controls and temporary world-space spawn anchors.
const stick=$('stick'), keys09=new Set(), initialDrag=cfg.drag.limit, initialPitch=cfg.camera.pitch;
let pointer09=null, side=0, forward09=0, bounds09=0;
const labels09 = {
  zh:['自由走動','回選關'], en:['Explore','Stages'], ko:['둘러보기','스테이지'], th:['สำรวจ','เลือกด่าน']
};
function localize09(){
  $('langs').value=getLocale();
  [$('tour').textContent,$('back09').textContent]=labels09[getLocale()];
  document.title=t('title');
}
localize09();
document.addEventListener('ev:locale',localize09);
$('langs').onchange=e=>{
  const url=new URL(location.href);
  try { sessionStorage.removeItem('mp-local-preview-zh'); } catch {}
  if(e.target.value==='zh') url.searchParams.delete('lang');
  else url.searchParams.set('lang',e.target.value);
  location.href=url.href;
};
function resetInput(){
  keys09.clear(); turner.cancel(); releaseStick();
}
function releaseStick(){
  pointer09=null; side=forward09=0; stick.firstChild.style.transform='';
}
function steer(e){
  if(e.pointerId!==pointer09)return;
  const b=stick.getBoundingClientRect(), x=e.clientX-b.left-b.width/2, y=e.clientY-b.top-b.height/2;
  const r=Math.max(b.width*.32,Math.hypot(x,y));
  side=x/r; forward09=-y/r;
  stick.firstChild.style.transform='translate('+side*24+'px,'+(-forward09*24)+'px)';
}
stick.onpointerdown=e=>{
  if(pointer09!==null)return;
  pointer09=e.pointerId; stick.setPointerCapture(pointer09); steer(e);
};
stick.onpointermove=steer;
stick.onlostpointercapture=stick.onpointerup=stick.onpointercancel=e=>{if(e.pointerId===pointer09)releaseStick();};
addEventListener('blur',resetInput);
addEventListener('keyup',e=>keys09.delete(e.code));
addEventListener('keydown',e=>{
  if(!cfg.drag.walk||!['play','tour'].includes(screen)||e.ctrlKey||e.metaKey||e.altKey)return;
  if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].includes(e.code)){
    e.preventDefault(); keys09.add(e.code);
  }
});
function enterStage(id){
  view.useStage(id);
  cfg.drag.walk=id!=='gym';
  document.body.dataset.walk=String(cfg.drag.walk);
  bounds09=id==='street'?8.9:9.4;
  cfg.drag.limit=cfg.drag.walk?Infinity:initialDrag;
  turner.set(0); turner.pitch=cfg.camera.pitch=cfg.drag.walk?-6:initialPitch;
  view.camera.position.set(0,cfg.camera.height,0);
}
$('tour').onclick=async()=>{
  if(starting||!view||screen!=='select'||lost)return;
  const id=cfg.stages[stageAt].id;
  starting=true; balances();
  try {
    await view.loadStage(id);
    if(screen!=='select')return;
    view.clear(); enterStage(id); show('tour'); $('view').focus();
  }catch{say('selectNotice','view.failed');}
  finally{starting=false;balances();}
};
function exitTour(){toSelect();}
$('back09').onclick=exitTour;
function movePlayer(dt,a){
  if(!cfg.drag.walk)return;
  const key=k=>Number(keys09.has(k));
  const x=side+key('KeyD')-key('KeyA'), f=forward09+key('KeyW')-key('KeyS');
  const distance=dt*3.6/Math.max(1,Math.hypot(x,f)), p=view.camera.position;
  const clamp=n=>Math.max(-bounds09,Math.min(bounds09,n));
  const free=(x,z)=>screen==='tour'||!round.targets.some(t=>t.position&&Math.hypot(t.position.x-x,t.position.z-z)<.87);
  const nx=clamp(p.x+(x*Math.cos(a)+f*Math.sin(a))*distance);
  const nz=clamp(p.z+(x*Math.sin(a)-f*Math.cos(a))*distance);
  if(free(nx,p.z))p.x=nx;
  if(free(p.x,nz))p.z=nz;
  cfg.camera.pitch=turner.pitch=Math.min(28,Math.max(-43,turner.pitch+dt*58*(key('ArrowUp')-key('ArrowDown'))));
}
function bearing(t){
  if(!t.position)return t.yaw;
  const p=view.camera.position;
  const d=Math.atan2(t.position.x-p.x,p.z-t.position.z)*180/Math.PI-view.yaw;
  return ((d%360)+540)%360-180;
}
cfg.bearing=bearing;
cfg.positionTarget=(target,out)=>{
  const p=view.camera.position, band=cfg.bands[target.band];
  let best=-1;
  for(let i=0;i<24;i++){
    const theta=(view.yaw+target.yaw+Math.ceil(i/2)*(i%2?-15:15))*Math.PI/180;
    const dx=Math.sin(theta), dz=-Math.cos(theta);
    const reach=(v,d)=>Math.abs(d)<1e-6?Infinity:(Math.sign(d)*9.65-v)/d;
    const r=Math.min(band.r,reach(p.x,dx),reach(p.z,dz));
    if(r<1.6)continue;
    const x=p.x+dx*r,z=p.z+dz*r;
    const gap=Math.min(1.25,...round.targets.filter(t=>t.position).map(t=>Math.hypot(t.position.x-x,t.position.z-z)));
    const score=gap-.002*i;
    if(score>best){out.set(x,band.y,z);best=score;}
    if(gap>=1.25)break;
  }
  return target.position=out;
};
