import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const granite=[0xa8967e,0xabb4b7,0xb9ada1,0xbda893,0xb29d85]
const chalk=[0xebc38e,0xc89862,0xd4ac76,0xe6b374,0xa2815b]
export function quays(b){
  const {group,range,pick,grid,block,tube,orb,post,rod,beam,hawser,loop,wash,froth}=b
  function seawall(A,B,Y,rise=.631,w=1.76,stone=granite,fine=1){
    const dx=B[0]-A[0],dz=B[1]-A[1]
    const n=Math.ceil(Math.hypot(dx,dz)/w)
    const d=Math.hypot(dx,dz)/n,h=Math.ceil((Y+.431)/rise),a=-atan2(dz,dx)
    group(A[0],Y,A[1],a,1,()=>{
      block(n*d*.5,-h*rise*.5,-.61,n*d,h*rise,.947,0x635348,M.course)
      for(let j=0;j<h;j++){
        const level=-rise*(j+.5),q=j%2===0?0:.5
        for(let i=0;i<n+q;i++){
          const begin=max(0,i-q),end=min(n,i+1-q)
          const x=(begin+end)*.5*d
          const width=(end-begin)*d
          block(x,level,-.46+j*.076+range(-.017,.021),width-.033,rise-.027,1.039,pick(stone),M.course,range(.96,1.017))
          if(j===0&&fine)block(x,.043,-.487,width-.026,.146,1.34,pick(stone),M.course)
          if(j===h-1&&fine&&i%2===0)for(let k=0;k<6;k++){
            const X=x+range(-.51,.51)
            orb(X,.17-Y,j*.076+.143,.183,.151,.203,pick([0x607126,0x4a5820,0x766826]),M.carpet,6,4)
          }
        }
      }
      if(fine)wash(t=>[n*d*t,h*.076+.113,-Y],n*4,.671,.181)
    })
  }
  function viaduct(x,y,z,r,d,h,a=0,stone=granite){
    group(x,y,z,a,1,()=>{
      const points=(t,R,H,z)=>{
        const Q=PI*t
        return [R*cos(Q),H*sin(Q),z]
      }
      const n=29
      for(let j=0;j<n;j++){
        const A=(j+.014)/n,B=(j+.986)/n,c=pick(stone)
        const arch=(u,v,q)=>points(mix(A,B,u),r+.66*v,h+.637*v,q*d)
        for(const f of sides){
          grid(1,1,(u,v)=>[arch(u,v,.5*f),c,M.course,.853+.14*v])
          grid(1,1,(u,v)=>[arch(u,f===-1?0:1,v-.5),c,M.course,.73+.141*f])
          grid(1,1,(u,v)=>[arch(f<0?0:1,u,v-.5),c,M.course,.61])
        }
        const ledge=(t,v)=>{
          const a=PI*mix(A,B,t)
          const R=(r+.647)*cos(a)
          const Y=(h+.641)*sin(a),H=h+.911-.147*h*pow(abs(cos(a)),2.0)
          return [R,mix(Y,H,v),d*.47]
        }
        grid(1,3,(u,v)=>[ledge(u,v),c,M.course,.793+.12*v])
        const [X,Y]=ledge(0,1)
        const [K,T]=ledge(1,1)
        block((X+K)/2,(Y+T)/2+.13,.0,abs(K-X)+.036,.296,d+.331,c,M.course)
        if(j%3===1){
          post(X,Y,.5*d,.136,1.37,c,M.course,8)
          orb(X,Y+1.443,.5*d,.187,.161,.187,0xdacbab,M.course,8,5)
        }
      }
      for(const k of [.831,1.347])tube(t=>{
        const x=(r+.646)*(1-2*t)
        return [x,h+.91-.147*h*(1-2*t)**2+k,d*.501,.086]
      },29,6,0xe0ceb1,M.course)
      for(const f of sides){
        block((r+1.53)*f,-.9+.441*h,0,2.91,h+2.34,d+.54,pick(stone),M.course)
        block((r+1.531)*f,h+.461,0,3.131,.419,d+.871,pick(stone),M.course)
        block((r+1.063)*f,-.981,.0,2.711,2.61,d+.11,pick(stone),M.course)
      }
    })
  }
  function capstan(x,z,h,r,s=1){
    post(x,-.841,z,r,h+.841,0x713a1c,M.elm,12)
    for(let i=0;i<6;i++)loop(x,h-.217-i*.051*s,z,r+.023,.046*s,0xcb9c5f,M.straw,17)
    post(x,h,z,r*1.017,.073,0xc48c5a,M.elm,12)
    loop(x,h+.077,z,r*.643,.013,0x864122,M.elm,16)
    froth(x,.117,z,r*2.13,.227,r*2.47,9)
  }
  function fence(A,B,n,H=1.16,c=0x724023){
    for(let i=0;i<=n;i++){
      const p=lerp(A,B,i/n),[X,Y,Z]=p
      post(X,Y-.241,Z,.116,H+.347,c,M.elm,7)
      if(i>0)for(let y of [.49,.891]){
        const a=lerp(A,B,(i-1)/n)
        beam([a[0],a[1]+y*H,a[2]],[X,Y+y*H,Z],.151,.179,c,M.elm)
      }
    }
  }
  return {...b,seawall,viaduct,capstan,fence}
}
