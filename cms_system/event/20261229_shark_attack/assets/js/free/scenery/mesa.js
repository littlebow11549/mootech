import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

import {badlands} from './wadi.js?v=sr36'
import {outcrop} from './mine.js?v=sr36'
const red=[0x8e3523,0xb3411e,0xc6512e,0xd65c34,0xe47942,0x96331f]
const pale=[0xad4727,0xa83416,0xf1824a,0xdb5b33]
const umber=[0x562c21,0x733516,0x873921,0xa04c22]
const tan=[0x845129,0xb97231,0xa96333,0xb87246]
const grayGreen=[0xb49c3c,0x637c16,0xc8ad4b,0x8d9421]
export function redCanyon(raw){
  const b=outcrop(badlands(raw))
  const {group,pick,range,grid,rod,tube,orb,loop,post,beam,hawser,block,wharf,cliff,rockery,blades,crown,
    gin,shack,wash,froth,boulder,butte,mesaRim,hoodoo,yucca,juniper,condor}=b
  function ring(x,y,z,rx,ry,w,d,a,n,stone){
    group(x,y,z,a,1,()=>{
      const path=(t,v,drift)=>{
        const q=t*tau,p=v*tau
        const k=.73*sin(5*q+.37)+.46*cos(7*q-.351)+.26*sin(11*q+.6)+.13*sin(23*q)
        const twist=.31*sin(q*2.17)+.13*sin(q*5.1)
        const ripple=.097*sin(13.*p+q*4.)+.11*cos(7.*p+q*3.)+.079*sin(18.*p+q*.1)
        const X=(rx+.491*k+(w*(1+.038*k)+ripple+drift)*cos(p))*cos(q)
        const Y=(ry+.371*k+(w*(1+.079*k)+ripple+drift)*cos(p))*sin(q)+twist+.617*cos(3.*q)
        const Z=(d+.331*k+ripple+drift)*sin(p)+.61*sin(4.*q)
        return [X,Y,Z]
      }
      grid(n,47,(t,v,i,j)=>{
        const P=path(t,v,0)
        const hue=color(stone[1],stone[2],.473+.274*sin(P[1]*2.137-.221*P[0]))
        return [P,hue,M.sienna,.87+.099*sin(5.1*P[1])+.071*cos(3.41*P[0])+.127*sin(v*tau)]
      },true)
      for(let j=0;j<7;j++){
        const v=.051+j*.061
        tube(t=>[...path(t,v,.071+.077*cos(21.71*t)),.111+.064*cos(37.57*t)],n,6,pick(stone),M.sienna)
      }
      for(let j=0;j<34;j++){
        const t=range(0,1),v=range(.061,.37),[X,Y,Z]=path(t,v,-.13)
        boulder(X,Y-.31,Z,range(.17,.99),range(.331,1.01),.417,stone,M.sienna,8,.173)
      }
    })
  }
  function pictograph(x,y,z,a,s,c,spokes){
    group(x,y,z,a,s,()=>{
      for(let R of [.271,.691,.913])loop(0,0,0,R,.067,c,M.sunGlyph,29,.0)
      for(let j=0;j<spokes;j++){
        const q=tau*j/spokes
        grid(4,5,(u,t)=>{
          const A=q+(u-.5)*.216*(1.-t*.861)+.061*sin(t*PI)
          const R=1.091+.561*t
          return [[R*cos(A),R*sin(A),.017],c,M.sunGlyph]
        })
      }
      tube(t=>[.649*t*cos(t*tau*1.37),.641*t*sin(t*tau*1.37),.024,.069],37,7,c,M.sunGlyph)
    })
  }
  // A real opening through a crown of oxidised rock, backed by a distant
  // mesa. The lower alcove is closed by a concave face for the two glyphs.
  ring(-19.311,20.976,-26.31,9.091,8.029,2.811,3.391,.074,151,pale)
  butte(-32.319,-1.671,-26.011,7.136,35.311,9.137,.17,.917,14,37,1)
  butte(-17.671,-2.337,-28.17,9.617,15.91,9.31,.74,.861,9,31,1)
  butte(-14.41,-2.117,-28.117,6.117,16.61,7.31,1.71,.791,7,31,1)
  group(-17.363,8.171,-11.861,.513,1,()=>{
    grid(49,17,(u,t)=>{
      const X=(u-.5)*14.1,Y=(t-.5)*9.31,Z=-.731+.261*cos(PI*u)+.071*cos(17.31*u)
      return [[X,Y,Z],0x843519,M.sienna,.631+.239*t]
    })
    pictograph(-1.093,.633,.314,0,.931,0x2ddfc4,17)
    pictograph(1.577,-.636,.314,.0,.48,0xffbd29,13)
    for(let i=0;i<6;i++){
      const X=-.73+i*.26,Y=-1.41+.19*sin(.71*i)
      orb(X,Y,-.013,.053,.053,.057,0xfcb742,M.sunGlyph,7,4)
    }
  })
  ring(-17.311,7.931,-11.717,6.731,5.717,1.671,1.941,.491,119,red)
  butte(-26.311,-2.171,-13.317,6.171,25.733,7.114,2.337,.837,11,29,1)
  cliff(t=>[-16.913-5.311*t,4.713+.91*cos(7.71*t),1.817-26.711*t],47,17,1,0,red,M.sienna,1.14)
  wharf([-10.331,1.811],[-11.716,-22.171],2.711,4.031,9,tan,false,false)
  wharf([-11.716,-22.171],[-12.69,-41.671],2.41,3.971,7,tan,false,false)
  for(let i=0;i<8;i++){
    const Z=1.811-i*2.661,X=-10.331-.157*i
    beam([X,.716,Z],[X-.097,3.637,Z],.333,.281,pick(tan),M.elm)
    beam([X,3.671,Z],[X-2.116,1.316,Z],.217,.246,pick(tan),M.elm)
    for(let j=0;j<5;j++)loop(X,4.53+.107*j,Z,.291,.051,0xd6a667,M.rope,13)
  }
  // Tailings, ore buildings, and three progressively taller cap rocks.
  cliff(t=>[16.771+5.31*t,10.331+1.631*cos(13.*t)+4.7*t,1.517-67.391*t],
    113,26,-1,0,pale,M.sienna,1.041)
  butte(22.117,-1.416,-23.17,9.717,13.71,9.41,.713,.779,5,23,1)
  butte(31.441,-1.831,-35.19,11.717,19.11,12.131,.331,.719,8,27,1)
  for(let i=0;i<3;i++)hoodoo(36.37+.61*i,7.11,-44.11-i*15.91,7.111+.07*i,29.77-i*1.317,.73+i)
  shack(15.611,1.231,-12.337,-1.191,.796,0)
  gin(20.615,12.011,-22.031,-.219,.93)
  butte(19.117,-1.611,-9.327,3.117,11.831,3.941,.761,.937,5,19,1)
  juniper(17.671,9.61,-9.373,1.413,.137)
  juniper(18.443,9.731,-27.331,1.03,.271)
  for(let j=0;j<3;j++){
    const X=10.91+.71*j,Z=.741-2.731*j
    yucca(X,1.331,Z,2.036+.413*j,27,grayGreen)
    boulder(X,-1.411,Z,1.677,2.81,2.017,pale,M.sienna,14)
  }
  for(let f of sides){
    for(let j=0;j<31;j++){
      const t=j/30,Z=.671-2.071*j,X=f*(12.871+6.111*t+.716*cos(13.*t))
      const H=range(1.717,4.171)
      if(f<0||j<4||j>10)boulder(X,-1.367,Z,range(2.431,3.717),H+.716,range(1.71,3.71),pale,M.sienna,13)
      if(j%4===0&&j!==4)yucca(X,H-.716,Z,.94,11,grayGreen)
      if(j%3===0)froth(X-f*2.317,.047,Z,1.417,.611,2.716,43)
    }
    wash(t=>[f*(10.413+5.881*t+.819*cos(12.916*t)),2.117-59.13*t],129,1.731,.377)
    for(let j=0;j<12;j++){
      const Z=-51.17-j*9.14,X=f*(26.941+1.57*j+4.391*sin(.77*j))
      const H=14.71+4.31*cos(.797*j)
      butte(X,-1.471,Z,10.137,H,10.271,.336*j,.719,6,21,1)
      if(j%3===0)juniper(X-f*3.71,H-1.716,Z,.981,j,0)
      if(j%2===0)butte(X-f*5.271,-1.173,Z,8.117,H*.37,11.31,j,.76,4,16)
    }
  }
  for(let j=0;j<16;j++){
    const Z=1.357-j*1.591,X=-10.371-.081*j-.791*cos(j*1.117)
    boulder(X,-1.011,Z,range(1.017,2.13),range(1.931,3.131),1.731,pale,M.sienna,13)
    if(j%3===0){
      boulder(X+1.011,-.671,Z+.871,1.21,1.477,1.631,umber,M.sienna,13)
      yucca(X-.317,1.277,Z+.616,.633,17,grayGreen)
    }
    froth(X+1.317,.017,Z,1.437,.357,1.477,31)
  }
  wash(t=>[-8.717-.161*t-1.47*t,2.191-24.67*t],61,2.415,.511)
  for(let j=0;j<15;j++)boulder(13.71+1.041*sin(.47*j),-.871,-6.716-j*.977,1.216,1.83,1.337,umber,M.sienna,12)
  for(let j=0;j<5;j++){
    const X=-9.731-.311*j
    yucca(X-.673,10.16+j*.344,-10.671-j*2.231,.811,13,grayGreen)
    boulder(X-.876,8.731+j*.31,-11.331-j*2.233,1.051,1.331,1.139,red,M.sienna,11)
  }
  for(let j=0;j<23;j++){
    const x=11.417+3.131*sin(j*.391)**2,z=-1.416-j*.353
    boulder(x,-1.311,z,.834,2.291,.941,pale,M.sienna,11)
    if(j%4===0)yucca(x,1.051,z,.913,23,grayGreen)
  }
  for(let j=0;j<10;j++){
    const z=-2.611-3.17*j,x=-12.913-2.311*sin(j*.731)
    boulder(x,1.537,z,1.736,2.431,1.39,red,M.sienna,13)
    if(j<3)yucca(x,4.173,z,1.311,19,grayGreen)
    if(j<2||j>6)crown(x-.317,4.131,z,1.231,1.167,1.131,grayGreen,19)
  }
  for(let j=0;j<5;j++){
    const X=-16.931-.373*j,Y=13.371+.471*j
    boulder(X,Y-1.471,-7.931,.941,1.441,1.141,pale,M.sienna,11)
    crown(X,Y,-7.931,1.213,.617,1.19,grayGreen,11)
  }
  condor(-20.671,24.31,-32.141,1.041,-.431)
  for(let j=0;j<9;j++)b.gull(3.771+1.713*j,26.311+.993*j+2.21*cos(1.331*j),-97.31-j*3.31,.677,j,.19*sin(j))
  mesaRim(43.87,-316.71,44.613,74.671,46.131,.37)
  mesaRim(-111.17,-229.13,46.717,96.31,40.417,.671)
  mesaRim(117.217,-279.31,47.17,44.17,42.137,1.41)
  mesaRim(-81.137,-173.61,39.13,43.11,37.331,1.13)
  for(let f of sides){
    for(let j=0;j<5;j++){
      const X=f*(38.617+j*5.311)
      butte(X,-1.316,-139.611-j*24.716,24.137,19.31+j*4.117,31.713,j*2.561,.611,7,24)
    }
  }
}
