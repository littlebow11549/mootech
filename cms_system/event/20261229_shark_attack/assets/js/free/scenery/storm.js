import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'
import {lightworks} from './lightworks.js?v=sr34'
import {suspension} from './suspension.js?v=sr34'
import {signalStation} from './siren.js?v=sr34'

export function squallInlet(tools){
  const b=lightworks(tools)
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const slates=[0x243344,0x41495a,0x242939,0x434852,0x424852]
  const turf=[0x40532a,0x487322,0x76953c,0x457137,0x465d1a]
  suspension(b)
  signalStation(b)
  function windFarm(x,y,z,s,phase){
    post(x,y,z,.86*s,15.91*s,0xf0eae2,M.ceramic,14,.48*s)
    post(x,y-.38*s,z,1.38*s,1.24*s,0xa5a3a5,M.mortar,13,1.14*s)
    loop(x,y+14.27*s,z,.529*s,.073*s,0x354362,M.metal)
    block(x,y+16.16*s,z-.28*s,1.14*s,.91*s,2.32*s,0xdeeee7,M.ceramic)
    orb(x,y+16.37*s,z+.84*s,.781*s,.814*s,.991*s,0xb6ced3,M.ceramic,16,8)
    orb(x,y+16.37*s,z+1.67*s,.187*s,.192*s,.11*s,0xdc441d,M.light)
    b.rotor(x,y+16.37*s,z+1*s,1.27,()=>{
      times(3,j=>{
        group(0,0,0,0,s,()=>{
          grid(8,19,(u,v)=>{
            const a=tau*u,k=.14+.68*sin(v*PI)**.716
            const c=v>.86?0xcf491f:0xe4f1f6
            return [[.23+9.93*v,k*.51*sin(a)+.49*sin(v*PI*1.27),.16*k*cos(a)+.361*v],c,M.rotor]
          },true)
        },0,tau*j/3)
      })
    },phase)
  }
  // Stepped headlands. The wet faces on each step have thin mossy
  // overhangs and distinct vertical cooling joints.
  const base=t=>[17.72+29.9*t-3.42*sin(t*4.17),1.14+3.31*t,3.11-84.7*t]
  const east=(t,l=0)=>{
    const [X,h,Z]=base(t)
    return [X+6.17*l+.67*sin(9.23*t+l*3.86),h+(.49+4.26*l)*(.19+.84*sin(PI*t)**.48)+1.46*sin(8.19*t+.44*l),Z]
  }
  for(let l=0;l<5;l++){
    cliff(t=>east(t,l),66,11+l*2,-.91,.34,slates,M.mortar,.67+l*.1)
    times(48,i=>{
      const [x,y,z]=east(i/48,l),r=range(1.81,3.17)
      boulder(x+.42,-2.27,z,range(1.61,2.47),y+2.41,r,slates,M.mortar,8,.91)
      if(l>0){
        boulder(x+.72,y-1.49,z,2.08,1.94,r*1.07,turf,M.leaf,8,.06)
        if(i%3===1)crown(x+.14,y-.077,z,2.36,.856,r*.77,turf,16)
        if(i%3===2)blades(x-.44,y+.07,z,1.47,.83,15,turf)
      }
    })
  }
  // The sea wall and its alternating slabs break the swell on the west bank.
  for(let j=0;j<44;j++){
    const f=j/44,z=2.53-72.51*f,x=-13.72-19.74*f
    const w=range(1.19,2.14),h=(1.69+4.23*sin(14.21*f)**2)*(.73+.26*sin(PI*f))
    boulder(x,-1.89,z,w,h+1.81,w*1.37,slates,M.mortar,8,-1.21)
    if(j%5===1)crown(x-.46,h-.36,z,1.61,1.19,1.47,turf,16)
    if(j%5===2)blades(x+.38,h-.19,z,1.3,.83,14,turf)
  }
  for(const [x,h,z,w] of [[-10.66,.84,.74,1.31],[-11.63,1.78,-1.28,1.97],[-10.84,.73,-2.71,1.31],
    [-13.38,3.21,-3.42,1.31],[-13.08,4.94,-2.71,1.33],[14.31,1.06,-6.07,1.34],[15.1,.72,-3.49,1.61]]){
    boulder(x,-1.16,z,w,h+1.22,w*1.31,slates,M.mortar,9,-.68)
    if(h>1.5)blades(x,h-.21,z,1.21,.62,14,turf)
  }
  for(const [x,y,z,s,phase] of [[48.96,17.56,-50.26,.929,.28],[64.3,21.29,-80.14,.779,.61],[71.47,21.63,-98,.655,.97]]){
    boulder(x+4.26,-3.94,z-4.3,12.89,y+4.63,13.23,slates,M.mortar,11,1.41)
    crown(x+1,y-.49,z,7.16,1.31,8.71,turf,31)
    windFarm(x,y,z,s,phase)
  }
  for(const [x,y,z,w,dx,dz] of [[27.89,7.62,-28.21,1.31,-2.73,3.41],[24.74,3.81,-19.26,.89,-3.71,4.76],
    [34.67,10.21,-46.17,1.57,-5.41,4.3],[-12.91,2.91,-4.11,.45,.62,1.36]]){
    boulder(x+.59,-.91,z-1.73,1.97,y+1.07,2.69,slates,M.mortar,10)
    if(x>0){
      crown(x+.61,y-.49,z-1.34,1.71,1.21,1.96,turf,21)
      for(const s of sides){
        const d=1.22*s*w
        boulder(x+d,-1.14,z-d,1.21,y+.861,1.49,slates,M.mortar,8,.14)
        blades(x+d,y-.44,z-d,1.53,.731,18,turf)
      }
    }
    waterfall(x,y,z,w,y,dx,dz)
  }
  for(let i=0;i<47;i++){
    const t=i/47,x=13.91+17.78*t,z=-2.7-31.73*t
    const h=.29+1.81*t+range(-.81,.94),w=range(.49,1.46)
    boulder(x,-1.66,z,w,h+1.61,w*1.63,slates,M.mortar,6,.74)
    if(i%3===1)froth(x-.91,.11,z+.84,2.86,1.06,2.49,135)
  }
  wash(t=>[11.63+19.81*t,-1.21-32.16*t],70,3.21,.41)
  for(let i=0;i<42;i++){
    const f=i/42,x=-11.13-3.71*f,z=.43-7.58*f
    const y=1.73+2.31*f+1.04*sin(f*11)+range(-.61,.84)
    group(x,-.51,z,range(-.37,.69),1,()=>{
      block(0,y*.5,0,range(.74,1.33),y,range(.96,1.63),pick(slates),M.mortar,range(.51,.86))
    },-.076,.22)
    if(i%5===1)crown(x,y-.83,z,.82,.54,.87,turf,13)
  }
  for(let j=0;j<5;j++){
    const f=j/5,x=-9.61-4.17*f,z=.53-7.64*f
    wash(t=>[x+.76+1.09*sin(t*PI*1.14),z+2.22-4.6*t],37,2.51,.44)
    froth(x+.61,.11,z,2.9,1.23,2.61,172)
  }
  for(let j=0;j<5;j++){
    const f=j/5,x=14.21+5.81*f,z=-3.82-6.11*f
    wash(t=>[x-.73-.69*sin(t*PI),z+2.22-4.16*t],37,2.51,.51)
    froth(x-.81,.11,z,3.16,1.59,2.71,229)
  }
  for(const s of sides){
    const trace=t=>s<0?[-10.41-21.61*t,1.87-74.11*t]:[14.14+29.69*t-3.56*sin(4.17*t),3.11-84.7*t]
    wash(trace,191,3.77,.86)
    times(28,j=>{
      const [x,z]=trace((j+.39)/28)
      froth(x,.11,z,3.33,range(.94,3.11),4.31,182)
    })
    // Four submerged ledges in the fjord lie beyond the span. Their
    // elevation and distance change independently between the two banks.
    for(let l=0;l<4;l++){
      const z=-134-l*19.01,x0=(34-l*4.9)*s
      for(let i=0;i<21;i++){
        const t=i/21,x=x0+t*76*s,h=(8.91+36.7*t+5.41*sin(12*t+l))*(1-.216*l)
        boulder(x,-2.6,z+range(-3.96,3.71),range(3.12,7.22),h+2.15,range(3.23,6.46),slates,M.mortar,8,s*1.92)
      }
    }
    b.vent(s*37.1,2.04,-112.61,49,14.11,21,7.41,'fog',50)
  }
}
