import {sin,cos,smooth,clamp,PI} from './sea.js?v=sr33'
import {restSeconds} from './challenge.mjs?v=sr16'

// Relative timing is driven only by the race clock. Approach and recovery are
// evaluated independently, so a follow-up never teleports out of a missed bite.
// The rig and jaw clips are sampled by the existing AnimationMixer in world.js.
function stage(p,a,t,winning){
  if(!a||t< -a.window||t>1.38)return
  const s=a.side||1,dir=a.side,w=Math.min(1.2,a.window)
  const bell=(a,b,c,d)=>smooth(a,b,t)*(1-smooth(c,d,t))
  const bend=bell(-w,-.57*w,-.38*w,-.09*w)
  const lift=bell(-.79*w,-.18,.014,.47)
  const snap=bell(-.42*w,-.018,.026,.39)
  const after=bell(.022,.265,.38,.96)
  const drag=bell(.06,.39,.46,1.14)
  const lock=bell(-w,-w*.58,-.06,.32)
  const leap=sin(PI*clamp((t+.72*w)/(.72*w+.276)))
  const lunge=bell(-w*.59,-.022,.025,.64)
  const shock=winning?after:0
  // Direction is gated by the simulation's actual open reaction window.
  p.hit=Math.max(p.hit,lunge)
  p.side+=dir*(.89*lock+.44*after)
  p.expression[0]=Math.max(p.expression[0],.73*lock)
  p.expression[2]=Math.max(p.expression[2],shock*.89)
  p.expression[5]+=dir*(lock-.67*shock)
  p.stageRoll+=.026*dir*snap
  p.pitch+=.063*bend
  p.z-=.8*bend+1.34*drag
  p.spray=Math.max(p.spray,.75*lunge+after*.81)
  p.lean-=s*.24*shock
  p.rise-=.39*shock
  p.jolt=Math.max(p.jolt,shock)
  switch(a.type){
    case 'side':
      p.x+=s*(.57*lock+.79*snap+.68*after)
      p.yaw+=s*(-.32*bend+.16*snap-.21*after)
      p.roll-=s*(.32*lift+.49*after)
      p.expression[6]+=.63*s*bend
      break
    case 'front':
      p.rise+=.49*lift
      p.pitch+=.29*lift+.16*after
      p.z+=1.01*snap
      p.surge+=.46*snap
      p.expression[0]=Math.max(p.expression[0],.89*lock)
      break
    case 'dive':
      p.dive=Math.max(p.dive,bell(-w,-.67*w,-.38*w,-.038))
      p.pitch+=.38*bend+.31*lift+.29*after
      p.rise+=1.06*snap
      p.spray+=1.66*bell(-.23,-.02,.06,.47)
      p.lean-=s*.13*lift
      break
    case 'wave':
      p.x+=s*(.85*lift-.66*bend)
      p.roll+=s*(.84*leap-.47*after)
      p.rise+=.81*leap
      p.sway+=s*.66*sin((t+.45)*8.2)*lift
      p.spray+=1.47*lift+.91*after
      p.stageRoll-=s*.058*leap
      break
    case 'fake':
      p.side-=s*1.95*bend
      p.yaw+=s*(.42*lift-.45*bend)
      p.roll+=s*(.32*lift-.43*bend)
      p.x+=s*.73*snap
      p.expression[5]-=s*1.96*bend
      p.expression[6]+=.92*s*(bend-.57*snap)
      break
    case 'breach':{
      // Ballistic trajectory. The crest precedes the bite, foam follows landing.
      const q=clamp((t+.735*w)/(.735*w+.24)),arc=4*q*(1-q)
      p.rise+=2.71*arc-.91*bend
      p.pitch+=(-.74+1.47*q)*arc
      p.roll+=s*.31*arc
      p.spray+=1.42*bell(.105,.24,.312,.68)
      p.up+=1.18*arc;p.surge-=.76*arc
      p.expression[2]=Math.max(p.expression[2],.38*bend)
      break
    }
    case 'tail':{
      const sweep=bell(-.74*w,-.031,.061,.74)
      p.sweep=s*2.51*sweep
      p.roll+=s*.42*leap
      p.pitch+=.26*sweep
      p.z-=1.21*sweep
      p.spray+=1.31*snap+.51*after
      p.sway-=s*.72*after
      p.expression[6]+=s*.87*bend
      break
    }
    case 'double':
      p.pitch+=(a.chain?.31:.12)*leap+.27*after
      p.rise+=leap*(a.chain?.35:1.06)
      p.z+=(a.chain?1.05:.31)*snap
      p.roll+=s*(a.chain?.34:-.22)*lift
      p.expression[0]=Math.max(p.expression[0],(a.chain?.99:.77)*lock)
      break
    case 'spiral':{
      const angle=2*PI*smooth(-w*.91,.078,t)
      p.roll+=s*angle
      p.rise+=1.46*leap
      p.x+=s*.77*sin(angle)
      p.yaw-=s*.26*leap
      p.spray+=1.12*lift
      p.up+=.48*leap
      break
    }
    case 'jaw':
      p.pitch+=.14*sin(12*(t+.23))*lock+.23*lift+.22*after
      p.rise+=.81*lift-.41*bend
      p.z+=.79*snap
      p.surge+=.56*lift
      p.expression[6]+=s*.52*bend
      break
    case 'cross':
      p.x+=s*(a.chain?1.38:.91)*lift
      p.yaw+=s*.39*lift
      p.roll-=s*.56*lift
      p.lean+=s*.27*after
      p.spray+=.52*lift
      p.stageRoll-=s*.044*snap
      break
    case 'ram':
      p.pitch+=.32*lift-.13*after
      p.z+=1.41*snap-1.49*bend
      p.x+=s*.56*snap
      p.spray+=1.31*snap
      p.expression[0]=Math.max(p.expression[0],.97*lock)
      p.expression[3]=Math.max(p.expression[3],.41*snap)
      break
  }
}

