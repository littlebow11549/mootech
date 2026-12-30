export const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// Virtual milliseconds for automatic play only. Rescale the remaining
// duration of any live wait when the player taps the speed control.
export let playRate=1
const pendingWaits=new Set()
export function setPace(rate){
  if(rate===playRate)return
  const old=playRate
  playRate=rate
  for(const rescale of pendingWaits)rescale(old)
}
export function paceClock(callback,remaining){
  let id,start
  function cancel(){
    clearTimeout(id)
    pendingWaits.delete(rescale)
  }
  function rescale(old){
    const now=performance.now()
    if(old)remaining-=(now-start)*old
    clearTimeout(id)
    start=now
    id=setTimeout(()=>{cancel();callback()},Math.max(0,remaining)/playRate)
  }
  pendingWaits.add(rescale)
  rescale()
  return cancel
}
paceClock.wait=ms=>new Promise(resolve=>paceClock(resolve,ms))

// The button, its neighbors and the climber's target never move. Continue from
// the actual position under a held finger, a hover or a keyboard activation.
export function pressIce(tile){
  const face=tile.querySelector('.ice-face')
  const start=getComputedStyle(face).transform
  const held=face.getBoundingClientRect().height<tile.getBoundingClientRect().height*.9
  tile.classList.add('pressed')
  if(reduced.matches||!face.animate)return
  const compressed='translateY(16%) scale(1.055,.82)'
  const duration=(held?345:420)/playRate
  const down=held ? .035 : .17,release=held ? .08 : .26
  const bounce=face.animate([
    {transform:start,easing:'ease-out'},
    {transform:compressed,offset:down},
    {transform:compressed,offset:release,easing:'cubic-bezier(.2,0,.25,1)'},
    {transform:'translateY(-10%) scale(.97,1.09)',offset:.53,easing:'ease-in-out'},
    {transform:'translateY(3%) scale(1.014,.965)',offset:.78,easing:'ease-out'},
    {transform:'none'}
  ],{duration})
  // On a slow redraw the compositor could finish the entire tween between
  // two paints. Visit both contact poses, then catch up to the real clock.
  bounce.pause()
  bounce.currentTime=0
  const begin=performance.now()
  let phase=0
  function tick(now){
    if(!face.isConnected||reduced.matches){bounce.cancel();return}
    const next=Math.max(phase,(now-begin)/duration)
    if(phase<down)phase=Math.min(next,release)
    else if(phase<.53)phase=Math.min(next,.53)
    else phase=next
    if(phase>=1){bounce.cancel();return}
    bounce.currentTime=phase*duration
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

export function burst(tile, broken=false){
  if(reduced.matches) return
  const r=relativeRect(tile)
  for(let i=0;i<16;i++){
    const a=i*2*Math.PI/16, el=document.createElement('i'), dist=32+Math.random()*48
    el.style.cssText='position:absolute;pointer-events:none;z-index:4;top:'+(r.y+r.height/2)+'px;left:'+(r.x+r.width/2)+'px;background:'+(i%2?'white':broken?'#86eaff':'#ffe039')+';width:7px;height:12px;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)'
    document.querySelector('#stage').append(el)
    el.animate([{transform:'scale(1.4)'},{transform:'translate('+Math.cos(a)*dist+'px,'+(Math.sin(a)*dist+20)+'px) rotate(160deg) scale(.2)',opacity:0}],{duration:470/playRate,easing:'ease-out'}).onfinish=()=>el.remove()
  }
}

const hero=document.querySelector('#hero')
const stage=document.querySelector('#stage')
export function relativeRect(tile){
  const target=tile.getBoundingClientRect(), frame=stage.getBoundingClientRect()
  return {x:target.x-frame.x,y:target.y-frame.y,width:target.width,height:target.height}
}
export function position(tile,edge=false) {
  hero.classList.toggle('landed',!!tile)
  if(!tile){
    hero.style.cssText=''
    hero.classList.remove('celebrate')
    stage.classList.remove('crest')
    return
  }
  const box=relativeRect(tile)
  hero.style.left=box.x+box.width/2+'px'
  hero.style.top=box.y+box.height*(edge ? .19 : .85)+'px'
}
