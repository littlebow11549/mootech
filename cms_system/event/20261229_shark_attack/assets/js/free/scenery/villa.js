import {M,sin,cos,tau,PI,abs,min,max,mix,color,scale,times,sides} from './mesh.js?v=sr35'
const cream=0xffe7bf,plaster=0xffdb9d,ochre=0xf2a041
const white=0xfff9df,blue=0x155996,navy=0x08254a,brass=0xe29127
export function architecture(b){
  const {grid,tube,rod,loop,lathe,block,quad,beam,orb,post,pick,flowerPot,cascadeGarden}=b
  function arch(x,y,z,r,h,d,width,c=cream,n=15){
    for(const s of sides){
      grid(n,1,(u,v)=>[[x+cos(u*PI)*(r+width*v),y+sin(u*PI)*(h+width*v),z+s*.5*d],c,M.stucco])
    }
    for(const side of [0,1])grid(n,1,(u,v)=>[[x+cos(u*PI)*(r+width*side),y+sin(u*PI)*(h+width*side),z+(v-.5)*d],c,M.stucco])
  }
  function rail(x,y,z,w,n,h=1.3){
    block(x,y+.17,z,w,.33,.64,cream,M.stucco)
    block(x,y+h,z,w,.19,.67,white,M.stucco)
    for(let i=0;i<=n;i++){
      const X=x+(i/n-.5)*w
      if(i%6===0||i===n){
        block(X,y+h*.5,z,.66,h,.66,cream,M.stucco)
        block(X,y+h+.14,z,.83,.11,.83,white,M.stucco)
      }else lathe(X,y,z,[[.17,.25],[.11,h*.38],[.19,h*.56],[.078,h*.84],[.14,h-.08]],white,M.stucco,6)
    }
  }
  function window(x,y,z,w,h,shutters=true){
    block(x,y,z,w,h,.18,navy,M.window)
    arch(x,y+h*.46,z+.082,w*.55,w*.49,.26,.21,cream,11)
    grid(11,1,(u,v)=>[[x+cos(u*PI)*w*.52*v,y+h*.46+sin(PI*u)*v*w*.5,z+.071],blue,M.window])
    for(const s of sides){
      block(x+.57*w*s,y,z+.084,.168,h,.22,cream,M.stucco)
      if(shutters){
        block(x+.853*w*s,y,z+.17,w*.42,h,.131,blue,M.paint)
        times(9,j=>block(x+.853*w*s,y+h*(j/9-.41),z+.26,.32*w,.059,.11,0x3385bd,M.paint))
      }
    }
    for(let k=0;k<2;k++)block(x,y+h*(.09+k*.39),z+.15,w,.069,.082,white)
    block(x,y+w*.23,z+.16,.063,h+.42*w,.084,white)
    block(x,y-h*.5-.071,z+.17,w+.53,.19,.4,cream,M.stucco)
  }
  function villa(x,y,z,w,h,d,c,n=3,flowers=false){
    block(x,y+h*.5,z,w,h,d,c,M.stucco)
    block(x,y+h-.11,z,w+.27,.27,d+.32,cream,M.stucco)
    for(const s of sides){
      const a=x+s*w*.5
      block(a,y+.5*h,z+d*.5,.34,h,.39,cream,M.stucco)
      for(let j=0;j<4;j++)block(a,y+.41+j*.5,z+d*.5,.57,.31,.52,cream,M.stucco)
    }
    const f=z+d*.5
    for(let i=0;i<n;i++){
      const X=x+w*((i+.5)/n-.5),w1=min(1.77,w/n*.39)
      window(X,y+h*.49,f+.034,w1,min(h*.51,2.54),true)
      if(flowers)flowerPot(X,y+.55,f+.51,.81)
    }
    if(flowers)rail(x,y+.13,f+.74,w+.46,14,1.06)
    const a=w*.5+.69,r=d*.5+.63,w1=w*.307,H=min(2.71,w*.196)
    for(const s of sides){
      quad([x-a,y+h,z+s*r],[x+a,y+h,z+s*r],[x+w1,y+h+H,z],[x-w1,y+h+H,z],0xf36013,M.tile)
      grid(6,6,(u,v)=>[[x+s*mix(a,w1,v),y+h+v*H,z+(u-.5)*r*2*(1-v)],0xcd4620,M.tile])
      for(const d of sides)rod([x+a*d,y+h+.085,z+r*s],[x+d*w1,y+h+H+.115,z],.189,0xf99138,M.tile,6,.167,true)
      const N=Math.ceil((a*2)/.389)
      for(let j=0;j<N;j++){
        const t=j/N*2-1
        rod([x+t*a,y+h+.07,z+s*r],[x+t*w1,y+h+H+.07,z],.132,pick([0xde4022,0xe86920,0xff8034]),M.tile,6,.119,true)
      }
      for(let j=0;j<9;j++)block(x+(j/8-.5)*w,y+h-.24,z+s*(r-.41),.16,.2,.79,0x925634,M.wood)
    }
    rod([x-w1,y+h+H+.07,z],[x+w1,y+h+H+.07,z],.189,0xf88021,M.tile)
  }
  function loggia(x,y,z,w,H,N){
    const span=w/N,r=.38*span,h=.35*span
    block(x,y+H*.5,z-3,w,H,.61,0xac6b35,M.stucco)
    block(x,y+H+.49*h+.88,z-1.68,w+.17,.78,4.22,cream,M.stucco)
    for(let i=0;i<=N;i++){
      const X=x-w*.5+span*i
      const shaft=.123*span
      lathe(X,y,z,[[shaft*1.33,0],[shaft*1.33,.32],[shaft*.78,.56],[shaft*.74,H-.54],
        [shaft,.0+H-.41],[shaft*1.13,H-.19],[shaft*1.23,H]],white,M.stucco,9)
      block(X,y+H,z,shaft*2.34,.22,shaft*2.27,white,M.stucco)
      if(i===N)break
      const A=X+span*.5
      arch(A,y+H,z,r,h,1.91,.42,cream,19)
      grid(19,1,(u,v)=>[[A+cos(u*PI)*span*.5,y+H+mix(sin(PI*u)*h,h+.51,v),z+.86],cream,M.stucco])
      block(A,y+H*.43,z-2.46,r,H*.86,.3,0x51311b,M.wood)
      window(A,y+H*.44,z-2.41,.79,H*.71,false)
    }
    block(x,y+H+h+.71,z-1,w+.63,.48,4.44,white,M.stucco)
    rail(x,y+H+h+.93,z+1.05,w+.59,N*6,1.28)
    rail(x,y+.13,z+1.16,w+.37,N*6,.97)
  }
  function lighthouse(x,y,z,h,R){
    const warm=0xfff4dc,scarlet=0xe91323,r=R*.76,Y=y+h
    lathe(x,y,z,[[R+.22,0],[R+.23,.55],[R,.77]],warm,M.stucco,60)
    grid(64,18,(u,v)=>{
      const a=u*tau,f=mix(R,r,v)
      return [[x+f*cos(a),y+mix(.77,h,v),z+f*sin(a)],warm,M.spiral,1,u,v,.21]
    })
    for(let i=0;i<2;i++)window(x+.91,Y-4.56-6.01*i,z+mix(r,R,(3.63+6.01*i)/h)-.062,1.21,1.88,false)
    lathe(x,Y,z,[[r,0],[r,.46],[R+.25,.94],[R+.39,1.12],[R+.44,1.47],[R+.16,1.68],[0,1.72]],cream,M.stucco,48)
    const d=R*.66,g=Y+1.71
    times(14,i=>{
      const a=tau*i/14
      beam([x+(r-.02)*cos(a),Y-.43,z+(r-.02)*sin(a)],[x+(R+.17)*cos(a),Y+.86,z+(R+.17)*sin(a)],.24,.29,white,M.stucco)
      post(x+R*cos(a),g,z+R*sin(a),.068,1.57,brass,M.brass,5)
    })
    for(const h of [.32,1.46])loop(x,g+h,z,R,.073,brass,M.brass,46)
    lathe(x,g,z,[[d+.16,0],[d+.19,.63],[d,.74],[d,3.56],[d+.48,3.78],[d+.46,4.07]],0xffb23b,M.light,36)
    for(const h of [.17,.88,2.34,3.69,4.03])loop(x,g+h,z,d+.12,.112,brass,M.brass,40)
    times(15,j=>{
      const a=tau*j/15,X=x+(d+.13)*cos(a),Z=z+(d+.13)*sin(a)
      post(X,g,Z,.069,4.21,0x553124,M.metal,6)
      post(X,g,Z,.091,.91,navy,M.metal,6)
    })
    lathe(x,g+3.85,z,[[d+.48,0],[d+.31,.21],[d+.14,.46],[d+.11,1.34],[d*.93,2.11],[d*.74,2.73],[d*.48,3.09],[.21,3.39],[0,3.47]],0x123bc6,M.metal,42)
    loop(x,g+4.31,z,d+.38,.091,brass,M.brass,45)
    post(x,g+6,z,.131,4.39,brass,M.brass,10,.062)
    orb(x,g+7.16,z,.4,.4,.4,brass,M.brass)
    orb(x,g+10.27,z,.16,.22,.16,brass,M.brass)
    for(const s of sides)grid(26,4,(u,v)=>{
      const t=u*(1-.27*v)
      return [[x+t*8.32,g+8.38+s*.76*(1-.66*t)*(1-v)-1.41*t+.28*sin(PI*2*t),z+.57*sin(t*tau)],scarlet,M.banner,1,t,.31,2.11]
    })
  }
  return {...b,arch,rail,window,villa,loggia,lighthouse}
}
