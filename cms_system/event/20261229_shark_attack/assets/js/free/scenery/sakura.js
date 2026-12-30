import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

import {halls} from './eaves.js?v=sr36'
import {sanctuary} from './sanctuary.js?v=sr36'
import {gardenCourt} from './garden.js?v=sr36'
import {niwaki} from './niwaki.js?v=sr36'
import {cherries} from './blossom.js?v=sr36'
import {pagoda} from './pagoda.js?v=sr36'
import {escarpment} from './glacial.js?v=sr36'

export function blossomBay(raw){
  const b=cherries(sanctuary(halls(gardenCourt(niwaki(escarpment(raw))))))
  const {group,range,pick,cloudPine,post,tube,block,beam,roof,rails,lamp,pad,cherry,bough,toro,rockery,
    steps,moonBridge,wash,froth,blades,blooms,rose,waterfall,vent}=b
  const azalea=[0xf94a91,0xff86ba,0xfdc7e6,0xee1383,0xffebfc]
  function border(x,y,z,r){
    blades(x,y-.13,z,r*.94,r*.516,16,[0x537711,0x6e981c,0x96b737])
    blooms(x,y+.156,z,r*.489,azalea,13)
    for(let j=0;j<4;j++)b.flower(x+range(-.31,.31)*r,y+.211+range(0,.34)*r,z+.36*r,.131*r,j)
  }

  // Upper canopy shares the rock with the foreground lantern.
  for(const [x,z,h,w,d] of [
    [-10.29,5.39,.76,2.31,2.21],[-9.47,3.64,1.841,1.61,1.38],
    [-12.71,1.46,2.466,2.479,1.937],[-12.46,-2.03,2.97,2.21,2.07],
    [-15.17,-5.79,3.17,2.41,2.71],[-19.72,-9.36,3.19,3.11,3.43],
    [-24.01,-16.77,4.27,4.24,5.31],[-29.47,-24.31,6.17,5.81,5.23],
    [-26.7,-41.41,5.01,4.21,7.17],[-20.71,-26.47,1.43,2.31,3.41]
  ])rockery(x,z,h,w,d)
  bough(-14.27,7.66,-.53,1.136)
  toro(-11.86,2.67,-.41,.777,.23)
  toro(-13.61,3.69,-5.71,.529,.11)
  cloudPine(-21.61,4.71,-13.81,.751,-.116,1)
  cloudPine(-24.31,5.19,-26.31,.54,-.37,0)
  for(const [x,y,z,r] of [[-9.44,1.88,3.67,.613],[-10.571,2.61,.61,.603],
    [-11.43,3.02,-3.81,.919],[-12.17,3.461,-5.77,.586],[-14.13,4.15,-12.81,1.14]])border(x,y,z,r)

  // A small open viewing pavilion set on its own posts in the shallows.
  group(-18.36,1.04,-22.79,.16,.833,()=>{
    block(0,0,0,7.17,.43,6.91,0xa02316,M.lacquer)
    for(const s of sides){
      for(const f of sides){
        post(s*2.21,-3.1,f*2.41,.261,3.11,0x49525a,M.footing)
        post(s*1.731,.19,f*1.731,.181,3.31,0xe62e11,M.lacquer)
        b.bracket(s*1.731,3.06,f*1.731,.541,f)
      }
      lamp(s*1.07,2.443,1.696,.174,.46)
      rails([s*3.36,.21,-3.35],[s*3.36,.21,3.35],3,1.05)
    }
    rails([-3.36,.21,3.35],[3.36,.21,3.35],4,1.05)
    roof(0,3.71,0,6.11,6.11,2.13,1,.061)
    b.lathe(0,5.91,0,[[.31,0],[.16,.37],[.18,.54],[0,.931]],0xe2ac38,M.brass)
  })

  // Outer garden. A small cascade runs under the pagoda terrace through
  // two pools, with a second stream beside the granite approach.
  for(const [x,z,h,w,d] of [
    [20.94,-27.31,8.93,6.07,5.86],[26.11,-30.71,8.27,5.61,5.47],
    [16.14,-33.17,8.54,6.16,6.731],[14.77,-25.38,7.26,3.14,4.21],
    [14.21,-21.47,6.16,2.19,3.17],[12.21,-19.37,3.78,1.89,2.419],
    [11.36,-14.31,1.997,2.07,2.47],[11.09,-13.173,.867,1.87,2.51],
    [20.731,-20.41,4.271,1.84,3.721],[20.71,-16.57,3.16,2.13,2.53],
    [23.72,-20.37,6.61,2.1,3.74],[24.41,-14.71,4.61,4.37,3.51],
    [27.71,-24.78,7.61,4.311,5.77],[32.71,-31.71,10.33,6.91,5.61],
    [33.71,-41.31,12.31,5.44,5.66],[20.31,-9.36,1.937,2.134,2.416]
  ])rockery(x,z,h,w,d)
  pagoda(b)(21.69,9.36,-29.91,.974,-.083)
  cherry(11.61,7.26,-32.41,8.411,3.07,1)
  cherry(33.13,10.37,-33.14,11.67,2.74,1)
  cherry(39.61,10.17,-45.31,11.72,.331,0)
  steps(14.17,-.37,-12.31,-.426,24,3.21,.384,.621)
  moonBridge(27.11,5.16,-15.61,1.017,13.51,2.76,-.37)
  for(const x of [15.21,18.41,23.41,26.81])toro(x,8.631,-24.61,.419,.11)
  waterfall(16.37,8.47,-22.71,2.311,4.53,-2.37,4.91,1)
  waterfall(13.93,4.09,-17.83,2.66,4.06,-2.61,3.63)
  vent(11.36,-.091,-13.571,5.771,1.663,2.563,-.976,'fog',17)
  for(const [x,y,z,r] of [[13.89,7.29,-22.27,1.336],[13.27,6.42,-20.79,1.07],
    [17.54,8.37,-22.26,1.31],[19.61,5.91,-17.491,1.17],[18.91,3.771,-14.96,1.727],
    [18.07,2.11,-10.73,1.196],[15.71,2.19,-8.67,1.631]])border(x,y,z,r)

  // Lower whitewater follows the individual shoals on the two shores.
  for(const side of sides){
    for(let i=0;i<25;i++){
      const t=i/24
      const x=side*(9.33+.81*cos(14.77*t)+t*(side<0?7.11:3.31)),z=(side<0?5.27:-5.86)-32.11*t
      const h=.63+.317*sin(21*t+side*.43)
      rockery(x,z,h*.893,1.066,1.41,-.98,0)
    }
    wash(t=>[side*(8.35+t*(side<0?7.11:3.31)+.69*cos(14.77*t)),(side<0?5.27:-5.86)-29.71*t],111,1.831,.386)
    for(let j=0;j<21;j++){
      const t=j/20,x=side*(16.53+t*21.661),z=-104+53.91*t
      const y=3.41+6.733*t+3.111*cos(11*t+side)
      rockery(x,z,y,3.97,5.47,-1.51,0)
      const k=j%4===3?'sakura':'pine'
      pad(x,y,z,4.01,1.776,3.41,k,0)
      if(j%7===6)cloudPine(x,y-.73,z,.713,side===1?3.11:.27,0)
    }
  }
  for(const [x,z,h,w,d] of [[-13.31,-4.43,1.76,2.17,1.67],[-13.47,-9.71,1.34,1.63,1.72],
     [-14.87,-13.71,1.61,2.05,2.17],[-15.61,-22.43,1.28,1.42,1.81],
     [-8.97,5.21,1.61,1.679,1.331],[-10.11,1.73,.886,1.14,1.53],
     [18.91,-12.11,1.47,1.43,2.41],[18.17,-9.61,.937,1.511,1.36],
     [15.61,-6.31,.781,1.63,2.31],[13.37,-22.17,4.27,1.73,2.37]]){
    rockery(x,z,h,w,d,-1.07,0)
    border(x,h,z,.47)
  }
  cherry(-26.61,4.23,-38.36,6.611,.23,0)
  for(let i=0;i<9;i++){
    const t=i*.181
    border(10.41+3.71*t,3.31+3.46*t,-19.71-3.86*t,.631)
  }
  for(let i=0;i<25;i++){
    const t=i/24
    const x=-8.71-8.77*t,z=3.41-15.73*t
    const h=range(.033,.383)+t*1.69
    rockery(x,z,h,range(.467,.949),range(.71,1.17),-.61,0)
  }
  for(let i=0;i<19;i++){
    const t=i/18
    const x=12.71+.57*sin(i*2.17),z=-13.63-8.56*t
    rockery(x,z,2.31+2.73*t,.73,1.53,-.81,0)
    border(x,2.33+2.73*t,z,.437)
  }
  // Both landings are visible as the boat draws away. Carry the far
  // abutment and its garden all the way back to the outer wooded bank.
  group(33.64,5.061,-13.11,-.37,1,()=>{
    block(1.63,-3.03,0,4.71,5.87,4.97,0x6b655c,M.footing,.91)
    block(1.61,-.14,0,4.61,.361,4.87,0x948371,M.footing)
    for(const f of sides)rails([0,0,1.86*f],[3.57,0,1.86*f],3,1.13)
  })
  block(20.56,2.01,-18.14,2.17,5.96,4.37,0x777266,M.footing,.97,-.37)
  for(const [x,z,h,w,d] of [[38.71,-13.711,5.29,4.67,6.81],[35.71,-8.73,2.69,4.21,3.71],
    [34.71,-18.71,6.31,3.77,5.61],[37.71,-23.41,7.31,6.17,6.61],[46.71,-20.71,6.76,7.81,8.21],
    [44.41,-12.27,4.17,5.76,4.13],[40.73,-7.51,1.93,4.31,5.13],[32.13,-10.31,1.81,2.04,3.81]]){
    rockery(x,z,h,w,d,-1.71,0)
    pad(x,h,z,w*.81,1.06,d*.71,'pine',0)
  }
  cloudPine(39.34,4.23,-13.34,.79,2.97,0)
  toro(35.61,5.16,-15.81,.533,.31)
  toro(35.03,5.14,-10.97,.54,.13)
  for(let i=0;i<16;i++)rockery(29.61+.97*i,-9.41+3.04*sin(.21*i),.81+.36*cos(i*3.41),1.34,2.41,-1,0)
  wash(t=>[29.31+t*16.7,-7.91+3.07*sin(t*3.14)],57,2.31,.41)
  froth(-8.811,.13,3.81,1.267,.421,1.76,87)
}
