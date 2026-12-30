import {M,PI,tau,sin,cos,abs,max,mix,lerp,times,sides,scale} from './mesh.js?v=sr34'

// Split cane, bound bundles, woven baskets and palm-thatched vaults.
export function reedwork(b){
  const {range,pick,rod,grid,block,lathe,post,orb,quad,tube,loop,hawser}=b
  const bamboo=[0xc0813f,0xd39342,0xa16127,0xca8745],straw=[0xdb9f53,0xc68638,0xb1742e,0xf3bc76,0xeab469]
  const binding=0xf0d195,bark=0x723c1d
  function basket(x,y,z,R,h,pearl=true){
    lathe(x,y,z,[[R*.71,0],[R,.92*h],[R,h],[R*.87,h],[R*.79,h*.58],[0,h*.58]],0x8b511d,M.wood,21)
    const n=20
    times(n,j=>{
      const a=j*tau/n
      rod([x+R*cos(a)*.71,y,z+R*sin(a)*.71],[x+R*cos(a),y+h,z+R*sin(a)],R*.055,straw[j%4],M.wood,4)
    })
    times(10,j=>{
      const t=(j+.11)/10,f=R*(.719+.274*t)
      tube(u=>{
        const a=u*tau,r=f*(1.037+.044*cos(a*10+PI*j))
        return [x+r*cos(a),y+h*t,z+r*sin(a),R*(j===9?.088:.046)]
      },40,4,pick(straw),M.rope)
    })
    if(pearl){
      for(let i=0;i<14;i++){
        const a=i*2.395,r=i<9?R*.737:i===13?0:R*.439
        const S=range(.183,.3)*R
        orb(x+r*cos(a),y+h*(i<9?.96:i===13?1.463:1.239),z+r*sin(a),S,S,S,0xffeedc,M.nacre,8,5)
      }
    }
  }
  function vault(x,y,z,S,angle=0,fine=true){
    const c=cos(angle),s=sin(angle)
    const p=(a,h,d)=>[x+S*(a*c+d*s),y+h*S,z+S*(d*c-a*s)]
    const bambooRod=(a,d,r,dye=pick(bamboo),n=6,k=M.wood)=>rod(p(...a),p(...d),r*S,dye,k,n,r*S,true)
    const wall=(a,h,d,w,H,D,c)=>block(...p(a,h,d),w*S,H*S,D*S,c,M.wood,1,angle)
    const vault=(u,d,r=4.23)=>[r*cos(u*PI),3.47+r*.89*sin(u*PI),d]
    for(let side of sides){
      for(let k=0;k<4;k++){
        const z=-k*2.66
        bambooRod([side*3.67,0,z],[side*3.67,4.3,z],.219,0x935e32,10)
        bambooRod([side*3.67,2.68,z],[side*2.19,4.33,z],.134,bark)
        times(3,j=>loop(...p(side*3.67,3.1+j*.08,z),.22*S,.046*S,binding,M.rope,10))
      }
      wall(side*3.87,1.21,-4.3,.19,2.41,7.13,0x945427)
      times(18,i=>bambooRod([side*3.78,.35,-i*.419-.44],[side*3.78,2.53,-i*.419-.44],.089))
      bambooRod([side*3.67,4.26,.38],[side*3.67,4.26,-8.4],.23,bark)
      bambooRod([side*3.67,2.62,.06],[side*3.67,2.62,-8.11],.14)
    }
    wall(0,2.39,-8.2,7.81,4.78,.21,0x573219)
    wall(0,.12,-4.11,7.6,.26,8.42,0x896645)
    bambooRod([-3.98,4.41,.17],[3.98,4.41,.17],.182,0x714121)
    bambooRod([0,7.13,1.61],[0,7.13,-8.91],.174,0x75411e)
    for(const d of [1.46,.96,-.14,-2.11,-5.12,-7.9,-8.8]){
      tube(u=>[...p(...vault(u,d,4.16)),.169*S],25,8,0x86501e,M.wood)
    }
    // Inner cross-lacing, the staggered thatch ends and bound raised fascia
    // are each separate curved pieces following the same arched posts.
    grid(52,8,(u,v)=>{
      const r=4.33+.083*sin(4*PI*v)
      return [p(...vault(u,1.54-10.5*v,r)),0xb07832,M.rope,.82+.16*sin(27*u)]
    })
    const N=fine?112:63
    times(N,j=>{
      const u=(j+.5)/N,r=range(4.23,4.61),e=range(1.31,1.68)
      bambooRod(vault(u,e,r),vault(u,-8.96,r),range(.054,.096),pick(straw),5,M.rope)
      if(fine&&j%3===1)bambooRod(vault(u,e,4.02),vault(u,-8.88,4.02),.073,pick(bamboo),5,M.rope)
    })
    times(fine?19:11,j=>{
      const d=1.37-j*(fine?.556:.97)
      tube(u=>[...p(...vault(u,d,4.61)),S*.066],37,4,pick(straw),M.rope)
    })
    const n=fine?128:64
    times(n,j=>{
      const u=j/n,r=range(4.21,4.34)
      tube(t=>{
        const a=t*tau
        return [...p(...vault(u+.0034*t,1.48+.329*sin(a),r+.347*cos(a))),S*.062]
      },8,4,pick(straw),M.rope)
    })
    const net=(u,v)=>{
      const hang=sin(u*PI)**.71
      return p(-3.6+5.02*u,4.48+.12*u-hang*(.68+1.74*v),.29+.62*v+.15*hang+.116*sin(6*u+v))
    }
    times(13,j=>tube(t=>[...net(t,j/12),S*(j%4?.014:.038)],21,3,binding,M.rope))
    for(let i=1;i<21;i++)tube(t=>[...net(i/21+.013*sin(t*17+i),t),S*.013],7,3,binding,M.rope)
    wall(.19,.97,-1.49,6.58,1.61,1.18,0x794421)
    wall(.18,1.91,-1.48,6.87,.21,1.35,0xcb8137)
    if(fine)basket(...p(1.64,1.99,-1.38),S*.69,S*.59)
  }
  function laundry(a,q,n,d){
    const P=(t,v)=>[mix(a[0],q[0],t),mix(a[1],q[1],t)-4*t*(1-t)*d-v,mix(a[2],q[2],t)]
    hawser(a,q,.057,d,26)
    const colors=[0xe4384b,0xff9320,0x0cc1d3,0xe55543,0xffe49d]
    times(n,i=>{
      const start=(i+.137)/n,end=(i+.91)/n,h=range(1.7,2.39)
      grid(15,9,(u,v)=>{
        const [X,Y,Z]=P(mix(start,end,u),v*h)
        return [[X-.13*sin(11*u)-.45*v*v,Y-.21*sin(PI*u)-.11*v*sin(u*5.3),Z+.23*v-.064*cos(12.56*u)],
          v>.94?binding:colors[i%colors.length],M.banner,1+.15*sin(15*u+i),v,i*.92,.75]
      })
      for(const t of [start,end]){
        const [X,Y,Z]=P(t,0)
        post(X,Y-.16,Z,.061,.29,binding,M.wood,5)
      }
    })
  }
  return {...b,vault,basket,laundry,bamboo}
}
