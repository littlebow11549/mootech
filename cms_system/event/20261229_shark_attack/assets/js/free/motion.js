import {smooth,clamp,PI,sin} from './sea.js?v=sr33'

import {restSeconds} from './challenge.mjs?v=sr16'

// Stage each attack around its exact contact time. Offsets are applied to the
// rig root after sampling the approved clips, never accumulated on the bones.
export function actionPose(g,crash,time){
  const attack=g.attack
  const left=g.left,age=g.last?g.time-g.last.at:Infinity
  const ongoing=g.ended||left<attack.window+.18||!g.last
  const move=ongoing?attack:g.last
  const u=g.ended?crash:ongoing?-left:age
  const sign=move.side||1
  const wind=smooth(-move.window-.18,-.29,u)
  const land=wind*(1-smooth(.01,.68,u))
  const drive=smooth(-.48,-.035,u)*(1-smooth(.015,.59,u))
  const arc=sin(PI*clamp((u+.78)/1.01))
  const p={rise:0,x:0,z:0,pitch:0,yaw:0,roll:0,spray:0,air:0,sway:0}
  switch(move.type){
    case 'side':
      p.x=.54*sign*land;p.roll=-.15*sign*land
      break
    case 'front':
      p.rise=.42*land;p.pitch=-.17*wind*(1-smooth(0,.4,u));p.z=.89*drive
      break
    case 'dive':
      p.rise=1.48*drive;p.pitch=-.49*arc;p.spray=1.23*drive
      break
    case 'wave':
      p.x=sign*.87*land;p.roll=sign*.77*arc;p.rise=.53*arc
      p.sway=.61*sin((u+.45)*8)*drive;p.spray=1.5*land
      break
    case 'fake':
      p.yaw=sign*.52*sin((u+.91)*4.26)*land;p.roll=sign*.34*land
      break
    case 'breach':
      p.rise=arc*2.74;p.pitch=-.49*arc+.45*drive;p.roll=sign*.32*land
      p.spray=1.53*smooth(-.05,.19,u)*(1-smooth(.22,.7,u))
      break
    case 'tail':
      p.yaw=sign*2.52*land;p.roll=sign*.31*arc;p.pitch=.34*land
      p.spray=1.08*drive;p.z=-.93*land
      break
    case 'double':
      p.z=(move.chain?.95:.34)*drive;p.pitch=(move.chain?.28:-.36)*arc;p.rise=arc*(move.chain?.37:1.07)
      break
    case 'spiral':
      p.roll=sign*PI*2*smooth(-.88,.02,u);p.rise=1.31*arc;p.x=sign*.83*sin(p.roll);p.spray=.74*land
      break
    case 'jaw':
      p.pitch=.35*sin(12*(u+.21))*land;p.rise=.43*land;p.z=.46*land
      break
    case 'cross':
      p.x=sign*land*(move.chain?1.04:.65);p.yaw=sign*.5*land;p.roll=-.57*sign*land
      break
    case 'ram':
      p.pitch=.31*land;p.z=-1.13*land+2.21*drive;p.x=sign*.69*drive;p.spray=1.26*drive
      break
  }
  const pick=g.lastPickup
  if(pick?.contact&&pick.kind==='jet'&&!g.ended)p.air=.62*sin(PI*clamp((g.time-pick.at)/1.15))
  if(g.resting){
    const limp=smooth(0,.65,g.time-(g.restUntil-restSeconds))*smooth(0,.88,g.rest)
    p.rise+=limp*(-.43+.23*sin(time*4.6));p.roll+=limp*.23
    p.z-=limp*3.72;p.pitch+=limp*(.07+.17*sin(time*4.6))
  }
  return p
}
export function steerOffset(g){
  const tap=g.steer
  if(!tap||g.ended)return 0
  return tap.lane*smooth(tap.at,Math.min(tap.at+.31,tap.until),g.time)*(1-smooth(tap.until+.08,tap.until+.52,g.time))
}
