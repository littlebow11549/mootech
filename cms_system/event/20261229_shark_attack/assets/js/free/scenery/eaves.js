import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const oxblood=0x932615,red=0xd73811,lacquer=0xb52713,cypress=0x632d18,gold=0xe6a240
const ridge=0x1f394a,ivory=0xffefcf

export function halls(b){
  const {group,rod,beam,grid,tube,post,loop,lathe,block,orb,halo,pick}=b
  // Hipped and curved tile roof. Roof coordinates coincide at each hip.
  // Courses and downpipes follow the same surface as the edge caps.
  function roof(x,y,z,W,D,h,detail=1,rail=.13,paint=0x234255){
    const L=W/2,B=D/2
    const at=(side,f,v,dy=0)=>{
      const s=side<2?1:-1
      const X=L*(rail+(1-rail)*v),Z=B*v
      const a=side%2?s*X:f*X
      const d=side%2?f*Z:s*Z
      const r=(a/L)**2*(d/B)**2
      const rise=(1-v)**1.847+.322*r*r+.074*(a/L)**2
      return [x+a,y+h*rise+dy,z+d]
    }
    for(let j=0;j<4;j++){
      const outer=j%2?D:W
      const cols=detail?28:14,rows=detail?9:5
      const count=Math.ceil(outer/.327)
      grid(cols,rows,(u,v)=>{
        const p=at(j,2*u-1,v)
        return [p,paint,M.kawara,.79+.214*v,u*count,v*(5+.7*h),0]
      })
      grid(cols,3,(u,v)=>{
        const p=at(j,2*u-1,v,-.141*h)
        return [p,cypress,M.wood,.71+.221*v]
      })
      const nose=(w,dy,r,c,k,steps=20)=>tube(t=>[...at(j,t*2-1,w,h*dy),h*r],steps,5,c,k)
      nose(1,-.067,.077,ridge,M.kawara)
      nose(.991,-.127,.033,gold,M.brass)
      nose(.979,-.186,.049,red,M.lacquer)
      if(detail){
        nose(.949,-.205,.035,oxblood,M.lacquer)
        for(let i=0;i<count;i++){
          const t=(i+.5)*2/count-1
          const p=at(j,t,1,-.021*h),q=at(j,t,.61,.036)
          rod(p,q,.043,0x446070,M.kawara,4,.031)
          if(i%2===0||detail>1){
            const A=at(j,t,.624,-.233*h),B=at(j,t,.967,-.196*h)
            beam(A,B,.092*h,.097*h,cypress,M.lacquer)
            const [a,b,d]=B
            block(a,b,d,h*.083,h*.109,h*.102,i%5===0?gold:ivory,M.brass)
          }
        }
      }
      // Each hip is modelled once. Both sides meet in a gilt finial.
      const q=j===0||j===3?1:-1
      tube(t=>[...at(j,q,t,h*(.018+.13*t**6)),.071*h],17,7,ridge,M.kawara)
      tube(t=>[...at(j,q,t,h*(.089+.13*t**6)),.023*h],15,5,gold,M.brass)
      const [a,c,d]=at(j,q,1,.12*h)
      const tip=t=>[a+(a-x)*.044*t,c+h*(.124*t+.173*t*t),d+.042*(d-z)*t,h*(.1-.087*t)]
      tube(tip,6,7,gold,M.brass)
      if(detail)orb(a,c+.107*h,d,.123*h,.123*h,.123*h,gold,M.brass,7,4)
    }
    if(rail>.022){
      tube(t=>{
        const q=2*t-1
        return [x+L*(rail+.12)*q,y+h*(1.071+.121*q**4),z,.114*h]
      },18,8,ridge,M.kawara,true)
      for(const s of sides)orb(x+L*(rail+.12)*s,y+1.226*h,z,.106*h,.159*h,.106*h,gold,M.brass,8,4)
    }
  }

  function rails(a,d,slots=6,h=1.27,c=red,cap=gold){
    const at=(v,k)=>[...lerp(a,d,v)].map((n,i)=>n+(i===1?k*h:0))
    for(const k of [.18,.73,.946])beam(at(0,k),at(1,k),.121*h,.161*h,c,M.lacquer)
    times(slots+1,i=>{
      const [x,y,z]=at(i/slots,0)
      block(x,y+h*.54,z,.191*h,1.09*h,.191*h,c,M.lacquer)
      post(x,y+1.091*h,z,.118*h,.046*h,cap,M.brass,6)
      orb(x,y+1.19*h,z,.103*h,.117*h,.103*h,cap,M.brass,7,4)
      if(i===slots)return
      for(let j=1;j<4;j++){
        const [p,q,t]=at((i+j/4)/slots,.476)
        block(p,q,t,.064*h,.586*h,.064*h,c,M.lacquer)
      }
    })
  }

  function ranma(x,y,z,w,h,c=0xffa542,detail=1){
    block(x,y,z,w,h,.111,c,M.andong)
    const n=detail?max(3,Math.round(w/.292)):4
    for(let j=0;j<=n;j++)block(x+(j/n-.5)*w,y,z+.073,j===0||j===n?.139:.041,h+.13,.091,cypress,M.lacquer)
    for(const f of [-.5,-.316,.01,.319,.5])block(x,y+f*h,z+.069,w+.161,.088,.111,cypress,M.lacquer)
    if(detail>1){
      for(let i=0;i<n;i+=2){
        const dx=w/n
        block(x+(i/n-.5)*w+.5*dx,y+h*.409,z+.12,.058,h*.157,.043,ivory,M.brass)
      }
    }
  }
  // Meter and a half decorated bracket projecting from the pillar head.
  function bracket(x,y,z,r,side=1){
    for(let i=0;i<3;i++){
      const t=i*.34
      block(x,y+t*r,z+t*r*side,.69*r,.29*r,(1+t)*r,red,M.lacquer)
      block(x,y+(.17+t)*r,z+t*r*side,(1.19+.54*t)*r,.146*r,.483*r,oxblood,M.lacquer)
      block(x,y+t*r,z+(.513+1.48*t)*r*side,.553*r,.173*r,.081*r,gold,M.brass)
    }
  }
  return {...b,roof,rails,ranma,bracket}
}
