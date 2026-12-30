import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,times,sides,color,scale} from './mesh.js?v=sr28'
import {reedwork} from './reed.js?v=sr28'
import {colony} from './sealife.js?v=sr28'

export function coralBay(tools){
  const b=colony(reedwork(tools))
  const {range,pick,grid,tube,rod,lathe,loop,orb,block,beam,post,hawser,
    fan,sponge,star,clam,school,boulder,reefs,cliff,crown,garden,blades,blooms,tree,
    wharf,basket,vault,laundry,palm,waterfall,froth,wash,rose,lime}=b
  const stone=[0x735e51,0x776866,0x9f8165,0x66655e,0x918468]
  const reef=[0x685450,0x806e52,0x74776a,0x777473,0x6c7562,0x595747]
  const mauve=[0x782590,0x863cbc,0xa157df,0xbc69a7,0xbe2994]
  const coral=[0xc31e27,0xf24113,0xff9116,0xffb633]
  // Left shoal. The two valves of the giant clam open onto the channel.
  cliff(t=>[-24.1-9.46*t,1.51+2.86*sin(t*PI),2-74*t],66,14,.957,.33,reef,M.rock,.89)
  const ledge=t=>[-7.92-13.73*t-.29*sin(t*16),6.93-53*t]
  times(67,i=>{
    const f=i/67,[x,z]=ledge(f),r=range(1.12,2.47)
    const h=.51+f*3.57+sin(17*f)*.86
    boulder(x-r*1.1,-1.46,z,r*1.04,h+1.83,r*1.13,reef,M.rock,8,-.46)
    if(i%5===3)blades(x-r,h+.19,z,r*.81,r,13)
  })
  for(let i=0;i<31;i++){
    const x=range(-23.1,-17.1),z=range(-37.6,-7.43),r=range(1,3.76)
    boulder(x,-.57,z,r,range(2.77,5.47),r*1.57,reef,M.rock,7,1.29)
  }
  boulder(-10.2,-1.23,3.09,2.09,2.75,1.33,0xad9776,M.rock,12,.73)
  boulder(-11.48,-1.76,1.96,2.6,3.1,1.81,0x877561,M.rock,9,.14)
  boulder(-9.41,-.61,4.78,1.44,1.31,1.11,0x9d8969,M.rock,11,.16)
  // Old growth crimson fans behind a paler juvenile colony.
  fan(-31.8,6.37,-29.64,23.27,undefined,5,1.21)
  fan(-31,6.73,-41.21,16.33,[0xa9092b,0xe21634,0xfb5a92,0xffc1de],5,1.21)
  fan(-16.82,4.98,-11.61,3.51,coral,3)
  fan(-21.98,3.24,-44.32,5.35,[0x8e0d2e,0xef2843,0xff6185,0xffdfdc],4)
  fan(-26.79,9.41,-24.1,11.86,[0xbc0f39,0xd61167,0xff3151,0xffd4cf],5,1.23)
  fan(-23.7,10.32,-35.1,12.3,[0xa4002c,0xee1132,0xff4455,0xffb6a9],4,1.3)
  for(let i=0;i<8;i++){
    const x=-19.9+range(-1.46,.13),z=-18.9-4.56*i
    sponge(x,4.3,z,range(.78,1.88),6,i%2?mauve:undefined)
    if(i%3===2)fan(x,4.4,z,2.4,coral,3)
  }
  sponge(-12.34,1.22,-.36,2.05,12,mauve)
  sponge(-10.94,1.45,.16,1.12,8,mauve)
  sponge(-12.36,1.08,-.38,2.13,8)
  sponge(-15.33,.93,-43.41,1.74,8)
  boulder(-15.33,-.93,-42.88,2.91,2.02,2.23,reef,M.rock,9,.28)
  wash(t=>[-16+3.6*t,-39+sin(t*PI)],21,2.1,.23)
  star(-8.94,1.46,4.07,.849,.48,0xff6911,.86)
  star(-9.18,1.65,1.52,.439,-.43,0xef5115,.96)
  star(-10.13,1.17,-12.5,.612,.71,0xe68416)
  clam(-11.76,1.83,-6.38,3.29)
  wash(t=>{const [x,z]=ledge(t);return [x+.18,z]},160,2.23,.24)
  wash(t=>[-8.9-6.3*t,6.58-27.72*t],66,1.63,.19)
  for(const [x,z,w,h] of [[-7.96,5.74,1.7,.51],[-8.63,-3.92,1.45,.83],[-8.84,-7.28,2.8,1.02],
    [-12.17,-19.6,2.31,1.09],[-13.54,-25.4,3.59,1.31]])froth(x,.01,z,w,h,w*.89,157)
  school(-8.27,.14,7.31,.71,4)
  // In the middle distance, the gap in a forested island frames a second
  // patch of water with terraced hills and a single palm-lined sandbar.
  for(const side of sides){
    times(41,i=>{
      const r=range(1.71,4.7),x=(side<0?-38:26)+side*(i*.85+range(-3.52,2))
      const z=-151+range(-7.64,19.36)
      const H=range(3,11.21)
      boulder(x,-2.71,z,r*2.16,H,r*1.97,stone,M.rock,7)
      crown(x-.46,H-3.13,z,r*1.61,r*.72,r*1.69,garden,12)
      if(i%7===3)palm(x,H-2.67,z,range(5.79,9.12),range(-2.94,2.98),1.2,8,9)
    })
  }
  const gate=(a,v)=>{
    const t=a*PI
    return [-23.6+cos(t)*(5.03+v*3.44),-.82+(7.3+v*6.1)*pow(max(0,sin(t)),.681),-144+.48*sin(a*8.1-v*2.1)]
  }
  grid(39,8,(u,v,i,j)=>{
    const [x,y,z]=gate(u,v)
    return [[x+.36*cos(32*u+j*2.1),y+.46*cos(27*u),z-.46*sin(4*i+2*j)],stone[i%3],M.rock,.54+.46*v]
  })
  for(let i=0;i<22;i++){
    const u=i/22,[x,y,z]=gate(u,.953)
    boulder(x,y-2.84,z-1.74,2.18,2.91,3.36,stone,M.rock,7)
    if(i%2)crown(x,y-.85,z-1.4,1.93,1.23,1.91,garden,9)
  }
  for(const [x,h,lean] of [[-32,10,1.74],[-29,6.9,-2.39],[-23,6.3,1.71]])palm(x,11,-145.66,h,lean,.46,10,11)
  for(let j=0;j<13;j++){
    const t=j/12,x=-41+14.21*t
    boulder(x,-1.63,-144.64,3.87,range(9.66,16.91),5.77,reef,M.rock,8,1.91)
    crown(x+.83,11.62+.79*cos(t*7),-141.37,2.8,1.48,3.27,garden,12)
  }
  for(const [x,y,z,h] of [[-29,11.82,-139,6.89],[-24,12.22,-141,4.98],[-17,5.21,-142,3.76]]){
    palm(x,y,z,h,2.39,-.54,11,10)
  }
  wash(t=>[-54+33*t,-137+sin(t*2.8)],44,3.81,.33)
  // A pair of bamboo jetties follow the curve of the right bank. Baskets
  // sit on the planks, a rope net is slung below the curved thatch eave.
  const bank=t=>[29.5+14.16*t,3.21+17.3*sin(t*PI)**.81,3.14-84.2*t]
  cliff(bank,68,24,-1,.22,stone,M.rock,1.24)

  wharf([16.62,-59.44],[11.24,-11.31],11.81,3.17,10,[0x966135,0xad7641,0xcb9856])
  const postColor=0xb4773d
  times(6,i=>{
    const X=11.16+2.21*i,H=4.51
    post(X,-1,-11.06,.237,H+1,postColor,M.wood,11)
    for(const h of [2.99,3.87,4.38])loop(X,h,-11.06,.256,.053,0xe4c182,M.rope,11)
    if(i===5)return
    beam([X,-.28,-11.18],[X+2.21,2.96,-11.18],.21,.24,0x683f23)
    beam([X,.13,-11.31],[X+2.21,2.84,-11.31],.21,.23,postColor)
    beam([X,3.93,-11.14],[X+2.21,3.93,-11.14],.17,.2,postColor)
    for(const s of sides)rod([X-.36,3.76+.16*s,-10.83],[X+.36,3.76-.17*s,-10.83],.04,0xffdaa5,M.rope,5)
  })
  vault(21.79,3.22,-14.51,1.19,-.32)
  vault(20.75,3.22,-43.5,1.01,-.37,false)
  for(const [x,y,z,r] of [[15.24,3.19,-12.22,.923],[17.29,3.19,-11.72,1.17],[14.72,3.19,-27.3,.68],[15.56,3.19,-42.74,.82]])basket(x,y,z,r,r*.98)
  post(17.72,3.16,-22.15,.081,5.31,postColor,M.wood)
  post(17.89,3.16,-30.93,.081,6.64,postColor,M.wood)
  laundry([17.72,8.36,-22.15],[17.88,9.41,-31.11],3,1.04)
  const lamp=[16.18,6.31,-12.28]
  orb(...lamp,.451,.57,.45,0xa0e9ff,M.window,12,6)
  for(const a of [0,.72,1.52,2.28])loop(...lamp,.54,.043,0xe8b466,M.rope,17,a)
  hawser([16.18,6.84,-12.28],[16.49,8.31,-12.11],.04,.1,8)
  for(let i=0;i<59;i++){
    const u=i/59,[x,y,z]=bank(u)
    const r=range(.83,2.68)
    const xx=x+range(.8,3.37)
    boulder(xx,-2,z,range(2,4.13),y+1.67,r*1.67,stone,M.rock,9,-.61)
    crown(xx-.45,y-.28,z,r,r*.73,r*1.13,garden,16)
    if(i%4===0)tree(xx,y-1.07,z,3.62,garden,4)
    if(i%6===1)blades(xx-2,y-.48,z,r*1.52,r,15)
  }
  for(const [x,y,z,h,lean] of [[23.38,4.43,-21.72,12.2,-8.21],[32.47,16.4,-31.7,10.14,-.81],
    [33.6,17.42,-43.41,8.19,1.72],[22.41,6.25,-58.29,9.28,-4.91],
    [16.74,2.61,-79.13,6.76,-2.7],[20.28,3.26,-90.7,7.77,2.2]])palm(x,y,z,h,lean,.44,14,h>10?29:14)
  vault(37.96,18.98,-49.45,.76,-.57,false)
  for(let i=0;i<31;i++){
    const t=i/31,x=14.37+t*3.71,z=-2-11.56*t,r=range(.84,1.72),h=range(.57,2.42)+t*2.36
    boulder(x,-.72,z,r*1.21,h+.63,r,stone,M.rock,9,.53)
    if(i%7===2)blades(x,h-.23,z,.71,1.07,9)
  }
  boulder(14.47,-1.37,-4.83,1.64,5.39,2.4,stone,M.rock,9,1.33)
  waterfall(15.12,3.74,-6.94,1.31,3.81,-2.33,2.64)
  for(let i=0;i<37;i++){
    const a=i/37,x=27.96+1.27*sin(i),z=-29.11-56*a
    const h=range(3.14,8.11)+7.16*(1-a)
    boulder(x,-1.46,z,2.31,h+1.23,4.43,lime,M.rock,8,1.74)
    if(i%2===1)crown(x+.87,h-.41,z,2.83,2.47,2.21,garden,14)
    if(i%6===2)palm(x,h-1.44,z,7.19,-1.81,1.75,10,10)
  }
  for(const [x,y,z] of [[-16.42,4.12,-7.62],[-15.51,2.42,-3.84],[-18.81,3.41,-13.52],[-19.3,2.57,-20.71]]){
    sponge(x,y,z,1.12,5,mauve)
    fan(x,y,z,1.85,coral,3,1.1)
  }
  // A distant settlement is perched over the market, above smaller huts.
  for(let j=0;j<31;j++){
    const x=31.74+range(-2,3),z=-69+j*.91,h=12.55+.34*j+range(-1.72,1.91)
    boulder(x,-2.12,z,3.18,h+1.18,4.17,stone,M.rock,8,-1.67)
    crown(x-2.17,h-.88,z+1.46,2.93,1.41,3.6,garden,11)
    if(j%7===2)blades(x-2.16,h-1.26,z+3.49,2.36,2.66,16)
  }
  vault(30.1,17.17,-57.36,.72,-.54,false)
  vault(36.64,22.17,-46.85,.63,-.51,false)
  for(let j=0;j<28;j++){
    const x=range(-18.62,-13.93),z=range(-38.11,-13.38)
    const h=range(1.73,4.32)
    boulder(x,-.97,z,range(.57,1.84),h+1.28,range(1.21,2.07),reef,M.rock,8)
    if(j%4===0)blades(x,h,z,.72,1.47,14)
    if(j%4===1)sponge(x,h,z,.98,5)
  }
  for(let j=0;j<9;j++){
    const X=range(13.23,15.2),Z=range(-3.14,-.54)
    blades(X,2.82,Z,.86,.91,11)
    blooms(X,3.01,Z,.44,[0xfd305e,0xee4114,0xffc72e],6)
  }
  for(let j=0;j<3;j++){
    const z=-21.91-j*5,x=18.31
    fan(-24.1+3.47*j,11.72+j*2.36,-23.4-j*3.44,range(6.99,9.46),[0xab0536,0xff1433,0xff546f,0xff9d92],4,1.27)
  }
  // Interlocking heads of limestone under the fans are visible from
  // upriver and on the narrow mobile camera, all the way to the sandbar.
  for(let i=0;i<42;i++){
    const f=i/42,x=-26.52-6.18*sin(f*2.91),z=-13.29-37.31*f
    const h=7.83+.77*sin(f*9.42)
    boulder(x,-1.76,z,range(3.13,5.81),h+2.24,range(4.64,7.31),reef,M.rock,8,-.27)
    if(i%4===0)crown(x+1.74,h-.91,z,3.12,1.33,3.69,garden,15)
  }
  for(const [x,y,z] of [[-26.79,9.63,-24.1],[-23.7,10.55,-35.1],[-24.1,11.77,-23.4],
    [-20.63,14.29,-26.84],[-17.16,16.55,-30.28]]){
    // Secondary limbs of the same colony, growing out of the primary fans.
    tube(t=>[mix(-29.63,x,t)+.77*sin(t*PI),mix(5.64,y,t),mix(-31.71,z,t)+.46*sin(tau*t),1.38-.68*t],
      11,8,(u,t)=>color(0x81072c,0xbc0d34,t),M.polyp)
  }
  for(let i=0;i<37;i++){
    const f=i/37,x=-17.1-5.42*f,z=-7.71-f*37
    const h=4.2+1.26*sin(8.7*f)
    boulder(x,-.62,z,range(2.45,3.12),h+1.47,2.77,reef,M.rock,10,-.35)
  }
  for(let i=0;i<6;i++){
    const x=-18-i*2.72,z=-15.41+i*1.64
    boulder(x,-1.61,z,4.69,5.58,3.33,reef,M.rock,10,-.12)
    sponge(x,4.94,z+1.22,1.32,4)
  }
  for(const [x,y,z,h] of [[-15.02,3.79,-40.82,3.89],[-18.71,4.49,-44.46,6.21],[-18.31,4.12,-23.61,3.57]]){
    fan(x,y,z,h,[0xc1134f,0xff3035,0xff5980,0xffad9f],4,1.11)
  }
  for(let i=0;i<19;i++){
    const t=i/19,z=-6.41-23*t,x=14.64+range(-.73,1.43),h=range(1.71,3.33)
    boulder(x,-1.26,z,range(1.13,1.94),h+1.17,2.33,stone,M.rock,9,-.41)
  }
  for(const [x,y,z] of [[14.71,2.91,-3.51],[13.92,2.87,-2.23],[13.6,2.52,-1.09],[15.6,3.15,-3.69]]){
    blades(x,y-.29,z,.93,1.19,17)
    blooms(x,y+.14,z,.78,[0xdd1350,0xf5283c,0xff5419],14)
  }
  for(const [x,z] of [[-7.47,3.66],[-8.42,-1.46],[-9.08,-5.62],[-9.64,-12.11],[-13.1,-23.77],[12.91,-5.14]]){
    wash(t=>[x+1.36*sin(4*t),z-3.61+6.62*t],39,2.26,.37)
    froth(x,.07,z,1.74,.91,1.43,148)
  }
  for(const s of sides){
    const pos=s===1?24:-36
    for(let i=0;i<34;i++){
      const x=pos+s*(range(-8,13)+.89*i),z=-180+range(-6,20)
      const h=.77+6.71*sin(PI*i/34)
      boulder(x,-1.89,z,range(2.89,6.33),h+2.32,4.16,stone,M.rock,8)
      if(i%3===1)crown(x,h-.41,z,3.06,1.81,4.26,garden,17)
      if(i%8===2)palm(x,h-.47,z,range(4.39,7.59),range(-2.17,2.45),.39,9,8)
    }
  }
  // The cliff bends around the back of the stalls and descends to the sea.
  for(let i=0;i<45;i++){
    const f=i/45,y=4.91+20.52*sin(f*PI)**.739,z=-101+114*f
    const x=46.3+6.19*sin(f*6.692)
    boulder(x,-2.64,z,range(8.79,11.31),y+2.4,range(6.16,13.4),stone,M.rock,9,-3.31)
    if(i%3===2)crown(x-3.79,y-.88,z,5.73,2.81,5.51,garden,23)
    if(i%8===2)palm(x-2.4,y-.79,z,range(4.7,8.73),2.19,.32,9,9)
  }
  for(let i=0;i<18;i++){
    const f=i/18,x=29.49-14.21*f,z=2.1+3.1*cos(f*3.51)
    const y=3.91+3.84*(1-f)+range(-1.34,1.84)
    boulder(x,-1.61,z,2.87,y+1.61,3.46,stone,M.rock,9,1.17)
    if(i%2===0)crown(x,y-.73,z,2.21,1.43,2.63,garden,17)
    if(i%6===1)palm(x,y-.63,z,6.9,-1.43,.34,10,12)
    if(i%3===2)blades(x-1.14,y-.51,z+.99,2.13,1.77,21)
  }
  blooms(13.31,3.46,-1.45,.78,[0xe41618,0xff416b,0xffd573])
  for(const [x,z] of [[11.5,-4.21],[13.8,-9.11],[11.41,-15.44],[12.2,-34.17],[12.9,-48.19],[16.54,-67.45]])
    froth(x,.01,z,2.56,.72,3.47,145)
  wash(t=>[11.99+2.31*t-.32*cos(t*12),-.6-78*t],157,2.48,.29)
  wash(t=>[11.27+3.31*t,1.87-6*t],56,1.93,.19)
}
