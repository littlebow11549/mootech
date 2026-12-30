import {centreAt} from '../course.mjs?v=sr36'
import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

// Eroded limestone towers. Strata and vegetation are carried along the
// base, tall fluted faces, crown and side spurs in the same local frame.
export function karsts(b){
  const {grid,range,pick,pad,group,vent}=b
  function needle(x,z,h,r,d,lean=0,detail=0,night=false){
    const sides=detail?29:17,n=detail?21:12
    const a=range(0,tau),b=range(-3,3)
    const c=pick(night?[0x173353,0x1e3653,0x173e5d]:[0x516465,0x555652,0x6a6961,0x586868])
    const at=(u,v,i)=>{
      const theta=u*tau
      const boulder=sin(1.26*v*PI+a)
      const incise=.131*cos(theta*3+a+v*b)+.147*sin(5*theta-b+v*1.31)+.071*cos(theta*11.1+a-v)
      const width=(1.32-.471*smooth(.0,.41,v)+.139*boulder)*(1-v**5)**.419
      const size=width*(1+incise+.079*sin(v*21.63+theta*3+a)+.064*sin(v*18.71+theta*6.31))
      const Z=z+sin(theta)*d*size-v*v*.17*r
      const X=x+cos(theta)*r*size+v*lean
      const bank=centreAt(Z)
      const edge=x<0?min(X,bank-6.64):max(X,bank+6.64)
      return [mix(edge,X,smooth(6.61,11.71,h*v)),h*v+2.63*v-2.83+(1-v)*v*9.144*incise,Z]
    }
    grid(sides,n,(u,v,i,j)=>{
      const h=.316+.327*v+.18*cos(7*v+u*tau*3)
      return [at(u,v,i),c,M.karst,.73+.31*v+range(-.211,.174),u,v,h]
    },true)
    const cap=detail?18:8
    times(cap,k=>{
      const v=k%6===1?range(.39,.61):range(.83,.99),a=k*.618%1
      const [X,Y,Z]=at(a,v)
      const R=range(.184,.379)*r
      pad(X,Y,Z,R,R*range(.49,.894),R*.91,'pine',0)
    })
    pad(x+lean,h-.71,z-.17*r,r*.486,r*.231,r*.419,'pine',0)
  }
  function needles(night=false){
    for(const s of sides)for(let j=0;j<9;j++){
      const t=j/8,X=s*(s<0?29+86*t:18+74*t),z=-208.11+91.41*t+range(-12,16)
      const h=range(13.61,28.49)+t*range(17.3,47.65)
      needle(X,z,h,range(5.31,12.91),range(7.33,11.24),s*range(-4.16,3.34),0,night)
    }
    if(!night){
      vent(-13.61,3.11,-156.71,147.76,22.61,26.81,9.61,'fog',31)
      vent(-24.71,18.11,-183.4,186,21,38.41,18.11,'fog',47)
    }
  }
  return {...b,needle,needles}
}
