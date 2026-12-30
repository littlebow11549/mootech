import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr30'

// Effects are authored in world units. All of these functions submit mesh
// vertices which share a single queue and the same underwater mirror.
export function effects(b){
  const {grid,add,face,range,pick,group}=b
  function smoke(x,y,z,r,h,d,dye,heat=0,seed=0,n=12,steam=0){
    const detail=n>13?10:6
    grid(n,detail,(u,v)=>{
      const a=u*tau,q=PI*v
      const i=cos(a)*sin(q),j=-cos(q),k=sin(a)*sin(q)
      const f=1+.092*sin(i*7.4+j*5.71+seed)+.087*cos(j*6.4+4.1*k+seed)
        +.047*sin(k*8.9+i*11.71+seed)
      return [[x+r*f*i,y+h*f*j,z+d*f*k],dye,M.plume,.89-.11*i+.17*j,seed,heat,steam]
    },true)
  }
  function halo(x,y,z,w,h,c,s=1,angle=0){
    grid(3,3,(u,v)=>[[x+(u-.5)*w*2*cos(angle),y+(v-.5)*h*2,z-(u-.5)*w*2*sin(angle)],c,M.glow,1,u,v,s])
  }
  function embers(x,y,z,w,h,d,n,dye=[0xff6816,0xffaf39,0xffde71]){
    times(n,i=>{
      const X=range(-w,w)+x,Y=range(0,h)+y,Z=range(-d,d)+z
      const r=range(.016,.111),a=range(0,1),v=range(2.4,7.2),s=range(.91,3.03),c=pick(dye)
      const f=add(X-r,Y,Z,c,M.ember,1,a,v,s)
      add(X,Y-r*.84,Z-r,c,M.ember,1,a,v,s)
      add(X+r,Y,Z,c,M.ember,1,a,v,s)
      add(X-.47*r,Y+r*1.69,Z,c,M.ember,1,a,v,s)
      face(f,f+1,f+2);face(f,f+1,f+3);face(f+2,f+1,f+3)
    })
  }
  function rotor(x,y,z,speed,make,phase=0){
    group(x,y,z,0,1,make,0,phase,(p,k,a,c,n)=>{
      a[k]=p[k]-x;a[k+1]=p[k+1]-y;a[k+2]=speed
      c[n+3]=M.rotor
    })
  }
  return {...b,smoke,halo,embers,rotor}
}
