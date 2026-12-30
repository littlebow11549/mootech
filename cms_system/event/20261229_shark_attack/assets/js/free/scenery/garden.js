import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const granite=0x7a7368,felsite=0x696564,cypress=0x4b2c1c
export function gardenCourt(b){
  const {group,grid,lathe,block,range,orb,beam,loop,rod,post,tube,halo,spur,wash,froth,blades,pick}=b
  function toro(x,y,z,r,angle=.16,moss=true){
    group(x,y,z,angle,r,()=>{
      const stone=(y,w,h,c=granite,k=1)=>block(0,y,0,w,h,w,c,M.footing,k)
      stone(.19,1.79,.41,felsite)
      stone(.503,1.47,.253,granite,.79)
      stone(1.39,1.03,1.7,granite,.71)
      stone(2.24,1.476,.37,felsite,1.13)
      stone(2.53,1.631,.21)
      stone(3.08,1.193,1.04,0xff8e24)
      block(0,3.08,0,1.271,1.09,1.27,0xff9227,M.andong)
      for(const s of sides)for(const f of sides)block(.623*s,3.126,.623*f,.231,1.07,.231,felsite,M.footing)
      for(const s of sides){
        block(0,3.11,s*.671,1.27,.053,.06,cypress,M.wood)
        block(s*.671,3.11,0,.06,.053,1.27,cypress,M.wood)
        for(const i of [-1,0,1]){
          block(i*.231,3.121,s*.681,.046,1.07,.057,cypress,M.wood)
          block(s*.681,3.121,i*.231,.057,1.07,.046,cypress,M.wood)
        }
      }
      stone(3.69,1.56,.253)
      stone(3.911,2.47,.244,felsite,.97)
      for(let k=0;k<4;k++){
        const side=k%2?1:-1
        grid(12,9,(u,v)=>{
          const w=mix(.206,1.26,v),a=side*w,d=w*(2*u-1)
          const h=4.85-.876*v**.693+.138*(v*(u*2-1))**4
          return [[k<2?a:d,h,k<2?d:a],moss&&v<.537?0x706432:granite,M.footing,.91+.16*u]
        })
      }
      lathe(0,4.71,0,[[.27,0],[.253,.16],[.316,.273],[.342,.41],[.27,.61],[.081,.72],[0,.813]],felsite,M.footing,13)
      halo(0,3.11,.796,2.43,2.43,0xff9e39,.54)
      halo(0,3.11,.846,.931,.926,0xffc140,.36)
    })
  }

  function steps(x,y,z,a,n,w=4.71,R=.368,F=.636){
    group(x,y,z,a,1,()=>{
      for(let i=0;i<n;i++){
        const h=(i+1)*R,depth=F*i
        block(0,.5*h-.51,-depth,w,h+1.02,F*1.037,i%2?0x827769:0x8a8371,M.footing)
        block(0,h-.083,-depth+.034,w+.026,.171,F*1.092,0xb1a189,M.footing)
        block(0,h-.196,-depth+.016,w+.021,.074,F*1.067,0x544b41,M.footing)
        for(const side of sides){
          const X=(w*.5+.321)*side
          block(X,h*.5-.39,-depth,.664,h+1.081,F*1.037,felsite,M.footing)
          block(X,h+.171,-depth,.737,.259,F,granite,M.footing)
          if(i%5===0)blades(X-side*.264,h+.034,-depth,.23,.41,7,[0x75912a,0x7fa829,0x96aa21])
        }
      }
    })
  }
  function rockery(x,z,h,w,d,y=-1.671,detail=1,c=[0x514847,0x584e45,0x565755,0x4c534f,0x475054]){
    const n=detail?14:10
    spur(x,y,z,w,h-y,d,range(-.311,.571),.234,0,range(-.12*w,.17*w),n,c,M.moss)
    if(!detail)return
    for(let j=0;j<5;j++){
      const a=tau*(j+.3)/5
      const X=x+w*.781*cos(a),Z=z+d*.738*sin(a)
      const H=mix(y,h,range(.396,.876))
      spur(X,y,Z,w*range(.174,.479),H-y,d*range(.24,.58),a,.312,0,.27,9,c,M.moss)
      if(H>.073)blades(X,H-.14,Z,range(.251,.438),range(.231,.737),9,[0x788b2e,0x95b332,0xb4b13f])
    }
  }

  function crane(x,y,z,s,angle=0,dark=false){
    const c=dark?0x1b2329:0xf2f5fd
    group(x,y,z,angle,s,()=>{
      for(const e of sides){
        const d=e*.064
        rod([d,0,d],[.141,.341,d],.022,0x735a32,M.wood,6)
        rod([.141,.341,d],[d,.863,d],.019,0x6d5d41,M.wood,6)
        for(let j=0;j<3;j++)rod([d,.011,d],[d+.117,.019,d+.058*(j-1)],.016,0x655430,M.wood,5)
      }
      group(0,.89,0,0,1,()=>{
        orb(0,0,0,.506,.214,.183,c,M.ivory,13,7)
        for(const f of sides){
          orb(-.103,.019,.123*f,.377,.156,.064,c,M.ivory,11,5)
          for(let j=0;j<6;j++)rod([-.11+j*.041,.064,f*.131],[-.67,-.057+.017*j,f*.103],.057,c,M.ivory,6,.01)
        }
      },0,.533)
      tube(t=>[...ease([.263,1.044,0],[.611,1.341,0],[.136,1.523,0],[.551,1.807,0],t),.056+.066*(1-t)**2],23,9,c,M.ivory)
      orb(.591,1.814,0,.187,.108,.089,c,M.ivory,11,6)
      rod([.697,1.803,0],[1.086,1.747,0],.043,dark?0xa98245:0xcfa339,M.brass,7,.003)
      for(const f of sides)orb(.631,1.837,f*.087,.024,.024,.024,0x201806,M.metal,6,4)
      rod([.533,1.897,0],[.234,1.886,.011],.047,0x263548,M.paint,6,.006)
    })
  }
  return {...b,toro,steps,rockery,crane}
}
