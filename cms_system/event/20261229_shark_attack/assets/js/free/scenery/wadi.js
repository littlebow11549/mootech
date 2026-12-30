import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

import {niwaki} from './niwaki.js?v=sr36'
const tones=[0x8c3422,0x9b4127,0xb63e1e,0xe3713f,0xc44a2a,0xe58357,0xe9804f,0x9e4128]
const timber=[0x6f3d22,0x8b5d33,0xb07031,0x64452a]
const brush=[0x526325,0x6b681c,0xa19c3b,0xa39031,0x7b8724]
function signed(x,p){return Math.sign(x)*pow(abs(x),p)}
export function badlands(raw){
  const b=niwaki(raw)
  const {range,pick,group,grid,orb,limb,tube,rod,crown,blades,boulder,add,face}=b
  // Each shelf has an undercut, a worn face and a rolled shoulder.
  function butte(x,y,z,w,h,d,seed,taper=.72,layers=7,edges=27,detail=0){
    const axis=Array.from({length:edges},(_,i)=>{
      const a=i*tau/edges
      const fault=.51*sin(3*a+seed)+.27*cos(7*a+seed)+.33*sin(17*a)+range(-.33,.33)
      const skew=.094*cos(2*a+seed)+.019*sin(a*6.311)
      return [a,fault,skew,range(.013,.076)]
    })
    const radius=(a,layer,q)=>{
      const cut=.047*sin(23.11*layer+seed)+.013*sin(19.33*layer+a*3.0)
      return 1.+cut+.011*sin(7.*a+seed+layer*2.1)+q
    }
    const step=detail===1?5:3
    grid(edges,step*layers+2,(u,v,i,j)=>{
      const [a,cleft,shear,rough]=axis[i]
      const k=j%step,t=min(layers-1,Math.floor(j/step)),progress=t/layers
      const table=detail===1?[.0,.101,.349,.866,.977]:[.0,.361,.953]
      const r=detail===1?[-.041,.034,.011,.019,-.013]:[-.033,.027,.0]
      const cap=j-step*layers,f=cap>=0?1.:(t+table[k])/layers
      const curl=.053*sin(a*4.3+f*2.34+seed)+.076*sin(a*3.-f*6.111)
      const ridge=radius(a,t,r[k])+.143*cleft+.217*curl-rough*.39
      let R=(1.-(1.-taper)*pow(f,.831))*ridge
      if(cap===1)R*=.801
      if(cap===2)R=0
      const X=x+w*((R+.016*curl)*signed(cos(a),.719)+.06*f*sin(seed+.67))
      const Z=z+d*(R*signed(sin(a),.731)+.064*f*cos(.71+seed))
      const Y=y+h*(f+.264*shear*(.16+.84*R)+.076*curl+.039*sin(a*2.1+.917*seed)*R+.0131*cleft)
      const seat=detail===1?1.061:.947
      const tone=color(tones[t%tones.length],tones[4],.37)
      const tint=cap>=0?1.117:(k===0?.761:k===step-1?1.127:.971)
      return [[X,Y,Z],tone,detail?M.sienna:M.butte,(tint+.061*cleft+.027*sin(a*17.1+f*6.1))*seat]
    },true)
  }
  function mesaRim(x,z,w,h,d,seed,scale=1){
    const Y=h*.433
    butte(x,-2.731,z,w,Y+1.276,d,seed,.614,6,31)
    butte(x-.036*w,Y-2.73,z,w*.71,h*.281,d*.68,seed-.31,.927,3,34)
    butte(x-.047*w,.657*h,z,w*.557,.257*h,.561*d,seed,.891,4,37)
    butte(x-.056*w,.891*h,z,w*.481,.106*h,.517*d,seed+.16,.91,3,39)
    for(let i=0;i<17;i++){
      const a=i*2.7911
      const R=.533-.033*cos(a)
      const H=range(.23,.421)*h
      butte(x+w*R*cos(a),.581*h,z+d*R*sin(a),range(.047,.113)*w,H,range(.067,.153)*d,
        seed+i*.381,range(.517,1.01),3,9)
    }
  }
  function hoodoo(x,y,z,w,H,a){
    butte(x,y,z,w,H*.673,w*.941,a,.44,8,21,1)
    butte(x+.041*w,y+H*.641,z,.51*w,H*.319,.537*w,a+.71,.461,5,21,1)
    butte(x-.029*w,y+H*.911,z,.391*w,H*.081,.341*w,a+.37,1.239,2,21,1)
    butte(x-.033*w,y+H*.981,z,.541*w,H*.061,w*.493,a+.177,.63,2,19,1)
  }
  function yucca(x,y,z,s,n=24,colour=brush){
    for(let j=0;j<n;j++){
      const q=j*2.397+z,a=range(.31,1.31)+j/n*.147
      const h=s*range(.737,1.39),w=range(.041,.103)*s
      const c=pick(colour)
      grid(2,6,(u,t)=>{
        const r=sin(a)*t*h*(1+.161*t),F=(.5-u)*2*w*(1-t**3)
        const X=x+cos(q)*r-sin(q)*F,Z=z+sin(q)*r+cos(q)*F
        const Y=y+h*(cos(a)*t+sin(PI*t)*.117)-.41*abs(F)
        return [[X,Y,Z],c,M.fern,.61+.33*t+u*.39+.181*sin(t*PI)]
      })
    }
  }
  function juniper(x,y,z,s,q,detail=1){
    group(x,y,z,q,s,()=>{
      for(let j=0;j<5;j++){
        const X=1.291*cos(5.711*j),Z=1.371*sin(5.311*j)
        limb([[0,.43,0,.187],[X*.49,.14,Z*.41,.159],[X,-.063,Z,.073],[X*1.37,-.37,Z*1.21,.033]],0,pick(timber))
      }
      limb([[-.13,-.47,.111,.399],[.29,.773,.047,.313],[-.281,1.663,.167,.223],
        [-.511,2.377,.19,.191],[.071,3.371,.333,.053]],detail?2:0,0x68381c)
      for(let k=0;k<(detail?8:5);k++){
        const a=k*2.391+q,L=range(.71,2.31)
        const X=L*cos(a),Z=L*sin(a),h=1.41+.26*k
        const A=[-.213,1.317,.0,.143],B=[X*.63,1.34+.183*k,Z*.61,.11],C=[X,h,Z,.067]
        limb([A,B,C,[X+.241,.411+h,Z-.21,.016]],detail,0x704321)
        crown(X,h+.331,Z,range(.671,1.137),range(.391,.871),.861,brush,detail?17:7)
        if(detail)for(let j=0;j<4;j++){
          const P=[X+range(-.67,.67),h+range(.37,.96),Z+range(-.71,.739)]
          rod(C,P,.041,0x996133,M.elm,5,.013)
          crown(...P,.411,.371,.561,brush,6)
        }
      }
    })
  }
  function condor(x,y,z,s,roll=.31){
    group(x,y,z,.31,s,()=>{
      orb(.0,.0,.0,.211,.17,.617,0x58341f,M.gull,11,7)
      orb(.0,.04,.54,.173,.14,.237,0xffe9bc,M.gull,9,5)
      rod([0,.03,.677],[0,-.117,.927],.076,0xe9992c,M.gull,6,.0)
      for(let f of sides){
        grid(23,7,(u,v)=>{
          const X=f*2.11*u,Y=.421*sin(PI*u*.713)+.039*sin(PI*v)
          const Z=.391-.76*v-.47*u+.081*cos(u*24.)*v
          return [[X,Y,Z],u>.737?0x302324:0x6d4128,M.feather,.91+.17*u,u,.171,s]
        })
        for(let i=0;i<6;i++){
          const X=2.01-.127*i
          grid(5,5,(u,v)=>{
            const U=(X+.51*u-.121*v+.076*sin(PI*v))/2.21
            return [[2.23*U*f,.419+.076*sin(u*PI),-.47-.573*u+.033*i],0x321e16,M.feather,1,U,.171,s]
          })
        }
      }
      grid(9,6,(u,t)=>[[(u-.5)*(.261+.513*t),.076*t,-.476-.671*t],0xffeacd,M.feather,1,.07,.17,s])
    },.016,roll)
  }
  return {...b,butte,mesaRim,hoodoo,yucca,juniper,condor}
}
