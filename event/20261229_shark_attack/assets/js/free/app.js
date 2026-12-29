import {Race,names,zones,lapLength} from './race.mjs'
import {createWorld} from './world.js?v=sr10'
import {smooth} from './sea.js?v=sr09'

const $=s=>document.querySelector(s), race=$('#race'),canvas=$('#water'),overlay=$('#overlay')
const audio=window.SharkAudio
const g=new Race()
const txt=(sel,value)=>{const e=$(sel);if(e.textContent!==value)e.textContent=value}
const show=(sel,visible)=>{$(sel).hidden=!visible}
const state=()=>race.dataset.state
const setState=v=>{race.dataset.state=v}
let world,last=0,crash=0,preview=0,touring=false,pointer,returnFocus
let lang=new URLSearchParams(location.search).get('lang')
try{if(!lang)lang=sessionStorage.getItem('cms-zh-preview')==='1'?'zh':localStorage.getItem('v7.locale')}catch{}
if(!Object.hasOwn(EVENT_CONFIG.logos,lang))lang='zh'
function setHome(wide){
  $('#classic').href='play.html?lang='+lang+(wide?'&wide=1':'')
}
setHome(false)
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
const result=(label,value)=>'<div>'+label+'<b>'+value+'</b></div>'
const key=()=> 'shark.free.'+new Date().toLocaleDateString('sv-SE')
function scores(value){
  try{
    const rows=JSON.parse(localStorage.getItem(key())||'[]')
    if(value){
      rows.push(value);rows.sort((a,b)=>b.score-a.score);rows.length=Math.min(5,rows.length)
      localStorage.setItem(key(),JSON.stringify(rows))
    }
    return rows
  }catch{return []}
}
function dismiss(){
  audio.pause(false);overlay.hidden=true;last=performance.now()
  for(const el of race.children)el.inert=false
  returnFocus?.focus({preventScroll:true})
}
function sheet(title,body,label,callback,exit=false){
  if(state()!=='end')audio.pause(true)
  pointer=null;returnFocus=document.activeElement
  txt('#heading',title);$('#content').innerHTML=body
  txt('#confirm',label);show('#exit',exit)
  for(const el of race.children)el.inert=el!==overlay
  overlay.hidden=false;$('#confirm').onclick=()=>{dismiss();callback?.()}
  $('#confirm').focus({preventScroll:true})
}
function pause(){
  if(state()!=='play'||!overlay.hidden)return
  sheet('暫停追逐','<strong>'+Math.floor(g.distance)+' m</strong>航行 '+clock(g.time)+' · 連擊 '+g.combo,'繼續追逐',null,true)
}
function home(){
  audio.reset();touring=false;show('#nextArea',false)
  dismiss();g.reset();preview=crash=0;setState('ready');hud()
  $('#go').focus({preventScroll:true})
}
function start(){
  audio.launch();crash=0;g.reset();last=performance.now()
  setState('play');hud();document.activeElement.blur()
}
function finish(){
  setState('end')
  const score=g.score, dist=Math.floor(g.distance)
  const best=scores()[0]?.score||0
  scores({score,dist})
  sheet(g.notice,'<strong>'+score.toLocaleString()+' 分</strong>'+(score>best?'今日新紀錄！':'')+
    result('生存距離',dist+' m')+result('生存時間',clock(g.time))+result('成功閃躲',g.dodges)+
    result('PERFECT',g.perfect)+result('最高連擊',g.bestCombo)+result('加速次數',g.boosts),
    '再來一局',start,true)
}
$('#help').onclick=()=>sheet('甩開巨鯊',
  '<p><b>01　看準提示</b><br>出現閃躲提示後，點左閃、右閃，或在海面左右滑。側咬往反方向躲，正面突襲兩側都能躲。每次只能選一次。</p>'+
  '<p><b>02　越晚閃，得分越高</b><br>閃躲 +100 分，最後 0.35 秒 +150，最後 0.15 秒 PERFECT +200。每公尺另加 1 分。小心假動作和連咬！</p>'+
  '<p><b>03　蓄滿加速</b><br>閃躲 +20%，完美 +35%，每三連擊再加 15%。正面突襲時往 ⚡ 側閃可多得 25%。滿格啟動後無敵 3 秒，距離加倍。成功閃過三次，巨鯊會進入兇狠模式。每圈 3,750 公尺，過圈保留成績。</p>'+
  '<p>鍵盤 ← → 閃躲、空白鍵加速、Esc 暫停。成績只存本機，與獎金模式積分分開。</p>','知道了')
