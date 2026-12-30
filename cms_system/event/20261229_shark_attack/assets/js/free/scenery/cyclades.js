import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const white=0xfff6ed,chalk=0xeee5d8,cream=0xfbe6ca,stone=0xb69e7f
const blue=0x0749a3,marine=0x073e85,navy=0x113158,brass=0xd79a42
export function cyclades(b){
  const {range,pick,group,grid,block,beam,rod,loop,tube,post,orb,lathe,arch,window,cascadeGarden,
    flowerPot,blades,halo,hawser,sprayFlower,rose,tree,crown}=b
  function crossFinial(x,y,z,s){
    post(x,y,z,.092*s,1.163*s,white,M.limewash,9)
    block(x,y+.757*s,z,.917*s,.141*s,.154*s,white,M.limewash)
    orb(x,y,z,.24*s,.161*s,.241*s,brass,M.brass,11,6)
  }
  function dome(x,y,z,r,high=1){
    group(x,y,z,0,r,()=>{
      post(0,-.736,0,1.017,.797,white,M.limewash,41)
      for(const d of [-.674,-.147,.0,.064]){
        loop(0,d,0,1.014,d===0?.059:.024,d===-.147?chalk:white,M.limewash,39)
      }
      grid(63,19,(u,v)=>{
        const theta=u*tau,h=v*PI*.5
        const R=cos(h)*(.983+.002*cos(47*theta))
        return [[R*cos(theta),.066+.731*high*sin(h),R*sin(theta)],blue,M.enamel,.81+.246*v]
      },true)
      for(let j=0;j<11;j++){
        group(0,0,0,tau*j/11,1,()=>{
          orb(0,-.364,1.019,.119,.118,.021,navy,M.window,13,7)
          loop(0,-.364,1.027,.123,.016,cream,M.limewash,17,0)
          loop(0,-.364,1.036,.108,.011,marine,M.paint,13,0)
          for(let k=0;k<4;k++){
            const A=PI*k/4
            rod([-.106*cos(A),-.364-.106*sin(A),1.043],[.106*cos(A),-.364+.106*sin(A),1.043],.007,blue,M.paint,4)
          }
        })
      }
      lathe(.0,.051+.731*high,.0,[[.089,0],[.086,.041],[.041,.057],[.019,.109]],brass,M.brass,13)
      crossFinial(0,.137+.731*high,0,.231)
    })
  }
  function brassBell(x,y,z,s){
    group(x,y,z,0,s,()=>{
      post(.0,1.343,.0,.073,1.441,0x533723,M.elm,8)
      block(0,1.667,0,2.831,.177,.297,0x683a20,M.elm)
      lathe(0,0,0,[[.031,.0],[.681,.0],[.793,.113],[.72,.227],[.561,.401],[.433,1.113],[.291,1.293],[.071,1.376]],
        0xba7829,M.ormolu,26)
      for(const [r,h] of [[.454,1.113],[.534,.611],[.669,.277],[.781,.117]])loop(0,h,0,r,.048,brass,M.ormolu,21)
      orb(.0,-.134,0,.163,.166,.159,0x4c3226,M.metal,12,8)
      post(0,-.097,0,.053,.781,0x462512,M.metal,8)
      for(const f of sides)rod([.0,1.433,0],[1.161*f,1.669,.0],.047,0x4b2c18,M.rope)
    })
  }
  function belfry(x,y,z,s,angle=.0){
    group(x,y,z,angle,s,()=>{
      block(0,2.31,0,4.171,4.73,2.461,white,M.limewash)
      for(let j=0;j<2;j++){
        const Y=4.63+j*3.831
        const w=1.731-j*.116
        block(0,Y,0,2*w+1.227,.341,2.33,white,M.limewash)
        block(0,Y+.176,0,2*w+1.37,.093,2.471,chalk,M.limewash)
        for(const f of sides){
          block(w*f,Y+1.38,0,.71,2.471,1.93,white,M.limewash)
          block((w+.143)*f,Y+1.38,.971,.39,2.487,.271,chalk,M.limewash)
          for(const h of [.349,2.371,2.617])block(w*f,Y+h,0,.911,.166,2.21,cream,M.limewash)
        }
        arch(0,Y+2.457,0,w-.347,1.167,1.943,.711,white,21)
        arch(0,Y+2.471,1.077,w-.441,1.017,.183,.117,chalk,21)
        arch(0,Y+2.471,1.033,w+.136,1.537,.191,.096,cream,21)
        brassBell(0,Y+1.111,0,1.011-j*.126)
      }
      crossFinial(0,12.619,0,1.041)
    })
  }
  function lantern(x,y,z,s=1){
    group(x,y,z,0,s,()=>{
      lathe(0,0,0,[[.093,-.34],[.266,-.181],[.351,.367],[.071,.516]],0xffbe56,M.plaster,7)
      for(let j=0;j<6;j++){
        const a=tau*j/6
        rod([.273*cos(a),-.213,.273*sin(a)],[.371*cos(a),.341,.371*sin(a)],.027,0x743613,M.elm,6)
      }
      lathe(0,0,0,[[.096,-.516],[.31,-.361],[.33,-.246]],0x663719,M.ormolu,7)
      lathe(0,0,0,[[.43,.326],[.443,.39],[.127,.584],[.086,.681]],0x63381e,M.ormolu,7)
      loop(0,.766,.0,.127,.021,0x63381e,M.ormolu,11,0)
      halo(.0,.0,.33,.916,.971,0xff8c18,.29)
    })
  }
  function portal(x,y,z,s,angle=0){
    group(x,y,z,angle,s,()=>{
      for(let j=0;j<19;j++){
        const X=j/9-1,w=1.273
        const Y=3.281+1.47*sqrt(max(0,1-X*X))
        block(X*w,Y*.5,.0,w/9-.011,Y,.196,j%2?blue:marine,M.paint)
      }
      for(const f of sides){
        for(let j=0;j<9;j++)block(1.613*f,.187+.371*j,.137,.51,.359,.563,pick([cream,0xe6d4bb,0xdbc2a0]),M.course)
        block(1.619*f,3.207,.19,.666,.21,.691,white,M.limewash)
        loop(.337*f,1.957,.217,.159,.046,brass,M.ormolu,17,0)
        orb(.337*f,2.117,.167,.106,.073,.116,brass,M.ormolu,8,5)
        lantern(f*2.391,2.94,.41,.579)
        flowerPot(2.457*f,.0,.811,1.137)
        tree(2.457*f,.813,.811,1.211,[0x526317,0x748322,0x497132],4)
      }
      for(let j=0;j<21;j++){
        const c=pick([0xffdfb6,0xecd9be,0xffedd2,0xd8c8b0])
        const point=(u,v,k)=>{
          const a=PI*(j+u*.963)/21
          return [(1.361+.531*v)*cos(a),3.237+(1.441+.496*v)*sin(a),k]
        }
        grid(1,1,(u,v)=>[point(u,v,.391),c,M.course])
        grid(1,1,(u,v)=>[point(u,0,.391*v),c,M.course])
        grid(1,1,(u,v)=>[point(u,1,.391*v),c,M.course])
      }
      arch(.0,3.237,-.031,1.336,1.437,.561,.536,cream,27)
    })
  }
  return {...b,portal,dome,belfry,lantern,crossFinial}
}
