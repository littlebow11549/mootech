import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const chestnut=[0x9b572e,0x83512f,0xa97441,0x88502a,0x713615,0xb8783f]
const slate=[0x706659,0x918379,0x5e605b,0x656160]
export function trail(b){
  const {rod,post,pick,loop,beam,lathe,range,random,group,tube,grid,block,orb,ashlar}=b
  function rail(p,q,r){
    const [x,y,z]=p
    rod(p,q,r,0x955b2c,M.wood,9,r*.91,true)
    const glow=a=>[a[0]-.02,a[1]+r*.69,a[2]+r*.36]
    rod(glow(p),glow(q),r*.284,0xd09857,M.wood,5,r*.257)
  }
  function stairway(path,w=2.86){
    const point=(t,s,raise=0,u=1)=>{
      const [x,y,z]=path(t),[dx,dy,dz]=sub(path(min(1,t+.004)),path(max(0,t-.004)))
      const inv=w*.47*u/Math.hypot(dx,dz)
      return [x-dz*s*inv,y+raise,z+dx*s*inv]
    }
    const n=53,sections=13
    for(let i=0;i<n;i++){
      const t=(i+.5)/n,pt=path(t)
      const left=point(t,-1,0,1.14+range(-.024,.07)),right=point(t,1,0,1.12)
      const step=sub(path((i+1)/n),path(i/n))
      const width=Math.hypot(step[0],step[2])
      beam(left,right,width*.967,.207,pick(chestnut),M.wood,[0,1,0])
      const [x,y,z]=pt
      for(const s of sides){
        const [X,Y,Z]=point(t,s,0,.81)
        post(X,Y+.103,Z,.049,.009,0x413425,M.metal,5)
        if(i%2===1){
          const h=.116
          beam([X,Y+h,Z],[mix(X,x,.57),Y+h,Z+.041],.041,.019,0xbd8b58,M.wood,[0,1,0])
        }
      }
    }
    for(const s of sides){
      for(let i=0;i<=sections;i++){
        const t=i/sections,u=(i+1)/sections
        const [x,y,z]=point(t,s)
        post(x,y-.57,z,.159,2.29,pick(chestnut),M.wood,10,.138)
        post(x,y+1.69,z,.14,.058,0xc2935f,M.wood,10,.126)
        for(let j=0;j<3;j++)loop(x,y+1.06+.048*j,z,.169,.028,0xd0a272,M.rope,10)
        for(const d of [-.269,1.22])loop(x,y+d,z,.167,.025,0x302a22,M.steel,11)
        if(i<sections){
          for(const r of [1.43,.66]){
            rail(point(t,s,r),point(u,s,r),r>1?.127:.087)
          }
          for(const r of [-.38,-.211])beam(point(t,s,r,.91),point(u,s,r,.91),.244,.229,0x583819,M.wood,[0,1,0])
        }
        if(s>0&&i%2===0){
          const foot=point(t,-1,-3.11,2.67)
          beam([x,y-.29,z],foot,.313,.341,0x86542e)
          beam(point(t,1,-.46,1.23),point(t,-1,-.46,2.61),.29,.391,0x764328)
          rod([x,y-.23,z],[x,y-.23,z+.25],.077,0x342826,M.steel,7,.071,true)
        }
      }
    }
  }
  function pavilion(x,y,z,size,angle=.0){
    group(x,y,z,angle,size,()=>{
      lathe(0,-1.61,0,[[6.11,-2.31],[6.86,.11],[6.43,1.07],[6.63,1.41],[6.61,1.74],[0,1.74]],0x9d8862,M.mortar,16)
      const point=(a,y,r=3.34)=>[r*cos(a),y,r*sin(a)]
      const green=0x1f7c6a,brass=0xc48831
      for(let i=0;i<8;i++){
        const a=i*PI*.25,next=a+PI*.25
        const [X,,Z]=point(a,0)
        lathe(X,.13,Z,[[.36,0],[.36,.34],[.24,.48],[.212,3.88],[.354,4.17],[.346,4.53]],0x835129,M.wood,9)
        for(const Y of [.56,3.87,4.23])post(X,Y,Z,.263,.099,brass,M.brass)
        for(const h of [1.18,.26,4.09,4.38]){
          beam(point(a,h),point(next,h),.21,.17,h<2?0xaf6f39:0x573920,M.wood,[0,1,0])
        }
        for(let j=0;j<6;j++){
          const [x,,z]=lerp(point(a,0),point(next,0),(j+.5)/6)
          post(x,.31,z,.063,.88,0xb07a39,M.wood,5)
        }
        for(const s of sides){
          beam(point(a,3.07),lerp(point(a,4.1),point(a+s*PI/4,4.1),.4),.171,.211,0x72411d)
          beam(point(a,3.49),point(a,4.41,4.64),.194,.193,0x592d11)
        }
        const [px,,pz]=point(a,0,6.11)
        lathe(px,.13,pz,[[.29,0],[.26,1.17],[.34,1.31],[.27,1.51],[.013,1.64]],0xb49d7b,M.mortar,7)
        if(i!==2)for(const h of [.66,1.29])beam(point(a,h,6.11),point(next,h,6.11),.15,.154,0xa17a4d,M.wood,[0,1,0])
        const roof=(u,v)=>{
          const f=(v*4.64+.17)*(1+.032*sin(v*3.42))
          const Y=7.42-2.98*v**.71+.291*v**4*(2*u-1)**4
          return lerp(point(a,Y,f),point(next,Y,f),u)
        }
        grid(13,8,(u,v)=>[roof(u,v),green,M.metal,.68+.27*v+.14*cos(12*tau*u)])
        for(let j=0;j<6;j++)tube(t=>[...roof(j/6,t),j?.034:.072],9,4,j?0x36887c:brass,j?M.metal:M.brass)
        for(const s of [0,.14])tube(t=>{
          const [x,y,z]=roof(t,1);return [x,y-s,z,.11]
        },9,5,s?0x733c1c:0x945927,M.wood)
      }
      lathe(0,7.29,0,[[.51,0],[.46,.18],[.23,.38],[.295,.52],[.081,.87],[.021,1.61]],brass,M.brass,11)
      orb(0,8.06,0,.26,.23,.26,0xeebb45,M.brass)
    })
  }
  return {...b,stairway,pavilion}
}
