import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

// The two cars operate on a single reversible haul rope. The parabola
// between supports is also used in the vertex shader for the moving gear.
export function cableway(b){
  const {block,rod,beam,group,grid,tube,lathe,loop,orb}=b
  const gunmetal=0x292334,trim=0xc0834d,car=0xb32a1b,cream=0xffe0a6
  const route=(t,s)=>{
    const a=t*4%1
    return [33.24+18.71*t+1.83*s,21.16+23.41*t-4.16*a*(1-a),-17.41-127.1*t]
  }
  for(let j=0;j<=4;j++){
    const [x,y,z]=route(j*.25,0)
    for(const s of sides){
      const A=[x+2.24*s,0,z],B=[x+.76*s,y,z]
      beam(A,B,.383,.41,gunmetal,M.metal)
      for(let k=0;k<9;k++){
        const p=lerp(A,B,k/9),q=lerp(A,B,(k+1)/9)
        q[0]=2*x-q[0]
        beam(p,q,.117,.17,gunmetal,M.metal)
        rod([x+.81*s,y-.13,z],[x+1.96*s,y+.04,z],.16,gunmetal,M.metal,6)
      }
      for(let k=-2;k<=2;k++){
        rod([x+1.59*s,y-.15,z+.427*k],[x+2.11*s,y-.15,z+.427*k],.161,trim,M.metal,8,.161,true)
      }
      if(j!==4){
        tube(t=>[...route((j+t)/4,s),.071],16,5,gunmetal,M.metal)
        tube(t=>{
          const [X,Y,Z]=route((j+t)/4,s)
          return [X,Y+.38,Z,.044]
        },16,5,gunmetal,M.metal)
      }
    }
    block(x,y-.24,z,5.87,.27,.41,gunmetal,M.metal)
    block(x,y+.36,z,4.31,.16,.31,gunmetal,M.metal)
  }
  for(const s of sides){
    group(0,0,0,.213,1,()=>{
      const parts=[
        [0,-.12,0,.243,.21,1.36,gunmetal],[0,-.77,0,.127,1.46,.162,gunmetal],
        [0,-1.54,0,2.74,.176,2.67,gunmetal],[0,-1.71,0,2.53,.193,2.53,car],
        [0,-1.447,0,2.36,.071,2.26,0xf6feff],[0,-2.281,0,2.31,1.12,2.23,0x153554],
        [0,-2.927,0,2.47,.237,2.46,cream],[0,-3.33,0,2.52,.73,2.47,car],
        [0,-3.71,0,2.17,.127,2.16,gunmetal]
      ]
      for(const args of parts)block(...args,M.gondola)
      for(let k of sides){
        for(let j of [-1,0,1]){
          block(k*1.13,-2.28,j*1.096,.111,1.241,.093,trim,M.gondola)
          block(j*1.131,-2.28,k*1.094,.091,1.226,.109,trim,M.gondola)
        }
        block(.66*k,-2.07,1.156,.68,.139,.037,0x6186a6,M.gondola)
      }
    },0,0,(p,i,a,c,k)=>{
      // Retain a neutral rest pose in the worker model for bounds and QA.
      const base=route(s<0?.107:.589,s)
      a[i]=p[i];a[i+1]=p[i+1];a[i+2]=s
      for(let j=0;j<3;j++)p[i+j]+=base[j]
    })
  }
}
