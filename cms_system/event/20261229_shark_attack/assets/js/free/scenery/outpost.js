import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'

const red=[0xbe3317,0xd33219,0x9d2112,0x972215,0xa93119,0xc74525]
const cedar=[0x754530,0x945838,0x865134,0xa66848,0x804020,0xa75731]
const oak=0x4c2d21,steel=0x465260,black=0x33212a
const white=0xffffff
export function arcticCarpentry(b){
  const {group,block,beam,grid,range,pick,rod,post,lathe,loop,orb,driftedBeam,icicle,halo}=b
  function railPost(x,y,z,h=1.69){
    block(x,y+.46*h,z,.287,1.21*h,.311,pick(cedar),M.wood,.93)
    block(x,y+1.08*h,z,.304,.13,.31,white,M.snow,.83)
    for(const k of [.33,.86]){
      block(x,y+k*h,z,.304,.121,.33,steel,M.metal)
      orb(x,y+k*h,z+.181,.043,.047,.026,0xb08549,M.brass,7,4)
    }
  }
  function crossing(A,B,n,h=1.77){
    for(let i=0;i<=n;i++)railPost(...lerp(A,B,i/n),h)
    for(const d of [.31,.849]){
      const a=A.slice(),b=B.slice()
      a[1]+=d*h;b[1]+=d*h
      beam(a,b,.159,.141,pick(cedar),M.wood,[0,1,0])
      if(d>.5)driftedBeam(a,b,.177,.124)
    }
  }
  function icePier(w,d,h,rails=true){
    for(let i=-1;i<=1;i+=1){
      const z=i*(d-.66)*.5
      for(let j=-2;j<=2;j++){
        const x=j*(w-.63)*.25
        block(x,(h-.71)*.5-.41,z,.48,h+.43,.54,pick(cedar),M.wood)
        for(const a of [.41,h-.93]){
          block(x,a,z,.498,.29,.56,black,M.metal)
          for(const k of sides)orb(x+k*.114,a,z+.291,.026,.035,.03,0x97835e,M.metal,6,4)
        }
        if(j<2)for(const k of sides)beam([x,.16+.21*k,z+.14*k],[x+(w-.63)*.25,h-.69,z+.17*k],.213,.226,oak)
        if(j<2)beam([x,h-.71,z-.23],[x+(w-.63)*.25,.26,z-.19],.26,.27,pick(cedar))
      }
      block(0,h-.346,z,w,.41,.636,pick(cedar),M.wood)
      if(i<1)for(const j of sides){
        const x=(w-.85)*.5*j
        beam([x,.19,z],[x,h-.71,z+(d-.66)*.5],.273,.276,pick(cedar))
        beam([x,h-.79,z],[x,.19,z+(d-.66)*.5],.283,.261,pick(cedar))
      }
    }
    const m=Math.ceil(w/.32)
    for(let j=0;j<m;j++)block((j+.5)*w/m-w*.5,h-.13,0,w/m-.013,.23,d,pick(cedar),M.wood)
    for(const k of sides){
      block(k*(w*.5-.18),h-.26,0,.317,.651,d,oak,M.wood)
      block(0,h-.239,k*d*.5,w,.482,.381,pick(cedar),M.wood)
      if(rails)crossing([-.49*w,h,.49*d*k],[.49*w,h,.49*d*k],6)
    }
    if(rails)crossing([w*.49,h,-d*.48],[w*.49,h,.12*d],4)
    block(0,h+.016,0,w-.39,.126,d-.46,white,M.snow)
  }
  function heatedHut(w,h,d,rise,dye=red){
    const r=w*.5
    const N=Math.ceil(w/.39)
    for(const s of sides){
      for(let i=0;i<N;i++){
        const x=(i+.5)*w/N-r,H=h+rise*(1-abs(x/r))
        block(x,H*.5,d*.5*s,w/N-.009,H,.17,pick(dye),M.wood)
        for(const y of [.22,H-.23])orb(x,y,(d*.5+.087)*s,.031,.036,.027,steel,M.metal,5,3)
      }
      const m=Math.ceil(d/.39)
      for(let i=0;i<m;i++){
        const z=(i+.5)*d/m-d*.5
        block(r*s,h*.5,z,.19,h,d/m-.013,pick(dye),M.wood)
      }
      for(const j of sides){
        block(r*s,h*.5,d*.5*j,.33,h+.017,.331,oak,M.wood)
        beam([0,h+rise+.06,d*.535*j],[s*(r+.48),h-.28,d*.535*j],.263,.371,pick(cedar))
        block(0,h-.181,d*.51*j,w,.356,.336,oak,M.wood)
      }
      const a=[0,h+rise-.031,0],D=[(r+.53)*s,h-.51,0]
      beam(a,D,.347,d+1.17,steel,M.metal)
      // A curved cap on the snow facing the sea. The projecting icicles
      // start below the eaves, even on a pitched roof.
      function eave(u,v){
        const p=lerp(a,D,u)
        return [p[0],p[1]+.356+.14*cos(1.7*u)+.063*sin(21.4*v+u), (v-.5)*(d+1.37)]
      }
      grid(21,43,(u,v)=>[eave(u,v),white,M.snow])
      for(const j of sides){
        const point=t=>eave(t,.5+j*.5)
        b.tube(t=>[...point(t),.161+.057*sin(t*23.33)],29,7,white,M.snow)
        for(let i=0;i<9;i++){
          const p=point(range(.01,.99))
          icicle(...p,range(.047,.113),range(.21,.77))
        }
      }
      b.tube(t=>[...eave(1,t),.213+.059*sin(t*33.61)],39,7,white,M.snow)
      for(let j=0;j<38;j++){
        const t=range(0,1)
        icicle(...eave(1,t),range(.046,.113),range(.173,.671)+(j%8?0:.531))
      }
      for(let j=-1;j<=1;j++){
        const Z=d*.29*j
        group(s*(r+.17),h*.41,Z,s*PI*.5,1,()=>{
          b.portWindow(0,0,0,1.67,1.19,oak,false)
          for(const q of [-.07,1.31]){
            block(0,q,.116,1.91,.151,.391,0x592823,M.wood)
            block(0,q+.091,.178,1.92,.061,.322,white,M.snow)
          }
        })
      }
    }
    for(let i=-1;i<=1;i+=2)b.portWindow(.639*r*i,h*.39,d*.5+.211,w*.183,1.38,oak,false)
    b.portWindow(0,h+.22,d*.5+.154,w*.14,.821,oak,false)
    block(0,h*.369,d*.5+.093,w*.22,h*.741,.269,oak,M.wood)
    for(let i=-2;i<=2;i++)block(i*w*.0389,h*.339,d*.5+.242,w*.036,h*.669,.071,0x9b3e24,M.wood)
    block(0,h*.543,d*.5+.284,w*.113,.654,.042,0xffda7a,M.light)
    orb(.427,h*.284,d*.5+.32,.061,.061,.072,0xe19d4d,M.brass)
    for(const s of sides)block(s*r*.99,h-.27,0,.286,.371,d+.83,oak,M.wood)
  }
  function stovepipe(x,y,z,s=1){
    group(x,y,z,0,s,()=>{
      lathe(0,0,0,[[.55,.06],[.53,.51],[.39,.71],[.37,2.39],[.493,2.41],[.516,2.61],
        [.449,2.63],[.41,3.023],[.692,3.061],[.661,3.23],[.27,3.53],[0,3.56]],steel,M.metal,23)
      for(const Y of [.66,2.33,3.11])loop(0,Y,0,Y<3?.43:.671,.073,0x96542b,M.brass,17)
      orb(0,3.41,0,.529,.261,.514,white,M.snow)
    })
  }
  return {...b,icePier,stovepipe,heatedHut,crossing,railPost}
}
export function outpost(raw){
  const b=arcticCarpentry(raw)
  const {range,pick,block,rod,beam,tube,loop,post,grid,lathe,orb,group,halo,crossing,icePier,stovepipe,heatedHut}=b
  const h=5.64
  group(-26.16,0,-20.71,.573,1,()=>{
    icePier(17.36,11.19,h)
    group(.09,h+.03,-.311,1.03,1,()=>{
      heatedHut(8.7,4.89,7.33,2.01)
      stovepipe(-2.43,5.38,1.43)
      stovepipe(-2.91,4.73,-1.1,.719)
    })
    for(const [x,z,dye] of [[5.56,2.41,0x872216],[6.55,2.41,0xff8b15],[6.12,1.51,0xd53410],[7.36,2.33,0xb23c13]]){
      lathe(x,h,z,[[.417,.11],[.436,.291],[.438,1.39],[.431,1.47],[0,1.47]],dye,M.steel)
      for(const Y of [.17,.46,1.017,1.36])loop(x,h+Y,z,.434,.037,0x282536,M.metal)
      orb(x,h+1.47,z,.44,.088,.46,white,M.snow)
    }
    for(let i=0;i<22;i++){
      const t=i/22,x=8.46+5.93*t,y=h+.08-5.38*t
      block(x,y-.181,3.26,.332,.24,2.97,pick(cedar),M.wood)
      block(x,y-.056,3.26,.367,.091,2.99,white,M.snow)
    }
    for(let i of [1.87,4.67]){
      crossing([8.41,h+.047,i],[14.36,.391,i],3,1.361)
      beam([8.46,h-.31,i],[14.37,.073,i],.264,.42,oak)
    }
    for(const x of [9.733,11.93])for(const z of [2,4.51]){
      post(x,-.73,z,.214,6.27-(x-8.4)*.89,oak)
    }
  })
  // Tripod with gussets and three radio dishes, set behind the ridge.
  const X=-29.31,Y=8.33,Z=-28.53
  const mast=(j,h)=>{
    const r=1.86*(1-h)+.136,a=tau*j/3+.43
    return [X+r*cos(a),Y+16.41*h,Z+r*sin(a)]
  }
  for(let j=0;j<3;j++){
    rod(mast(j,0),mast(j,1),.139,steel,M.metal,9,.089)
    for(let i=0;i<12;i++){
      rod(mast(j,i/12),mast(j+1,i/12),.079,oak,M.metal,6)
      rod(mast(j,i/12),mast(j+1,(i+1)/12),.063,steel,M.metal,6)
      if(i%2===0)orb(...mast(j,i/12),.153,.136,.19,0xc7883b,M.brass)
    }
  }
  post(X,Y+16,Z,.109,3.94,steel,M.metal)
  for(let i=0;i<2;i++){
    const y=Y+10.19+4.96*i
    rod([X,y,Z],[X-2.36,y,Z],.106,steel,M.metal,8)
    orb(X-2.37,y,Z,.21,.62,.69,0x849ea9,M.metal,13,9)
  }
  const y=Y+15.36
  for(let i=0;i<7;i++){
    grid(19,6,(u,v)=>{
      const a=u*tau,f=(i+v)/7,r=.73-.45*f
      return [[X+.94+6.11*f,y+r*cos(a)-f*2.11+sin(4.66*f)*.271,Z+r*sin(a)],i%2?white:0xe0390e,M.banner,1,f,1.13,1.111]
    },true)
  }
  for(const s of sides)rod([X,y,Z],[X+.94,y+.67*s,Z],.041,steel,M.metal)
  grid(56,18,(u,v)=>{
    const x=-10.11-17.3*u,z=-13.14+4.91*v-7.61*u+.29*sin(18*u)
    const y=.21+3.33*u+.24*sin(12.71*u)+.19*cos(17*u+.81*v)-.77*abs(v-.5)**2+range(-.12,.116)
    return [[x,y,z],white,M.snow]
  })
  for(let i=0;i<23;i++){
    const t=i/23,x=-13.27+2.49*t,z=-25.31+5.47*t,h=1.57+range(-.51,.341)-.92*t
    b.boulder(x,-.966,z,1.27,h+.81,1.47,[0x7b634b,0x41434c,0x555662],M.mortar,9)
    orb(x,h-.34,z,1.1,.261,.973,white,M.snow,11,5)
  }
  for(let i=0;i<27;i++){
    const t=i/27,x=-13.01-1.83*t,z=-6.67-9.41*t,h=1.14+1.41*t+.17*cos(11*t)
    b.boulder(x,-1.24,z,2.93,h+1.07,1.71,[0x7f6858,0x41434c,0x575864],M.mortar,9)
    if(i%5===1)orb(x,h-.341,z,2.39,.431,1.78,white,M.snow,13,6)
  }
  for(let i=0;i<27;i++){
    const x=-10.61-.781*i,z=-11.74-.36*i
    const h=max(1.11,-.27+.141*i+range(-.661,.427))
    b.boulder(x,-1.31,z,range(1.13,2.21),h+1.23,2.29,[0x7e6550,0x615e68,0x423e42],M.mortar,11)
    if(i%4===3)orb(x,h-.296,z,2.18,.59,1.84,white,M.snow,13,6)
    if(i%5===1)b.icicle(x+.91,h-.34,z+1.37,.081,.784)
  }
}
