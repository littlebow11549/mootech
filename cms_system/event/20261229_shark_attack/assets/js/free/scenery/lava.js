import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'
import {caldera} from './caldera.js?v=sr34'
import {observatory} from './station.js?v=sr34'

export function emberBay(tools){
  const b=observatory(tools)
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const dark=[0x222137,0x493743,0x342535,0x392f30,0x372737]
  const weathered=[0x484048,0x504758,0x383845,0x56404a,0x393449]
  const green=[0x164420,0x367111,0x598414,0x799616]
  const hibiscus=[0x9b0617,0xff101f,0xff2313,0xff1e3a]
  const wood=0x96532d
  caldera(b)
  const arch=(u,v,d=0)=>{
    const a=u*PI,t=cos(a),height=max(0,sin(a))
    const R=7.76+v*(4.88+1.21*t)
    const x=-26.81+R*t-.61*height+1.66*d
    const y=-1.41+(10.84+5.96*v)*height**.801-1.13*t
    const z=-46.23-11.64*d+1.33*sin(t*3.72)+1.1*t
    return [x,y,z]
  }
  for(const D of [1,0])grid(67,11,(u,v,i,j)=>{
    const [x,y,z]=arch(u,v,D)
    const k=sin(34*u+3*v)+.38*cos(129*u-6.71*v)
    return [[x+.24*k,y+.28*cos(134*u+j*.51),z+.31*k],weathered[(i/5|0)%4],M.black,.68+.37*v+.189*k]
  })
  for(const v of [0,1])grid(72,12,(u,d,i,j)=>{
    const [x,y,z]=arch(u,v,d)
    return [[x+.34*sin(4.61*d+i*.63),y+.32*cos(u*91-1.46*d),z],dark[(i/6|0)%5],M.black,v===0?.58+.25*cos(8.4*u+6*d):1.18]
  })
  for(let j=0;j<3;j++)times(17,i=>{
    const a=(i+.43*(j%2))/16,t=PI*a,R=1.18+.54*abs(sin(t))
    const [x,y,z]=arch(a,.19+j*.33,-.004)
    group(x,y,z,0,1,()=>{
      block(0,0,0,R,2.16,2.14,pick(weathered),M.black,range(.67,1.33))
      boulder(.14,-.96,.63,.86,1.83,.67,weathered,M.black,7,.24)
    },.084,t-PI*.5)
  })
  // Pier abutment and broken scree at the two water lines.
  for(const side of sides)times(18,i=>{
    const x=-25.38+side*range(9.78,12.6),z=range(-57.61,-42.88),h=range(.72,4.62)
    boulder(x,-1.94,z,range(.71,2.73),h+1.46,2.92,dark,M.black,7,.72)
  })
  boulder(-34.92,-2.47,-53.35,4.13,16.82,7.69,weathered,M.black,10,-2.69)
  boulder(-39.83,-2.63,-49.6,8.63,18.11,11.57,dark,M.black,11)
  b.station(-32.32,15.99,-46.33,.117,1.32)
  // The station access road drops away towards the beach.
  for(let j=0;j<12;j++){
    const f=j/11,x=-41.07+21.47*f,z=-40+32.73*f,h=14.61-9.43*f
    post(x,h-3,z,.29,4.61,wood,M.wood,9,.24)
    for(const yy of [h+.71,h+.94,h+1.11])loop(x,yy,z,.3,.058,0xffbe78,M.rope,14)
    if(j)hawser([x-1.95,h+1.83,z-2.97],[x,h+.96,z],.134,.49,9)
    boulder(x,-2.36,z,4.89,h+2.11,5.18,dark,M.black,9,-1.21)
    crown(x+.41,h-.91,z+.96,3.94,1.61,3.92,green,19)
    if(j%3===1)blades(x+1.43,h-.33,z+1.22,3.17,2.71,16)
  }
  for(const [u,h] of [[.367,4.56],[.322,3.41],[.62,5.24],[.672,4.88],[.741,3.86]]){
    const [x,y,z]=arch(u,1,-.12)
    crown(x,y-.34,z,1.84,1.53,1.34,green)
    for(let j=0;j<4;j++){
      const X=x+range(-1.56,1.51),H=h*range(.571,1.09)
      tube(t=>[X+.16*sin(t*5.36),y-H*t,z+.69+.16*cos(5.7*t),.079-.043*t],9,5,0x354513,M.leaf)
      for(let l=0;l<13;l++){
        const t=l/13,s=l%2?1:-1
        const X1=X+.16*sin(t*5.36),Y=y-H*t
        grid(3,4,(v,u)=>[[X1+s*(.533*u+.22*sin(u*PI)*(v-.5)),Y-.72*u,
          z+.67+.24*u+.51*(v-.5)*sin(PI*u)],green[l%4],M.leaf])
      }
    }
  }
  wash(t=>[-22+11.3*t,-39.66+2.43*cos(t*4.67)],44,3.67,.44)
  // A protected patch of warm sand inside the arch and a palm headland
  // behind it. Leave a real sightline beneath the load bearing structure.
  grid(57,23,(u,v)=>{
    const x=-8.74-17.37*v-3.01*sin(u*2.8)+.79*sin(19.3*u)
    const z=-.61-66.34*u
    const y=-1.27+3.68*v+.37*cos(5*u+1.7*v)+.22*sin(16.4*u)
    return [[x,y,z],0xdfb477,M.sand,.83+.13*sin(5.27*v+u*3)]
  })
  for(const [x,z,h] of [[-30.53,-65,5.31],[-37.22,-74,5.27],[-33.61,-69,6.71],[-24.31,-61,4.24],
    [-21.61,-61.87,4.33],[-18.7,-62,3.42],[-29.4,-73.7,4.21]]){
    boulder(x,-1.73,z,3.93,3.02,4.11,dark,M.black,8)
    palm(x,.84,z,h,range(-1.93,2.36),.61,11,12)
    blades(x,1.07,z+1,2.91,1.53,16)
  }
  for(let j=0;j<13;j++){
    const x=range(-25.1,-18.94),z=range(-32.6,-16.23)
    boulder(x,.13,z,range(.36,1.33),range(.31,1.12),.91,weathered,M.black,8)
  }
  wash(t=>[-13.9-2.1*sin(3.17*t),-4-39*t],92,3.37,.19)
  for(let j=0;j<48;j++){
    const t=j/48,x=-14.73-17.01*t,z=4.46-26.62*t,h=.53+9.31*t+range(-.31,1.12)
    boulder(x,-1.52,z,range(1,2.37),h+1.48,range(1.3,3.33),dark,M.black,9,-.43)
    if(j%4===1)crown(x-.44,h-.39,z,2.23,.91,1.92,green,17)
  }
  for(const [x,z,h,w] of [[-7.61,6.14,1.32,1.66],[-8.79,4.16,1.79,1.94],[-8.93,2.26,2.54,1.73],
    [-9.06,.16,2.37,1.81],[-10.11,-1.54,3.41,2.16],[-10.27,-3.72,3.71,2.84],[-12.11,-5.79,4.29,3.21],
    [-7.76,4.66,.61,1.28],[-7.41,1.67,.46,.97],[-11.64,-9,2.41,1.72]]){
    boulder(x-.91,-1.32,z,w,h+.68,w*1.04,pick(weathered),M.black,10,-.37)
    if(h>2.2){
      blades(x-.97,h-.77,z,1.28,1.09,24,green)
      if(h>2.45)blooms(x-1.06,h-.66,z+.41,.69,hibiscus,11)
    }
  }
  for(const [x,y,z,h,l] of [[-16.43,3.19,-2.9,9.91,2.91],[-23.91,4.81,-9.93,8.42,2.7],[-12.71,2.83,-1.87,1.46,.23],
    [-23.14,6.37,-10.72,8.4,2.1],[-19.67,4.51,-7.77,3.56,1.92],[-26.7,9.93,-19.61,8.71,-1.13],
    [-20.51,12.1,-48.32,3.96,2.33]])palm(x,y,z,h,l,.117,15,22)
  for(let j=0;j<9;j++){
    const x=-8.16-.76*j,z=3.66-1.31*j
    froth(x,.03,z,2.03,range(.49,1.09),2.9,117)
  }
  wash(t=>[-6.37-5.7*t,7.14-19.2*t],74,2.56,.36)
  // Multiple isolated stacks behind the village carry the horizon to port.
  times(35,j=>{
    const x=-15.64-1.43*j,z=-129+range(-9.33,9.56)
    const h=3.16+13.71*sin(j*PI/34)**1.26+range(-1,1.93)
    boulder(x,-2.17,z,range(2.66,6.11),h+2,6.3,weathered,M.black,9,-1.4)
    if(j%2)crown(x+.47,h-.41,z,3.81,1.24,4.51,green,9)
  })
}
