import {Climb} from './climb.js'
import {levels,params,lang,t} from './words.js'
import {tone,burst,reduced,position,leap} from './effects.js'

const cfg=window.EVENT_CONFIG, $=id=>document.getElementById(id)
const icon=(id,cls='')=>'<svg class="'+cls+'" aria-hidden="true"><use href="#'+id+'"/></svg>'
const fmt=n=>n.toLocaleString('en-US')
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const dialog=$('popup'), board=$('board'), action=$('action'), secondary=$('secondary')
const key='summit-limit:v1'
let previous
try {previous=JSON.parse(localStorage.getItem(key))} catch {}
const game=new Climb(cfg,previous), s=game.state
let busy=false,auto=0,timer
function save(){try {localStorage.setItem(key,JSON.stringify(s))} catch {}}
document.documentElement.lang=lang==='zh'?'zh-Hant':lang
document.documentElement.dataset.skin=params.get('skin')||'sapphire'
document.body.dataset.lang=lang
for(const [id,src] of Object.entries(cfg.images)) {
  document.documentElement.style.setProperty('--'+(id==='climber'?'cub':id),'url("'+new URL(src,document.baseURI).href+'")')
}
if(location.protocol==='file:') $('btnShare').hidden=true
const sheet=new Image()
sheet.src=cfg.images.jump
$('brand').innerHTML=lang==='zh'?'<img src="'+cfg.images.logo+'" alt="'+t('title')+'">':'<span>'+t('title').toUpperCase().replace(' ','<br>')+'</span>'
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
      tile.innerHTML=visited&&row===step-1&&!ending?'':icon(visited?'gem':trap?'hazard':'flake')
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
  $('progress').innerHTML=icon('gem')+step+' / 7'
  $('hint').textContent=t(!active?'ready':auto?'running':scouted?'avoid':'choose')
  action.classList.toggle('collect',active&&step>0)
  action.innerHTML=!active ? icon('pick')+t('start') : auto ? t('running') :
    step ? t('collect')+' '+fmt(Math.round(s.stake*game.rates[step-1])) : icon('pick')+t('random')
  action.disabled=busy||!!auto
  secondary.innerHTML=auto?icon('auto')+t('stop'):active?icon('pick')+t(run.scout?'used':'scout'):icon('auto')+t('auto')
  secondary.disabled=active&&!auto&&!!run.scout

  for(const id of ['help','history','btnShare','mode']) $(id).disabled=busy
}
function render(){
  save()
  hud()
  draw()
  place()
}
function panel(title,html){
  clearTimeout(timer)
  $('content').innerHTML='<h2>'+t(title)+'</h2>'+html
  dialog.showModal()
}
function button(label){return '<button id="confirm" class="cta">'+t(label)+'</button>'}
$('close').onclick=()=>dialog.close()
dialog.onclose=()=>{if(!busy) render(); schedule()}
$('help').onclick=()=>{
  panel('help',['flake','pick','gem'].map((name,i)=>'<p class="rule">'+icon(name)+t('rules'+(i+1))+'</p>').join('')+'<p>'+t('demo')+'</p>'+button('ok'))
  $('confirm').onclick=()=>dialog.close()
}
$('history').onclick=()=>panel('history',s.logs.length?s.logs.map(l=>'<div class="log"><span>'+t(l.kind)+' · '+l.steps+'/7<small>'+new Date(l.at).toLocaleString(lang)+' · '+t(levels[l.level])+'</small></span><b>'+fmt(l.stake)+' → '+fmt(l.paid)+'</b></div>').join(''):'<p>'+t('empty')+'</p>')
$('btnShare').onclick=()=>{
  const url=new URL(location.href)
  url.search='?lang='+(lang==='zh'?'en':lang)
  panel('share','<input id="link" aria-label="URL" readonly>'+button('copy')+(navigator.share?'<button class="option" id="native">'+t('share')+'</button>':''))
  $('link').value=url.href
  $('confirm').onclick=async()=>{
    $('link').select()
    try{await navigator.clipboard.writeText(url.href);$('confirm').textContent=t('copied')}catch{$('link').focus();$('link').select()}
  }
  if($('native')) $('native').onclick=()=>navigator.share({url:url.href}).catch(()=>{})
}
$('btnSound').onclick=()=>{
  $('btnSound').ariaPressed=$('btnSound').ariaPressed==='true'?'false':'true'
  tone()
}
$('mode').onclick=()=>{
  panel('difficulty',levels.map((k,i)=>'<button class="option '+(s.level===i?'active':'')+'"><span>'+t(k)+'<small>'+t('danger')+' '+(i+1)+' / 5</small></span><b>'+cfg.rates[i].at(-1)+'x</b></button>').join(''))
  $('content').querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{s.level=i;tone();dialog.close()})
}
for(const [id,n] of [['minus',-1],['plus',1]]) $(id).onclick=()=>{
  s.stake=cfg.stakes[cfg.stakes.indexOf(s.stake)+n]||s.stake
  tone()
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
  tone(310,820,.23)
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
    if(game.scout()){tone(1200,155,.19);render();burst(tileAt(s.run.scout.row,s.run.scout.column),true)}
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
  old.classList.add('pressed')
  for(const b of document.querySelectorAll('.ice,#help,#history,#btnShare,#action')) b.disabled=true
  secondary.disabled=!auto
  tone(215,570,.28)
  if(sheet.naturalWidth) await leap(old)
  else {position(old); await delay(150)}
  const failed=result.kind==='fall'
  draw(run,failed)
  const tile=tileAt(row,i)
  position(tile)
  burst(tile,failed)
  if(failed){
    tile.classList.add('broken')
    tone(170,35,.5)
    if(!reduced.matches) await $('hero').animate([{opacity:1},{translate:'0 100px',opacity:0}],{duration:410,easing:'ease-in',fill:'forwards'}).finished
  } else {
    tone(760+row*100,1480+row*95,.3)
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
  draw(result.run,true)
  if(result.kind==='fall') tileAt(result.steps,result.broken).classList.add('broken')
  if(result.kind==='win'){
    const flag=document.querySelector('.summit svg')
    await leap(flag)
    burst(flag)
  }
  await delay(reduced.matches?40:420)
  if(result.paid) tone(460,1840,.48)
  panel(result.kind,'<div class="scene '+result.kind+'"></div>'+'<b class="big">'+icon('coin')+' '+fmt(result.paid)+'</b><p>'+icon('gem')+' '+result.steps+' / 7　·　'+fmt(result.stake)+' × '+(result.paid/result.stake).toFixed(2)+'</p>'+button('retry'))
  for(const anim of $('hero').getAnimations()) anim.cancel()
  busy=false
  $('confirm').onclick=()=>{dialog.close();start()}
}
document.addEventListener('visibilitychange',schedule)
window.addEventListener('resize',()=>{if(!busy) place()})
render()
