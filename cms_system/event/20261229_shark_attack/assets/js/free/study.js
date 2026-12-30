import {createWorld} from './world.js?v=sr30'
import {Race} from './race.mjs?v=sr30'
import {attacks,events,items,bad} from './challenge.mjs?v=sr16'
import {focusAt,zones,sectorLength,lapLength} from './course.mjs?v=sr30'
import {paradeShot} from './parade.js?v=sr30'
import {direct} from '../bonus.js?v=sr30'
import {smooth,dice} from './sea.js?v=sr30'

// Read-only, local race. Preview never imports the account, storage or sound.
export const secondsPerSea=7.5
export function take(key,wide){
  const g=new Race(dice(8043))
  const index=zones.indexOf(key),lap=key==='lap'
  const kind=key.replace(/^(event|item|move)-/,'')
  const move=Object.hasOwn(attacks,kind)?attacks[kind]:null
  const pickup=items.includes(kind)||events.includes(kind)
  const cruise=lap||index>=0||key==='landfall'
  const start=index>=0?focusAt(index,wide):0
  const shotLength=move?(move.follow?5.7:4.21):pickup?6.6:key==='expressions'?8.2:5.45
  const length=lap?secondsPerSea*zones.length+2.84:Infinity
  let t=0,cycle=0
  function reset(){
    g.reset()
    const sign=cycle%2?1:-1
    if(move){
      g.fierceAt=-2
      g.attack={type:kind,side:kind==='front'?0:sign,at:2.12,window:1.2+move.lead,
        chain:false,taps:move.taps||1,cost:move.cost,id:1,bonus:0}
    }else{
      g.attack.at=60
      if(pickup)g.encounter={id:1,kind,isEvent:events.includes(kind),side:sign,from:.18,at:3.94,lane:0,bad:bad(kind)}
    }
  }
  if(!cruise)reset()
  function input(){
    const e=g.supply
    if(e&&g.canSteer&&e.at-g.time<.72)g.input(e.bad&&cruise?-e.side:e.side)
    if(cruise&&g.energy===100&&!g.boost&&!g.choice&&!e)g.input(0)
    if(g.canDodge&&g.left<.52){
      const d=g.choice||-g.attack.side||1
      g.input(g.reversed?-d:d)
      if(g.attack.taps===2&&g.left<.31)g.input(g.reversed?-d:d)
    }
  }
  function tick(dt){
    // Sample player decisions before contact even on low refresh-rate devices.
    for(let left=dt;left>1e-7;left-=1/48){
      const step=Math.min(left,1/48)
      if(key==='boost'&&g.time<.94&&g.time+step>=.94)g.sprint()
      input()
      if(move&&g.last&&!g.attack.chain){g.time+=step;g.attack.at=g.time+6;g.encounter=null}
      else g.tick(step)
    }
  }
  function frame(dt,isWide,draw){
    g.wide=isWide
    t+=dt
    if(!cruise&&key!=='menu-run'&&key!=='fin-only'&&t>=shotLength){t-=shotLength;cycle++;reset()}
    let shot=null,review=null
    if(key==='menu-run'){
      shot=paradeShot(t+cycle*shotLength)
      g.distance=(g.distance+dt*shot.speed)%lapLength
    }else if(key==='fin-only'){
      shot=direct('ready',t,100,t,false)
    }else if(key==='expressions'){
      review={expressionTime:t,flip:0,bt:Math.max(0,t-4),mt:Math.max(0,t-5.5),
        bite:smooth(4,4.15,t)*(1-smooth(5.4,5.55,t)),miss:smooth(5.4,5.55,t)*(1-smooth(7.1,7.25,t))}
    }else{
      tick(dt)
      if(cruise){
        const drive=index>=0?24:sectorLength/secondsPerSea
        g.distance=(start+t*drive)%lapLength
      }else if(key==='boat-turn'){
        if(t>2.55)g.steer={lane:1,at:2.55,until:4.08}
        else if(t>.42)g.steer={lane:-1,at:.42,until:1.92}
      }
    }
    draw(g,dt,0,review,shot)
    return t>=length
  }
  return frame
}

export async function openStudy(canvas,onError,onEnd,first='sun'){
  const startIndex=zones.indexOf(first)
  const entry=startIndex<0?0:focusAt(startIndex,canvas.clientWidth>canvas.clientHeight)
  const world=await createWorld(canvas,null,undefined,entry)
  let ticket=0
  let request=0,previous=0,frozen=false,action,ended=false,selected='',quality=1,windowTime=0,frames=0
  const wide=()=>canvas.clientWidth>canvas.clientHeight
  function step(now){
    request=0
    if(frozen||!action)return
    if(!canvas.clientWidth||!canvas.clientHeight){previous=0;request=requestAnimationFrame(step);return}
    const dt=previous?Math.min(.125,(now-previous)/1000):0
    previous=now
    if(dt>0){
      windowTime+=dt
      if(++frames===30){
        if(windowTime>1.44&&quality>.57){
          quality=Math.max(.57,quality*.82)
          world.size(quality)
        }
        windowTime=frames=0
      }
    }
    try{
      ended=action(dt,wide(),world.draw)
      if(ended){onEnd();return}
      request=requestAnimationFrame(step)
    }catch{stop();onError()}
  }
  function pause(active){
    if(!active&&ended){start(selected);return}
    frozen=active;previous=0
    if(active&&request){cancelAnimationFrame(request);request=0}
    if(!active&&action&&!request)request=requestAnimationFrame(step)
  }
  function start(key,onReady){
    stop()
    selected=key
    const serial=++ticket,index=zones.indexOf(key)
    const begin=()=>{
      if(serial!==ticket)return
      action=take(key,wide())
      world.size(quality)
      action(0,wide(),world.draw)
      canvas.dataset.shot=key
      onReady?.()
      pause(document.hidden)
    }
    const pending=world.prepare?.(index<0?0:focusAt(index))
    if(pending)pending.then(begin).catch(e=>{if(serial===ticket)onError(e)})
    else try{begin()}catch(e){onError(e)}
  }
  function stop(){ticket++;pause(true);action=null;ended=false}
  return {start,pause,stop}
}