export function choreography(g,time,crash,base,wide,reduced){
  const p={rise:0,x:0,z:0,pitch:0,yaw:0,roll:0,spray:0,air:0,sway:0,side:0,hit:0,dive:0,
    lean:0,up:0,surge:0,stageRoll:0,sweep:0,jolt:0,expression:base.pose.slice()}
  const a=g.attack,age=g.ended?crash:g.last?g.time-g.last.at:9
  const snack=g.supply
  p.expression[5]=snack?snack.side*.86:0
  p.expression[6]=0
  if(g.ended)stage(p,a,crash,false)
  else{
    if(g.last)stage(p,g.last,age,true)
    if(g.warning)stage(p,a,-g.left,false)
  }
  if(snack)p.expression[2]=Math.max(p.expression[2],.17+.17*sin(5.5*time))
  if(g.resting){
    const slow=smooth(0,.66,g.time-g.restUntil+restSeconds)*smooth(0,.81,g.rest)
    const pant=sin(time*4.81)
    p.rise+=slow*(-.48+.24*pant);p.roll+=slow*(.25+.084*pant)
    p.z-=slow*3.73;p.pitch+=slow*(.11+.156*pant)
    p.expression[5]=slow*.56*sin(1.6*time)
    p.expression[3]=Math.max(p.expression[3],slow*smooth(.44,.93,pant)*.6)
  }
  if(g.lastPickup?.contact&&g.lastPickup.kind==='jet'&&!g.ended){
    const q=clamp((g.time-g.lastPickup.at)/1.15)
    p.air=.62*4*q*(1-q);p.spray+=.7*sin(PI*clamp((q-.74)/.26))
  }
  p.roll+=p.lean
  p.expression[5]=Math.max(-1,Math.min(1,p.expression[5]))
  p.expression[6]=Math.max(-1,Math.min(1,p.expression[6]))
  if(reduced)p.stageRoll=p.surge=p.up=0
  p.spray=Math.min(2.45,p.spray)
  // Keep the action on the selected side of the lane in a phone crop.
  // The fins can sweep wide during a barrel roll, so do not widen the rig.
  if(!wide){
    p.x*=.54;p.side*=.78
    p.roll-=p.lean*.27
    p.yaw=.49*p.yaw-.18*p.side
  }
  p.yaw+=p.sweep
  return p
}
