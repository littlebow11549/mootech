import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'

// Storm refuge. Timber-and-stone signal room, paired fog horns, relief
// conduit, yellow storm flag and Fresnel lens above the flood wall.
export function signalStation(b){
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {ashlar,beacon,portWindow,halo,cone}=b
  const stone=[0x645f59,0x676462,0x736454,0x524d4c,0x7e7062,0x786958]
  const iron=0x302d34,oxide=0x772b12,brass=0xcd7b39,slate=0x444353
  function loudhailer(x,y,z,a,s){
    group(x,y,z,a,s,()=>{
      for(const u of sides){
        beam([0,.09,.41*u],[.117,1.46,.31*u],.154,.21,iron)
        beam([-.81,.07,.31*u],[.02,1.44,.31*u],.16,.18,slate)
      }
      const horn=[[0,0,.24],[-.44,.24,1],[-.41,.42,1.14],[.06,.53,.82],[.21,.47,.81],
        [.83,.349,.81],[1.35,.391,1.04],[1.79,.56,.97],[2.08,.781,1.27],[2.17,.93,1.43],
        [2.23,.983,1.46],[2.254,.873,1.07],[2.03,.692,.84],[1.47,.349,.43],[1.17,.273,.241],[1.14,0,.06]]
      grid(31,horn.length-1,(u,v,i,j)=>{
        const [X,r,L]=horn[j],a=tau*u
        return [[X,1.48+r*cos(a)+.07*X,r*sin(a)],j>11?0x611510:j<4?iron:oxide,M.steel,L]
      },true)
      for(const [w,r] of [[-.31,.46],[.21,.49],[.79,.391],[1.34,.43]]){
        rod([w-.052,1.48+.07*w,0],[w+.041,1.49+.07*w,0],r,brass,M.metal,19,r,true)
      }
    })
  }
  // A curved plan keeps the near bank clear, and shows its side elevation
  // as the camera sweeps past. Each wall segment has real coping stones.
  const bank=t=>[-19.69-18.31*t,7.63+.72*sin(6.71*t),-8.73-65.21*t]
  for(let i=0;i<9;i++){
    const [x,h,z]=bank((i+.5)/9)
    group(x,0,z,.271,1,()=>{
      ashlar(0,-1.31,0,7.65,h+1.22,7.59,5,6,stone,.891)
      block(0,h,0,7.31,.48,7.97,0xa69987,M.mortar)
      post(3.21,h+.21,3.56,.162,1.73,iron,M.metal)
      for(const j of [.67,1.44])beam([3.25,h+j,-4.14],[3.25,h+j,4.13],.131,.18,brass,M.metal)
      if(i%2===1)beacon(3.3,h+.09,3.57,.881,iron)
      block(3.71,3.66,3.49,1.16,9.61,1.27,0x645b55,M.mortar,.76)
    })
  }
  // Pumping house
  group(-28.64,8.08,-16.9,.55,.971,()=>{
    ashlar(0,-9.81,0,11.03,9.91,9.14,6,7,stone,.871)
    for(const s of sides){
      block(5.23*s,-4.52,3.66,1.23,9.11,2.37,0x665a4a,M.mortar,.67)
      block(5.23*s,-4.52,-3.66,1.23,9.11,2.37,0x665a4a,M.mortar,.67)
    }
    ashlar(0,-.31,0,11.24,4.87,9.63,8,5,stone)
    block(0,4.76,0,11.63,.41,10.01,slate,M.metal)
    for(let i=-2;i<3;i++)portWindow(2.04*i,.29,4.94,1.32,3.29,iron)
    for(const j of [-3.27,-1.13,1.12,3.27]){
      group(5.76,0,j,PI*.5,1,()=>portWindow(0,.29,0,1.33,3.34,iron))
    }
    for(let i=0;i<=7;i++){
      post(-5.61+1.61*i,4.9,4.81,.073,1.27,iron,M.metal,6)
      post(5.67,4.9,4.81-i*1.37,.073,1.27,iron,M.metal,6)
    }
    for(const h of [5.36,6.07]){
      beam([-5.81,h,4.82],[5.77,h,4.82],.11,.087,iron)
      beam([5.73,h,-4.86],[5.73,h,4.82],.11,.087,iron)
    }
    loudhailer(3.16,4.98,2.33,-.463,.851)
    loudhailer(4.76,4.89,1.41,-.54,.739)
  })
  const pole=[-23.04,10.81,-12.74],height=4.46
  post(...pole,.092,7.83,iron,M.metal,10,.061)
  for(let j=0;j<6;j++)loop(pole[0],pole[1]+j*1.33,pole[2],.112,.036,brass,M.brass,10)
  orb(pole[0],pole[1]+7.91,pole[2],.194,.189,.177,0x626c72,M.metal)
  grid(36,11,(u,v)=>{
    const wave=sin(u*9.41-.37*v)
    return [[pole[0]+4.37*u,pole[1]+5.77+v*1.43*(1-.49*u)-.84*u+.383*u*wave,
      pole[2]+u*(.354+wave*.44)],0xffb80c,M.banner,.93+.19*wave,u,.713,2.31]
  })
  // Round lantern gallery with vertical glazing bars and a flared cap.
  const X=-38.1,Z=-43.81
  lathe(X,6.31,Z,[[6.5,0],[6.1,3.17],[5.67,3.41],[5.46,8.21],[5.55,8.36],[4.71,9.06],[2.53,9.53],
    [2.07,15.92],[2.42,16.23],[2.53,16.47],[2.41,16.77],[0,16.81]],0x90877b,M.mortar,36)
  for(const h of [9.29,14.19,14.67,15.21,21.22,22.59])loop(X,h,Z,h<15.5?5.59:2.21,.131,iron,M.metal)
  for(let j=0;j<16;j++){
    const a=tau*j/16
    group(X+5.59*cos(a),9.41,Z+5.59*sin(a),PI*.5-a,1,()=>portWindow(0,0,0,1.51,3.57,iron))
    post(X+1.72*cos(a),23.02,Z+1.72*sin(a),.077,2.66,iron,M.metal,6)
    post(X+2.38*cos(a),22.82,Z+2.38*sin(a),.073,1.16,iron,M.metal,6)
  }
  loop(X,23.98,Z,2.38,.086,iron,M.metal)
  post(X,23.04,Z,1.53,2.51,0xffcd54,M.light,24)
  lathe(X,25.58,Z,[[2.22,0],[2.23,.13],[1.71,.31],[1.36,.67],[.69,1.12],[.21,1.29],[.066,1.84],[0,1.84]],iron,M.metal,28)
  halo(X,24.37,Z+2.05,5.77,5.11,0xff9432,.67)
  cone([X+1.43,24.29,Z],[X+19.52,25.71,Z-.17],.67,3.14,0xffbc61,.84)
  // Bellows and bolted flanges step the orange main around the wall.
  const run=[[-16.24,4.36,-6.34],[-18.81,4.44,-16.63],[-19.12,4.97,-17.53],[-19.31,4.56,-18.13],
    [-19.46,3.93,-18.41],[-19.61,2.94,-18.51],[-19.84,2.52,-18.73],[-20.07,2.31,-19.68],
    [-22.32,2.31,-27.68],[-22.6,2.16,-28.4],[-22.83,1.39,-28.69],[-22.87,-1.1,-28.74]]
  group(1.67,.127,-2.36,.0,1,()=>{
  for(const [x,y,z] of [run[0],run[1],run[5],run[7],run[8]]){
    beam([x,y,z],[x-2.24,y,z],.164,.178,iron,M.metal)
    beam([x,y,z],[x-2.24,y-1.21,z],.118,.141,iron,M.metal)
    block(x-2.27,y-.54,z,.146,2.13,.662,0x4c4343,M.metal)
  }
  rod([-17.91,4.22,-4.26],run[0],.394,oxide,M.steel,16)
  rod([-18.94,3.77,-2.91],[-17.88,4.22,-4.27],.394,oxide,M.steel,16)
  for(const t of [.1,.21,.83]){
    rod(lerp([-17.91,4.22,-4.26],run[0],t),lerp([-17.91,4.22,-4.26],run[0],t+.032),.49,iron,M.metal,14)
  }
  tube((t,i)=>[...run[i],.391],run.length-1,16,oxide,M.steel)
  for(let i=1;i<run.length;i++){
    const A=run[i-1],B=run[i]
    if(i%3!==1&&i!==8)continue
    for(const f of [.28,.81]){
      const p=lerp(A,B,f-.026),q=lerp(A,B,f+.026)
      rod(p,q,.481,iron,M.metal,14)
      rod(p,lerp(p,q,.4),.493,0xb38045,M.brass,14)
    }
  }
  })
}
