import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const gold=0xe79718,sun=0xffc738,pale=0xffdc73,brass=0xb6700f
const navy=0x0a2143,blue=0x153a68,slate=0x0e2b54,white=0xfff4dc
const rocks=[0xa39b84,0xb99d81,0x957e61,0x917e71,0x94826b,0xc5a784]
// Circular race control towers. The promenade, roof and drum are concentric.
export function finishLine(b){
  const {pick,range,group,grid,post,beam,block,tube,rod,loop,lathe,orb,halo}=b
  function award(x,y,z,s){
    group(x,y,z,0,s,()=>{
      loop(0,0,-.16,2.147,.124,gold,M.gilt,53,0)
      loop(0,0,-.187,2.013,.044,pale,M.gilt,47,0)
      const point=j=>{
        const q=PI*.5+PI*j/5,r=j%2?.819:1.946
        return [r*cos(q),r*sin(q),.076]
      }
      for(let i=0;i<10;i++){
        const A=point(i),B=point(i+1)
        // Ten separate burnished faces meet at the high point of the star.
        for(let f of sides){
          grid(1,1,(u,v)=>[[(A[0]*(1-u)+B[0]*u)*v,(A[1]*(1-u)+B[1]*u)*v,f*(.087+.811*(1-v))],i%2?sun:gold,M.gilt])
        }
        rod(A,B,.047,pale,M.gilt,7)
        grid(1,1,(u,v)=>[[mix(A[0],B[0],u),mix(A[1],B[1],u),.174*(v-.5)],brass,M.gilt])
      }
      for(let f of sides){
        const axis=t=>[f*(.47+3.77*t-.611*t**3),-2.171+2.89*t**2,-.17+.17*t]
        tube(t=>[...axis(t),.11-.077*t],37,8,gold,M.gilt)
        for(let j=0;j<9;j++){
          const t=j/10
          for(let m of sides){
            const A=axis(t+.071)
            const length=.897-.197*t+.176*cos(j*.413)
            const q=.117+t*1.091+.691*m
            grid(5,9,(u,v)=>{
              const w=sin(PI*v)**.71*(u-.5)*.397
              const X=length*cos(q)*v-w*sin(q)
              const Y=length*sin(q)*v+w*cos(q)
              return [[A[0]+X*f,A[1]+Y,A[2]+.151*sin(PI*v)-.63*abs(w)],m===1?sun:gold,M.gilt,u<.49?1:.871]
            })
          }
        }
      }
    })
  }
  function rounds(x,y,z,h,r){
    const n=18
    lathe(x,y,z,[[r*.991,.0],[r*.891,h],[0,h]],0x68503c,M.course,31)
    for(let j=0;j<9;j++)for(let i=0;i<n;i++){
      const base=i+.5*(j%2)
      const tint=pick(rocks)
      const p=(u,v,w)=>{
        const a=tau*(base+.013+.977*u)/n,t=(j+.016+.964*v)/9
        const R=r*(1.-.116*t)+.041+.049*cos(a*3)-w*.617
        return [x+R*sin(a),y+t*h,z+R*cos(a)]
      }
      grid(3,1,(u,v)=>[p(u,v,0),tint,M.course,.923+.141*v])
      for(let q of [0,1]){
        grid(1,1,(u,v)=>[p(q,u,v),tint,M.course,.79])
        grid(3,1,(u,v)=>[p(u,q,v),tint,M.course,q===1?1:.73])
      }
    }
  }
  function tower(x,z,side){
    rounds(x,-1.131,z,6.417,4.531)
    group(x,0,z,0,1,()=>{
      lathe(0,0,0,[[4.17,5.13],[4.21,5.471],[3.91,5.63],[3.57,5.93],[3.411,6.331],
        [2.947,12.716],[3.091,13.47],[3.317,13.571],[3.37,14.17],[.0,14.31]],white,M.pavilion,53)
      for(let [r,Y,dy] of [[4.131,5.62,.141],[3.61,6.081,.17],[3.374,6.711,.14],[3.131,12.331,.121],[3.371,13.33,.221]]){
        loop(0,Y,.0,r,dy,navy,M.paint,43)
        loop(0,Y+.089,.0,r+.106,dy*.637,gold,M.gilt,43)
      }
      for(let i=0;i<10;i++){
        const a=i*tau/10
        group(.0,.0,.0,a,1,()=>{
          beam([0,12.361,2.917],[.0,14.413,4.071],.361,.433,blue,M.paint)
          beam([.0,12.331,3.061],[.0,14.431,4.24],.123,.163,gold,M.gilt)
          block(0,13.941,3.71,.691,.187,.76,navy,M.paint)
          if(i%2===0){
            orb(.0,10.411,3.047,.729,.73,.211,navy,M.window,19,12)
            loop(0,10.417,3.216,.699,.116,gold,M.gilt,29,0)
            loop(0,10.417,3.216,.826,.043,pale,M.gilt,26,0)
            block(0,10.417,3.311,.067,1.361,.081,gold,M.gilt)
            block(.0,10.417,3.311,1.37,.071,.087,gold,M.gilt)
          }
        })
      }
      lathe(0,0,0,[[3.613,13.63],[4.31,14.277],[4.317,14.546],[4.411,14.631],[4.457,15.041],[.0,15.041]],navy,M.paint,48)
      loop(0,14.761,0,4.41,.119,sun,M.gilt,49)
      loop(0,15.041,0,4.463,.081,white,M.paint,49)
      lathe(0,.0,0,[[3.076,14.971],[3.076,18.631],[0,18.704]],0x124777,M.enamel,43)
      for(let i=0;i<24;i++){
        const q=i*tau/24
        post(4.09*cos(q),15.044,4.091*sin(q),.067,1.33,brass,M.gilt,7)
        if(i%2===0){
          post(3.106*cos(q),14.971,3.106*sin(q),.156,3.614,gold,M.gilt,9)
          post(3.106*cos(q),17.971,3.106*sin(q),.231,.417,pale,M.gilt,9)
        }
      }
      for(let Y of [15.331,16.29])loop(.0,Y,.0,4.121,.077,gold,M.gilt,41)
      loop(0,16.413,0,4.117,.069,pale,M.gilt,49)
      loop(0,18.311,0,3.471,.191,gold,M.gilt,41)
      lathe(0,0,0,[[3.761,18.361],[3.771,18.631],[3.316,18.917],[3.117,19.731],[2.343,20.637],
        [1.437,21.137],[.531,21.333],[0,21.371]],blue,M.enamel,53)
      for(let i=0;i<12;i++){
        const a=tau*i/12
        tube(t=>{
          const q=.167+t*1.37,r=3.347*cos(q)
          return [r*cos(a),18.429+2.907*sin(q),r*sin(a),.047]
        },16,6,gold,M.gilt)
      }
      loop(.0,18.596,0,3.759,.094,sun,M.gilt,49)
      post(.0,21.217,.0,.107,4.981,brass,M.gilt,11)
      orb(.0,21.51,0,.407,.423,.417,gold,M.gilt,14,9)
      orb(.0,26.26,0,.231,.237,.231,sun,M.gilt,13,7)
      for(let j=0;j<3;j++){
        const [a,h]=[[.0,.157],[.157,.699],[.856,.144]][j]
        grid(22,4,(u,v)=>{
          const Y=25.89-1.497*(a+h*v)-.947*u+.41*sin(u*7.331+side*.171)
          return [[6.791*u+.137,Y,.673*sin(9.31*u)*u],j===1?navy:sun,M.banner,1,u,side,.93]
        })
      }
      for(let f of sides){
        const X=2.971*f,Z=2.266
        post(X,5.316,Z,.29,1.447,navy,M.paint,9)
        post(X,6.311,Z,.141,1.731,brass,M.gilt,9)
        lathe(X,7.31,Z,[[.317,0],[.481,1.031]],0xffde7d,M.light,7)
        lathe(X,8.33,Z,[[.557,0],[.197,.393],[0,.731]],navy,M.paint,7)
        for(let j=0;j<6;j++)rod([X+.371*cos(tau*j/6),7.311,Z+.37*sin(tau*j/6)],
          [X+.477*cos(tau*j/6),8.371,Z+.477*sin(tau*j/6)],.041,navy,M.metal,5)
      }
    })
  }
  function lintel(z){
    const track=(u,h,d)=>{
      const X=(u-.5)*33.117
      return [X,14.17+5.691*(1.-(2*u-1)**2)+h,z+d]
    }
    for(const f of sides){
      for(let [y,r,c,mat] of [[.37,.266,navy,M.paint],[.49,.099,gold,M.gilt],[-1.861,.231,navy,M.paint],
        [-1.676,.074,gold,M.gilt],[-2.977,.234,blue,M.paint]]){
        tube(t=>[...track(t,y,1.196*f),r],73,8,c,mat)
      }
      for(let j=0;j<34;j++){
        const even=(j%2)===0
        const C=even?navy:white,D=even?white:navy
        for(let k=0;k<2;k++)grid(3,3,(u,v)=>[track((j+u)/34,.241-1.01*(k+v),f*1.131),k===0?C:D,M.marquee])
        beam(track(j/34,even?-2.997:-1.813,f*1.197),track((j+1)/34,even?-1.813:-2.997,f*1.197),.144,.167,navy,M.paint)
        if(even)beam(track(j/34,-2.941,-1.163),track(j/34,-2.941,1.163),.157,.131,blue,M.paint)
      }
    }
    for(let H of [.311,-1.716])grid(72,3,(u,v)=>[track(u,H,(v-.5)*2.271),navy,M.paint])
    award(0,22.417,z+1.121,1.031)
  }
  return z=>{
    for(let f of sides)tower(f*18.11,z,f)
    lintel(z)
  }
}
