import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'

export function caldera(b){
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {smoke,embers,halo}=b
  const basalt=[0x222139,0x2d2330,0x2f2532,0x28243a,0x332630]
  const centre=[80.47,46.61,-126.7]
  const [cx,H,cz]=centre
  // Angular ridges, rain gullies and cooling shelves radiate away from a
  // breached rim. Lava courses sample the same continuous height field.
  function channel(t){
    return 2.286+.044*sin(12.17*t-.47)+.019*sin(26.8*t+.69)+.007*sin(74.23*t)+.11*exp(-15*t)
  }
  function land(a,t,lift=0){
    const erupt=cos(a)*.47+sin(a)*.21
    const ridge=sin(a*17+.87*sin(t*6.9))+.51*cos(a*32+3.5*t)+.44*sin(a*62+t*7.91)
    const gully=pow(.5+.5*cos(a*23-t*2.61-.325*sin(13*a)),2)
    const crown=(1+.52*cos(a*5)+.5*cos(18*a)+.34*cos(29*a)+.21*sin(65*a))
    const R=12.47+67.1*t+(.86*sin(t*29+3*a)+1.58*ridge)*(.21+.97*t)+.84*crown*(1-t)
    const r0=R*(1+.07*erupt)
    const shift=1.91*sin(a*4.1+t*2.69)*t
    const valley=exp(-(((a-channel(t))*(13+27*t))**2))
    const rough=(1.16*ridge-1.52*gully+.32*sin(t*43+3*a)+.21*cos(91*t+47*a))*(.81+.49*t)
    let y=H*(1-pow(t,.723))+.63*sin(4.53*a+9*t)+rough*(1-.62*valley)+.37*sin(142*a+12*t)+.26*cos(127*t-11*a)
    y+=crown*2.21*exp(-t*11.3)-1.37*valley*(1-t)
    y-=smooth(.9,1,t)*7.17
    y+=lift
    return [cx+cos(a)*r0+shift,y,cz+sin(a)*r0*.871+1.94*t*sin(a*7.1)]
  }
  const volcano=([x,y,z],a,t)=>{
    const scorch=.25+.64*exp(-33*abs(a-channel(t)))+.51*exp(-24*t)
    const rock=color(basalt[0],basalt[4],.41+.37*cos(15*a+6*t))
    return [[x,y,z],rock,M.black,.83+.16*sin(87*a+3.6*t)+.13*sin(142*a-13*t),a,t,scorch]
  }
  grid(274,97,(u,v)=>volcano(land(u*tau,v),u*tau,v),true)
  grid(138,16,(u,v)=>{
    const a=tau*u,[X,Y,Z]=land(a,0)
    return [[mix(X,cx,.73*v),mix(Y,H-7.31,v),mix(Z,cz,.73*v)],color(0x55212a,0xff3106,v),M.black,.93,v,a,v*9]
  },true)
  lathe(cx,H-3.9,cz,[[0,0],[11.9,0],[11.6,1.38],[0,1.71]],0xff4c09,M.lava,67)
  // Polygonal pinnacles surround the caldera; leave an opening towards
  // the foremost stream so the hot interior remains visible from below.
  times(126,j=>{
    const a=j*tau/126
    if(a>1.19&&a<2.11||abs(a-channel(0))<.18)return
    const [X,Y,Z]=land(a,.024)
    boulder(X,Y-5.43,Z,range(1.02,2.63),range(5.31,8.46),range(1.16,2.6),basalt,M.black,7,1.44*cos(a))
  })
  // Secondary channels split and meet the main stream at cooling shelves.
  function course(start,end,width,heading,seed){
    const path=t=>heading(mix(start,end,t))
    grid(12,173,(u,v)=>{
      const t=mix(start,end,v),angle=path(v)
      const w=width*(.67+.36*cos(11*t+seed)+.48*t+.13*sin(t*61))
      const a=angle+(u-.5)*w/(12+73*t)
      const P=land(a,t,1.48+.36*sin(u*PI)+.17*sin(v*49))
      return [P,0xff5a04,M.lava,1,u,v+seed,1]
    })
    for(const sign of sides){
      const trace=t=>{
        const l=mix(start,end,t)
        const a=path(t)+sign*(.016+.031*sin(5.37*t+sign)+.012*cos(34.6*t+seed))
        return [...land(a,l,1.13),width*(.037+.024*cos(38*t+seed))]
      }
      tube(trace,129,5,0xff3609,M.lava)
    }
  }
  course(.001,.998,2.17,channel,0)
  course(.104,.997,1.54,t=>channel(t)+.181*smooth(.1,.57,t)+.034*sin(27.3*t),1.68)
  course(.102,.584,.81,t=>channel(t)-.314*sin(5.61*(t-.11))+.048*cos(22.84*t),2.6)
  course(0,.469,.55,t=>1.65+.27*sin(6.6*t)+.034*cos(27*t),4.37)
  // Lobes of ash grow as the hot column rises and is pushed over by wind.
  // At the base, hot steam billows off the lava and drifts to leeward.
  b.vent(cx-1.06,H-3.24,cz-7.4,33.4,49.7,31.21,-40.1,'ash',91)
  b.vent(cx+7.7,H-2.6,cz-7.67,22.3,27.6,19.2,-12.1,'ash',47)
  b.vent(cx-29,H+3.3,cz-9.67,51.1,49.3,29.4,-54.6,'plume',60)
  for(const v of [.902,.955])for(const d of [0,.13]){
    const [x,h,z]=land(channel(v)+d,v)
    // Boiling water reaches a lower temperature than the glowing crater.
    b.vent(x,max(0,h-.46),z+2.11,v<.93?4.76:6.89,v<.93?9.3:11.2,6.42,3.97,'steam',26)
    wash(t=>[x+(t-.5)*11,z+3*sin(t*PI)],51,4.17,.61)
    froth(x,.21,z,10.73,3.19,7.44,163)
  }
  embers(cx-4.73,H-6.39,cz+6,36.2,32.51,21.2,343)
  embers(cx-16.42,H-15,cz+16,33,21,8,121)
  // Shoulder of the volcano, where older lava cooled into basalt columns.
  function stack(x,z,h,w,dye){
    const drift=range(-.067,.067),r=range(.88,1.09)*w,a=range(0,1.01)
    const bevel=[1,1,1,.869,.68,0],rise=[-2,.12,h-.44,h-.199,h,h]
    const top=Array.from({length:6},()=>range(-.21,.23))
    grid(6,5,(u,v,i,j)=>{
      const theta=u*tau+a,Y=rise[j]+top[i]*v
      return [[x+Y*drift+cos(theta)*r*bevel[j],Y,z+sin(theta)*r*bevel[j]],dye,M.black,[.42,.731,.86,1.5,1.31,1.39][j]]
    },true)
    for(let k=0;k<5;k++){
      const A=k*tau/6+a,B=A+tau/6
      const p=f=>[x+cos(A)*r+f*h*drift,f*h,z+sin(A)*r]
      const q=f=>[x+cos(B)*r+f*h*drift,f*h,z+sin(B)*r]
      quad(p(0),q(0),q(.95),p(.95),scale(dye,k%3===0?.88:1.16),M.black)
    }
  }
  for(let j=0;j<5;j++)times(36,i=>{
    const t=i/36
    const x=27.64+36.21*t+1.26*j,z=-56.23-2.14*j+6.76*sin(3.71*t)+range(-.53,.63)
    const H=1.41+t*7.59+1.11*j+range(-.37,2.56)+1.73*sin(11.73*t+1.13)+1.84*sin(34.72*t)
    stack(x,z,max(.44,H)*smooth(-.33,.81,t)+.93,range(.76,1.26),pick([0x413445,0x433a42,0x382d3e,0x6d4f47]))
  })
  for(let j=0;j<5;j++)times(14,i=>{
    const x=12.91+i*1.31+j*.81,z=-85.32-1.67*j+.31*i
    stack(x,z,1.17+1.14*j+range(-.41,.92)+.79*cos(i*.56),range(.92,1.31),pick(basalt))
  })
  wash(t=>[28.22+32.17*t,-53.51+7.61*sin(3.56*t)],123,4.41,.46)
  for(let j=0;j<11;j++){
    const x=27.36+3.29*j,z=-49.73+2.67*sin(j*PI*.17)
    boulder(x,-1.27,z+1.72,range(1.26,2.18),range(1.38,4.11),1.78,basalt,M.black,8)
    froth(x,.11,z+2.44,3.71,range(.94,2.7),3.08,172)
  }
  const verdant=[0x294823,0x326019,0x5e8b1a,0x668d19,0x43751a]
  times(51,i=>{
    const t=i/51,x=37.91+39.81*t,z=-73.44+5.16*sin(3.11*t)-range(0,6)
    const h=4.89+22.61*t+5.54*sin(3.54*t)+range(-1,2.9)
    boulder(x,-2,z,range(2.92,5.97),h+1.55,4.71,basalt,M.black,8)
    crown(x-.52,h-.5,z+1.1,3.21,1.36,3.21,verdant,19)
    if(i%5===3)palm(x,h-1.23,z,range(3.1,5.8),range(-1.72,1.74),.31,9,8)
    if(i%3===2)blades(x-1,h-.81,z+2.22,2.3,2,11,verdant)
  })
}
