// A visual client of Voyage. It receives only the announced phase and displayed rate.
// Distances are independent of the account and never determine a result.
import {createWorld} from './free/world.js?v=sr33'
import {clamp,smooth,sin,PI} from './free/sea.js?v=sr33'
import {lapLength,sectorLength} from './free/course.mjs?v=sr33'
import {makeEffects} from './bonus-effects.js?v=sr33'

const trackKey='shark.bonus.route.v2'
const stationary=['ready','won','lost','between']
export function direct(phase,t,rate,clock,afterBlast){
  const speed=clamp((rate-100)/100),drive=phase==='run'
  const wave=(t+.52)%4.5
  // A feint in open water. Nothing here reads the next event or the stop multiplier.
  const attack=drive?smooth(.64,1.6,wave)*(1-smooth(1.6,2.15,wave)):0
  const crisis=phase==='abyss',rescued=phase==='rescue',saved=phase==='escape'||rescued
  const win=phase==='won',caught=phase==='lost'&&!afterBlast,blast=phase==='blast'
  const strike=crisis?smooth(.04,1.32,t):caught||blast?1-smooth(.26,.88,t):0
  const urgency=drive?.4+.6*speed:0
  const focus=Math.max(strike,attack,urgency)
  const fury=Math.max(crisis?1:strike,clamp(urgency*1.7-.6))
  const breakaway=saved||win?sin(PI*clamp(t/1.52)):0
  const recover=saved||win?1-smooth(1.02,1.67,t):0
  const flip=blast||caught?smooth(.04,1.16,t):0
  const jump=sin(PI*flip)
  const side=rescued?-1:saved||win?1:0
  const afloat=drive||crisis||saved
  const surge=drive?sin(clock*2.1)*.49:0
  return {
    // Break the surface only once the round actually advances.
    patrol:drive?1-smooth(0,.76,t):['ready','countdown','pending','between'].includes(phase)?1:0,
    hit:Math.max(strike,attack*.7),snap:Math.max(strike,attack),miss:recover,
    bt:crisis?t*.88:caught||blast?1.1+t:Math.max(0,wave-.47),mt:t,
    pose:[focus,fury,recover*smooth(0,.45,t),(1-focus)*(1-smooth(.02,.12,Math.abs(clock%4.6-1.4)))],
    turn:surge+side*breakaway*.9,side:-surge*1.28-side*breakaway*.68,
    dive:0,boost:breakaway,flip,air:jump+breakaway*.32,lift:breakaway*.31,
    close:drive?.6+speed:crisis?.1:0,
    zoom:crisis?strike*1.35:blast?-.85:0,rise:jump+.28*breakaway,
    roll:surge*.04+(blast?.079*sin(35*t)*(1-clamp(t/.79)):0),
    speed:afloat?44+speed*21+breakaway*29:(blast||win||caught)?44*(1-smooth(0,1.2,t)):0,
    swell:afloat?1.1+breakaway:phase==='countdown'?.45:.16,
    rescue:rescued?t/1.45:-1,burst:blast?t:caught?t:afterBlast&&phase==='lost'?1.2+t:-1
  }
}
export async function createBonus(canvas,progress){
  const route={distance:0,get sector(){return this.distance/sectorLength},get zone(){return Math.floor(this.sector)}}
  try{
    const saved=Number(sessionStorage.getItem(trackKey))
    if(Number.isFinite(saved)&&saved>=0)route.distance=saved%lapLength
  }catch{}
  const world=await createWorld(canvas,makeEffects,progress,route.distance)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let clock=0,phase='',time=0,wait=0,prior,current,afterBlast=false
  let quality=1,frames=0,total=0
  function save(){
    try{sessionStorage.setItem(trackKey,String(route.distance))}catch{}
  }
  function frame(next,rate,wide,dt,force=false){
    const changed=next!==phase
    if(changed){
      afterBlast=phase==='blast'
      time=0;phase=next;prior=current
      if(stationary.includes(phase))save()
    }
    if(route.wide!==wide){
      route.wide=wide;canvas.dataset.wide=wide
      world.size();force=true
    }
    time+=dt;clock+=dt;wait+=dt
    const idle=stationary.includes(phase)&&time>1.8
    if(!force&&!changed&&idle&&(reduced.matches||wait<1/23))return
    if(!idle&&dt>0&&dt<.25){
      total+=dt;frames++
      if(frames===30){
        if(total/frames>.048&&quality>.6){
          quality=Math.max(.6,quality*.8)
          world.size(quality)
        }
        frames=total=0
      }
    }
    const shot=direct(phase,time,rate,clock,afterBlast)
    // Crossfade the last live pose into each reaction, including early cash-out.
    if(prior&&time<.29){
      const blend=smooth(0,.29,time)
      for(const k of ['turn','side','zoom','close','boost','snap','miss','hit','rise','air','lift','roll','swell','speed']){
        shot[k]=prior[k]+(shot[k]-prior[k])*blend
      }
      shot.pose=shot.pose.map((v,i)=>prior.pose[i]+(v-prior.pose[i])*blend)
    }
    if(phase==='run'&&prior&&prior.patrol===0)shot.patrol=0
    if(reduced.matches)shot.roll=shot.zoom=0
    current=shot
    route.distance=(route.distance+shot.speed*wait)%lapLength
    canvas.dataset.zone=route.zone
    world.draw(route,wait,0,null,shot)
    wait=0
  }
  return {frame,save}
}
