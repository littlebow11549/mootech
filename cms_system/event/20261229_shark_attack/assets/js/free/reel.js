import {createWorld} from './world.js?v=sr36'
import {playback} from './playback.js?v=sr36'
import {makeEffects} from '../bonus-effects.js?v=sr36'
import {zones,lapLength} from './course.mjs?v=sr36'
import {capture,canFilm} from './film.js?v=sr24'

const $=id=>document.getElementById(id),params=new URLSearchParams(location.search)
const bonus=window.reelBonus,full=params.get('pace')==='full',t=SharkText.t
const game=playback(bonus,full),canvas=$('route'),stage=$('study')
const time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
const pad=n=>String(n).padStart(2,'0')
const sectorName=i=>i===zones.length?t('homePort'):pad(i+1)+' · '+t(zones[i])
const notes=()=>t(full?'normalNote':'quickNote')
const button=$('film'),save=$('download'),picker=$('area'),seek=$('seek')
let world,rec=null,url='',writing=false,active=false,fatal=false,id=0,prev=0,pos=0
let stamp='',where=-1,quality=1,slow=0,elapsed=0,grab=null
function link(kind,pace){
  const query=new URLSearchParams()
  query.set('lang',SharkText.lang)
  if(kind)query.set('mode','bonus')
  if(pace)query.set('pace','full')
  return 'replay.html?'+query.toString()
}
function language(){
  document.title=t(bonus?'bonus':'chase')+' · '+t('reel')+' · '+t('title')
  $('seeChase').href=link(false,full)
  $('seeBonus').href=link(true,full)
  $(bonus?'seeBonus':'seeChase').setAttribute('aria-current','page')
  $('visit').href='play.html?standalone=1&art=1&lang='+SharkText.lang
  $('heroTitle').textContent=t(bonus?'bonus':'chase')
  $('pace').textContent=t(full?'toTour':'toFull')
  $('pace').href=link(bonus,!full)
  picker.replaceChildren()
  for(let i=0;i<=zones.length;i++){
    const opt=document.createElement('option')
    opt.value=String(i);opt.textContent=sectorName(i);picker.append(opt)
  }
  picker.value=String(Math.max(0,where))
  where=-1;stamp=''
  controls()
}
function controls(){
  const icon=active?'M5 4h5v16H5zM14 4h5v16h-5z':'M6 3l15 9L6 21z'
  $('glyph').setAttribute('d',icon)
  $('toggle').setAttribute('aria-label',t(active?'pause':pos>=game.duration?'again':'playing'))
  $('toggle').removeAttribute('data-label')
  button.hidden=!canFilm()||writing||!save.hidden
  button.dataset.recording=String(!!rec)
  button.querySelector('span').textContent=t(rec?'stopClip':'filmLap')
  const locked=!!rec||writing
  for(const el of [seek,picker,$('prev'),$('next')])el.disabled=locked
  for(const el of [$('pace'),$('visit'),$('seeBonus'),$('seeChase')])el.toggleAttribute('inert',locked)
  $('notice').textContent=rec?t('localClip'):writing?t('finishing'):url?t('clipDone'):notes()
}
function sync(){
  cancelAnimationFrame(id);id=0;prev=0
  const run=active&&!document.hidden&&!fatal
  rec?.pause(!run)
  if(run)id=requestAnimationFrame(tick)
}
function setActive(yes){
  active=yes
  if(yes&&pos>=game.duration){pos=0;where=-1}
  controls();sync()
}
function change(at,resume=true,area=null){
  if(!world||rec||writing||fatal)return
  pos=Math.min(game.duration,Math.max(0,at))
  // A chapter starts before its boundary. Keep the requested index until
  // the bow crosses, so two quick clicks move by two locations.
  grab=area
  where=-1
  if(area!==null)picker.value=String(area)
  const here=pos
  const pending=world.prepare?.(game.at(pos).run.distance)
  if(pending){
    setActive(false)
    pending.then(()=>{
      if(pos!==here||fatal)return
      paint(performance.now(),0)
      setActive(resume&&pos<game.duration)
    },fail)
    return
  }
  paint(performance.now(),0)
  setActive(resume&&pos<game.duration)
}
function paint(now,dt){
  const frame=game.at(pos)
  const run=frame.run
  run.wide=canvas.clientWidth>canvas.clientHeight
  world.draw(run,dt,0,null,frame.shot)
  const index=frame.distance>=lapLength?zones.length:run.zone
  if(grab!==null&&index===grab)grab=null
  if(index!==where){
    where=index
    if(grab===null)picker.value=String(index)
  }
  const meters=Math.min(lapLength,frame.distance)
  const locationText=sectorName(index)
  const distance=(meters/1000).toFixed(2)+' km'
  const action=bonus?t(frame.phase)+' · '+(frame.value/100).toFixed(2)+'×':t('dodges')+' '+run.dodges
  const value=time(pos)
  if(stamp!==action+distance+value){
    $('meter').textContent=distance
    $('action').textContent=action
    $('elapsed').textContent=value
    stamp=action+distance+value
  }
  seek.value=String(pos)
  rec?.draw(now,locationText,distance+'  ·  '+action,pos/game.duration,frame.done)
}
function tick(now){
  if(!active||fatal)return
  const dt=prev?Math.min(.125,(now-prev)/1000):0
  prev=now
  if(dt>0){
    elapsed+=dt
    if(++slow===30){
      if(elapsed>1.44&&quality>.57){quality=Math.max(.57,quality*.82);world.size(quality)}
      elapsed=slow=0
    }
  }
  pos=Math.min(game.duration,pos+dt)
  try{paint(now,dt)}catch{fail();return}
  if(pos>=game.duration){
    if(rec)stopCapture()
    setActive(false)
  }else id=requestAnimationFrame(tick)
}
function saveVideo(blob,ext){
  writing=false;rec=null
  if(url)URL.revokeObjectURL(url)
  url=URL.createObjectURL(blob)
  save.href=url
  save.download='Shark-Rush-'+(bonus?'Bonus':'Chase')+'-'+(full?'full':'tour')+'.'+ext
  save.hidden=false
  controls()
}
function captureFailed(){
  writing=false;rec=null
  controls();button.hidden=true
  $('notice').textContent=t('clipLimit')
}
function stopCapture(){
  if(!rec)return
  const last=rec
  rec=null;writing=true
  controls();last.stop()
}
function startCapture(){
  if(rec){stopCapture();return}
  if(!world||fatal||writing)return
  if(!canFilm())return captureFailed()
  try{
    change(0,false)
    rec=capture(canvas,stage,saveVideo,captureFailed)
    setActive(true)
  }catch{captureFailed();setActive(true)}
}
function fail(){
  if(fatal)return
  fatal=true;stopCapture();setActive(false)
  window.reelFail()
}
function progress(n){
  if(fatal)return
  $('load').value=n
  $('state').textContent=t('loadingRun')+' · '+n+'%'
}
language()
$('toggle').onclick=()=>setActive(!active)
button.onclick=startCapture
const jump=i=>{const chapter=(i+game.zones.length)%game.zones.length;change(game.cue(chapter),true,chapter)}
picker.onchange=()=>jump(Number(picker.value))
$('prev').onclick=()=>jump(Number(picker.value)-1)
$('next').onclick=()=>jump(Number(picker.value)+1)
seek.max=String(game.duration)
$('total').textContent=time(game.duration)
let resume=false,dragging=false
seek.oninput=()=>{
  if(!dragging){resume=active;dragging=true;setActive(false)}
  $('elapsed').textContent=time(Number(seek.value))
}
seek.onchange=()=>{change(Number(seek.value),dragging?resume:active);dragging=false}
function resize(){
  if(!world||fatal||!canvas.clientWidth||!canvas.clientHeight)return
  world.size(quality)
  if(!active)paint(performance.now(),0)
}
canvas.addEventListener('webglcontextlost',fail)
document.addEventListener('visibilitychange',sync)
addEventListener('resize',resize)
addEventListener('pagehide',event=>{
  rec?.pause(true)
  if(!event.persisted){
    stopCapture()
    if(url)URL.revokeObjectURL(url)
    url=''
  }
})
addEventListener('pageshow',sync)
addEventListener('shark:locale',()=>{
  language()
  if(world&&!active&&!fatal)paint(performance.now(),0)
})
async function start(){
  progress(8)
  if(!window.SharkAssets)throw Error('Startup unavailable')
  const art=window.SharkAssets.ready
  world=await createWorld(canvas,bonus?makeEffects:null,progress)
  if(!await art||fatal)throw Error('Missing imagery')
  progress(96)
  const key=params.get('at')
  const first=key==='home'?zones.length:Math.max(0,zones.indexOf(key))
  $('transport').hidden=false
  $('hud').hidden=false
  change(game.cue(first),true,first)
  $('cover').hidden=true
  if(params.get('record')==='1')startCapture()
}
start().catch(fail)
