import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'
import {finishLine} from './victory.js?v=sr36'
import {fishing} from './lobster.js?v=sr36'

const oak=[0x6e3d1b,0xa66634,0x9a5126,0x9b511b,0x6d341b]
const rock=[0x957665,0x9c7c66,0x806551,0x8a6c58,0x715748,0x77777d]
const sand=[0xd19566,0xbc916a,0xb88453,0xcb9f6c]
const white=0xfff0ce,red=0xd51a2e,gold=0xf0a32d,blue=0x0e4167,rope=0xffda95

export function rainbowRegatta(raw){
  const b=fishing(raw)
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {dinghy,pennants,boathouse,flowerPot,cascadeGarden,halo}=b
  finishLine(b)(-30.17)

  // Each sloop has a curved mainsail, separate foresail and an actual
  // canted rig. The colour follows the stitched panels rather than the hull.
  function sloop(x,z,yaw,s,dye){
    group(x,.043,z,yaw,s,()=>{
      // Light enamel hulls keep the clinker seam, but the black caulking
      // is painted over on these racing boats.
      group(0,0,0,0,1,()=>{
        dinghy(0,0,0,0,1,[0xf9fbfe,0xeaf8ff,0xf3fafe])
      },0,0,(p,i,attr,C,j)=>{
        if(C[j+3]===M.wood&&p[i+1]<.66){
          const shade=C[j]<94?.86:1
          C[j]=231*shade;C[j+1]=243*shade;C[j+2]=248*shade;C[j+3]=M.paint
        }
      })
      const H=6.493
      post(0,.192,.23,.058,H,0xcd8041,M.wood,8,.034)
      rod([0,1.411,.21],[0,1.23,-2.21],.061,oak[1],M.wood,8)
      for(let dir of sides){
        tube(t=>[dir*(sin(t*PI)**.669+.066),.514-.252*sin(t*PI)**.679,5.76*(t-.5),.024],31,5,blue,M.paint)
        tube(t=>[dir*(sin(t*PI)**.669+.069),.904-.273*sin(t*PI)**.679,5.76*(t-.5),.056],31,6,oak[1],M.wood)
        rod([.0,H+.11,.23],[dir*.834,.648,-.761],.015,rope,M.rope,4)
        rod([0,H+.13,.23],[0,.918,dir*2.81],.019,0xbd8e59,M.rope,4)
        const loft=(u,v)=>{
          const fullness=(1-v)**.823
          return [.412*sin(PI*u)*fullness+.025*dir,1.446-.13*u+(H-1.447)*v+.13*u*v,
            .23+dir*(.067+u*(dir<0?2.279:2.197)*fullness)]
        }
        for(let j=0;j<7;j++){
          const c=j===2||j===3||dir===1&&j<5?white:dye
          grid(9,3,(u,v)=>[loft(u,(j+v)/7),c,M.banner,1-.134*sin(PI*v),u*(1.-(j+v)/7),x,.28])
          tube(t=>[...loft(t,j/7),.013],9,4,scale(c,.74),M.fabric)
        }
        for(let u of [0,1])tube(t=>[...loft(u,t),.023],17,4,white,M.fabric)
      }
      orb(0,H+.163,.23,.097,.097,.097,gold,M.gilt,10,6)
      grid(8,3,(u,v)=>[[.17*sin(6.*u),H-.087-.298*(1.-u)*v+.067*sin(u*7),.23-.913*u],dye,M.banner,1,u,x,.47])
    })
    wash(t=>[x+5.31*s*(t-.5),z+.57*s+.214*sin(t*PI),.087],26,.784,.044)
  }
  sloop(-13.68,-4.661,1.138,1.012,0xffb406)
  sloop(-12.641,-13.61,-1.23,.793,0x167bdd)
  sloop(12.477,-13.173,1.191,.726,0x05bdce)
  sloop(13.77,-4.327,-1.107,1.023,0xd80d61)

  // West jetty. Boat sheds and a second storey of villas step up the bluff.
  const west=wharf([-15.37,-.087],[-15.83,-26.11],9.01,2.137,9,oak,false,false)
  const east=wharf([15.834,-26.11],[15.41,-.087],9.011,3.047,9,oak,false,false)
  for(let s of sides){
    wash(t=>[s*(15.074+.45*t),-1.117-25.456*t,.134],58,1.23,.243)
    for(let i=0;i<6;i++){
      const a=tau*i/6
      wash(t=>[s*18.11+4.461*cos(a+1.073*t),-30.17+4.461*sin(a+1.073*t),.113],17,1.131,.326)
      froth(s*18.11+4.39*cos(a),.136,-30.17+4.39*sin(a),.831,.48,.751,12)
    }
  }
  boathouse(-19.217,2.157,-9.447,.921,0xa35b28,.863)
  boathouse(-19.311,2.157,-18.83,.897,0x854728,.963)
  wharf([-23.441,-12.617],[-23.314,-30.43],9.197,9.331,7,undefined,true,false)
  cliff(t=>[-22.877+.637*cos(13.71*t),9.137+.11*cos(12.*t),-12.1-21.147*t],31,16,1,.11,rock,M.rock,.71)
  cliff(t=>[-22.831-17.713*t,9.11-.61*t,-12.17+2.19*sin(t*8.)],23,16,.32,1,rock,M.rock,.87)
  boathouse(-26.883,9.387,-19.71,1.161,0xb76535,.913)
  boathouse(-26.843,9.417,-28.67,.984,0xc87434,1.041)
  // Steps to the judging room and ropes strung with signal flags.
  const step=t=>[-16.17-5.65*t,2.15+6.98*t,-20.841-5.93*t]
  for(let i=0;i<24;i++){
    const [x,y,z]=step(i/24)
    block(x,y-.126,z,2.13,.391,.41,white,M.course,1,.76)
    if(!(i%3))for(let k of sides)post(x+k*.73,y-.16,z-k*.709,.056,1.097,oak[1],M.wood,6)
  }
  for(let k of sides){
    tube(t=>{const [x,y,z]=step(t);return [x+k*.73,y+.919,z-k*.709,.069]},24,6,oak[1],M.wood)
    beam([-16.17+k*.73,1.71,-20.841-k*.709],[-21.82+k*.73,8.69,-26.771-k*.709],.34,.26,oak[1],M.wood)
  }
  for(let i=0;i<5;i++){
    const t=.071+.19*i
    const [x,y,z]=west(t,.486,2.148)
    post(x,y,z,.063,4.006,oak[0],M.wood,8)
    orb(x,y+4.06,z,.114,.157,.114,gold,M.gilt,8,5)
    if(i<4)pennants([x,y+3.913,z],west(t+.19,.486,6.061),6,.649)
    if(i%2===0)flowerPot(x-.131,y,z-.51,1.161)
    if(i>0)cascadeGarden(-23.26,9.553,-13.34-3.3*i,2.31,1.86,rose,5)
  }
  for(const [x,y,z,w] of [[-16.81,4.856,-9.037,1.817],[-16.92,3.617,-17.87,1.911],
    [-17.23,6.717,-14.31,2.213],[-23.01,10.697,-14.41,2.271],[-24.617,11.873,-20.517,1.946]]){
    block(x,y-.26,z,.784,.351,w,oak[1],M.wood)
    group(x,y,z,1.17,1,()=>{
      crown(0,0,0,w*.56,.464,.461,garden,27)
      cascadeGarden(0,.371,.074,w,1.21,rose,9)
    })
  }
  palm(-23.93,9.267,-13.417,10.73,2.89,-.31,14,17)
  palm(-25.81,9.23,-26.409,10.931,3.631,-.59,11,11)
  palm(-21.896,2.171,-23.941,9.896,.671,1.173,11,15)

  // Starboard grandstand. Carved into six tiers with blue seat backs and
  // scalloped two-colour canvas suspended from brass-tipped spars.
  for(let i=0;i<6;i++){
    const X=17.026+i*.957,Y=3.117+.537*i
    block(X,Y-.13,-13.17,1.01,.254,25.16,oak[1],M.wood)
    block(X+.433,Y+.396,-13.17,.13,.817,25.16,blue,M.paint)
    block(X+.427,Y+.794,-13.17,.157,.089,25.16,0xb77b45,M.wood)
    if(i>0)block(X,3.1+i*.257,-.667,1.014,i*.534,.114,oak[0],M.wood)
    for(let j=0;j<21;j++){
      block(X,Y+.274,-1.133-j*1.19,.53,.14,1.124,pick([blue,0x225e91,0x326992]),M.paint)
      block(X+.076,Y+.103,-1.13-j*1.19,.147,.191,.731,0x4a393a,M.wood)
    }
    if(!(i%2))beam([X,3.01,-25.7],[X,Y-.13,-.737],.114,.226,oak[1],M.wood)
  }
  const shelter=(u,v,j)=>{
    const sag=sin(PI*v)
    return [15.014+8.03*u,8.172+3.21*u-1.17*sin(PI*u)-.731*sag+.061*cos(12*PI*v),-25.526+(j+v)*6.163]
  }
  for(let j=0;j<=4;j++){
    for(let u of [0,1]){
      const [X,Y,Z]=shelter(u,0,j)
      post(X,3.01,Z,.089,Y-2.707,oak[0],M.wood,9)
      post(X,Y-.07,Z,.129,.287,gold,M.gilt,9)
      orb(X,Y+.363,Z,.148,.226,.148,gold,M.gilt,11,7)
      if(j!==4)rod([X,Y-.3,Z],[X,Y-.3,Z+6.163],.077,oak[1],M.wood,6)
    }
    tube(t=>[...shelter(t,0,j),.056],17,6,gold,M.gilt)
    if(j===4)break
    for(let i=0;i<7;i++){
      const tint=i%2?white:red
      grid(16,4,(u,v)=>[shelter(u,(i+v)/7,j),tint,M.canopy,.71+.36*u+.116*sin(PI*v)])
      grid(9,3,(u,v)=>{
        const [x,y,z]=shelter(0,(i+u)/7,j)
        return [[x,y-(.201+.147*sin(PI*u))*v,z],tint,M.fabric]
      })
    }
    for(let m=0;m<2;m++){
      const p=(t,v)=>[15.097+.141*cos(t*PI),4.227-.716*sin(PI*t)-v*(.19+.331*sin(PI*t)),-25.526+(j+(m+t)*.5)*6.163]
      for(let k=0;k<3;k++)grid(11,3,(u,v)=>[p(u,(k+v)/3),[white,red,white][k],M.fabric,.87+.161*cos(v*PI)])
      tube(t=>[...p(t,.991),.047],18,6,gold,M.gilt)
      const [x,y,z]=p(0,.41)
      orb(x-.03,y,z,.151,.167,.151,gold,M.gilt,8,5)
    }
  }
  for(let i=0;i<4;i++){
    const t=.162+.219*i
    const [x,y,z]=east(t,.84,3.069)
    flowerPot(x,y,z,1.36)
  }
  palm(25.417,1.91,-17.821,11.147,-2.23,.36,13,15)
  palm(25.941,1.41,-24.267,11.361,-2.147,.54,12,15)
  palm(22.33,1.919,-9.511,10.936,-1.71,.311,13,13)

  // A smaller headland echoes the lighthouse on the following island.
  for(let side of sides){
    const L=side===-1
    const path=t=>[side*(17.981+19.311*t+4.16*sin(12.317*t)),.231,-32.416-114.517*t]
    const hill=t=>{
      const [x,,z]=path(t)
      const h=3.017+1.13*sin(17.31*t)+1.369*cos(10.117*t)+(L?.66:3.961*t)
      return [x+side*3.497,h,z]
    }
    cliff(hill,59,16,-side,.421,rock,M.rock,1.17)
    reefs(path,2.27,37,rock,M.rock,1.37)
    for(let j=0;j<39;j++){
      const [X,Y,Z]=hill(j/39)
      boulder(X,-1.57,Z,range(1.81,5.66),Y+1.34,4.91,rock,M.rock,8,side*1.16)
      crown(X+side*1.33,Y-.33,Z,3.741,1.874,3.361,garden,9)
      if(j%8===2)palm(X+side*1.161,Y-.88,Z,range(5.18,8.92),-side*range(1.49,2.17),.661,10,9)
    }
    const shelf=t=>[side*(21.761+41.14*t),2.77+(5.35+2.04*sin(t*17.1))*sin(PI*t)**.69,-29.33+2.411*sin(13*t)]
    cliff(shelf,35,14,.113,1,rock,M.rock,1.07)
    for(let j=0;j<14;j++){
      const [X,Y,Z]=shelf((j+.5)/14)
      boulder(X,-1.641,Z+1.166,3.367,Y+1.091,3.84,rock,M.rock,8)
      crown(X,Y-.123,Z,3.861,1.861,3.941,garden,12)
      if(j%4===0)palm(X,Y-.79,Z-1.413,range(7.01,10.91),-1.536*side,.671,11,10)
    }
    for(let i=0;i<16;i++){
      const z=-31.07+i*1.948,x=side*range(23.87,28.896)
      const y=range(4.717,8.11)
      boulder(x,-1.96,z,4.231,y+1.39,4.116,rock,M.rock,8,1.524*side)
      crown(x,y-.66,z,2.171,1.236,2.139,garden,13)
    }
    for(let i=0;i<7;i++){
      const x=side*range(19.16,21.67),z=-25.307+range(-2.,2.61)
      boulder(x,-.717,z,range(.896,2.881),range(1.84,3.57),1.917,rock,M.rock,9)
    }
    for(let j=0;j<17;j++){
      const z=-114.45-5.61*j,x=side*(33+j*2.493)
      const h=(6.137+4.237*sin(.53*j)+range(-2.,2.17))*(L?.69:1.)
      boulder(x,-2.22,z,11.917,h+1.72,11.417,sand,M.rock,10,1.34*side)
      crown(x,h-1.411,z,7.433,3.971,6.303,garden,11)
    }
  }
  boulder(-39.671,-2.341,-146.417,12.52,10.037,12.31,rock,M.rock,13)
  b.lighthouse(-39.671,6.981,-146.417,13.53,2.389)
  palm(-34.611,5.42,-145.16,7.161,1.371,1.17,11,12)
  for(let i=0;i<19;i++){
    const x=-27.131-.936*i,z=-146.91+2.73*sin(i*.76)
    boulder(x,-.914,z,3.58,3.42+range(.8,2.61),4.271,rock,M.rock,9)
    crown(x,4.014,z,2.791,1.733,3.24,garden,16)
  }
  // Windblown foil, with different drop speeds and tumble axes. Keep
  // confetti over the gate instead of drawing in front of the gameplay HUD.
  for(let i=0;i<162;i++){
    const x=range(-22.81,22.81),z=range(-32.77,-10.41),y=range(12.67,23.41)
    const a=range(0,tau),seed=random(),d=range(.16,.39),speed=range(.51,1.317)
    const c=pick([red,gold,0x0074ff,0xff7b05,0xe61772,0x26edbb,0xfff4ba])
    grid(1,1,(u,v)=>{
      const X=(u-.5)*d*.617,Y=(v-.5)*d
      return [[x+X*cos(a)-Y*sin(a),y+Y*cos(a)+X*sin(a),z+d*.441*v],c,M.confetti,1,seed,12.113,speed]
    })
  }
}
