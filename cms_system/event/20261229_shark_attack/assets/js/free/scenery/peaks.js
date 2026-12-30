import {lapLength} from '../course.mjs?v=sr36'
import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

// An extended summit and its lateral ridges, behind the navigable valley.
// The range folds around a pass. The foot of the main ridge is completely
// hidden by a lower wooded rise, even when viewed from across the water.
export function divide(b,knots,z,depth,stone=M.alps,seed=.7,relief=1,rows=26){
  const {range,grid}=b
  const start=knots[0][0],end=knots.at(-1)[0]
  const cuts=knots.length*14
  const axis=Array.from({length:cuts+1},(_,i)=>{
    const X=mix(start,end,i/cuts)
    const j=max(1,knots.findIndex(k=>k[0]>=X))
    const [x,h]=knots[j-1],[x1,h1]=knots[j]
    const height=mix(h,h1,(X-x)/(x1-x))
    const spur=sin(X*.112+seed)+.46*sin(X*.237+seed*.77)+.25*cos(X*.54+seed)
    const taper=sin(PI*i/cuts)**.45
    return [X,max(0,height+relief*(5.21*spur+range(-2.71,2.71))*taper),spur,taper]
  })
  grid(cuts,rows,(u,v,i)=>{
    const [X,h,spur,taper]=axis[i]
    const rise=1-abs(2*v-1)**.91
    const hill=sin(rise*PI)
    const crease=cos(X*.174+v*6.41+seed)+.47*sin(X*.39+v*17.31)
    const fold=sin(.052*X+4.31*v+seed)*hill
    const x=X+depth*.12*fold+relief*1.39*crease
    const Z=z-depth*v+(.07*depth*spur+.1*depth*crease)*hill+depth*.088*sin(X*.033)
    const y=-4+(h+4+7.41*relief*fold+3.41*relief*crease*hill)*rise**1.3
    // Cut the foot along the actual curved shipping lane. The shoulders
    // are gentler in the foothills than on the high face of the cirque.
    const r=lapLength/tau,lateral=Math.hypot(r+x,Z)-r
    const grade=stone===M.alps?(z<-386?13.87:3.14):1.41
    const Y=min(y,-3.11+grade*max(0,abs(lateral)-6.37))
    const drift=clamp(.386+.494*rise-.118*spur+.11*crease+.13*fold)
    return [[x,Y,Z],stone===M.alps?0x25528a:0x144238,stone,.67+.31*rise+.16*crease,u,v,drift]
  })
}

// A fan of individual fir trees draped over the crest and down folded gullies.
export function woodedSlope(b,path,n,close=false){
  const {range,pick,grid}=b
  const forest=[0x143928,0x1f4530,0x224a36,0x152d2e,0x234239]
  const seed=range(0,8)
  const profile=(u,f=0)=>{
    const [x,y,z]=path(u)
    const t=2*abs(f)
    const phi=14*u+f*1.41+seed
    const q=cos(phi)+.6*cos(2.87*phi)+.42*sin(8.31*phi)
    const r=(1-t**1.55)*smooth(-.036,.183,u)
    return [x+.97*f*q,(y+4+q*2.11+2.51*f*cos(phi*3.11))*r-3.1,z+f*(22+3.19*q)+2.39*q]
  }
  grid(66,13,(u,v)=>[profile(u,v-.5),pick(forest),M.ridge,.94+range(-.21,.156),u,v,.43])
  for(let i=0;i<n;i++){
    const f=i%3?range(-.024,.063):range(.11,.32)
    const [x,y,z]=profile(i/n,f),h=(close?.694:1.0)*range(1.37,5.6)
    const c=pick(forest)
    const levels=close?7:5
    grid(4,levels,(u,t,k,j)=>{
      const r=(1-t)**.84*h*.191*(j%2?.41:1)
      return [[x+r*cos(tau*u),y+h*(t*1.27-.27)-.63,z+r*sin(tau*u)],c,M.ridge,1.03+.18*t,u,t,1]
    },true)
  }
}
