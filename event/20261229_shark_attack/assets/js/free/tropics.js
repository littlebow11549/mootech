// ENV 01–05. 'bank' is a second set on the opposite side of the channel.
export function tropics(i,bank,b){
  const {box,pipe,line,chain,bead,arch,roof,house,spindle,windowFrame,pier,parasol,bunting,flag,gallery,
    outcrop,crag,vine,hedge,coconut,branching,torrent,wash,shag,shade,range,rng,pick,times,sides,
    dome,ring,surface,stone,sand,wood,leaf,metal,tile,boards,plaster,glass,iron,coral,lit,foam,basalt,
    white,milk,navy,oak,gold,red,lamp,teal,rockColors,coal}=b
  const {PI,sin,cos,abs}=Math,tau=2*PI
  function seafront(x,y,z,c){
    house(x,y,z-3,8.5,5.4,6,c,0xf25521,2)
    box(x,y+1.99,z+.5,3.9,4.1,.43,0x124965,wood)
    for(const side of sides){
      line([x-1.81*side,y+.12,z+.94],[x+1.81*side,y+3.88,z+.94],.12,milk,boards)
      line([x-4.74*side,y+5.3,z+.35],[x,y+8.46,z+.35],.189,white,wood)
    }
    box(x,y+5.2,z+.42,10.4,.33,.42,white,boards)
    ring(x,y+4.6,z+.78,.43,.144,gold,0,metal)
  }
  function beacon(x,y,z){
    pipe(x,y,z,7.54,2.04,white,plaster,1.45,24)
    surface(34,8,(u,v)=>{
      const a=2.6*tau*u,r=2.08-.58*u
      return [[x+r*cos(a),y+6.24*u+1.33*v,z+r*sin(a)],0xf53222,metal]
    })
    pipe(x,y+7.42,z,.38,2.42,gold,metal,2.45,23)
    pipe(x,y+7.81,z,2.11,1.24,lamp,lit,1.25,18)
    times(10,j=>{
      const a=j*tau/10
      pipe(x+cos(a)*1.32,y+7.72,z+sin(a)*1.32,2.32,.085,navy)
    })
    dome(x,y+10,z,1.99,1.44,1.99,0x075994,metal,16)
    flag(x,y+13,z,4.2,1.16)
  }
  if(i===0){
    if(bank){
      outcrop(-1,-7,18,6.56,10,rockColors,sand)
      pier(0,2.03,3,29,9.4)
      seafront(-6,2.05,3,0x008fbf)
      seafront(4.32,2.05,3,0xffbc21)
      parasol(-12,2.1,5.5,2.04);parasol(10,2.1,5.34,2.28,teal)
      bunting(-13,10.6,4.1,25.8,2.43,17)
      coconut(-12,5.2,-5,15,-3.5)
      coconut(9,3.7,-2,13,2.38)
      vine(-6.2,5.41,3.42,7.36,1.72,true)
    }else{
      // Terrace bends around the beacon, with arcaded shade underneath.
      box(1.8,7.3,9.8,15.3,3.2,3.2,0xb66538,sand)
      times(5,j=>{
        const x=-4+2.87*j
        arch(x,8,11.7,1.13,1.31,.34,.69,white,plaster,9)
        for(const s of sides)pipe(x+1.29*s,5.5,11.7,2.67,.18,white,plaster)
      })
      gallery(1.8,9.63,11.8,14.8,18)
      hedge(1.6,9.68,11.12,14,1.7,undefined,.78,17)
      vine(.5,9.31,12.1,12.1,3.46,true,19)
      house(-7,5.1,3.88,7,5.9,6.1,0xf4ad54,red,2)
      coconut(9,4.15,4.6,11.52,1.7)
    }
  }
  if(i===1){
    if(bank){
      const cl=[0x926146,0xb27744,0xdca568]
      outcrop(4,-7,19,5.7,11,cl,sand)
      pier(-.8,2.06,2,30.3,9.21)
      for(const j of [0,1,2]){
        const x=j*9.5-10,y=2.13+1.34*j,z=2.7-1.54*j
        if(j)box(x,y-1.35,z-2,9,2.7,7,oak,boards)
        box(x,y+2.11,z-3,6.5,4.32,6.5,0x8f4923,boards)
        box(x,y+2.15,z+.43,5.46,4.1,.29,0x142e35,wood)
        arch(x,y+4.31,z+.63,3.55,3.69,.44,8.12,0xdf9a42,boards,21)
        // Individual bent bamboo battens and woven roof overhang.
        times(13,k=>chain(10,u=>[x+4.07*cos(u*PI),y+4.18+4.13*sin(u*PI),z+4.76-.67*k],.1,k%3?0xc88740:0xf5b866,wood))
        for(const s of sides){
          pipe(x+s*3.58,y,z+2.9,4.6,.21,0xd9ae68,wood)
          gallery(x+s*2.12,y,z+3.77,2.92,4,1.19,0xd8914a,wood)
        }
        windowFrame(x,y+2.26,z+.72,1.43,2.55,true)
      }
      bunting(-12,9.37,6,23,2.87,18,[0xff554c,0xfbb931,0x008293,0xffd35b])
      coconut(11,3.52,-3.7,18.53,-5.31)
      torrent(12.4,6.6,3.4,3.2,6.65,4.5)
    }else{
      // Fine radial polyps behind the nacre and ochre starfish along the ledge.
      const fans=[[-6,3,-3,25],[-10,2,1,17],[6.9,2,-5.4,19.4]]
      for(const [x,y,z,h] of fans)branching(x,y,z,h,0xff255c,5,coral)
      // Radial fronds share the same stem. Offshoots start at a joint,
      // including the outermost twigs visible against the sky.
      times(18,j=>{
        const a=.06+(PI-.12)*j/17,len=range(12.9,18.5),hue=j%3?0xff2854:0xff564a
        let base=[0,3.3,-3]
        times(6,k=>{
          const t=(k+1)/6,p=a+.071*sin(j*1.31+k*2.3)
          const tip=[len*t*cos(p),3.3+len*t*sin(p)+1.4*t,-3-t*(1+.72*sin(j))]
          line(base,tip,.36-.044*k,hue,coral,.31-.042*k)
          if(k>1)for(let s of sides){
            const d=p+s*.58
            const end=[tip[0]+2.05*cos(d),tip[1]+2.24*sin(d),tip[2]+s*.46]
            line(tip,end,.09,hue,coral,.048)
            bead(...end,.138,0xff9786,coral,4)
          }
          base=tip
        })
      })
      times(6,j=>{
        const x=-6.6+j*2.67,y=1.65+.34*sin(j),z=7.7+1.77*sin(j*2.43)
        for(let arm=0;arm<5;arm++){
          const a=arm*tau/5+j
          line([x,y,z],[x+1.15*cos(a),y+.61*sin(a),z+.94*sin(a)],.41,0xff8213,coral,.08)
        }
      })
    }
  }
  if(i===2){
    if(bank){
      // A cliffside volcanic monitoring hut stands over the black rock inlet.
      for(let s of sides)outcrop(s*10,-.7,8.6,11,10.4,coal,basalt)
      arch(0,3,0,7.6,6.8,3.3,10.2,0x422944,basalt,25)
      pier(-5,11.68,1.25,17,8,13)
      house(-6,11.83,-.33,10.4,6.24,7,0xd67236,0x0c676a,3,true,boards)
      pipe(-6,20,-.33,4,.11,gold)
      for(let s of sides)line([-6,22,-.3],[-6+2.34*s,22,-.3],.085,navy)
      flag(-1.36,20.37,1.38,2.65,1.12)
      coconut(-13.3,7.3,-1.3,13.3,-3.4,false)
      coconut(11,5.7,3.8,10.8,-2.61)
      hedge(-8,10.95,6.5,13,1)
      vine(-9,10.66,7,10,5,true)
    }else{
      times(32,j=>{
        const a=tau*j/32,r=range(25,37)
        const h=range(2.7,10.77),x=r*cos(a),z=r*sin(a)
        crag(x,-.55,z,2.41,h,2.2,coal,basalt,.84,.012,6)
        if(j%3===0)pipe(x+.61,-.16,z+.48,h*.68,1.99,0xff7623,b.flow,1.01,6)
      })
      for(let j=0;j<8;j++)shag(5+j*3,37+j*2.44,-1.72,6+j,5+j*.91,7,pick([0x453249,0x6b4357,0x423843]),[7,j,0,0])
    }
  }
  if(i===3){
    if(bank){
      outcrop(-2,-2.7,16.2,5.72,10,coal,basalt)
      house(-3,5.72,-2,12,6.2,7.4,0x506276,navy,4,true,stone)
      box(-.81,6.2,4.8,24,1.1,5,0x75604e,stone)
      gallery(0,6.8,7.33,23,17,1.4,gold,iron)
      beacon(-7.1,6.68,-3.2)
      for(let s of sides){
        line([7,8,4],[7+1.4*s,9.4,4+2*s],.43,red,metal,1.34,9)
        ring(7+1.4*s,9.4,4+2*s,1.33,.18,gold,0,metal)
      }
    }else{
      for(const s of sides){
        const x=s*23
        box(x,4.4,0,8.2,9.4,11.3,0x65585b,stone,.7)
        for(const dx of sides){
          box(x+1.76*dx,20.7,3.3,.78,24.6,1.33,0xd64115,iron,.72)
          times(9,j=>bead(x+1.76*dx,9.7+2.61*j,4.1,.162,0xff9c26))
        }
      }
      times(36,i=>{
        const x=3*i-54
        line([x,12.51,3.2],[x+1.5,10.5,3.2],.197,0xcd4516,iron)
        line([x+1.5,10.5,3.2],[x+3,12.51,3.2],.197,0xb84116,iron)
        bead(x,13.7,3.1,.15,lamp)
      })
      box(0,10.5,0,108,.36,6.3,0x93251d,iron)
      for(const z of [-2.6,2.6])for(const s of sides){
        chain(16,u=>[s*(23+41*u),32-27*u+8*u*u,z],.18,0xff831c,iron,([x,y,z])=>pipe(x,13,z,Math.max(.08,y-13),.06,0xff9c51,iron))
      }
    }
  }
  if(i===4){
    const c=0xe5bb71
    if(bank){
      outcrop(-2,-3,16,9,13,coal)
      house(0,8,-3,11.4,6.6,7,0x845178,navy,4,true,stone)
      dome(0,14,-3,6.4,5.8,6.4,0x175679,metal,23)
      line([1,15,-2],[7.4,19.2,4.91],1.25,navy,metal,1.9,14)
      line([7.4,19.2,4.91],[7.8,19.46,5.37],2.04,gold,metal,2.04,16)
      line([7.8,19.46,5.37],[7.92,19.56,5.48],1.64,0x32c3e6,glass,1.64,16)
      coconut(-10.9,6,3,15,4,false)
      times(10,j=>{
        const h=range(2.5,12.5)
        crag(-13+j*2.81,0,8,1.1,h,2.14,[0x0864c9,0x149dca,0x7022bf],[9,0,0,0],.031,1,6)
      })
      vine(-4,9.1,8.63,14.2,4.9,true)
    }else{
      const x=10,y=4.8,z=-3.8
      pipe(x,0,z,12,5.8,0x514367,stone,5.1,22)
      spindle(x,y+7,z,[[5.95,0],[5.97,.48],[4.8,1],[4.8,6.3],[5.83,6.52],[6,7.34]],c,metal,20)
      dome(x,y+14,z,5.63,5.78,5.63,0x139599,metal,25)
      times(14,j=>{
        const a=j*tau/14,X=x+5.02*cos(a),Z=z+5.02*sin(a)
        pipe(X,12.14,Z,6.3,.56,lamp,lit,.57,7)
        pipe(x+5.46*cos(a+.22),11.83,z+5.46*sin(a+.22),6.4,.28,c,metal)
        chain(7,t=>[x+5.7*cos(a)*cos(t*1.56),y+14+5.79*sin(t*1.56),z+5.7*sin(a)*cos(t*1.56)],.083,gold,metal)
      })
      pipe(x,y+19,z,3.1,.49,gold,metal,.061)
      chain(36,t=>[x+7*cos(t*7),6+12*t,z+7*sin(t*7)],.69,c,stone)
    }
  }
}
