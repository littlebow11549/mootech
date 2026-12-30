import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr29'

// Common light fittings. The bulb is a solid with an independently shaded
// brass frame; a single additive wash gives it a soft bloom in the rain.
export function lightworks(b){
  const {group,grid,pick,range,block,beam,rod,tube,orb,post,lathe,halo,loop,quad}=b
  function beacon(x,y,z,s=.6,c=0x643320,burn=0xff9135){
    post(x,y,z,.119*s,2.33*s,c,M.metal)
    lathe(x,y,z,[[.34*s,0],[.34*s,.24*s],[.23*s,.27*s],[.19*s,.72*s],[.13*s,.84*s]],c,M.metal,9)
    for(const h of [.69,2.06,2.21])loop(x,y+h*s,z,.177*s,.044*s,0xffba60,M.brass,12)
    lathe(x,y,z,[[.22*s,2.19*s],[.386*s,2.39*s],[.414*s,3.08*s],[.328*s,3.21*s],[0,3.22*s]],
      0xffca72,M.light,8)
    for(let j=0;j<4;j++){
      const a=(j+.5)*PI*.5
      post(x+.38*s*cos(a),y+2.34*s,z+.38*s*sin(a),.037*s,.89*s,c,M.metal,4)
    }
    lathe(x,y,z,[[.486*s,3.16*s],[.49*s,3.24*s],[.134*s,3.51*s],[.064*s,3.69*s],[0,3.76*s]],c,M.metal,8)
    halo(x,y+2.73*s,z+.5*s,2.3*s,2.45*s,burn,.81)
    halo(x,y+2.73*s,z+.51*s,1.04*s,1.14*s,0xffcd76,.79)
  }
  function ashlar(x,y,z,w,h,depth,n,l,dyes,batter=1){
    block(x,y+h*.5,z,w-.23,h-.12,depth-.23,scale(dyes[0],.44),M.stucco,batter)
    for(const side of sides){
      for(const along of [false,true])group(x,y,z,along?PI*.5:0,1,()=>{
        const S=along?depth:w,W=along?w:depth
        const size=S/n,H=h/l
        for(let j=0;j<l;j++){
          const shift=j%2*.5,lower=mix(1,batter,j/l),upper=mix(1,batter,(j+1)/l)
          for(let i=0;i<n+(j%2);i++){
            const p=max(0,i-shift),r=min(n,i+1-shift)
            const a=size*(p-n*.5)+.014,q=size*(r-n*.5)-.014
            const c=pick(dyes)
            const h=j*H+.024,t=(j+1)*H-.016,d=W*.5+range(.012,.081)
            const point=(X,Y,slant,offset)=>[X*slant,Y,(d*slant+offset)*side]
            const A=point(a,h,lower,0),B=point(q,h,lower,0),C=point(q,t,upper,0),D=point(a,t,upper,0)
            quad(A,B,C,D,c,M.mortar)
            quad(A,D,point(a,t,upper,-.27),point(a,h,lower,-.27),scale(c,.7),M.mortar)
            quad(C,D,point(a,t,upper,-.26),point(q,t,upper,-.26),c,M.mortar,1.31)
            quad(B,A,point(a,h,lower,-.26),point(q,h,lower,-.26),scale(c,.61),M.mortar)
          }
        }
      })
    }
  }
  function cone(a,b,base,tip,c,intensity=1){
    const A=norm(sub(b,a)),B=norm(cross(A,[0,1,0])),G=norm(cross(A,B))
    grid(37,12,(u,v)=>{
      const z=tau*u,r=mix(base,tip,v)
      return [lerp(a,b,v).map((p,i)=>p+r*(B[i]*cos(z)+G[i]*sin(z))),c,M.beam,1,u,v,intensity]
    },true)
  }
  function portWindow(x,y,z,w,h,c,arch=true){
    const r=w*.5,H=h-(arch?r:0)
    block(x,y+H*.5,z,w,H,.083,0xffc676,M.light)
    if(arch){
      grid(19,4,(u,v)=>[[x+cos(PI*u)*r*v,y+H+sin(PI*u)*r*v,z+.062],0xffc57a,M.light])
      tube(t=>[x+r*cos(PI*t),y+H+r*sin(PI*t),z+.084,w*.059],24,6,c,M.metal)
    }
    for(const i of [-1,-.53,0,.53,1]){
      const h0=H+(arch?.98*r*sqrt(1-i*i):0)
      block(x+r*i,y+.5*h0,z+.116,w*.051,h0,.19,c,M.metal)
    }
    for(const i of [0,.41,.81,1])block(x,y+H*i,z+.122,w*1.03,w*.057,.23,c,M.metal)
    halo(x,y+h*.51,z+.19,w,h*.83,0xff8833,.29)
  }
  return {...b,beacon,ashlar,cone,portWindow}
}
