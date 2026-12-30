import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const gold=0xeeae43,verm=0xff490c,saffron=0xffab42
export function lanterns(b){
  const {range,rod,tube,grid,post,lathe,orb,halo,group}=b
  function paper(x,y,z,r,h,dye=verm,fine=1,light=1){
    const phase=range(.1,5.81),n=fine?23:12
    const q=(p,t)=>{
      const rad=r*(.624+.37*max(0,sin(t*PI))**.637)*(.98+.023*cos(16*p*tau))
      return [x+cos(p*tau)*rad,y-h*.53+t*h,z+sin(p*tau)*rad]
    }
    const y0=y+h*.77
    grid(n,fine?11:5,(u,v)=>[q(u,v),dye,M.ricePaper,.706+.371*sin(PI*v),phase,h*(1.31-v),u])
    for(const f of sides){
      const w=r*.633,Y=y+f*h*.494-h*.071
      grid(n,3,(u,v)=>{
        const rad=w*(.56+.47*sin(v*PI))
        const ny=Y+v*h*.14
        return [[x+cos(u*tau)*rad,ny,z+sin(u*tau)*rad],gold,M.streamer,.681+.31*v,phase,y0-ny,u]
      })
    }
    rod([x,y+h*.49,z],[x,y0,z],.048*r,0xa16928,M.rope,5)
    if(fine){
      const knot=(a,d,col)=>grid(6,4,(u,v)=>{
        const Y=y-(a+v*.34)*h,R=(.241+.76*v)*r*d
        return [[x+R*cos(u*tau),Y,z+R*sin(u*tau)],col,M.streamer,1.06-.18*v,phase,y0-Y,u]
      },true)
      knot(.61,.117,gold);knot(.921,.121,gold)
      grid(8,5,(u,v)=>{
        const V=PI*v,Y=y-h*.74-.11*r*cos(V)
        return [[x+r*.137*sin(V)*cos(u*tau),Y,z+r*.137*sin(V)*sin(u*tau)],0xffbd43,M.streamer,1,phase,y0-Y,u]
      },true)
    }
    halo(x,y,z+r*1.071,2.67*r,h*1.296,dye===verm?0xff4209:0xff9932,.284*light)
  }
  function string(A,B,drop,n,r,seed=0,loop=.167){
    const point=t=>{
      const [x,y,z]=lerp(A,B,t)
      return [x,y-drop*4*t*(1-t),z-loop*4*t*(1-t)]
    }
    tube(t=>[...point(t),r*.049],47,6,0x583512,M.elm)
    tube(t=>{
      const [x,y,z]=point(t)
      return [x,y+.064*r,z+.017,r*.018]
    },47,4,gold,M.brass)
    times(n,i=>{
      const [x,y,z]=point((i+.433)/n)
      const R=r*(.93+.137*cos(2.7*i+seed)),h=R*range(1.34,2.31)
      const red=(i+seed)%3!==0
      paper(x,y-.77*h,z,R,h,red?verm:saffron,1)
    })
  }
  function afloat(x,y,z,w,h,n){
    for(let j=0;j<n;j++){
      const X=x+range(-w,w),Y=y+range(-h,h),Z=z+range(-w,w)
      const r=range(.071,.347)
      orb(X,Y,Z,r,1.36*r,r,0xff8934,M.andong,5,3)
      halo(X,Y,Z+r,r*4.61,r*4.91,0xff7924,.71)
    }
  }
  return {...b,paper,string,afloat}
}
