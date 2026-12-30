// The wind, close-up foley and localized guide have independent levels.
// Only fetch the selected language. Decode after an actual input unlocks Web Audio.
import {lang} from './words.js'

const soundToggle=document.querySelector('#btnSound')
const media=window.EVENT_CONFIG.sounds
const cache=new Map(),oneShots=new Set()
const levelsByTrack={wind:.32,guide:.81,actions:.69}
const cues={
  tap:[0,.34,.74],release:[.55,.31,.72],pick:[1.1,.37,.95],jump:[1.7,.43,1],
  land:[2.3,.54,.66],gem:[3,.79,.62],cash:[3.9,.9,1],crack:[4.9,.41,.86],break:[5.52,1.25,1]
}
const radio=['start','scout','steady','near','fall','cash','win']
let mixer,output,wind,voice,started=false,request=0,bedPending=false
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
function playClip(buffer,gain,time=0,duration=0,rate=1,loop=false){
  const node=mixer.createBufferSource(),volume=mixer.createGain()
  node.buffer=buffer
  node.loop=loop
  node.playbackRate.value=rate
  volume.gain.value=gain
  node.connect(volume).connect(output)
  if(!loop){
    oneShots.add(node)
    node.addEventListener('ended',()=>oneShots.delete(node),{once:true})
  }
  if(duration) node.start(0,time,duration)
  else node.start()
  return {node,volume}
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
  call.node.onended=()=>{
    if(voice===call){
      voice=null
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
export function effect(name,rate=1,volume=1){
  if(!canPlay()) return
  const buffer=cache.get(media.actions)?.audio
  if(!buffer){tick(name==='tap');return}
  const [time,duration,gain]=cues[name]
  playClip(buffer,levelsByTrack.actions*gain*volume,time,duration,rate)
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
document.addEventListener('pointerdown',e=>{
  const button=e.target.closest('button:enabled')
  if(!button||!e.isPrimary||e.button!==0)return
  if(button!==soundToggle)startSound()
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||button.classList.contains('ice'))return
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
  startSound()
  if(!b.classList.contains('ice'))effect(b.classList.contains('cta')?'release':'tap')
},true)
