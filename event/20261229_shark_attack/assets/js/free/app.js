import {Race} from './race.mjs?v=sr16'
import {zones,lapLength,focusAt} from './course.mjs?v=sr16'
import {items,attacks} from './challenge.mjs?v=sr16'
import {renderHud} from './hud.js?v=sr16'
import {createWorld} from './world.js?v=sr16'
import {smooth} from './sea.js?v=sr16'

const $=s=>document.querySelector(s),race=$('#race'),canvas=$('#water'),overlay=$('#overlay')
const audio=window.SharkAudio
const {t,number}=SharkText
const g=new Race()
const txt=(sel,value)=>{const e=$(sel);if(e.textContent!==value)e.textContent=value}
const show=(sel,visible)=>{$(sel).hidden=!visible}
const state=()=>race.dataset.state
const setState=v=>{race.dataset.state=v}
const hud=()=>renderHud(g)
let world,last=0,crash=0,preview=0,touring=false,pointer,returnFocus,refreshSheet
let broken=false,move=-1,advance=0
let runId='',credited=0,savePending=0,coinError=false,newlyUnlocked=false,hadAccess=false
function bank(){
  if(!runId||g.coins<=credited)return
  const id=runId,total=credited=g.coins
  savePending++
  SharkCoins.earn(id,total,(ok,balance)=>{
    if(id!==runId)return
    savePending--;coinError=!ok
    if(ok&&!hadAccess&&balance>=SharkCoins.minimum)newlyUnlocked=true
    if(!ok)credited=0
    if(!overlay.hidden)refreshSheet?.()
  })
}
const moveList=[...Object.keys(attacks),'tired']
function setHome(){
  const url=new URL('play.html',location.href)
  const params=new URLSearchParams(location.search)
  url.searchParams.set('lang',SharkText.lang)
  for(const k of ['standalone','review'])if(params.get(k)==='1')url.searchParams.set(k,'1')
  $('#classic').href=url.href
}
setHome()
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
  refreshSheet=null
}
function sheet(content,callback,exit=false){
  if(state()!=='end')audio.pause(true)
  pointer=null;returnFocus=document.activeElement
  refreshSheet=()=>{
    const [title,body,label]=content()
    txt('#heading',title);$('#content').innerHTML=body
    txt('#confirm',label);show('#exit',exit)
  }
  refreshSheet()
  for(const el of race.children)el.inert=el!==overlay
  overlay.hidden=false
  $('#confirm').onclick=()=>{dismiss();callback?.()}
  $('#confirm').focus({preventScroll:true})
  $('#overlay article').scrollTop=0
}
function pause(){
  if(state()!=='play'||!overlay.hidden)return
  sheet(()=>[t('pausedTitle'),'<strong>'+number(Math.floor(g.distance))+' m</strong>'+clock(g.time)+' · '+t('combo')+' '+g.combo,t('resume')],null,true)
}
function home(){
  audio.reset();touring=false;move=-1
  for(const el of ['#prevArea','#nextArea','#scenes','#nextMove'])show(el,false)
  dismiss();g.reset();preview=crash=0;setState('ready');hud()
  $('#go').focus({preventScroll:true})
}
function start(){
  pointer=null;audio.launch();crash=0;g.reset();last=performance.now()
  runId=SharkCoins.token();credited=savePending=0;coinError=false;newlyUnlocked=false;hadAccess=SharkCoins.unlocked()
  setState('play');hud();document.activeElement.blur()
}
function finish(){
  if(coinError&&savePending===0)bank()
  setState('end')
  const score=g.score,dist=Math.floor(g.distance)
  const best=scores()[0]?.score||0
  scores({score,dist})
  sheet(()=>[t(g.notice),'<strong>'+t('score',number(score))+'</strong>'+(score>best?t('newRecord'):'')+
    result(t('earned'),'+'+number(g.coins))+
    (coinError?'<p>'+t('notSaved')+'</p>':newlyUnlocked?'<p class="unlocked">'+t('unlocked')+'</p>':'')+
    result(t('distance'),number(dist)+' m')+result(t('duration'),clock(g.time))+result(t('dodges'),g.dodges)+
    result(t('perfect'),g.perfect)+result(t('maxCombo'),g.bestCombo)+result(t('boosts'),g.boosts)+
    result(t('collected'),g.collected)+result(t('events'),g.cleared),t('retry')],start,true)
}
$('#help').onclick=()=>sheet(()=>{
  const lesson=(n,k,desc)=>'<p><b>'+n+'　'+t(k)+'</b><br>'+t(desc)+'</p>'
  return [t('outsmart'),lesson('01','timing','guideChase')+lesson('02','scoring','pointsInfo')+'<p>'+t('guideCoins')+'</p>'+
    lesson('03','fuelTitle','fuelInfo')+lesson('04','items','supplyHint')+
    '<ul>'+items.map(id=>'<li><b>'+t(id)+'</b> · '+t(id+'Hint')+'</li>').join('')+'</ul>'+
    lesson('05','events','eventHint')+'<p>'+t('keys',number(lapLength))+'</p>',t('gotIt')]
})
$('#records').onclick=()=>{
  const rows=scores()
  sheet(()=>[t('records'),rows.length?rows.map((r,i)=>result((i+1)+'　'+number(r.dist)+' m',t('score',number(r.score)))).join('')+'<small>'+t('topFive')+'</small>':t('empty'),t('back')])
}
$('#pause').onclick=pause;$('#exit').onclick=()=>location.assign($('#classic').href)
$('#go').onclick=start
$('#back').onclick=home