$('#records').onclick=()=>{
  const rows=scores()
  sheet('今日最佳',rows.length?rows.map((r,i)=>result((i+1)+'　'+r.dist+' m',r.score+' 分')).join('')+'<small>本機前五名</small>':'還沒有紀錄，開始第一場追逐吧！','返回')
}
$('#pause').onclick=pause;$('#exit').onclick=()=>location.assign($('#classic').href)
$('#go').onclick=start
$('#back').onclick=home
// Jump to views with the landmark in frame behind the boat. No race ticks or score writes.
const viewpoints=[0,950,1600,2375,3065]
$('#tour').onclick=()=>{
  audio.launch();g.reset();touring=true;setState('demo');hud()
  txt('#demo b',zones[0]);show('#nextArea',true)
}
$('#nextArea').onclick=()=>{
  g.distance=viewpoints[(g.zone+1)%zones.length]
  audio.area(g.zone);txt('#demo b',zones[g.zone])
}
$('#showcase').onclick=()=>{g.reset();preview=0;setState('demo');hud()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();audio.pause(document.hidden||!overlay.hidden);last=performance.now()})
window.addEventListener('blur',pause)
function input(dir){
  if(!overlay.hidden||state()!=='play')return
  if(g.input(dir)){audio.steer(dir);hud()}
}
for(const [id,d] of [['#left',-1],['#right',1],['#boost',0]]){
  $(id).onpointerdown=e=>{if(e.button===0){e.preventDefault();input(d)}}
  $(id).onclick=e=>{if(e.detail===0)input(d)}
}
race.addEventListener('pointerdown',e=>{
  if(e.target.closest('a,button,#overlay')||state()!=='play'||!e.isPrimary)return
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY};race.setPointerCapture(e.pointerId)
})
race.onpointermove=e=>{
  if(pointer?.id!==e.pointerId)return
  const shift=document.body.dataset.turned==='true'?e.clientY-pointer.y:e.clientX-pointer.x
  if(Math.abs(shift)>24){input(Math.sign(shift));pointer=null}
}
race.onpointercancel=race.onpointerup=()=>{pointer=null}
document.addEventListener('keydown',e=>{
  if(e.repeat)return
  if(!overlay.hidden){
    if(e.key==='Escape'&&state()!=='end')dismiss()
    return
  }
  if(e.key==='Escape'){if(state()==='demo')home();else pause();return}
  if(state()==='ready'&&e.code==='Space'&&e.target===document.body){e.preventDefault();start();return}
  const dir=({ArrowLeft:-1,ArrowRight:1,Space:0})[e.code]
  if(state()==='play'&&dir!==undefined){e.preventDefault();input(dir)}
})
function hud(){
  const playing=state()==='play',warn=playing&&g.warning&&!g.protectedHit
  const a=g.attack,side=a.side
  txt('#distance',Math.floor(g.distance).toLocaleString())
  txt('#zone',(g.lap>1?'第 '+g.lap+' 圈 · ':'')+zones[g.zone]+' · '+['悠游','警戒','瞄準','兇狠模式'][g.mood])
  txt('#score',g.score+' 分');txt('#combo','COMBO × '+g.combo)
  race.classList.toggle('fierce',g.fierce)
  race.classList.toggle('full',g.energy===100)
  race.classList.toggle('boosting',g.boost>0)
  $('#charge').style.setProperty('--fill',(g.boost?g.boost/3*100:g.energy)+'%')
  txt('#charge b',g.boost?g.boost.toFixed(1)+'s':g.energy+'%')
  $('#boost').disabled=g.energy<100
  txt('#boost span',g.boost?'衝刺中':'加速')
  for(const [id,d] of [['#left',-1],['#right',1]]){
    const b=$(id)
    b.disabled=!warn||!!g.choice
    b.classList.toggle('danger',warn&&side===d)
    b.classList.toggle('safe',warn&&side!==d)
    b.classList.toggle('selected',warn&&g.choice===d)
  }
  show('#signal',warn);show('#flash',false)
  if(!playing)return
  if(warn){
    const dir=side<0?'左攻　右閃 ▶':side>0?'◀ 左閃　右攻':a.bonus?(a.bonus<0?'⚡ 左':'右 ⚡')+' 加能量':'◀ 任一側 ▶'
    txt('#cue',g.choice?(g.choice===1?'已選右閃 ▶':'◀ 已選左閃'):names[a.type]+'　'+dir)
    $('#signal i').style.transform='scaleX('+g.left/a.window+')'
  }else{
    const message=g.boost?'⚡ BOOST　無敵衝刺':g.last&&g.time-g.last.at<.82?g.notice:
      a.type==='fake'&&g.left<1.66?'注意假動作':g.energy===100?'⚡ 加速已就緒':g.serial===1?'等提示出現，再選方向':''
    if(message){txt('#flash',message);show('#flash',true)}
  }
}
function showcase(t){
  const bt=Math.max(0,t-4),mt=Math.max(0,t-5.5)
  const bite=smooth(4,4.15,t)*(1-smooth(5.4,5.55,t)),miss=smooth(5.4,5.55,t)*(1-smooth(7.1,7.25,t))
  txt('#demo b',t<2?'01　悠游':t<3.65?'02　鎖定快艇':t<5.5?'03　兇狠撲咬':t<7.25?'04　撲空復位':t<9?'05　回到追游':'06　船底翻轉')
  return {bite,bt,miss,mt,expressionTime:t,flip:smooth(9,11,t)}
}
let count=0,total=0,quality=1
function loop(now){
  const elapsed=Math.max(0,(now-last)/1000);last=now
  let dt=Math.min(.15,elapsed)
  if(overlay.hidden&&!document.hidden){
    if(elapsed>0&&elapsed<1){
      total+=elapsed;count++
      if(count>=24){
        if(total/count>.045&&quality>.58){quality=Math.max(.58,quality*.8);world.size(quality)}
        count=total=0
      }
    }
    let review=null
    if(state()==='play'){
      if(g.slow>0){g.slow=Math.max(0,g.slow-dt);dt*=.42}
      g.tick(dt);audio.chase(g)
      if(g.ended)setState('crash')
      hud()
    }else if(state()==='crash'){
      crash+=dt
      if(crash>1.4)finish()
    }else if(state()==='demo'){
      if(touring){
        g.distance=(g.distance+dt*25)%lapLength
        audio.area(g.zone);txt('#demo b',zones[g.zone])
      }else{
        preview=(preview+dt)%12;review=showcase(preview)
      }
    }
    world.draw(g,dt,crash,review)
  }
  requestAnimationFrame(loop)
}
bindGameView(wide=>{setHome(wide);pointer=null;world?.size()})
function failed(){
  audio.reset();setState('loading')
  txt('#tip','無法啟動 3D，請確認連線及 WebGL 2 支援')
  txt('#go','重新載入');$('#go').disabled=false;$('#go').onclick=()=>location.reload()
}
canvas.addEventListener('webglcontextlost',()=>{dismiss();failed()})
try{
  world=await createWorld(canvas)
  world.draw(g,0)
  setState('ready');txt('#go','開始追逐　›');$('#go').disabled=false
  txt('#tip','左右閃躲，蓄滿能量噴射逃生')
  show('#more',true);last=performance.now();requestAnimationFrame(loop)
}catch(error){console.error(error);failed()}
