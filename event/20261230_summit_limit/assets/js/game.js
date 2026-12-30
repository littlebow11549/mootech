import {shatter,loadShatter} from './shatter.js?v=sl05'
import {weatherAt,toggleSnow,snowPaused} from './weather.js?v=sl05'
import {Climb,weatherChances} from './climb.js?v=sl05'
import {levels,params,lang,t} from './words.js?v=sl05'
import {effect,speak} from './sound.js?v=sl05'
import {ascend,slideBack} from './ascent.js?v=sl05'
import {showIncident} from './incidents.js?v=sl05'
import {burst,reduced,position,pressIce} from './effects.js?v=sl043'

const cfg=window.EVENT_CONFIG, $=id=>document.getElementById(id)
const icon=(id,cls='')=>'<svg class="'+cls+'" aria-hidden="true"><use href="#'+id+'"/></svg>'
const fmt=n=>n.toLocaleString('en-US')
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const dialog=$('popup'), board=$('board'), action=$('action'), secondary=$('secondary')
const key='summit-limit:v1'
let previous
try {previous=JSON.parse(localStorage.getItem(key))} catch {}
const game=new Climb(cfg,previous), s=game.state
let busy=false,auto=0,timer,hintTimer
function save(){try {localStorage.setItem(key,JSON.stringify(s))} catch {}}
document.documentElement.lang=lang==='zh'?'zh-Hant':lang
document.documentElement.dataset.skin=params.get('skin')||'sapphire'
document.body.dataset.lang=lang
document.title=t('title')
$('loadTitle').textContent=document.title
// Prepare the on-screen images only. Missing artwork must not strand the player.
function prepare(src){
  const image=new Image()
  image.src=src
  return image.decode()
}
for(const [id,src] of Object.entries(cfg.images)) {
  document.documentElement.style.setProperty('--'+(id==='climber'?'cub':id),'url("'+new URL(src,document.baseURI).href+'")')
}
$('brand').innerHTML='<img src="'+cfg.logos[lang]+'" alt="'+t('title')+'">'
for(const el of document.querySelectorAll('[data-text]')) el.textContent=t(el.dataset.text)
for(const el of document.querySelectorAll('[data-label]')) el.title=el.ariaLabel=t(el.dataset.label)
document.addEventListener('keydown',event=>{
  if(event.ctrlKey&&event.altKey&&event.code==='KeyL'&&!event.target.matches('input,select')) {
    params.set('lang',lang==='zh'?'en':'zh')
    location.search=params.toString()
  }
  if(event.repeat && ['Space','Enter'].includes(event.code)) event.preventDefault()
})
function tileAt(row,col){return board.children[row].children[col]}
function draw(run=s.run, ending=false){
  const step=run?.steps.length||0
  const focus=board.contains(document.activeElement)?document.activeElement.cellIndex:null
  board.innerHTML=''
  game.rates.forEach((rate,row)=>{
    const ledge=document.createElement('div')
    ledge.className='ledge'+(row===step&&!ending?' current':row<step?' done':'')
    ledge.style.setProperty('--n',row)
    for(let i=0;i<5;i++){
      const tile=document.createElement('button')
      const visited=run?.steps[row]===i
      const trap=run && ((ending || row<step) && run.hazards[row].includes(i) || run.scout?.row===row && run.scout.column===i)
      tile.cellIndex=i
      tile.disabled=!!(ending||!run||row!==step||busy||auto||trap)
      tile.className='ice'+(visited?' visited':trap?' trap':'')
      tile.style.setProperty('--i',i)
      tile.ariaLabel=(trap?t('danger'):t('ice'))+' '+(row+1)+'-'+(i+1)+'  '+rate+'x'
      // Keep the button and the climber's landing point fixed while the ice grows.
      const mark=visited&&row===step-1&&!ending?'':icon(visited?'gem':trap?'hazard':'flake','ice-mark')
      const light=tile.disabled?'':icon('ice-rim','ice-rim')+icon('ice-glint','ice-glint')
      tile.innerHTML='<span class="ice-face">'+mark+light+'</span>'
      tile.onclick=()=>move(row,i)
      ledge.append(tile)
    }
    ledge.insertAdjacentHTML('beforeend','<div class="tag">'+rate.toFixed(2)+'<small>x</small>'+(row===6?icon('flag'):'')+'</div>')
    board.append(ledge)
  })
  if(focus!=null && step<7) tileAt(step,focus).focus({preventScroll:true})
}
function place(){
  const steps=s.run?.steps
  position(steps?.length?tileAt(steps.length-1,steps.at(-1)):null)
}
function hud(run=s.run){
  const step=run?.steps.length||0, active=!!run, scouted=run?.scout?.row===step
  weatherAt(step,game.rates.length)
  $('stage').classList.toggle('live',active)
  $('coins').textContent=fmt(s.coins)
  $('amount').textContent=fmt(s.stake)
  $('minus').disabled=s.stake===cfg.stakes[0]
  $('plus').disabled=s.stake===cfg.stakes.at(-1)
  $('mode').querySelector('b').textContent=t(levels[s.level])
  const bars=$('mode').querySelector('i')
  bars.style.setProperty('--bars',['#62efaa','#ffcf3e','#ff6747'][s.level])
  bars.innerHTML=[0,1,2].map(i=>'<em class="'+(i<=s.level?'on':'')+'"></em>').join('')
  for(const el of document.querySelectorAll('.group')) el.hidden=active
  $('stats').hidden=!active
  $('rate').textContent=(game.rates[step-1]||1).toFixed(2)+'x'
  $('chance').textContent=(4-s.level)*100/(scouted?4:5)+'%'
  $('gauge').innerHTML=icon('gem')+'<b>'+step+' / 7</b><div>'+Array.from({length:7},(_,i)=>'<i class="'+(i<step?'full':'')+'"></i>').join('')+'</div>'
  const last=run?.events.at(-1)
  const slid=last?.kind==='avalanche'&&!last.legacy
  const hint=!active?'ready':auto?'running':scouted?'avoid':'choose'
  clearTimeout(hintTimer)
  $('hint').textContent=t(hint)
  if(slid&&!auto&&!busy&&!scouted){
    $('hint').textContent=t('avalanche')+' · '+slideLabel(last)
    hintTimer=setTimeout(()=>{if(!busy&&!auto)$('hint').textContent=t(hint)},1800)
  }
  action.classList.toggle('collect',active&&step>0)
  action.innerHTML=!active ? icon('pick')+t('start') : auto ? t('running') :
    step ? t('collect')+' '+fmt(Math.round(s.stake*game.rates[step-1])) : icon('pick')+t('random')
  action.disabled=busy||!!auto
  secondary.innerHTML=auto?icon('auto')+t('stop'):active?icon('pick')+t(run.scout?'used':'scout'):icon('auto')+t('auto')
  secondary.disabled=active&&!auto&&!!run.scout

  for(const id of ['help','history','mode']) $(id).disabled=busy
}
function render(){
  save()
  hud()
  draw()
  place()
}
function panel(title,html){
  clearTimeout(timer)
  if(title==='help'||title==='history')html='<div class="scroll">'+html+'</div>'
  $('content').innerHTML='<h2>'+t(title)+'</h2>'+html
  dialog.showModal()
}
function button(label){return '<button id="confirm" class="cta">'+t(label)+'</button>'}
$('close').onclick=()=>dialog.close()
dialog.onclose=()=>{if(!busy) render(); schedule()}
function slideLabel(event){
  return t(event.row===0?'stay':event.row===1?'backToBase':'drop')
}
function forecast(){
  const rows=game.rates.map((_,i)=>{
    const {slide,left,right}=weatherChances(cfg,i)
    const next=i===(s.run?.steps.length||0)
    return '<tr'+(next?' class="next"':'')+'><th scope="row">'+(i+1)+'</th>'+
      [slide,left,right,100-slide-left-right].map(v=>'<td>'+v+'%</td>').join('')+'</tr>'
  }).join('')
  const heading=['targetRow','avalanche','left','right','plain'].map(k=>'<th scope="col">'+t(k)+'</th>').join('')
  const rule=(mark,title,key)=>'<div class="event-rule">'+icon(mark)+'<div><strong>'+t(title)+'</strong><p>'+t(key)+'</p></div></div>'
  return '<section class="event-guide"><h3>'+t('randomEvents')+'</h3><p>'+t('weatherRules')+'</p>'+
    rule('snow-slide','avalanche','slideRule')+rule('snow-wind','blizzard','windRule')+'<p>'+t('edgeRule')+'</p>'+
    '<details class="forecast"><summary>'+t('forecast')+'</summary>'+
    '<table><thead><tr>'+heading+'</tr></thead><tbody>'+rows+'</tbody></table></details></section>'
}
function trailText(event){
  if(!event)return ''
  const {kind,row,from,to,legacy}=event
  if(legacy)return (row+1)+' · '+t(kind)
  if(kind==='avalanche')return t(kind)+' · '+(row||t('base'))+' → '+(row>1?row-1:t('base'))
  return t('layer')+' '+(row+1)+' · '+t(kind)+' '+t(to<from?'left':'right')+' · '+t('pickRoute')+' '+(from+1)+' → '+(to+1)
}
$('help').onclick=()=>{
  const label=()=>t(snowPaused()?'resumeSnow':'pauseSnow')
  const control=reduced.matches?'':'<button class="snow-control">'+label()+'</button>'
  panel('help',['flake','pick','gem'].map((name,i)=>'<p class="rule">'+icon(name)+t('rules'+(i+1))+'</p>').join('')+forecast()+'<p>'+t('demo')+'</p>'+control+button('ok'))
  if(control)dialog.querySelector('.snow-control').onclick=e=>{
    toggleSnow()
    e.currentTarget.textContent=label()
  }
  $('confirm').onclick=()=>dialog.close()
}
$('history').onclick=()=>panel('history',s.logs.length?s.logs.map(l=>{
  const trail=l.events.filter(Boolean).map(event=>'<span>'+trailText(event)+'</span>').join('')
  return '<div class="log"><span>'+t(l.kind)+' · '+l.steps+'/7<small>'+new Date(l.at).toLocaleString(lang)+
    ' · '+t(levels[l.level])+'</small></span><b>'+fmt(l.stake)+' → '+fmt(l.paid)+'</b>'+
    (trail?'<div class="trail">'+trail+'</div>':'')+'</div>'
}).join(''):'<p>'+t('empty')+'</p>')
$('mode').onclick=()=>{
  panel('difficulty',levels.map((k,i)=>'<button class="option '+(s.level===i?'active':'')+'"><span>'+t(k)+'<small>'+t('danger')+' '+(i+1)+' / 5</small></span><b>'+cfg.rates[i].at(-1)+'x</b></button>').join(''))
  $('content').querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{s.level=i;dialog.close()})
}
for(const [id,n] of [['minus',-1],['plus',1]]) $(id).onclick=()=>{
  s.stake=cfg.stakes[cfg.stakes.indexOf(s.stake)+n]||s.stake
  render()
}
function start(goal=0){
  if(busy||s.run) return
  if(!game.start()){
    panel('low','<p>'+t('demo')+'</p>'+button('reset'))
    $('confirm').onclick=()=>{s.coins=cfg.coins;dialog.close()}
    return
  }
  auto=goal
  loadShatter()
  speak('start')
  render()
  schedule()
}
function schedule(){
  clearTimeout(timer)
  if(!auto||busy||!s.run||document.hidden||dialog.open) return
  timer=setTimeout(()=>{
    if(s.run.steps.length>=auto) return finish(game.cash())
    randomStep()
  },680)
}
function randomStep(){
  const options=game.options()
  move(s.run.steps.length,options[Math.floor(Math.random()*options.length)])
}
action.onclick=()=>{
  if(busy||auto) return
  if(!s.run) start()
  else if(game.reward) finish(game.cash())
  else randomStep()
}
secondary.onclick=()=>{
  if(auto){auto=0;clearTimeout(timer);if(!busy) render();return}
  if(busy) return
  if(s.run){
    if(game.scout()){effect('pick');speak('scout');render();burst(tileAt(s.run.scout.row,s.run.scout.column),true)}
    return
  }
  panel('auto','<p>'+t('rules3')+'</p><label>'+t('target')+'<select id="goal">'+game.rates.map((r,i)=>'<option value="'+(i+1)+'" '+(i===2?'selected':'')+'>'+(i+1)+' · '+r.toFixed(2)+'x</option>').join('')+'</select></label>'+button('start'))
  $('confirm').onclick=()=>{dialog.close();start(+$('goal').value)}
}
async function move(row,i){
  if(busy||!s.run||dialog.open||row!==s.run.steps.length) return
  const old=tileAt(row,i),run=s.run
  const result=game.jump(row,i)
  if(!result) return
  busy=true
  save()
  pressIce(old)
  effect('press')
  for(const b of document.querySelectorAll('.ice,#help,#history,#action')) b.disabled=true
  secondary.disabled=!auto
  effect('jump')
  const failed=result.kind==='fall'
  $('hint').textContent=t('climbing')
  const event=result.event
  const landing=event?.to??i
  const dest=tileAt(row,landing)
  const base=run.steps.length
  const retreat=result.kind==='slide'&&base?tileAt(base-1,run.steps.at(-1)):null
  if(event?.kind==='blizzard'){
    old.classList.add('wind-origin')
    dest.classList.add('wind-target')
  }
  if(result.kind==='slide'&&retreat)retreat.classList.add('slide-target')
  await Promise.all([
    result.kind==='slide'?slideBack(old,retreat,row,snowPaused()):
      ascend(old,false,event?dest:null,snowPaused()),
    showIncident(event)
  ])
  old.classList.remove('wind-origin')
  dest.classList.remove('wind-target')
  if(result.kind==='slide'){
    if(reduced.matches||!$('stage').classList.contains('equipped'))effect('land',.75,.84)
    busy=false
    render()
    schedule()
    return
  }
  if(failed){
    old.classList.remove('pressed')
    await shatter(dest)
  } else {
    weatherAt(run.steps.length,game.rates.length)
    draw(run)
    const tile=tileAt(row,landing)
    position(tile)
    burst(tile)
    effect('step',1+row*.039)
    if(row===2)speak('steady')
    if(row===5)speak('near')
    await delay(reduced.matches?50:140)
  }
  if(result.kind!=='safe') return finish(result)
  busy=false
  render()
  schedule()
}
async function finish(result){
  if(!result) return
  busy=true
  save()
  auto=0
  clearTimeout(timer)
  hud(result.run)
  secondary.disabled=true
  $('hint').textContent=t(result.kind)
  action.textContent=t(result.kind)
  draw(result.run,true)
  if(result.kind==='fall') tileAt(result.steps,result.broken).classList.add('broken')
  if(result.kind==='win'){
    const flag=document.querySelector('.summit svg')
    await ascend(flag,true)
    effect('summit')
    burst(flag)
  }
  await delay(reduced.matches?40:result.kind==='fall'?95:result.kind==='win'?650:420)
  if(result.paid){
    if(result.kind==='cash')effect('cash')
    speak(result.kind)
  }
  panel(result.kind,'<div class="scene '+result.kind+'"></div>'+'<b class="big">'+icon('coin')+' '+fmt(result.paid)+'</b><p>'+icon('gem')+' '+result.steps+' / 7　·　'+fmt(result.stake)+' × '+(result.paid/result.stake).toFixed(2)+'</p>'+button('retry'))
  $('hero').style.opacity=''
  busy=false
  $('confirm').onclick=()=>{dialog.close();start()}
}
document.addEventListener('visibilitychange',schedule)
window.addEventListener('resize',()=>{if(!busy) place()})
render()
if(s.run) loadShatter()
const initialArt=Promise.allSettled([
  $('brand').querySelector('img').decode(),prepare(cfg.images.slope),prepare(cfg.images.climber),
  prepare(cfg.images.ice),document.fonts.ready
])
Promise.race([initialArt,delay(4500)]).then(()=>{
  $('stage').inert=false
  $('stage').removeAttribute('aria-busy')
  $('ascent').remove()
})
