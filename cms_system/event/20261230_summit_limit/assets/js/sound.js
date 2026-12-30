// The wind, close-up foley and localized guide have independent levels.
// Only fetch the selected language. Decode after an actual input unlocks Web Audio.
import {lang} from './words.js?v=sl05'

const soundToggle=document.querySelector('#btnSound')
const media=window.EVENT_CONFIG.sounds
const cache=new Map(),oneShots=new Set()
const levelsByTrack={wind:.23,guide:.81,actions:.69}
const cues={
  tap:[0,.34,.74],release:[.55,.31,.72],pick:[1.1,.37,.95],jump:[1.7,.43,1],
  land:[2.3,.54,.66],gem:[3,.79,.62],cash:[3.9,.9,1],crack:[4.9,.41,.86],break:[5.52,1.48,1.06],
  press:[7.1,.38,.81],step:[7.6,.87,.98],summit:[8.6,1.97,.99],
  avalanche:[10.7,1.87,.82],blizzard:[12.7,2.01,.79]
}
const radio=['start','scout','steady','near','fall','cash','win']
let mixer,output,wind,voice,started=false,request=0,bedPending=false
let gustMix, gustLevel=0, elevation=0
let enabled=true
try{enabled=localStorage.getItem('summit-limit:sound')!=='off'}catch{}
soundToggle.ariaPressed=String(enabled)

