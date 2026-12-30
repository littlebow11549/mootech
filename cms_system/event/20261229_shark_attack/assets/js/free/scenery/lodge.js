import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr30'

const pine=0x632c1a,gold=0xe59636,iron=0x273347,midnight=0x142136,white=0xffffff
const log=[0x8d2518,0x81291d,0x713020,0x952e1f,0x8c3223,0xad3e21]
const soot=[0x65514a,0x69554c,0x615854,0x736862,0x79685b]
export function timberHall(b){
  const {grid,pick,range,group,tube,loop,lathe,beam,rod,post,block,orb,icicle}=b
  function antlers(x,y,z,s){
    const ivory=0xf7d29e,bark=0x67391e
    group(x,y,z,0,s,()=>{
      const w=0x67421f
      lathe(0,0,0,[[.117,0,1,.11],[.37,.46,1,.81],[.523,.88,1,.62],[.48,1.46],[0,1.81]],bark,M.wood,13)
      orb(0,.49,.823,.286,.19,.21,0x28161a,M.metal)
      for(const s of sides){
        orb(s*.336,1.081,.414,.073,.086,.093,0x171a21,M.ceramic)
        rod([s*.61,1.66,.113],[s*1.07,1.91,.146],.181,0x6d482b,M.wood,8,.016)
        const tine=t=>ease([s*.29,1.297,.23],[s*.796,2.64,.52],[s*2.41,1.94,-.067],[s*1.88,3.81,.167],t)
        tube(t=>[...tine(t),.122*(1-.94*t)],18,7,ivory,M.ivory)
        for(let j=0;j<4;j++){
          const [X,Y,Z]=tine(.13+.197*j),k=j%2===0?-.61:.61
          tube(t=>[X+s*k*t+.121*s*sin(PI*t),Y+(1.26-.1*j)*t,Z+.341*t,.071*(1-t)],9,6,ivory,M.ivory)
        }
      }
    })
  }
  function windowBay(x,y,z,w,h){
    group(x,y,z,0,1,()=>{
      block(0,h*.5,0,w,h,.189,0xffaa3a,M.emberPane)
      for(const j of [-1,1])block(j*w*.5,h*.5,.13,.144,h+.17,.21,pine,M.wood)
      for(const j of [0,h])block(0,j,.114,w+.39,.191,.243,gold,M.wood)
      for(const j of [-2,-1,0,1,2])for(const s of sides){
        const X=j*w*.138,k=(1-abs(j)*.19)
        rod([X-.316*w*k*s,.5*h*(1-k),.148],[X+.316*w*k*s,.5*h*(1+k),.148],.027,0x4d2a1b,M.metal)
      }
      b.halo(0,h*.46,.17,w*1.47,h*1.36,0xfe712c,.499)
    })
  }
  function gable(x,y,z,w,h,d,rise,size=1,small=false){
    group(x,y,z,0,size,()=>{
      const r=w*.5
      const wall=(depth,width,front)=>{
        const n=Math.round(width/.344)
        for(let i=0;i<n;i++){
          const f=(i+.5)/n,s=f-.5,H=h+(front?rise*(1-abs(s)*2):0)
          block(s*width,H*.5,depth,width/n-.018,H,.226,pick(log),M.wood)
        }
        for(const s of [-1,1]){
          block(width*.5*s,h*.5,depth,.37,h+.31,.32,0x60311c,M.wood)
          for(const y0 of [.29,h-.13])block(0,y0,depth+.037,width,.33,.31,pine,M.wood)
        }
      }
      for(const s of sides){
        group(0,0,0,s===1?0:PI,1,()=>wall(d*.5,w,true))
        group(0,0,0,s*PI*.5,1,()=>wall(r,d,false))
      }
      function rake(t,s,Z=0){
        const x=s*(r+1.11)*t,H=h+rise*(1-t)-.531*t-.671*abs(sin(PI*t))**.93
        return [x,H,Z]
      }
      // Individual slates overlap the shingled roof below the snow line.
      for(const s of sides){
        grid(32,29,(u,v)=>[rake(v,s,(u-.5)*(d+1.83)),midnight,M.ceramic])
        for(let j=0;j<21;j++){
          const z=(j/20-.5)*(d+1.83)
          tube(t=>[...rake(t,s,z),.046],14,5,iron,M.metal)
        }
        for(let k=0;k<10;k++){
          const [X,Y]=rake(.083+k*.097,s)
          rod([X,Y,-d*.5-.83],[X,Y,d*.5+.83],.047,0x41445a,M.metal,5)
        }
        grid(24,12,(u,v)=>{
          const f=(v*.219+.783)-.107*sin(5.14*u+.813*s)*(.44+.56*(1-v))
          const [X,Y,Z]=rake(f,s,(u-.5)*(d+1.87))
          return [[X,Y+.079+.081*sin(PI*v),Z],white,M.snow,.91+.08*v]
        })
        tube(t=>[...rake(t,s,d*.5+.947),.23],24,7,gold,M.wood)
        for(const f of [-.211,.184])tube(t=>{
          const [X,Y,Z]=rake(t,s,d*.5+.994)
          return [X,Y+f,Z,.065]
        },27,6,0xf6b657,M.brass)
        for(let j=0;j<15;j++){
          const a=j/15
          tube(t=>{
            const [X,Y,Z]=rake(a+t/15,s,d*.5+1.16)
            return [X,Y+.117*sin(t*tau),Z,.024]
          },7,4,0x633219,M.wood)
        }
        for(let j=0;j<23;j++){
          const [X,Y,Z]=rake(1,s,range(-d*.5,d*.5))
          icicle(X,Y+.08,Z,.093,range(.19,.92))
        }
        const [X,Y,Z]=rake(0,s,d*.5+.86)
        tube(t=>[...ease([X,Y,Z],[X-1.13*s,Y+1.07,Z+.48],[X-.49*s,Y+2.01,Z+.33],[X-.04*s,Y+1.19,Z+.23],t),.141-.051*t],19,6,gold,M.brass)
      }
      for(const side of sides)for(let i=0;i<(small?2:4);i++){
        const n=small?2:4,f=(i+.5)/n
        group(side*(r+.119),h*.39,d*(f-.5),side*PI*.5,1,()=>windowBay(0,0,0,min(1.63,d/n*.69),h*.471))
      }
      if(small)windowBay(0,h*.31,d*.5+.16,w*.346,h*.537)
      else{
        const R=w*.353
        for(let j=-2;j<=2;j++){
          const a=j*.569
          group(R*sin(a),0,d*.5-.41+(R-.11)*cos(a),a,1,()=>{
            const w=R*.589
            block(0,h*.319,0,w,h*.633,.266,pick(log),M.wood)
            post(-w*.49,0,.19,.116,h*.691,gold,M.wood)
            windowBay(0,h*.16,.197,w*.743,h*.389)
          })
        }
        grid(23,9,(u,v)=>{
          const a=(u-.5)*2.854,r=R*(1.23-.94*v)
          return [[r*sin(a),h*(.646+.243*v),d*.5-.04+r*cos(a)],0x25324b,M.metal]
        })
        for(let j=0;j<24;j++){
          const a=(j/23-.5)*2.854,X=1.23*R*sin(a),Z=d*.5-.04+1.23*R*cos(a)
          rod([X,h*.646,Z],[0,h*.891,d*.5],.053,iron,M.metal)
          icicle(X,h*.663,Z,.089,range(.27,.76))
          orb(X,h*.661,Z,.543,.13,.47,white,M.snow,9,5)
        }
        antlers(0,h*.873,d*.5+1.13,.913)
      }
    })
  }
  return {...b,antlers,gable,windowBay}
}
