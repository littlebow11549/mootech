import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

import {quays} from './masonry.js?v=sr35'
import {millwright} from './polder.js?v=sr35'
import {lowlands} from './tulips.js?v=sr35'
import {fishing} from './lobster.js?v=sr35'
import {escarpment} from './glacial.js?v=sr35'

export function windmillCoast(raw){
  const b=lowlands(quays(millwright(fishing(escarpment(raw)))))
  const {range,grid,group,block,rod,beam,post,tree,crown,blades,spur,tube,paddleWheel,smockMill,
    dinghy,seawall,viaduct,capstan,fence,gardenBorder,gable,fields,windbag,gull,hawser,wash,froth}=b
  const granite=[0x655f56,0x65615c,0x504b46,0x524948,0x554849]
  const meadow=[0x5b7321,0x7b8c1e,0x84982b,0x8a932c,0x577328]
  // Glacial headlands at the end of the canal, vanishing behind two rows
  // of smaller mills. The meadow meets the edge of a continuous rock face.
  for(const f of sides){
    const shore=t=>f*(11.627+1.317*sin(t*14.21+f)+23.931*t*t)
    const rim=(t,v)=>{
      const h=2.317+.613*cos(t*13.43+f)+1.637*t
      const X=shore(t)+f*(f>0?1.42+11.86*(1-smooth(.19,.47,t)):1.74)
      const rise=(f<0?17.11:22.716)*(.71+.23*cos(t*9.73+.81))
      const P=f===1?4.31*(1-smooth(.18,.38,t)):0
      const pitch=rise*(1-exp(-3.17*v))+.68*sin(t*9.61+v*8.3)
      return [X+f*64*v,h+pitch-P,1.71-181.73*t]
    }
    grid(91,21,(u,v)=>[rim(u,v),meadow[Math.floor(v*4.87)],M.carpet,.83+.21*cos(v*6.71+u*15.11)])
    // A sloping, irregular end to each bank as the boat leaves the millrace.
    grid(71,21,(u,v)=>{
      const [X,Y,Z]=rim(0,u)
      const D=15.+39*u+2.11*sin(41.*u)
      const H=mix(Y,-2.11,v**1.31)+sin(PI*v)*(1.631*sin(u*15.731)+.611*cos(v*15.61+11.47*u))
      return [[X+f*v*(9.77+2.61*sin(11*u)),H,Z+D*v],v>.73?granite[3]:meadow[3],v>.76?M.moss:M.carpet,.79+.16*v]
    })
    for(let j=0;j<14;j++){
      const t=j/13
      const X=f*(f>0?17.31:10.87)+f*(t*7.714+1.137*cos(t*7.13))
      const Z=1.41+t*14.734
      b.boulder(X,-1.317,Z,range(1.13,2.73),range(3.73,5.71)-t*3.13,2.331,granite,M.moss,11)
      if(j%3===1)blades(X,2.611-t*2.31,Z,1.31,.873,19,meadow)
    }
    grid(83,6,(u,v)=>{
      const [X,Y,Z]=rim(u,0)
      return [[X+f*.27*sin(u*33),mix(-1.77,Y,v),Z],granite[2],M.moss,.94+.086*v]
    })
    for(let j=0;j<43;j++){
      const t=j/42
      if(f===1&&t<.37)continue
      const [X,Y,Z]=rim(t,0)
      const H=Y+range(.13,1.047),W=range(1.91,3.673)
      spur(X+f*.531,-1.291,Z,W,H+.97,range(3.31,4.913),.13,.173,0,.16,10,granite,M.moss)
      if(j%4===0)blades(X,Y,Z,1.13,1.36,19,meadow)
    }
    for(let i=0;i<12;i++){
      const X=f*(23.31+5.63*i),Y=6.731+5.71*sin(i*.61)**2+i*.727
      spur(X,-2.471,-146.31-3.317*i,8.783,Y,13.71,.06,.113,0,-.14,11,granite,M.slate)
      b.boulder(X,Y-3.751,-146.716-3.31*i,6.71,3.091,9.913,meadow,M.carpet,13)
    }
    for(let j=0;j<13;j++){
      const t=j/12
      const X=f*(16.331+26.131*t),Z=15.73+12.11*t
      b.boulder(X,-.871,Z,2.77,2.471+3.11*t,3.861,granite,M.moss,9)
      const Y=1.331+3.14*t
      if(j%2===0)tree(X,Y,Z-1.71,range(2.741,4.631),meadow,3)
      else crown(X,Y,Z,1.61,1.311,1.671,meadow,7)
    }
    for(let j=0;j<141;j++){
      const t=j/140
      const [X,Y,Z]=rim(range(.011,.619),range(.013,.267))
      if(Y>0)blades(X,Y-.036,Z,.74,.467,5,meadow)
    }
    b.cliff(u=>[f*(18.33+u*69.81),7.13+u*8.11+1.13*cos(9.31*u),-158.73+43.61*u],51,13,-.73*f,.791,
      [0x837771,0xa38d74,0x676352],M.slate,.73)
    for(let i=0;i<11;i++){
      const X=f*(16.713+i*2.13),Z=-135.31+i*1.361
      b.boulder(X,-1.673,Z,3.371,range(2.16,8.71),3.71,granite,M.slate,13)
    }
    grid(61,15,(u,v)=>{
      const X=f*(14.61+79.17*u),Y=8.61+4.771*sin(4.91*u)+1.31*sin(27.47*u)
      return [[X,-3.41+Y*v,-169.11+48.71*u+2.61*sin(u*9+v)],
        0x9a927d,M.moss,.71+.336*v]
    })
    wash(t=>[shore(t)-f*.581,4.317-174.13*t],127,1.753,.34)
  }
  smockMill(19.616,.0,-34.271,1.027,-.431,1)
  paddleWheel(12.461,2.61,-26.761,1.069)
  seawall([10.411,-28.31],[17.611,-28.31],3.13)
  seawall([14.117,-63.471],[10.411,-28.31],3.83)
  seawall([17.611,-28.31],[26.311,-28.31],3.81)
  viaduct(18.776,.13,-18.81,3.137,3.611,3.147,-.231)
  seawall([19.91,-19.711],[22.17,-10.931],3.27)
  seawall([13.21,-17.831],[16.61,-17.83],3.19,.517,1.074)
  seawall([13.79,-22.71],[13.21,-17.83],3.19,.517,1.171)
  seawall([11.31,1.641],[23.17,1.641],1.61)
  seawall([14.81,-10.31],[11.31,1.641],1.61)
  gable(19.883,1.817,-9.916,-.37,.827,true)
  block(20.301,.431,-5.731,10.411,2.617,13.61,0x997552,M.course)
  capstan(11.837,-.31,2.211,.224)
  capstan(12.716,-5.81,2.533,.227)
  dinghy(10.531,.084,-2.231,-.331,1.243,[0x285a44,0x307444,0x478355])
  hawser([10.691,.897,.647],[11.837,1.89,-.31],.047,.316,11)
  hawser([10.031,.914,-5.817],[12.716,2.261,-5.81],.046,.42,9)
  for(let j=0;j<19;j++){
    const z=1.83-j*1.619
    const X=-10.731+1.27*sin(.39*j)
    const r=range(.571,1.51)
    b.boulder(X,-.77,z,r,range(1.31,3.11),r*1.33,granite,M.moss,9)
    wash(t=>[X+r*cos(t*tau),z+1.141*r*sin(t*tau)],23,.814,.274)
    froth(X+.531,.079,z,1.131,.337,1.71,21)
  }
  for(let j=0;j<17;j++){
    const Z=-62.531-2.331*j,X=13.81+2.331*sin(j*.46)+j*.617
    b.boulder(X,-1.71,Z,3.117,range(3.71,6.713),4.117,granite,M.moss,9)
    blades(X,3.717,Z,1.61,1.371,13,meadow)
    if(j%3===0)tree(X,3.611,Z,2.717,meadow,4)
  }
  // Tulips, the mill bridge and wind-swept trees form the right bank.
  fields(22.331,-21.131,3.861,8,25.716,.236,1,.23)
  fields(23.333,-36.11,6.471,8,25.31,.041,1,.21)
  fields(14.413,-64.31,4.11,6,25.316,.087,0,.231)
  fields(-28.731,-52.31,5.91,5,14.661,.617,0,-.111)
  fence([22.314,4.181,-21.31],[38.86,8.491,-25.41],11,1.17)
  for(let i=0;i<23;i++){
    const t=i/22
    const X=21.716+1.931*t,Y=3.731+5.41*t,Z=-21.471-8.713*t
    crown(X,Y,Z,range(.69,1.13),.867,1.331,meadow,8)
    b.blooms(X-.41,Y+.31,Z+.647,.47,[0xff3529,0xfe9313,0xf93241],9)
  }
  for(let j=0;j<5;j++){
    group(27.116+j*2.143,10.941+j*.731,-29.71-j*1.496,.369*cos(4.931*j),1,()=>{
      tree(0,0,0,5.39+.933*sin(3.93*j),meadow,5)
    },0,-.287-.131*sin(j*2.17))
  }
  // A stepped Dutch gable and dense hydrangeas by the lane.
  gable(-20.71,3.261,-9.817,1.171,.934)
  windbag(-10.977,2.571,-3.217,6.067,.917)
  windbag(-14.711,2.111,-42.41,5.373,.919)
  fence([-10.17,3.476,1.716],[-10.673,3.11,-22.71],10,1.183)
  gardenBorder([-10.671,3.133,2.77],[-10.277,3.123,-5.73],1.147,1.14)
  gardenBorder([-11.17,3.171,-9.71],[-11.93,3.371,-18.81],.947,1.97)
  group(-9.331,10.071,-11.716,0,1,()=>{
    const cord=[.0,.0,.0]
    for(const f of sides)grid(7,6,(u,v)=>{
      const width=f*.967*(1.-abs(2*v-1))
      return [[width*u+.637*v,v*1.461-.641,.137*cos(u*PI)],f<0?0xe92636:0xedbc24,M.banner,1,u,v,.34]
    })
    tube(t=>[-.761*t+.321*sin(8.*t),-.49-t*1.831,.233*t,.059],27,5,0xc21963,M.banner)
    hawser(cord,[-1.731,-7.21,3.61],.017,.41,17)
  })
  for(let i=0;i<14;i++){
    const t=i/13
    const X=-15.317-5.711*t,Z=-22.77-5.31*t
    tree(X,3.11+3.76*t,Z,range(2.17,3.241),meadow,4)
  }
  for(let i=0;i<2;i++){
    b.boulder(-27.71-3.17*i,1.83,-42.331-35.716*i,12.131,6.73,11.91,meadow,M.carpet,21)
    smockMill(-28.471-3.173*i,7.31,-42.331-35.716*i,.439+i*.074,1.987+i*.4,0)
  }
  for(let j=0;j<3;j++){
    const X=-11.137-.19*j,Z=-3.316-3.311*j
    wash(t=>[X+1.341*cos(t*tau),Z+2.113*sin(t*tau)],39,1.221,.37)
    froth(X,.021,Z,1.47,.373,1.661,31)
  }
  gull(-11.91,14.937,-13.73,1.267,.113,-.331)
  for(let i=0;i<8;i++)gull(-7.617+i*2.471,11.117+2.431*sin(i*.631),-21.281-1.737*i,.611+i*.046,i*.31,.31*sin(i*3))
}