function fetchTrack(src){
  if(!cache.has(src)){
    const item={}
    item.file=fetch(src,{priority:src===media.wind?'low':'auto'}).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
    cache.set(src,item)
  }
  return cache.get(src)
}
function decoded(src){
  const item=fetchTrack(src)
  item.ready??=item.file.then(data=>data&&mixer.decodeAudioData(data)).then(audio=>{
    item.audio=audio
    return audio
  }).catch(()=>null)
  return item.ready
}
function preloadSound(){
  if(enabled&&!document.hidden){
    fetchTrack(media.actions)
    fetchTrack(media.guide[lang])
    if(document.readyState==='complete')fetchTrack(media.wind)
  }
}
preloadSound()
window.addEventListener('load',preloadSound,{once:true})
function canPlay(){return enabled&&started&&!document.hidden&&!!mixer}
function fadeGain(node,value,duration){
  const now=mixer.currentTime
  node.gain.cancelScheduledValues(now)
  node.gain.setTargetAtTime(value,now,duration)
}
function playClip(buffer,gain,time=0,duration=0,rate=1,loop=false,pan=0){
  const node=mixer.createBufferSource(),volume=mixer.createGain()
  node.buffer=buffer
  node.loop=loop
  node.playbackRate.value=rate
  volume.gain.value=gain
  node.connect(volume)
  if(loop){
    // A single source keeps the glacier bed phase-continuous. Let the wind
    // swell downstream of the permanent altitude gain, never over a call.
    gustMix=mixer.createGain()
    volume.connect(gustMix).connect(output)
    balanceGust()
  }else if(pan&&mixer.createStereoPanner){
    // Start upwind, cross the player, then tail off on the landing side.
    const side=mixer.createStereoPanner()
    side.pan.setValueAtTime(-pan,mixer.currentTime)
    side.pan.linearRampToValueAtTime(pan,mixer.currentTime+duration*.78)
    volume.connect(side).connect(output)
  }else volume.connect(output)
  if(!loop){
    oneShots.add(node)
    node.addEventListener('ended',()=>oneShots.delete(node),{once:true})
  }
  if(duration) node.start(0,time,duration)
  else node.start()
  return {node,volume}
}
// Keep one glacier loop throughout a climb. Even during a radio call the
// next return to full volume should reflect the most recent landing.
function balanceGust(){
  if(gustMix)fadeGain(gustMix,voice?1:1+gustLevel*(1.45-elevation*1.12),voice ? .024 : .1)
}
export function setBreeze(force){
  if(force===gustLevel)return
  gustLevel=force
  balanceGust()
}
export function setWind(height){
  elevation=height
  balanceGust()
  levelsByTrack.wind=.23+.38*height
  if(wind&&!voice)fadeGain(wind.volume,levelsByTrack.wind,.21)
}
function atmosphere(){
  if(!canPlay()||wind||bedPending)return
  bedPending=true
  decoded(media.wind).then(audio=>{
    bedPending=false
    if(audio&&canPlay()&&!wind){
      wind=playClip(audio,0,0,0,1,true)
      fadeGain(wind.volume,voice ? .10 : levelsByTrack.wind,.65)
    }
  })
}
export function startSound(){
  if(!enabled||document.hidden)return
  try{
    if(!mixer){
      mixer=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})
      output=mixer.createGain()
      output.connect(mixer.destination)
      decoded(media.actions)
      decoded(media.guide[lang])
    }
    started=true
    if(mixer.state!=='running') mixer.resume().catch(()=>{})
    atmosphere()
  }catch{ /* Game remains playable on devices without Web Audio. */ }
}
function endVoice(){
  request++
  if(voice){
    const previous=voice
    voice=null
    balanceGust()
    fadeGain(previous.volume,0,.009)
    previous.node.stop(mixer.currentTime+.045)
  }
  if(wind)fadeGain(wind.volume,levelsByTrack.wind,.14)
}
export async function speak(line){
  if(!canPlay())return
  const offset=radio.indexOf(line)*2
  if(offset<0)return
  if(voice&&['steady','near'].includes(line))return
  const n=++request,asked=performance.now()
  const buffer=await decoded(media.guide[lang])
  if(!buffer||n!==request||!canPlay()||performance.now()-asked>(line==='start'?2600:1200))return
  endVoice()
  if(wind)fadeGain(wind.volume,.085,.025)
  const call=playClip(buffer,levelsByTrack.guide,offset,1.98)
  voice=call
  balanceGust()
  call.node.onended=()=>{
    if(voice===call){
      voice=null
      balanceGust()
      if(wind)fadeGain(wind.volume,levelsByTrack.wind,.18)
    }
  }
}
function tick(low){
  const o=mixer.createOscillator(),v=mixer.createGain(),now=mixer.currentTime
  o.type='sine'
  o.frequency.setValueAtTime(low?600:880,now)
  o.frequency.exponentialRampToValueAtTime(low?315:590,now+.055)
  v.gain.setValueAtTime(.07,now)
  v.gain.exponentialRampToValueAtTime(.0001,now+.063)
  o.connect(v).connect(output)
  o.start()
  o.stop(now+.065)
}
export function effect(name,rate=1,volume=1,pan=0){
  if(!canPlay()) return
  const buffer=cache.get(media.actions)?.audio
  if(!buffer){tick(name==='tap');return}
  const [time,duration,gain]=cues[name]
  playClip(buffer,levelsByTrack.actions*gain*volume,time,duration,rate,false,pan)
}
// One brief, dry ice tick with a glass tail. Share the existing action
// reel so moving across a ledge requires no downloads or new audio context.
let lastGlide=-Infinity
function glide(column){
  if(!canPlay()||mixer.state!=='running'||mixer.currentTime-lastGlide<.055)return
  lastGlide=mixer.currentTime
  const audio=cache.get(media.actions)?.audio
  if(!audio){tick(false);return}
  const speed=1.3+.045*column, gain=voice ? .65 : 1
  for(const [cue,rate,level] of [['pick',speed,.21],['gem',speed+.13,.34]]){
    const [offset]=cues[cue]
    const clip=playClip(audio,gain*level,offset,.26,rate)
    const now=mixer.currentTime
    clip.volume.gain.setValueAtTime(gain*level,now+.058)
    clip.volume.gain.exponentialRampToValueAtTime(.0001,now+.16)
  }
}
function quiet(){
  if(!mixer)return
  endVoice()
  fadeGain(output,0,.006)
  for(const node of oneShots)node.stop(mixer.currentTime+.03)
  // A fast second tap must leave audio running. A muted tab can sleep.
  setTimeout(()=>{
    if(!enabled||document.hidden)mixer.suspend().catch(()=>{})
  },45)
}
soundToggle.addEventListener('click',()=>{
  enabled=!enabled
  soundToggle.ariaPressed=String(enabled)
  try{localStorage.setItem('summit-limit:sound',enabled?'on':'off')}catch{}
  if(enabled){
    startSound()
    if(output)fadeGain(output,1,.009)
    effect('release')
  }else quiet()
})
document.addEventListener('visibilitychange',()=>{
  if(!mixer)return
  if(document.hidden){
    quiet()
  }else if(enabled&&started){
    startSound()
    fadeGain(output,1,.013)
  }
})

