import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'

const fir=[0x0e291d,0x1d3824,0x233a20,0x174135,0x134336]
const rime=0xf2faff
export function conifers(b){
  const {range,pick,random,grid,post,rod,tube,orb,group}=b
  function pine(x,y,z,h,cover=1,detail=1,lean=0){
    const levels=detail>1?14:detail?10:8
    const u=range(.14,.91),shade=pick(fir)
    group(x,y,z,0,h,()=>{
      post(0,0,0,.029,1,0x653c22,M.wood,7,.003)
      if(detail>1)for(let l=0;l<7;l++){
        const a=tau*l/7
        tube(t=>[(.021-t*.014)*cos(a),.121+t*.536,(.021-t*.014)*sin(a),.0042],7,4,0x54331c,M.wood)
      }
      if(!detail){
        for(let j=0;j<levels;j++){
          const v=j/levels,w=.144*(1-v)**.83
          grid(10,3,(u,t,i,k)=>{
            const a=u*tau+.57*j
            const r=[.39,1,.77,.19][k]*w*(i%2?.75:1)
            return [[r*cos(a),.21+v*.81+.177*t-(i%2?.01:.038),r*sin(a)],shade,M.leaf,.93+.49*t]
          },true)
          if(cover>.38&&j%3===1)grid(9,1,(u,t,i)=>{
            const a=u*tau-.31+j*.52,r=w*(1-.71*t)*(i%2?.62:.81)
            return [[r*cos(a),.273+v*.81+.108*t-(i%2?.008:.047),r*sin(a)],rime,M.snow]
          },true)
        }
        return
      }
      for(let j=0;j<levels;j++){
        const v=j/levels,Y=.18+v*.81,arms=detail>1?8:6
        for(let l=0;l<arms;l++){
          const a=tau*l/arms+j*2.4+range(-.21,.21)
          const len=.232*(1-v)**.91*range(.81,1.17)
          const w=.069*(1-v)**.73*range(.71,1.13)
          const fall=range(.247,.684),k=range(.71,1.41)
          const path=(t,f,lift=0)=>{
            const K=t*.94+.09-.193*abs(f)
            const d=len*K,e=f*w*sin(PI*t)**.71
            const h=Y+len*(.21*t-fall*t*t-.093*abs(f)+.031*sin(t*12.88+3*f))
            return [d*cos(a)-e*sin(a),h+lift*len,d*sin(a)+e*cos(a)]
          }
          const seg=detail>1?9:5
          if(detail>1)rod(path(0,0),path(.91,0),.006,0x523524,M.wood,4,.002)
          const light=range(.77,1.14)+.141*v
          grid(2,seg,(q,t,i,m)=>{
            const edge=(2*q-1)*(m%2?1.21:.66)
            return [path(t,edge),shade,M.leaf,light*(i===1?1.51:.91)]
          })
          if(cover>.07&&random()<cover)grid(3,seg,(q,t,i,m)=>{
            const e=(2*q-1)*(m%2?.79:.61),f=.071*k*(1.11-e*e)
            return [path(t*.926,e,f),rime,M.snow]
          })
          if(detail>1)for(const s of sides)for(let m=0;m<6;m++){
            const t=.18+m*.129
            const p=path(t,s*.69),q=path(t+.113,s*1.47,-.051)
            const u=path(t+.12,s*.47,-.213)
            b.quad(p,q,u,path(t-.017,s*.39,-.093),pick(fir),M.leaf)
          }
        }
      }
      if(cover>.6)orb(0,1.014,0,.014,.027,.013,0xfbfcff,M.snow,6,4)
    },0,lean)
  }
  return {...b,pine}
}
