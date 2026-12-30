// ENV 06–10. Glacial shelves, a whale observatory, fjord village, stair falls and shrine.
export function inlets(i,bank,b){
  const {box,pipe,line,chain,bead,arch,roof,house,spindle,windowFrame,pier,parasol,bunting,flag,gallery,
    outcrop,crag,vine,hedge,coconut,branching,torrent,wash,shag,shade,range,rng,pick,times,sides,spruce,tree,cold,
    dome,ring,surface,stone,sand,wood,leaf,metal,tile,boards,plaster,glass,iron,coral,ice,snow,lit,foam,basalt,
    white,milk,navy,oak,pine,gold,red,lamp,teal,rockColors,coal}=b
  const {PI,sin,cos,abs}=Math,tau=2*PI
  const frost=0xeafaff,schist=[0x466587,0x344769,0x697e92],moss=[0x385558,0x245143,0x5a7972]
  function shelf(x,y,z,r){
    crag(x,-1,z,r,y+1,r*.61,cold,ice,.81,-.83,17)
    crag(x,y-.46,z,.91*r,1.2,r*.61,[frost],snow,.87,0,17)
    wash(x,z,r,.61*r)
    times(13,j=>{
      let a=j*PI/12
      pipe(x+cos(a)*r*.86,y-rng()*2,z+sin(a)*r*.53,2.23,.072,0xb3ffff,ice,.35,5)
    })
  }
  function shack(x,y,z,c,gable){
    house(x,y,z,10,6.2,7.65,c,navy,3,true,boards)
    box(x,y+6.49,z,11.7,.53,9.36,frost,snow)
    for(let s of sides){
      const A=[x+5.31*s,y+6.39,z+4.58]
      line(A,[x,y+gable,z+4.58],.29,gold,wood)
      line([x+5.47*s,y+6.64,z+4.6],[x,y+gable+.46,z+4.6],.32,frost,snow)
    }
    surface(6,4,(u,v)=>[[x+(u-.5)*10.45*(1-v),y+6.5+v*(gable-6.5),z+4.43],c,wood])
    for(const s of sides)surface(2,2,(u,v)=>[[x+5.71*s*(1-u),y+6.52+u*(gable-6.04),z+4.7-9.4*v],frost,snow])
    box(x-3.19,y+8.48,z-1.35,1.48,4.43,1.47,0x545165,stone)
    pipe(x-3.19,y+10.6,z-1.35,.76,.89,frost,snow)
    windowFrame(x,y+7.41,z+4.45,1.08,1.14,true)
  }
  function stoneLamp(x,y,z){
    pipe(x,y,z,3.45,.37,0x585755,stone,.33)
    box(x,y+3.42,z,1.65,.46,1.65,0x6f6551,stone)
    box(x,y+4.25,z,1.31,1.32,1.31,lamp,lit)
    for(const a of sides)for(const d of sides)pipe(x+a*.66,y+3.56,z+d*.66,1.3,.083,navy,stone)
    roof(x,y+4.89,z,2.39,.9,2.39,0x395258,stone,.37)
    bead(x,y+5.99,z,.32,gold)
  }
  if(i===5){
    if(bank){
      shelf(-4,3.05,-6,16.42)
      pier(-.57,2.19,4.3,23,6.5)
      shack(-6,3.42,-2,0xe3381c,10.24)
      const x=1.3
      for(const s of sides)line([x+1.28*s,3,1],[x+.41*s,21,1],.17,navy,iron)
      times(10,j=>{
        const w=1.25-j*.075,y=3+1.77*j
        line([x-w,y,1],[x+w,y+1.72,1],.077,navy,iron)
        line([x+w,y,1],[x-w,y+1.72,1],.077,navy,iron)
      })
      pipe(x,21,1,3.39,.104,red)
      times(7,j=>line([x+j*.92,23-j*.21,1],[x+(j+1)*.92,22.79-j*.21,1],.76-.071*j,j%2?milk:red,[16,j/7,1,2],.69-.071*j))
      shelf(8,1.56,8,5.46)
      for(let j=0;j<4;j++){
        const X=6+j*1.29,Z=9+.76*sin(j)
        dome(X,3.31,Z,.46,1.04,.52,navy,glass)
        dome(X,3.32,Z+.24,.33,.73,.37,frost,plaster)
        bead(X,4.17,Z,.4,navy,glass)
        line([X,4.16,Z+.21],[X+.05,4.12,Z+.74],.17,gold,metal,.026)
      }
    }else{
      // A second vault of clear blue ice. Crevasses and icicles follow its curve.
      surface(67,13,(u,v)=>{
        const a=PI*u,r=19+6.68*cos(v*tau)+.5*cos(25*a)+.49*cos(57*a+3*v)
        return [[1.25+r*cos(a),12+sin(a)*r*.71+.91*sin(a*4),8.54*sin(tau*v)],0x34aedf,ice,.73+v*.27]
      })
      times(32,j=>{
        const a=(j+.5)*PI/32
        const x=1.25+19*cos(a),y=13+sin(a)*17.44
        shag(x,y,.7,2.05+sin(a),.9+.42*sin(a*23),4.73,frost,snow,8)
        line([1.3+14*cos(a),y-6.4,4.7],[1.84+14*cos(a),y-6.56-range(1.2,4.8),4.55],.24,0xc2ffff,ice,.014,5)
      })
      for(const s of sides){
        crag(s*29,-1,-7,12,26,10,cold,ice,.79,-4*s,19)
        shelf(s*24,2,4,8.36)
      }
    }
  }
  if(i===6){
    if(bank){
      shelf(-2,5.2,-4.2,16)
      pier(2.2,3.49,5.57,20,6,14)
      shack(1.7,5.8,.23,0x754741,10)
      pipe(-4.46,7.2,-5,8,5.98,0x8d6149,stone,5.36,18)
      dome(-4.46,15,-5,5.7,5.4,5.7,0x9b5335,metal,21)
      for(let j=0;j<10;j++){
        const a=j*tau/10
        chain(7,t=>[-4.46+5.85*sin(a)*cos(t*1.56),15+5.5*sin(t*1.56),-5+5.85*cos(a)*cos(t*1.56)],.115,gold,metal)
      }
      line([-1,17.53,-3],[4.5,20.17,1],1.3,0x1b3757,metal,1.05,14)
      line([4.34,20.13,1],[4.93,20.42,1.31],1.33,gold,metal,1.32,14)
      line([4.9,20.42,1.31],[5.1,20.48,1.4],1.13,teal,glass,1.15,14)
      times(8,j=>bead(-5+2*j,4.28,8.7,.231,lamp))
    }else{
      // Irregular pale ventral margin, barnacle rosettes and hanging strands of water.
      for(let s of sides){
        surface(28,7,(u,v)=>{
          const q=sin(PI*u),d=.14+.52*v
          return [[s*(17*u+.64*sin(d*PI)),6+3.8*u+6.8*u*u+q*(d*9-3.4)+.16*sin(38*u),
            2*q+2.9*sin(d*PI)*q+.18],0xb9ddf7,glass,.61+.41*v]
        })
        times(32,j=>{
          const u=(j+.5)/32,x=s*17*u,y=6+3.8*u+6.8*u*u-3.41*sin(PI*u)
          const len=range(.56,y*.66),z=2*sin(PI*u)
          line([x,y+.17,z],[x-.16*s,y-len,z+.28],range(.032,.097),0xd6ffff,[12,0,0,0],.017)
          bead(x,y-len-.11,z+.33,.133,0xd6ffff,foam)
          if(j%3===1)bead(x,y+.26,z+.05,range(.125,.38),0xb9a679,stone)
        })
      }
      wash(0,0,10,7.63,0,1.7)
    }
  }
  if(i===7){
    if(bank){
      outcrop(0,-2,19.2,8.5,12.5,schist)
      pier(2.77,1.81,11,19.3,5.74)
      shack(3.43,1.9,5.23,0x894328,9.27)
      torrent(-7.1,10.15,6.2,3.49,10.14,4.57)
      times(8,j=>spruce(-13+j*3.67,6.7,-4+sin(j)*3,range(6.6,13),j%2===0))
      for(let j=0;j<2;j++){
        const x=j*20-12,y=j*7+21
        pipe(x,6,-5,y-6,.28,0x536078,iron,.18)
        box(x,y,-5,4.6,.4,1.1,0x33374b,iron)
      }
      chain(20,u=>[-25+42*u,16+15*u-9*u*(1-u),-4.87],.075,navy,iron)
      for(let j=0;j<3;j++){
        const u=j*.27+.17,x=-25+42*u,y=16+15*u-9*u*(1-u)
        pipe(x,y-1.56,-4.87,1.65,.12,navy,iron)
        box(x,y-2.87,-4.87,2.94,2.66,1.82,red,metal,.87)
        box(x,y-2.43,-3.93,2.45,1.28,.19,0x2d6390,glass)
        box(x,y-1.51,-4.87,3.11,.23,2.02,frost,snow)
      }
    }else{
      pier(1,1.94,11,23.5,6.94)
      shack(-5.74,2.1,7.53,0xa53d1d,10.38)
      shack(4.3,3.06,-.7,0xb03b21,11.3)
      for(let s of sides)spruce(s*10,2.46,2.51,16,true)
      bunting(-12,7.48,12.57,24,1.2,12,[gold,red,white])
    }
  }
  if(i===8){
    if(bank){
      outcrop(-1,-3,15,12.8,12,moss)
      crag(-5,9,-4,9,14,7,moss,stone,.73)
      torrent(-7,22.8,3.5,3.8,22.8,9)
      for(let j=0;j<26;j++){
        const x=6-8*cos(j*.165),y=1.28+j*.611,z=13.27-j*.5
        box(x,y,z,5.13,.42,1.36,0x8b7161,boards)
        if(j%2===1)pipe(x+2.14,y,z,1.38,.12,oak,wood)
      }
      chain(25,u=>[8.14-8*cos(u*4.125),2.66+u*15.275,13.27-12.5*u],.104,oak,wood)
      vine(-4,13.6,5,11,8.7,true)
      times(8,j=>spruce(-12.42+2.89*j,12.4,-6.71,range(6,13)))
    }else{
      outcrop(-2.9,7.64,12.33,8.73,6,moss)
      torrent(-2.38,8.41,12.7,14.72,8.57,3.9)
      torrent(7.39,17.38,4.62,6.83,17.38,6.68)
      vine(2,9,13,12,3,false)
      hedge(4,8.22,9,9,2)
      for(const s of sides)for(const p of sides)pipe(7.25+2*s,24,-4+2*p,4,.2,oak,wood)
      box(7.25,24,-4,6,.59,6,0xb39671,boards)
      roof(7.25,28,-4,7,2.84,7,0x174455,b.slate,.87)
    }
  }
  if(i===9){
    if(bank){
      outcrop(2,-3,17,6,12,moss)
      pier(0,2.97,5,26,7.5)
      house(2,3.12,0,14.8,6.41,7.87,0xeb3c20,navy,4,true,wood)
      roof(2,9.3,0,18.22,3.65,10,0x122e4a,b.slate,1.57)
      gallery(-.84,3.21,8.26,25.7,15,1.35,red,wood)
      for(let j=0;j<3;j++)tree(-9+8*j,5.3,-5.5,10+j,[0xd13d21,0xf36e13,0x7a270e])
      stoneLamp(-10.51,3.14,6.41)
    }else{
      for(let l=0;l<3;l++)chain(42,u=>[-13.77+u*27.54,17.47-11*u*(1-u)+.22*sin(68*u+l*2.1),1.54+.213*cos(u*68+l*2.1)],.197,0xeaa94f,wood)
      for(let j=0;j<7;j++){
        const u=j*.149+.051,x=-13.77+27.54*u,y=17.45-11*u*(1-u)
        times(5,n=>box(x+(n%2)*.41,y-.53*(n+1),1.6,.63,.59,.15,milk,[16,n/5,n*.24,1]))
      }
      for(const s of sides){
        stoneLamp(16.52*s,1.43,2.92)
        box(14.95*s,1.29,0,5.44,2.92,5.76,0x4e4853,stone,.67)
        tree(24*s,2,-1,13,[0x235034,0x305c24,0x4c761e],1.47)
      }
      chain(37,u=>[47*u-23.5,22.91+2.16*(u*2-1)**4,2.37],.151,gold,metal)
    }
  }
}
