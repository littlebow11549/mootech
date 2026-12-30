import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'

// Broad pinnate ferns, drooping foxgloves and two blue darters for the
// water's edge. Positions are relative to the rock, including the rachis.
export function undergrowth(b){
  const {range,pick,group,rod,grid,tube,orb}=b
  const greens=[0x799909,0x578805,0xb0c317,0x438215,0x94b817,0x366019,0x568208]
  function fern(x,y,z,r,count=8,detail=1){
    const phase=range(0,tau)
    for(let l=0;l<count;l++){
      const a=phase+l*2.4,w=r*range(.61,1.24),h=w*range(.54,1.14),pitch=range(.27,1.03)
      const dye=pick(greens),reach=t=>[x+w*cos(a)*t,y+h*t*(1.26-t*pitch),z+w*sin(a)*t]
      const n=detail?12:8
      tube(t=>[...reach(t),r*(.013-.011*t)],n,3,0xdad341,M.fern)
      for(let i=0;i<n;i++)for(const s of sides){
        const t=(i+.21*s+.61)/n
        const L=r*(.033+.136*sin(PI*t)**.71)*(1.19-.47*t),W=r*.059
        grid(2,detail?3:1,(v,u,j,k)=>{
          const [X,Y,Z]=reach(t),f=(2*v-1)*W*(.28+.82*sin(PI*(.15+.85*u)))
          const e=s*L*u*(1.14-.38*t),d=(.14+1.13*t)*L*u+f
          const color=scale(dye,.76+.26*u+.24*t)
          return [[X+d*cos(a)-e*sin(a),Y+L*(.34*sin(PI*u)-.33*u)+.36*f-(j===1?0:.089*L),
            Z+d*sin(a)+e*cos(a)],color,M.fern,1,t,2*v-1,u]
        })
      }
    }
  }
  function spire(x,y,z,h,n=11,angle=0){
    group(x,y,z,angle,h,()=>{
      const bend=range(-.21,.24),path=t=>[bend*t*t,t,.11*t*t]
      tube(t=>[...path(t),.008*(1.07-.7*t)],12,5,0x789c18,M.fern)
      const c=pick([0xe34dce,0xac3dd3,0xc749ee,0x9241ca,0xc72988])
      for(let i=0;i<n;i++){
        const t=i/n,H=.31+.67*t,a=i*2.39,X=path(H),r=.065*(1.41-.81*t)
        group(...X,a,r,()=>{
          const curve=[[.07,0,.05],[.47,.43,.043],[.81,.84,-.06],[.884,1.56,-.51],[1.02,2.12,-1.23],[.93,2.07,-1.11],[.41,1.13,-.4]]
          grid(8,curve.length-1,(u,v,l,j)=>{
            const [R,d,Y]=curve[j],A=tau*u,p=j===4?.21*cos(5*A):0
            const k=d-cos(A)*(j>2?.5:0)*R
            const col=j===4?0xffbbed:j>4?0xffe0fa:c
            return [[R*sin(A),Y+.87*R*cos(A)+p,k],col,M.floret,.71+.3*sin(PI*v),H,cos(A),v]
          },true)
          rod([0,-.23,1.31],[.12,-1.49,2.29],.106,0xffb40c,M.brass,4)
          orb(.12,-1.49,2.29,.217,.24,.216,0xffe449,M.brass,5,3)
        })
      }
      for(let j=0;j<6;j++){
        const a=j*2.11
        grid(2,6,(u,t)=>{
          const d=.21*t,f=(u-.5)*.134*sin(PI*t)
          return [[d*cos(a)-f*sin(a),.03*j+.13*sin(t*2.17)+.32*f,d*sin(a)+f*cos(a)],
            pick(greens),M.fern,1,t,2*u-1,t]
        })
      }
    })
  }
  function dragonfly(x,y,z,s,a,phase){
    group(x,y,z,a,s,()=>{
      const blue=0x04b8fd,lapis=0x085def,ink=0x0e2043
      tube(t=>[0,-.071*t,-.16-1.07*t,.057-.026*t],21,7,(u,t,i,j)=>j%3===1?ink:lapis,M.darter,true)
      orb(0,0,.046,.148,.133,.211,lapis,M.darter,12,7)
      orb(0,.02,.242,.15,.112,.14,ink,M.darter,10,6)
      for(const side of sides){
        orb(side*.107,.057,.294,.089,.094,.081,blue,M.darter,11,6)
        orb(side*.113,.076,.352,.031,.043,.039,ink,M.darter,8,5)
        orb(side*.149,.098,.337,.019,.021,.019,0xd6fffe,M.darter,6,4)
        for(let j=0;j<2;j++){
          grid(19,6,(t,v)=>{
            const f=(2*v-1)*sin(t*PI)**.65*(j?.19:.169)
            const span=t*(j?1.06:1.19)
            return [[side*(.04+span),.066+t*.11+f*.34,.072-.127*j+t*(j?-.438:.256)+f],
              0x8ad9fa,M.wing,1,phase,span,j*.91]
          })
        }
        for(let j=0;j<3;j++){
          const tip=[side*.26,-.168,.11-j*.119]
          rod([side*.081,-.041,.12-j*.062],tip,.019,ink,M.darter,5)
          rod(tip,[side*.201,-.284,.15-j*.12],.014,ink,M.darter,5)
        }
      }
    },-.56,.28,(p,k,q,c,i)=>{q[k]=phase})
  }
  return {...b,fern,spire,dragonfly}
}
