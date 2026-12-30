import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'

const red=0xd12f14,dark=0x682513,white=0xeedab2,red2=0xad2211,gold=0xde9c39,wood=0x803c17
export function sanctuary(b){
  const {group,range,block,lathe,orb,grid,tube,rod,post,beam,halo,roof,ranma,bracket,rails,loop}=b

  function lamp(x,y,z,r,h=r*1.59,detail=1,c=0xff8e28){
    lathe(x,y,z,[[0,-.57*h],[.72*r,-.48*h],[r,-.33*h],[r,.31*h],[.74*r,.473*h],[0,.53*h]],c,M.andong,12)
    for(const f of sides)post(x,y+f*.49*h-.042*h,z,r*.729,.084*h,dark,M.metal,9)
    post(x,y+.493*h,z,r*.076,.76*h,wood,M.rope,6)
    if(detail){
      times(6,i=>{
        const a=i*tau/6,X=x+cos(a)*r,Z=z+sin(a)*r
        rod([X,y-.37*h,Z],[X,y+.371*h,Z],r*.044,dark,M.metal,4)
      })
    }
    halo(x,y,z+1.13*r,4.7*r,4.7*r,0xff8c23,.46)
  }

  // A small sanctuary of three bays, with an open lower veranda, hanging
  // lights, upper gable and inner room. The floor is the local origin.
  function hall(x,y,z,s,angle=0,level=1){
    group(x,y,z,angle,s,()=>{
      const w=7.37,d=4.8
      block(0,-.44,0,15.71,.781,10.71,wood,M.wood)
      for(let i=-8;i<=8;i++)block(i*.89,-.061,0,.867,.131,10.43,i%2?0xa35a31:0x95502b,M.wood)
      for(let i=-2;i<=2;i++)for(const f of sides){
        const X=i*3.56,Z=f*4.42
        post(X,-11.71,Z,.413,10.97,0x62524a,M.footing,9,.391)
        post(X,-1.37,Z,.478,.73,0x514544,M.footing,10)
        if(i!==2)beam([X,-4.17,Z],[X+3.56,-.744,Z],.27,.31,dark,M.wood)
        post(X,0,Z,.239,4.41,red,M.lacquer,10)
        post(X,.13,Z,.338,.341,0x61473d,M.footing,9)
        bracket(X,3.91,Z,.91,f)
      }
      block(0,2.45,-.49,12.69,4.86,6.91,0x812814,M.lacquer)
      for(const f of sides){
        const Z=f*5.16
        block(0,4.84,f*4.51,15.37,.49,.411,dark,M.lacquer)
        block(0,5.07,f*4.51,15.71,.1,.557,gold,M.brass)
        rails([-7.54,0,Z],[7.54,0,Z],8,1.09)
        rails([7.54*f,0,-5.16],[7.54*f,0,5.16],4,1.09)
        for(let j=-2;j<=2;j++){
          const X=j*2.43
          ranma(X,2.24,f>0?2.997:-3.979,2.13,2.97,0xe98735,2)
          if(j!==2)lamp(j*3.56+1.71,3.43,f*4.78,.29,.83,1)
        }
        group(f*6.39,0,-.51,f*PI*.5,1,()=>{
          for(const k of [-1,0,1])ranma(k*2.11,2.29,0,1.76,2.81,0xe98731)
        })
      }
      roof(0,5.34,0,18.67,12.97,2.21,level,.47,0x243f51)
      if(level>0){
        block(0,7.24,0,11.96,2.41,6.91,red2,M.lacquer)
        for(const f of sides){
          for(let j=-3;j<=3;j++){
            ranma(j*1.581,7.423,f*3.51,1.33,1.11,white,0)
            block(j*1.581+.731,7.47,f*3.51,.164,1.939,.236,red,M.lacquer)
          }
          block(0,8.31,3.71*f,13.91,.37,.471,red,M.lacquer)
          // Triangular beam work in each end of the gable.
          const A=[f*5.98,8.47,-3.7],B=[f*5.98,11.37,0],C=[f*5.98,8.47,3.7]
          beam(A,B,.42,.441,red,M.lacquer)
          beam(C,B,.42,.441,red,M.lacquer)
          post(f*5.98,8.21,0,.159,3.01,gold,M.brass)
          for(const k of sides){
            const x=f*6.97
            const curve=t=>[x,11.73-3.09*(1-(1-t)**1.73),k*6.11*t]
            tube(t=>[...curve(t),.271],22,6,0x9b2311,M.lacquer)
            tube(t=>{
              const [a,c,d]=curve(t)
              return [a+f*.18,c+.094,d,.109]
            },22,6,gold,M.brass)
            for(let i=0;i<10;i++){
              const [a,c,d]=curve(i*.1)
              orb(a+f*.249,c-.113,d,.076,.093,.093,gold,M.brass,5,3)
            }
          }
          orb(f*7.13,11.889,0,.186,.316,.246,gold,M.brass,9,4)
        }
        roof(0,8.66,0,17.67,12.33,3.44,level,.664)
      }
    })
  }

  function moonBridge(x,y,z,s,L=21,h=3.06,angle=0,col=red){
    group(x,y,z,angle,s,()=>{
      const y0=t=>h*(1-(t*2-1)**2)
      const p=(t,k=0,d=0)=>[(t-.5)*L,y0(t)+k,d]
      const n=Math.ceil(L/2)
      for(const f of sides){
        const z=f*1.83
        grid(n*3,3,(u,t)=>[p(u,-.11-1.17*t,z),col,M.lacquer,t?.794:1])
        for(const [a,r,c] of [[1.671,.135,col],[.647,.097,col],[.371,.091,col],[-1.11,.154,dark],[-.131,.106,wood]]){
          tube(t=>[...p(t,a,z),r],n*3,7,c,M.lacquer)
        }
        times(n+1,i=>{
          const t=i/n,[X,Y,Z]=p(t,0,z)
          block(X,Y+.79,Z,.287,1.89,.286,col,M.lacquer)
          post(X,Y+1.71,Z,.171,.21,dark,M.metal)
          lathe(X,Y+1.91,Z,[[.11,0],[.193,.141],[.143,.24],[0,.394]],gold,M.brass,7)
          if(i%3===0||i===n){
            const H=Y+y/s
            post(X,-y/s-1.61,Z-f*.21,.276,H+.69,dark,M.lacquer,8)
            block(X,Y-.79,Z-f*1.83,.47,.51,4.78,red,M.lacquer)
            block(X,Y-.79,Z+.51*f,.35,.39,.11,gold,M.brass)
          }
        })
      }
      times(n*4,i=>{
        const t=(i+.5)/(n*4)
        block(...p(t,-.118,0),L/(n*4)+.031,.274,3.83,i%3?0x9b4522:wood,M.wood)
      })
    })
  }
  return {...b,hall,lamp,moonBridge}
}
