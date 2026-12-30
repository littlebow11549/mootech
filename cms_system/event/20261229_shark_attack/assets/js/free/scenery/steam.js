import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const red=0xb32911,wine=0x76151a,black=0x161426,steel=0x424048,pewter=0x88827d
const marine=0x124271,navy=0x0b2c56,brass=0xed9826,gleam=0xffdb71,oak=0x8d4521,bronze=0x894322
export function express(b){
  const {group,pick,range,block,tube,beam,lathe,post,rod,loop,grid,orb}=b
  function wheel(x,z,r,driver=false){
    const f=Math.sign(z)
    group(x,r,z,0,1,()=>{
      loop(0,0,0,r*.917,r*.086,steel,M.metal,27,0)
      loop(0,0,f*.067,r*.866,r*.043,pewter,M.metal,27,0)
      loop(0,0,0,r*.766,r*.091,red,M.metal,25,0)
      rod([0,0,-.197],[0,0,.197],.14,brass,M.metal,12,.14,true)
      const count=driver?17:9
      for(let i=0;i<count;i++){
        const a=tau*i/count
        rod([0,0,0],[.783*r*cos(a),.783*r*sin(a),0],r*.047,red,M.metal,6,r*.031)
      }
      if(driver){
        orb(-.417,-.093,0,.194,.313,.117,wine,M.metal,11,7)
        rod([.377,0,0],[.377,0,.27*f],.094,brass,M.metal,9,.091,true)
      }
    },0,0,(p,i,a,c,j)=>{
      c[j+3]=M.tread
      a[i]=p[i]-x;a[i+1]=p[i+1]-r;a[i+2]=r
    })
  }
  function fore(x,y,z,r,length,c){
    rod([x-length*.5,y,z],[x+length*.5,y,z],r,c,M.metal,24,r,true)
  }
  function runner(x,y,z,r,w,p){
    group(x,y,z,0,1,()=>{
      beam([-w,.0,0],[w,0,0],.114,.117,p,M.metal,[0,1,0])
      for(let k of [-1,0,1])rod([k*w,.0,-.041],[k*w,.0,.153],r,brass,M.metal,11,r,true)
    },0,0,(pos,i,a,c,j)=>{a[i]=1;a[i+1]=0;c[j+3]=M.pistons})
  }
  function boiler(x){
    group(x,0,0,0,1,()=>{
      block(0,1.37,0,11.64,.437,2.671,red,M.paint)
      block(.111,1.721,0,11.416,.214,2.761,steel,M.metal)
      fore(.711,2.711,0,1.131,8.917,marine)
      fore(4.611,2.711,.0,1.166,1.621,black)
      for(let j=0;j<9;j++)fore(-3.417+1.091*j,2.711,.0,1.163,.106,j%2?brass:pewter)
      fore(5.441,2.711,0,1.051,.16,brass)
      fore(5.571,2.711,0,.979,.147,steel)
      fore(5.701,2.711,0,.351,.141,bronze)
      for(let i=0;i<14;i++){
        const a=tau*i/14
        orb(5.657,2.711+.823*cos(a),.823*sin(a),.048,.051,.057,brass,M.metal,6,4)
      }
      lathe(4.119,3.631,0,[[.617,.0],[.63,.261],[.401,.387],[.413,1.117],[.861,1.991],[.861,2.133],[.691,2.137],[.39,1.116]],black,M.metal,21)
      for(let [r,h] of [[.613,3.94],[.431,4.63],[.871,5.671]])loop(4.119,h,0,r,.074,brass,M.brass,23)
      for(let j=0;j<2;j++){
        const X=-1.411+2.83*j
        lathe(X,3.547,0,[[.671,.0],[.696,.313],[.491,.477],[.511,.981],[.581,1.117],[.397,1.297],[.0,1.321]],brass,M.brass,21)
        loop(X,4.367,0,.511,.047,bronze,M.metal,22)
      }
      block(5.211,3.849,.0,.961,.167,.741,brass,M.metal)
      fore(5.291,4.221,0,.411,.771,black)
      fore(5.671,4.221,0,.417,.129,brass)
      orb(5.761,4.221,0,.161,.331,.331,0xffef96,M.light,16,9)
      // Cab, curved roof, brass window frames and the forward pilot.
      block(-4.217,2.133,0,3.163,1.071,2.819,navy,M.paint)
      block(-5.561,3.631,0,.267,2.67,2.761,wine,M.paint)
      block(-2.867,3.61,0,.311,2.711,2.761,wine,M.paint)
      grid(7,23,(t,v)=>[[-6.26+4.14*t,4.827+.531*sin(PI*v),3.71*(v-.5)],black,M.metal])
      for(const f of sides){
        const Z=1.416*f
        for(let j=0;j<3;j++)block(-5.491+1.297*j,3.611,Z,.194,2.71,.211,brass,M.metal)
        for(let j=0;j<2;j++){
          block(-4.867+1.291*j,3.663,Z,.971,1.531,.071,j?0xca6833:0x411b20,M.paint)
          block(-4.861+1.291*j,4.263,Z,.963,.114,.241,bronze,M.elm)
        }
        for(let Y of [2.67,4.63,4.87])block(-4.216,Y,Z,3.739,.169,.31,Y===4.87?red:brass,M.metal)
        rod([-2.417,2.641,1.277*f],[4.677,2.641,1.277*f],.051,brass,M.brass,7)
        for(let j=0;j<5;j++)post(-2.411+j*1.713,2.339,1.277*f,.041,.37,brass,M.metal,6)
        block(.233,1.861,Z,10.87,.10,.431,black,M.metal)
        for(let j=0;j<3;j++)wheel(-2.431+j*2.071,1.25*f,.959,true)
        runner(-.36,.959,1.461*f,.147,2.071,pewter)
        wheel(-4.911,1.131*f,.566)
        wheel(3.317,1.131*f,.577)
        wheel(4.81,1.131*f,.577)
        fore(3.217,1.371,1.413*f,.283,1.571,steel)
        beam([5.517,1.461,Z],[7.163,.157,Z],.227,.233,red,M.metal)
      }
      for(let j=0;j<13;j++){
        const Z=.23*(j-6)
        beam([5.576,1.389,Z],[7.173,.206,Z],.111,.116,red,M.metal)
      }
      block(7.181,.211,0,.231,.184,3.116,red,M.metal)
      // Individual steam lobes start at the chimney and expand downstream.
      for(let j=0;j<21;j++){
        const f=j/21
        group(4.112+.371*sin(j*1.37),5.877+.17*cos(j*3.67),.317*sin(j*1.73),0,1,()=>{
          orb(0,0,0,.417,.357,.391,0x855d61,M.stack,12,8)
        },0,0,(p,k,a)=>{a[k]=f})
      }
    })
  }
  function coach(x,tone){
    group(x,0,0,0,1,()=>{
      block(0,1.11,0,10.51,.359,2.963,steel,M.paint)
      block(0,.976,0,11.677,.311,.411,black,M.metal)
      block(0,2.639,0,9.377,2.711,2.961,tone,M.paint)
      block(0,3.967,0,9.577,.171,3.117,bronze,M.elm)
      block(0,4.441,0,9.113,.347,1.77,black,M.metal)
      grid(3,13,(u,t)=>[[10.531*(u-.5),4.171+.401*sin(PI*t),3.461*(t-.5)],0x3c2722,M.elm])
      for(const f of sides){
        const Z=1.531*f
        for(let j=0;j<8;j++){
          const X=(j-3.5)*1.123
          block(X,2.96,Z,.931,1.216,.083,0x472023,M.elm)
          block(X,2.997,1.581*f,.767,1.041,.037,j%3===0?0xc36431:0xffb337,M.paint)
          block(X,3.176,1.616*f,.871,.069,.069,bronze,M.elm)
        }
        for(let Y of [1.441,2.137,3.827])block(0,Y,Z,9.631,.106,.129,brass,M.metal)
        for(let g of sides){
          block(g*4.631,2.61,Z,.181,2.716,.184,brass,M.metal)
          for(let i=0;i<2;i++)wheel(g*(2.36+i*1.291),1.114*f,.561)
          block(g*2.991,.79,1.221*f,2.136,.261,.163,black,M.metal)
          for(let i=0;i<3;i++)post(g*(4.836+.251*i),1.161,Z,.036,1.311,brass,M.metal,6)
          block(g*5.051,2.431,Z,.917,.101,.073,brass,M.metal)
        }
      }
    })
  }
  return (x,y,z,a)=>{
    group(x,y,z,a,1,()=>{
      boiler(9.77)
      for(let j=0;j<3;j++)coach(-1.713-11.371*j,j%2===0?wine:oak)
    },0,0,(p,i,v,c,j)=>{
      if(![M.tread,M.pistons,M.stack].includes(c[j+3]))c[j+3]=M.railway
    })
  }
}
