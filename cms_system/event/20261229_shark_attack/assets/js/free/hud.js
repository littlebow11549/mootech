import {zones} from './course.mjs?v=sr35'

const {t,number}=SharkText
const $=selector=>document.querySelector(selector)
const moods=['calm','alert','lock','fierce','tired','recover']
const set=(selector,value)=>{
  const node=$(selector)
  if(node.textContent!==value)node.textContent=value
}
const setAttr=(el,name,value)=>{
  if(el.getAttribute(name)!==value)el.setAttribute(name,value)
}
const buttons=[[$('#left'),-1],[$('#right'),1]]
const race=$('#race')
const stateBar=$('#statusRack')
let lastRack=''
function effects(g,playing){
  const signature=[SharkText.lang,playing,g.shield,g.magnet,g.hourglass,g.inverted].join('/')
  if(lastRack===signature)return
  lastRack=signature
  stateBar.replaceChildren()
  if(playing){
    for(const [key,value] of [['shield',g.shield],['magnet',g.magnet],['clock',g.hourglass],['reverse',g.inverted]]){
      if(!value)continue
      const tag=document.createElement('span')
      tag.dataset.kind=key
      tag.textContent=t(key)+(key==='shield'?'':' ×'+value)
      tag.title=t(key+'Hint')
      stateBar.append(tag)
    }
  }
  stateBar.hidden=!stateBar.childElementCount
  stateBar.setAttribute('aria-label',t('status'))
}
function cue(g){
  const a=g.attack
  if(g.taps>=a.taps)return t(g.choice<0?'pickL':'pickR')
  const press=g.heading(-a.side)
  if(!press)return t(a.type)+' · '+t('either')+'  ⚡'+(g.heading(a.bonus)<0?'◀':'▶')
  const verb=t(g.reversed?(press<0?'reverseLeft':'reverseRight'):(press<0?'tapLeft':'tapRight'))
  const name=a.taps===2?t(g.taps?'again':'twice'):a.chain?t('second'):t(a.type)
  return name+' · '+verb
}
function info(g){
  const p=g.lastPickup
  if(p&&g.time-p.at<.97){
    if(p.penalty)return t('hazardHit')
    if(p.cleared)return t('clearFuel')
    if(p.contact)return t(p.kind)+(p.gain?' +'+p.gain:p.kind==='fuel'?' +50%':p.kind==='turbo'?' +3s':'')
  }
  if(g.last?.coins&&g.time-g.last.at<.98)return t(g.notice)+'  +'+t('pts',g.last.coins)
  if(g.resting)return t('depleted',Math.ceil(g.rest))
  if(g.boost>0)return '⚡ '+t('invincible')
  if(g.last&&g.time-g.last.at<.86){
    const {gain,extra}=g.last
    return t(g.notice)+(gain?' +'+gain:'')+(extra?'  ⚡+25%':'')
  }
  if(g.attack.type==='fake'&&g.left<g.attack.window+.62)return t('watchFeint')
  if(g.energy===100)return '⚡ '+t('fuelFull')
  return g.serial===1?t('wait'):''
}
export function renderHud(g){
  const playing=race.dataset.state==='play'
  const warn=playing&&g.warning&&!g.protectedHit
  const offer=playing&&g.supply
  const bar=$('#stamina')
  race.classList.toggle('fierce',g.fierce)
  race.classList.toggle('resting',g.resting)
  race.classList.toggle('full',g.energy===100)
  race.classList.toggle('boosting',g.boost>0)
  race.classList.toggle('reversed',playing&&g.reversed)
  effects(g,playing)
  $('#signal').hidden=!warn&&!offer
  $('#flash').hidden=true
  if(!playing)return

  set('#earned',number(g.coins))
  set('#distance',number(Math.floor(g.distance)))
  set('#leg',g.lap>1?t('lap',g.lap):String(g.zone+1).padStart(2,'0'))
  set('#zoneName',t(zones[g.zone]))
  set('#mood',t(moods[g.mood]))
  set('#score',t('score',number(g.score)));set('#combo',t('combo')+' × '+g.combo)
  set('#stamina span',t('shark'))
  bar.style.setProperty('--stamina',Math.round(g.stamina)+'%')
  setAttr(bar,'aria-label',t('sharkStamina')+' '+Math.round(g.stamina)+'% · '+t(moods[g.mood]))
  $('#charge').style.setProperty('--fill',(g.boost?g.boost/3*100:g.energy)+'%')
  set('#charge b',g.boost?g.boost.toFixed(1)+'s':g.energy+'%')
  $('#boost').disabled=g.energy<100||g.boost>0
  set('#boost span',t(g.boost?'boosting':'boostBtn'))
  for(const [b,d] of buttons){
    const side=g.heading(d)
    const unsafe=warn?g.attack.side===side:!!offer&&offer.bad&&offer.side===d
    const safe=warn?!unsafe:!!offer&&(offer.bad?offer.side!==d:offer.side===d)
    b.disabled=!(g.canSteer||g.canDodge)||(warn&&g.choice!==0&&g.choice!==side)
    b.classList.toggle('danger',unsafe)
    b.classList.toggle('safe',safe)
    b.classList.toggle('selected',warn?g.choice===side:!!offer&&offer.lane===d)
    b.classList.toggle('bonus',warn&&g.attack.bonus===side)
    b.classList.toggle('pickup',!!offer&&offer.side===d&&!offer.bad)
    const label=t(side<0?'leftBtn':'rightBtn')
    const node=b.id==='left'?b.lastChild:b.firstChild
    if(node.nodeValue!==label)node.nodeValue=label
    setAttr(b,'aria-label',g.reversed?t(d<0?'reverseLeft':'reverseRight')+' · '+label:label)
  }
  if(warn||offer){
    let title,ratio
    if(warn){
      title=cue(g);ratio=g.left/g.attack.window
    }else{
      const dir=offer.bad?-offer.side:offer.side
      const label=offer.lane?t(offer.lane<0?'pickL':'pickR'):t(dir<0?'tapLeft':'tapRight')
      title=t(offer.kind)+' · '+(offer.bad?t('avoid')+' ':'')+label
      ratio=(offer.at-g.time)/(offer.at-offer.from)
    }
    $('#signal').dataset.kind=warn?'attack':offer.bad?'hazard':'pickup'
    set('#cue',title)
    $('#signal i').style.transform='scaleX('+Math.max(0,Math.min(1,ratio))+')'
  }else{
    const message=info(g)
    if(message){set('#flash',message);$('#flash').hidden=false}
  }
}