// Sound on actual button activation, tactile press highlight on contact.
const iceBoard=document.querySelector('#board')
let underPointer, finger, contact, swiped=false
function releasePressure(){
  contact?.classList.remove('contact')
  contact=null
}
document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  releasePressure()
  swiped=false
  finger=null
  if(e.pointerType!=='mouse'&&iceBoard.contains(e.target)){
    finger={id:e.pointerId,x:e.clientX,y:e.clientY}
  }
  const button=e.target.closest('button:enabled')
  if(!button)return
  if(button!==soundToggle)startSound()
  if(button.classList.contains('ice')){
    contact=button
    button.classList.add('contact')
    return
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const r=button.getBoundingClientRect()
  const pulse=document.createElement('span')
  pulse.className='tap-wave'
  pulse.style.setProperty('--x',e.clientX-r.x+'px')
  pulse.style.setProperty('--y',e.clientY-r.y+'px')
  button.append(pulse)
  pulse.addEventListener('animationend',()=>pulse.remove(),{once:true})
  if(e.pointerType==='touch'&&navigator.userActivation?.hasBeenActive)navigator.vibrate?.(8)
},true)
document.addEventListener('click',e=>{
  const b=e.target.closest('button:enabled')
  if(!b||b===soundToggle)return
  if(swiped&&e.detail&&b.classList.contains('ice')){
    e.preventDefault()
    e.stopImmediatePropagation()
    swiped=false
    return
  }
  startSound()
  if(!b.classList.contains('ice'))effect(b.classList.contains('cta')?'release':'tap')
},true)

// A touch pointer is implicitly captured by its first tile. Hit test the
// fingertip instead, and never spend a move on the synthetic click of a swipe.
function highlightIce(button){
  if(button===underPointer)return
  underPointer?.classList.remove('gliding')
  underPointer=button
  if(button){
    button.classList.add('gliding')
    glide(button.cellIndex)
  }
}
iceBoard.addEventListener('pointermove',e=>{
  if(!e.isPrimary||(e.pointerType==='touch'&&finger?.id!==e.pointerId))return
  const hit=(e.pointerType==='mouse'?e.target:document.elementFromPoint(e.clientX,e.clientY))?.closest('.ice:enabled')
  if(finger?.id===e.pointerId){
    if(!swiped && Math.hypot(e.clientX-finger.x,e.clientY-finger.y)<8)return
    swiped=true
  }
  if(swiped||contact!==hit)releasePressure()
  highlightIce(hit)
})
function leaveIce(){releasePressure();highlightIce(null)}
function releaseIce(e){
  if(e.isPrimary)releasePressure()
  if(finger?.id===e.pointerId){
    finger=null
    leaveIce()
  }
}
iceBoard.addEventListener('pointerleave',leaveIce)
document.addEventListener('pointerup',releaseIce,true)
document.addEventListener('pointercancel',releaseIce,true)
window.addEventListener('blur',()=>{finger=null;leaveIce()})
