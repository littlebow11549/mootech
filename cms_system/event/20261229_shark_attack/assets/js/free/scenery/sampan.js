import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const elm=0x85512c,ash=0xb2814f,tar=0x231b1c
export function sampan(b){
  const {grid,tube,group,block,beam,rod,orb,post,hawser,loop,range,pick,wash,paper}=b
  // Curved keel, plank laps, woven hood, battens and a light in the bow.
  return (x,y,z,s,a,detail=1)=>{
    group(x,y,z,a,s,()=>{
      const edge=(t,v,f=1)=>{
        const z=(t-.49)*9.671,u=abs(2*t-1)
        const w=1.137*(1-.814*u**3.61)
        return [w*f*(.351+.65*sqrt(v)),mix(-.61,.813,v)+u**3*(.71+.33*t),z]
      }
      for(const f of sides){
        for(let j=0;j<6;j++){
          const c=pick([0x342627,0x46312a,0x533424,0x462c23])
          grid(27,1,(t,u)=>[edge(t,(j+u)/6,f),c,M.elm,1])
        }
        for(const k of [.456,.73,.91,1]){
          tube(t=>[...edge(t,k,f),k===1?.067:.031],34,5,k===1?ash:tar,M.elm)
        }
        tube(t=>[...edge(t,.867,f),.023],29,5,0xc49057,M.brass)
        for(let j=0;j<9;j++){
          const t=(j+.5)/9
          const [X,Y,Z]=edge(t,.741,f)
          const [p,q,r]=edge(t,1,f)
          rod([X,Y,Z],[p,q,r],.047,elm,M.wood,5)
        }
      }
      grid(31,2,(t,v)=>[edge(t,.909,2*v-1),0x5d3b2b,M.elm])
      const screen=(t,v,scale=1)=>{
        const a=t*PI
        return [cos(a)*scale,1.039+1.397*sin(a)*scale,(v-.54)*5.86]
      }
      const pieces=detail?6:3
      for(let j=0;j<pieces;j++){
        const c=pick([0x594036,0x614333,0x72513d,0x4d372c])
        grid(21,7,(u,v)=>[screen(u,(v+j)/pieces,1+.027*sin(PI*v)),c,M.mat,1,u,v,.11])
      }
      for(const f of sides){
        block(f*.961,.944,-.253,.141,.411,5.973,elm,M.elm)
        block(f*1.014,1.011,-.253,.113,.097,6.019,0x32201b,M.elm)
      }
      for(let i=0;i<=pieces;i++){
        tube(t=>[...screen(t,i/pieces,1.033),.061],23,6,i===pieces?elm:tar,M.elm)
      }
      for(const f of [.31,.67])tube(t=>[...screen(f,t,1.04),.043],11,6,elm,M.elm)
      block(.0,1.311,1.37,1.811,.94,.171,0x1b1513,M.elm)
      for(const f of sides){
        post(.87*f,.71,2.681,.069,1.227,tar,M.elm,7)
        block(.611*f,1.304,1.471,.396,.666,.091,0xa15428,M.plaster)
      }
      paper(.047,1.67,2.71,.271,.596,0xff8c24,1)
      block(.0,.879,3.476,1.34,.11,.587,elm,M.elm)
      rod([-.951,.91,-3.33],[-2.371,.041,-5.33],.053,ash,M.wood,6,.081,true)
      wash(t=>[1.083+.067*sin(t*PI),-3.861+t*7.21],33,.443,.17)
      if(detail)for(let i=0;i<5;i++)loop(.31,1.051+.043*i,3.49,.247-.013*i,.023,ash,M.straw,13)
    })
  }
}
