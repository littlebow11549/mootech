import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'


const gold=0xd39b44,brass=0xe0af65,bronze=0x724a29
export function relics(b){
  const {group,grid,post,loop,lathe,tube,orb,halo,rod,cone,paper,roof}=b
  function chain(x,y,z,top,s){
    const d=.467*s,n=Math.ceil((top-y)/d)+1
    for(let j=0;j<n;j++){
      group(x,y+d*j,z,j%2?.83:-.77,s,()=>{
        loop(0,0,0,.161,.043,j%4?bronze:gold,M.ormolu,7,0,1.83)
      })
    }
  }
  function bell(x,y,z,s){
    chain(x,y+s*1.361,z,29.461,s*.871)
    group(x,y,z,0,s,()=>{
      loop(0,1.242,0,.15,.067,gold,M.ormolu,11,0,1.141)
      lathe(0,0,0,[[.0,-.03],[.531,-.03],[.621,.11],[.596,.217],[.39,.417],[.313,.914],[.171,1.091],[.046,1.157]],
        bronze,M.ormolu,16)
      for(const [r,h] of [[.373,.576],[.346,.644],[.607,.177],[.584,.091],[.269,1.016]])loop(.0,h,.0,r,.041,brass,M.ormolu,16)
      post(.0,-.341,0,.057,.571,bronze,M.ormolu,6)
      orb(0,-.311,0,.139,.139,.139,gold,M.ormolu,11,6)
      for(let j=0;j<11;j++){
        const a=tau*j/11
        orb(.441*cos(a),.32,.441*sin(a),.059,.061,.058,gold,M.ormolu,7,3)
      }
      halo(.0,.08,.14,.971,.371,0xffbe6a,.179)
    })
  }
  function pearl(x,y,z,s=1){
    chain(x,y+s*1.791,z,29.461,.811*s)
    group(x,y,z,0,s,()=>{
      orb(0,0,0,1.64,1.66,1.64,0xf4d489,M.nacre,27,17)
      halo(0,.26,1.711,2.71,2.61,0xffbc3d,.77)
      lathe(0,0,0,[[.041,-2.31],[.36,-2.076],[.491,-1.84],[.83,-1.749],[1.227,-1.39],[1.471,-.903],
        [1.256,-.841]],gold,M.ormolu,21)
      for(let i=0;i<13;i++){
        const a=i*tau/13
        const petal=(u,v)=>{
          const A=a+.266*(u*2-1)*sin(PI*v)**.727
          const f=1-abs(2*u-1)
          const r=.617+1.21*sin(v*PI*.51)+.11*f*sin(v*PI)
          return [r*cos(A),-1.881+1.761*v-.086*f*sin(v*PI),r*sin(A)]
        }
        grid(5,8,(u,v)=>[petal(u,v),i%2===0?bronze:gold,M.ormolu,.8+.47*u])
        for(const u of [0,.5])tube(t=>[...petal(u,t),.049],9,5,brass,M.ormolu)
        const q=petal(.5,.61)
        orb(...q,.098,.119,.098,0x21a468,M.celadon,7,4)
      }
      lathe(0,0,0,[[.917,1.384],[.81,1.514],[.463,1.71],[.161,1.83],[.097,2.131]],gold,M.ormolu,20)
      for(let i=0;i<11;i++){
        const a=i*tau/11
        orb(.67*cos(a),1.59,.67*sin(a),.164,.12,.164,brass,M.ormolu,9,5)
      }
      loop(.0,-2.363,.0,.201,.051,brass,M.ormolu,13,0)
      halo(-.61,.83,1.394,.866,.591,0xffede2,.741)
    })
  }
  return {...b,pearl,bell,chain}
}