// Previews share the chase camera and exact motion paths. No run is saved.
function zoneLabel(){
  txt('#scenes',String(g.zone+1).padStart(2,'0')+' / '+zones.length+'　'+t(zones[g.zone])+' ▾')
}
function visit(i){
  g.distance=focusAt((i+zones.length)%zones.length)
  audio.area(g.zone);zoneLabel()
}
$('#tour').onclick=()=>{
  audio.launch();g.reset();touring=true;setState('demo');hud()
  for(const el of ['#nextArea','#prevArea','#scenes'])show(el,true)
  show('#demo b',false);zoneLabel()
}
$('#prevArea').onclick=()=>visit(g.zone-1)
$('#nextArea').onclick=()=>visit(g.zone+1)
$('#scenes').onclick=()=>{
  sheet(()=>[t('chooseScene'),'<section class="ports">'+zones.map((id,i)=>
    '<button data-port="'+i+'" aria-pressed="'+(i===g.zone)+'"><b>'+String(i+1).padStart(2,'0')+'</b>'+t(id)+'</button>').join('')+'</section>',t('back')])
}
$('#content').addEventListener('click',e=>{
  const btn=e.target.closest('[data-port]')
  if(!btn||!touring)return
  dismiss();visit(Number(btn.dataset.port))
})
function demoMove(i){
  move=i%moveList.length;advance=0;g.reset()
  const type=moveList[move],side=move%2?-1:1
  if(type==='tired'){g.exhaust();g.attack.at=7}
  else{
    g.fierceAt=-2
    const entry=attacks[type]
    g.attack={type,side:type==='front'?0:side,at:2.15,window:1.19+entry.lead,id:1,chain:false,taps:entry.taps||1,cost:entry.cost}
  }
}
$('#showcase').onclick=()=>{
  g.reset();move=-1;preview=0;touring=false;setState('demo');hud()
  show('#demo b',true);show('#nextMove',true)
}
$('#nextMove').onclick=()=>demoMove(move+1)
function demonstrate(dt){
  if(move===-1){
    preview+=dt
    if(preview<12)return showcase(preview)
    demoMove(0)
  }
  advance+=dt
  const id=moveList[move],duration=id==='tired'?5.85:attacks[id].follow?5.45:3.95
  txt('#demo b',(move+1)+' / '+moveList.length+'　'+t(id))
  if(g.canDodge&&g.left<.56){
    g.input(-g.attack.side||1)
    if(g.attack.taps===2&&g.left<.29)g.input(-g.attack.side||1)
  }
  if(!g.last||g.attack.chain)g.tick(dt)
  else{g.time+=dt;g.attack.at=g.time+5;g.encounter=null}
  if(advance>=duration)demoMove(move+1)
  return null
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();audio.pause(document.hidden||!overlay.hidden);last=performance.now()})
window.addEventListener('blur',pause)
function input(dir){
  if(!overlay.hidden||state()!=='play')return
  const lane=g.heading(dir)
  if(g.input(dir)){audio.steer(lane);hud()}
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
  const shift=e.clientX-pointer.x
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
function showcase(time){
  const bt=Math.max(0,time-4),mt=Math.max(0,time-5.5)
  const bite=smooth(4,4.15,time)*(1-smooth(5.4,5.55,time)),miss=smooth(5.4,5.55,time)*(1-smooth(7.1,7.25,time))
  txt('#demo b',time<2?t('calm'):time<3.65?t('locked'):time<5.5?t('lunge'):time<7.25?t('miss'):time<9?t('swim'):t('roll'))
  return {bite,bt,miss,mt,expressionTime:time,flip:smooth(9,11,time)}
}
let count=0,total=0,quality=1
function loop(now){
  const elapsed=Math.max(0,(now-last)/1000);last=now
  let dt=Math.min(.15,elapsed)
  if(overlay.hidden&&!document.hidden&&!broken){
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
      g.tick(dt);if(g.coins>credited&&!coinError)bank();audio.chase(g)
      if(g.ended)setState('crash')
      hud()
    }else if(state()==='crash'){
      crash+=dt
      if(crash>1.65)finish()
    }else if(state()==='demo'){
      if(touring){
        g.distance=(g.distance+dt*25)%lapLength
        audio.area(g.zone);zoneLabel()
      }else{
        review=demonstrate(dt)
      }
    }
    world.draw(g,dt,crash,review)
  }
  requestAnimationFrame(loop)
}
bindGameView(()=>{pointer=null;world?.size()})
function instructions(){
  if(broken){txt('#tip',t('failed'));txt('#go',t('restart'))}
  else if(world){txt('#go',t('go'));txt('#tip',t('tip'))}
}
addEventListener('shark:locale',()=>{
  setHome()
  instructions();hud()
  if(touring)zoneLabel()
  refreshSheet?.()
})
function failed(){
  broken=true;SharkLoading.cancel()
  audio.reset();setState('loading')
  instructions();$('#go').disabled=false;$('#go').onclick=()=>location.reload()
}
canvas.addEventListener('webglcontextlost',()=>{dismiss();failed()})
try{
  SharkLoading.update(24)
  world=await createWorld(canvas,null,SharkLoading.update)
  SharkLoading.update(92)
  world.draw(g,0)
  await SharkLoading.end()
  setState('ready');instructions();$('#go').disabled=false
  show('#more',true);last=performance.now();requestAnimationFrame(loop)
}catch(error){console.error(error);failed()}
