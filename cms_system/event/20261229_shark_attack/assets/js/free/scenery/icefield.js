import {centreAt} from '../course.mjs?v=sr36'
import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const drift=0xf7fbff
const palette=[0x1c5da7,0x2177b9,0x338ad3,0x54a1da,0x378ccb]
export function cryosphere(b){
  const {pick,range,random,group,rod,tube,lathe,block,grid,orb}=b
  function icicle(x,y,z,r,h,wind=0){
    const j=range(-.12,.12)
    grid(7,6,(u,v)=>{
      const f=cos(v*PI*.5)**1.34*(.37+.63*exp(-7.13*v)),a=tau*u
      return [[x+r*f*cos(a)+wind*v,y-h*v,z+r*f*sin(a)+j*v],0x99dcff,M.ice,1,u,v,.29]
    },true)
  }
  // Calved blocks taper and split toward the surface. Cap and side share
  // a rim. A second, rounded rim forms the snow overhang and cornice.
  function berg(x,y,z,rx,h,rz,lean=0,cap=.16,angle=.0,c=pick(palette),n=14,crags=.24){
    const driftX=range(-.18,.18),w=range(1.1,5.71),lift=range(-.19,.19)*min(1,crags*4)
    const outline=new Array(n).fill(0).map((_,i)=>{
      const a=i*tau/n+range(-.36,.36)/n
      const R=1+crags*(range(-.59,.51)+.31*cos(a*3.34+w))
      return [R*cos(a),R*sin(a),crags*range(-.27,.22)+lift*.53*sin(a+w)]
    })
    group(x,y,z,angle,1,()=>{
      function rim(i,r,v,layer=0,bias=0){
        const [X,Z,d]=outline[i]
        const f=r*(1+.047*sin(19.2*v+w+.91*i)+bias)
        return [rx*X*f+lean*v,h*((1+d*f)*v)+layer,rz*(Z*f+driftX*v)]
      }
      const cuts=[[-.11,1.09],[.17,1.01],[.46,.942],[.62,.951],[.87,.861],[.983,.82],[1,.778],[1.026,.49],[1.081,0]]
      grid(n,cuts.length-1,(u,v,i,j)=>{
        const [f,r]=cuts[j],shade=range(.87,1.1)
        const translucency=pow(.5+.5*sin(u*21+w),4)*(.08+.21*v)
        return [rim(i,r,f,0,r>0?range(-.054,.042):0),c,M.ice,shade,u,v,translucency]
      },true)
      if(cap<=0)return
      const veil=[[.72,-.67],[.834,-.89],[.892,-.28],[.881,.12],[.807,.59],[.61,.76],[.39,.86],[.177,.92],[0,1.06]]
      grid(n,veil.length-1,(u,v,i,j)=>{
        const [r,Y]=veil[j]
        return [rim(i,r,1+.061*(1-r),cap*(Y-(j<3?random()*.86:0))),drift,M.snow]
      },true)
      if(rx>2&&h>1.63)for(let i=0;i<n;i++){
        if(random()>.37)continue
        const [X,Y,Z]=rim(i,.867,.992)
        const size=min(cap*.71,.72)
        icicle(X,Y,Z,size*.29,range(1.21,3.9)*size)
      }
    })
  }
  // Rounded tabular ice large enough to support wildlife.
  function shelf(x,y,z,w,h,d,angle=0,cap=.241,rough=.5,n=41){
    const phi=range(.41,4.34)
    group(x,y,z,angle,1,()=>{
      const k=(a,v)=>1+rough*(.07*cos(7.*a+v*.56+phi)+.113*sin(3*a-.51)+.041*sin(11*a+phi))
      const pos=(a,r,Y)=>{
        const f=r*k(a,Y)
        return [w*f*cos(a),Y+.068*f*cos(14.37*a),d*f*sin(a)]
      }
      const cuts=[[0,0],[.96,0],[.91,h*.46],[.94,h*.69],[1,h-.12],[.986,h],[.6,h],[0,h]]
      grid(n,cuts.length-1,(u,v,i,j)=>{
        const [r,Y]=cuts[j]
        return [pos(u*tau,r*(1+range(-.04,.033)),Y),0x288dce,M.ice,.88+.22*v,u,v,random()*.42]
      },true)
      const top=[[.839,-1.17],[.983,-1.44],[1.032,-.53],[1.012,.48],[.976,.761],[.901,.911],[.816,.921],[.62,1],[.39,1.08],[0,1.09]]
      grid(n,top.length-1,(u,v,i,j)=>{
        const [r,H]=top[j]
        return [pos(u*tau,r,h+cap*(H-(j<3?.91*random():0))),drift,M.snow]
      },true)
      for(let i=0;i<n;i++)if(i%3===1){
        const p=pos(i*tau/n,1,h)
        icicle(...p,cap*range(.21,.54),cap*range(1.71,4.66))
      }
    })
  }
  // Snowy ridges are real 360° geometry. Local ridges keep the light and
  // dark runnels converging on the mountain top at oblique camera angles.
  function alpine(x,y,z,r,h,d,lean,glacial=false,n=58,rows=16,rock=0x4f7093){
    const w=range(-1.31,2.43)
    const radii=new Array(n).fill(0).map((_,i)=>range(-.19,.174)+.183*cos(i*18.85/n))
    grid(n,rows,(u,v,i,j)=>{
      const a=tau*u+w+.17*sin(v*5.7+w)
      const slope=radii[i]+sin(a*6.73+w)*.081
      const taper=pow(1-v,1.297-.21*slope)
      const f=taper*(1.1+slope+.087*sin(a*10.+v*9.7)+range(-.061,.071))
      const Y=v+range(-.049,.051)*taper
      const X=x+r*cos(a)*f+lean*v+.029*r*cos(14.7*v),Z=z+d*sin(a)*f
      const jolt=Y+.23*slope+.119*sin(24.6*u+w)+.057*cos(6.*v)+range(-.116,.071)
      const white=jolt>(glacial?.21:.62)
      // The two banks curve with the sailing line. Taper into a trough
      // below the summit rather than blocking the channel with a peak.
      const s=x<0?-1:1,axis=centreAt(Z),span=(X-axis)*s-9
      const width=9+.5*(span+sqrt(span*span+121.0))
      const bank=.036+.964*smooth(-10,15,span)
      return [[axis+s*width,y+h*Y*bank,Z],white?drift:rock,M.snow,white?.89+range(-.041,.091):range(.68,1.21)]
    },true)
  }
  function driftedBeam(A,B,width=.2,depth=.16){
    const up=[0,.051,0],len=(a,b)=>a.map((k,i)=>k+b[i])
    b.beam(len(A,up),len(B,up),width,depth,drift,M.snow,[0,1,0])
  }
  return {...b,icicle,berg,shelf,alpine,driftedBeam}
}
