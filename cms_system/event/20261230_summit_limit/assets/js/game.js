import {shatter,loadShatter} from './shatter.js?v=sl10'
import {weatherAt,toggleSnow,snowPaused} from './weather.js?v=sl05'
import {Climb,weatherChances} from './climb.js?v=sl05'
import {levels,params,lang,t} from './words.js?v=sl10'
import {effect,speak} from './sound.js?v=sl05'
import {ascend,slideBack} from './ascent.js?v=sl10'
import {showIncident} from './incidents.js?v=sl10'
import {setPace,paceClock,burst,reduced,position,pressIce} from './effects.js?v=sl10'

const cfg=window.EVENT_CONFIG, $=id=>document.getElementById(id)
const icon=(id,cls='')=>'<svg class="'+cls+'" aria-hidden="true"><use href="#'+id+'"/></svg>'
const fmt=n=>n.toLocaleString('en-US')
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const dialog=$('popup'), board=$('board'), action=$('action'), secondary=$('secondary')
const key='summit-limit:v1'
let previous
try {previous=JSON.parse(localStorage.getItem(key))} catch {}
const game=new Climb(cfg,previous), s=game.state
let busy=false,auto=null,timer,hintTimer
const takeover=$('takeover'), pace=$('pace')
function displaySpeed(){
  const rate=auto?.speed||1
  setPace(rate)
  $('stage').style.setProperty('--pace',rate)
  pace.hidden=!auto
  pace.querySelector('span').textContent=rate+'×'
  pace.ariaLabel=pace.title=t('speed')+' '+rate+'×'
}
pace.onclick=()=>{
  if(!auto)return
  auto.speed=auto.speed%3+1
  displaySpeed()
}
takeover.onclick=()=>{if(s.run&&!busy&&!auto)autoSetup()}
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
  takeover.hidden=!active||!!auto
  takeover.disabled=busy
  displaySpeed()
  action.classList.toggle('collect',!auto&&active&&step>0)
  action.classList.toggle('auto-progress',!!auto)
  secondary.classList.toggle('stop-auto',!!auto)
  if(auto) action.style.setProperty('--progress',auto.done/auto.total*100+'%')
  else action.style.removeProperty('--progress')
  action.innerHTML=!active ? icon('pick')+t('start') : auto ? icon('auto')+t('progress').replace('{n}',fmt(auto.done+1)+' / '+fmt(auto.total)) :
    step ? t('collect')+' '+fmt(Math.round(s.stake*game.rates[step-1])) : icon('pick')+t('random')
  action.disabled=busy||!!auto
  secondary.innerHTML=auto?'<i aria-hidden="true"></i>'+t('stop'):active?icon('pick')+t(run.scout?'used':'scout'):icon('auto')+t(lang==='zh'?'autoTitle':'auto')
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
  timer?.()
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
  panel('help',['flake','pick','gem'].map((name,i)=>'<p class="rule">'+icon(name)+t('rules'+(i+1))+'</p>').join('')+forecast()+'<h3>'+t('autoTitle')+'</h3><p>'+t('speedHelp')+' '+t('autoRule')+' '+t('autoHelp')+'</p><p>'+t('demo')+'</p>'+control+button('ok'))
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
function start(plan=null){
  if(busy||s.run) return
  if(!game.start()){
    panel('low','<p>'+t('demo')+'</p>'+button('reset'))
    $('confirm').onclick=()=>{s.coins=cfg.coins;dialog.close()}
    return
  }
  auto=plan
  loadShatter()
  if(!auto?.done)speak('start')
  render()
  schedule()
}
// Keep the series in memory only. Reloading never authorizes another entry.
function schedule(){
  timer?.()
  if(!auto||document.hidden||dialog.open) return
  if(auto.between){
    timer=paceClock(()=>{
      if(document.hidden||dialog.open||!auto?.between)return
      auto.between=false
      busy=false
      start(auto)
    },reduced.matches?500:1400)
    return
  }
  if(busy||!s.run)return
  timer=paceClock(()=>{
    if(!auto||document.hidden||dialog.open||busy||!s.run)return
    if(s.run.steps.length>=auto.goal) return finish(game.cash())
    randomStep()
  },680)
}
function seriesResult(title){
  const {done,total,paid}=auto
  const spent=done*s.stake, net=paid-spent
  auto=null
  busy=false
  render()
  const row=(key,value)=>'<div class="total-row"><span>'+t(key)+'</span><b>'+value+'</b></div>'
  panel(title,'<div class="auto-summary">'+icon('auto')+'<strong>'+fmt(done)+' / '+fmt(total)+'</strong></div>'+
    row('totalEntry',fmt(spent))+row('totalPaid',fmt(paid))+row('net',(net>0?'+':'')+fmt(net))+button('ok'))
  $('confirm').onclick=()=>dialog.close()
}
function autoSetup(){
  const choices=[20,50,100,1000]
  const target=Math.max(3,s.run?.steps.length||0)
  const options=game.rates.map((r,i)=>'<option value="'+(i+1)+'" '+(i+1===target?'selected':'')+'>'+(i+1)+' · '+r.toFixed(2)+'x</option>')
  const counts=choices.map(n=>'<label><input type="radio" name="rounds" value="'+n+'" '+(n===20?'checked':'')+'><span>'+fmt(n)+'</span></label>')
  const speeds=[1,2,3].map(n=>'<label><input type="radio" name="speed" value="'+n+'" '+(n===1?'checked':'')+'><span>'+n+'×</span></label>')
  panel('autoTitle','<div class="auto-setup"><div class="entry-line">'+icon('coin')+fmt(s.stake)+' · '+t(levels[s.level])+'</div>'+
    '<fieldset><legend>'+t('rounds')+'</legend>'+counts.join('')+'</fieldset>'+
    '<fieldset class="speed-options"><legend>'+t('speed')+'</legend>'+speeds.join('')+'</fieldset>'+
    '<label class="goal-line">'+t('target')+'<select id="goal">'+options.join('')+'</select></label>'+
    '<div class="budget"><span>'+t('totalEntry')+'</span><b id="budget"></b></div>'+
    (s.run?'<strong class="takeover-note">'+t('takeover')+'</strong>':'')+
    '<p>'+t('autoRule')+'</p>'+button('start')+'</div>')
  const count=()=>Number(dialog.querySelector('input[name=rounds]:checked').value)
  function update(){
    $('budget').textContent=fmt(s.stake)+' × '+fmt(count())+' = '+fmt(s.stake*count())
    $('confirm').textContent=t('batch').replace('{n}',fmt(count()))
  }
  dialog.querySelector('fieldset').onchange=update
  update()
  $('confirm').onclick=()=>{
    const total=count(),goal=Number($('goal').value)
    const speed=Number(dialog.querySelector('input[name=speed]:checked').value)
    if(!choices.includes(total)||!game.rates[goal-1]||![1,2,3].includes(speed))return
    dialog.close()
    const plan={goal,total,speed,done:0,paid:0,between:false}
    if(!s.run)return start(plan)
    // The restored wall, scout and entry already belong to round one.
    auto=plan
    render()
    schedule()
  }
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
  if(auto){
    timer?.()
    if(auto.between)return seriesResult('stopped')
    auto=null
    displaySpeed()
    if(busy)secondary.disabled=true
    else render()
    return
  }
  if(busy) return
  if(s.run){
    if(game.scout()){effect('pick');speak('scout');render();burst(tileAt(s.run.scout.row,s.run.scout.column),true)}
    return
  }
  autoSetup()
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
  takeover.disabled=true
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
    await paceClock.wait(reduced.matches?50:140)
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
  timer?.()
  hud(result.run)
  secondary.disabled=!auto
  $('hint').textContent=t(result.kind)
  if(!auto)action.textContent=t(result.kind)
  draw(result.run,true)
  if(result.kind==='fall') tileAt(result.steps,result.broken).classList.add('broken')
  if(result.kind==='win'){
    const flag=document.querySelector('.summit svg')
    await ascend(flag,true)
    effect('summit')
    burst(flag)
  }
  await paceClock.wait(reduced.matches?40:result.kind==='fall'?95:result.kind==='win'?650:420)
  if(result.paid){
    if(result.kind==='cash')effect('cash')
    speak(result.kind)
  }
  if(auto?.total===1){auto=null;displaySpeed()}
  if(auto){
    auto.done++
    auto.paid+=result.paid
    if(auto.done===auto.total)return seriesResult('completed')
    if(s.coins<s.stake)return seriesResult('low')
    auto.between=true
    $('hint').textContent=t(result.kind)+(result.paid?' +'+fmt(result.paid):'')
    action.style.setProperty('--progress',auto.done/auto.total*100+'%')
    schedule()
    return
  }
  $('hero').style.opacity=''
  panel(result.kind,'<div class="scene '+result.kind+'"></div>'+'<b class="big">'+icon('coin')+' '+fmt(result.paid)+'</b><p>'+icon('gem')+' '+result.steps+' / 7　·　'+fmt(result.stake)+' × '+(result.paid/result.stake).toFixed(2)+'</p>'+button('retry'))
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
