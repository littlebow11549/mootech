import {lagoon} from './lagoon.js?v=sr28'
// ENV 01–05. 'bank' is a second set on the opposite side of the channel.
export function tropics(i,bank,b){
  const {box,pipe,line,chain,bead,arch,roof,house,spindle,windowFrame,pier,parasol,bunting,flag,gallery,
    outcrop,crag,vine,hedge,coconut,torrent,wash,shag,shade,range,pick,times,sides,
    carve,grotto,spray,thicket,garland,birds,sparkle,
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
      garland(-6.2,5.51,4.5,8,2.1,[0xf51a79,0xff2563,0xd52b91],16)
      garland(5,5.34,3.2,7.06,1.09,[0xffbc21,0xf52533],13)
      birds(20.5,19.07,-24,1.12,4)
      for(const s of sides){
        thicket(12*s,3.9,-1.6,3.74,3,[0x50a53d,0x77c724,0x356b13],2.83)
        spray(s*10,.11,8,8.03,1.27,21)
      }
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
      garland(1.7,9.38,12.21,13.2,4.1,[0xff1788,0xff447b,0xff93b4],22)
      birds(10.5,25.5,-13.4,.93,3)
    }
  }
  if(i===1)return lagoon(bank,b)
  if(i===2){
    if(bank){
      // A cliffside volcanic monitoring hut stands over the black rock inlet.
      const archStone=[0x533042,0x77463e,0x3c2931,0x443341]
      grotto(1.42,6.41,1.3,11.43,7.41,3.69,6.2,archStone,basalt,-1.09)
      for(const s of sides)outcrop(1.7+s*12.23,-1.41,6.3,10.93,8.91,archStone,basalt)
      box(-5.3,14.9,.3,18.9,.95,10,0x583027,boards)
      gallery(-5.3,15.38,5.3,19,13,1.7,0xe9be80,wood)
      house(-4.9,15.39,-.77,10.82,5.8,7.68,0xbb6831,0x16757c,3,true,boards)
      for(const s of sides){
        pipe(-4.9+s*5.43,15.3,2.93,6.3,.285,0x563021,wood)
        box(-4.9,18.1,3.28+s*.19,10.8,.37,.33,oak,wood)
        for(const d of sides)line([-5+s*7.75,15.4,d*4.11],[-5+s*5.9,13.18,d*4.31],.27,oak,wood)
      }
      pipe(-5,22.47,-.33,5.47,.118,gold)
      for(const s of sides){
        line([-5,26,-.3],[-5+2.24*s,26,-.3],.094,navy)
        dome(-5+2.24*s,26,-.3,.25,.48,.49,gold,metal)
      }
      flag(1.6,23.87,1.38,4.65,1.67)
      for(const X of [-15.7,-12.4,11.81])coconut(X,8.23,-2.11,X<0?17.64:13.29,-2.51,false)
      thicket(-10,11.7,6.91,6.34,4.11,[0x44a720,0x61ac1c,0x709323],3.26)
      thicket(12.6,10.54,6.11,4.18,4,[0x2c872e,0x72ab29],2.84)
      garland(-7.4,13.27,7.22,12,4.83,[0xf03814,0xff634b,0xe2931e],18)
      spray(11.8,.26,7.31,7.71)
    }else{
      times(32,j=>{
        const a=tau*j/32,r=range(25,37)
        const h=range(2.7,10.77),x=r*cos(a),z=r*sin(a)
        crag(x,-.55,z,2.41,h,2.2,coal,basalt,.84,.012,6)
        if(j%3===0)pipe(x+.61,-.16,z+.48,h*.68,1.99,0xff7623,b.flow,1.01,6)
      })
      // Ash boils up in the crater, bends inland and catches light from below.
      times(54,j=>{
        const p=j/53,x=-18*p*p+6*sin(j*2.46),y=32.1+11*p+2.23*sin(3.8*j),z=range(-3.7,4.8)
        const r=range(1.47,3.66)*(1+p)
        shag(x,y,z,r*1.38,r,r,p<.33?pick([0xba402a,0xff7328,0x9f4427]):pick([0x53384a,0x684a5f,0x433246]),[7,j,0,0],8)
        if(j%3===0)bead(x,31+r*sin(j),z+3,.38,0xff8421,b.flow)
      })
      for(const sign of sides)times(5,j=>{
        const x=sign*(13.2+j*2.45)
        thicket(x,3+range(-.58,2.48),19,4.51,3.71,[0x6e9222,0x446817,0x317328],2.77,9)
      })
      for(const x of [-21,16])spray(x,.51,27.8,9.4,3.3)
    }
  }
  if(i===3){
    if(bank){
      outcrop(-2,-2.7,16.2,5.72,10,coal,basalt)
      house(-3,5.72,-2,12,6.2,7.4,0x506276,navy,4,true,stone)
      box(-.81,6.2,4.8,24,1.1,5,0x75604e,stone)
      gallery(0,6.8,7.33,23,17,1.4,gold,iron)
      beacon(-4.3,9.73,-1.1)
      flag(-4.93,22.4,-1.3,6.15,1.83,gold)
      for(const side of sides){
        line([side*10,5,1],[side*10,5,5],.452,0x9d4f2e,iron)
        line([side*10,5,5],[side*9,1,7],.37,0xf98532,iron)
        wash(side*9,7,3,2)
        spray(side*9,.21,7,4,2.5)
      }
      for(let s of sides){
        line([7,8,4],[7+1.4*s,9.4,4+2*s],.43,red,metal,1.34,9)
        ring(7+1.4*s,9.4,4+2*s,1.33,.18,gold,0,metal)
      }
    }else{
      for(const s of sides){
        const x=s*23
        for(const h of [1.81,5.1,8.41])box(x,h,.38,8.87-h*.23,.39,11.92-h*.22,0xb28f72,stone)
        // Lit Art Deco pylons over stepped breakwaters.
        arch(x,19.1,4.03,1.37,2.89,.48,.92,0xff8825,iron,12)
        for(const z of [-3.33,3.82]){
          for(const dx of sides){
            box(x+dx*1.83,20.21,z,.29,23.51,.47,0xe74615,iron)
            box(x+dx*1.65,20.31,z+.23,.13,22.61,.21,0xff7320,lit)
            box(x+dx*1.41,27.33,z,.48,8.13,.77,0xcb4a22,metal,.64)
            bead(x+dx*1.64,32.61,z,.31,0xffb965)
          }
        }
        for(const h of [8.93,14.2,24.88,31.5]){
          box(x,h,3.31,4.8,.63,1.91,0xd64512,metal)
          box(x,h+.28,4.29,4.76,.12,.23,0xffad52,lit)
        }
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
      for(const h of [10.58,13.74])box(0,h,3.54,109,.14,.14,0xff7a25,lit)
      carve(t=>[(t-.5)*46,15.81+16*(t*2-1)**2,3.28,.113],36,0xff9140,lit,6)
      times(3,i=>{
        const X=38.24+14.42*i,Y=10+i*2.1,Z=-31+11.52*i,H=range(14,21)
        crag(X,-2,Z,9,Y+3,9,[0x414856,0x3d5a49],stone,.63)
        thicket(X,Y,Z,6.34,4.11,[0x65852d,0x61852b],2.41,8)
        pipe(X,Y,Z,H,.83,white,metal,.41,9)
        for(let k=0;k<3;k++)surface(8,8,(u,v)=>{
          const a=k*tau/3+i*.66,d=(.62+8.13*v),w=(.96-.93*v)*cos(tau*u)
          return [[X+d*cos(a)-w*sin(a),Y+H+d*sin(a)+w*cos(a),Z+1.11+.17*sin(tau*u)],v>.87?red:milk,[10,X,Y+H,1.49]]
        })
        dome(X,Y+H,Z+1.17,1.1,1.1,1.41,white,metal)
      })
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
      dome(0,14,-3,6.4,5.8,6.4,0x246d7b,metal,23)
      ring(0,14.4,-3,6.4,.34,gold,PI*.5,metal)
      for(let j=0;j<11;j++)carve(t=>[6.45*cos(t*PI/2)*cos(j*tau/11),14+5.91*sin(t*PI/2),-3+6.45*cos(t*PI/2)*sin(j*tau/11),.21],11,gold,metal,5)
      house(-4.7,7,6.7,6.1,4.32,5,0x4c3c59,navy,2,true)
      garland(-3.1,6.7,9.1,11,3.15,[0xff3579,0xa444ff],10)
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
      const x=10,y=5.74,z=-3.8
      outcrop(5.22,-.69,14.83,5.38,11.91,coal)
      for(const s of sides){
        arch(3.5+3.6*s,2.93,6.1,3,2.3,.54,5.1,0xcfaa82,stone)
        for(const d of sides)pipe(3.5+3.6*s+3.33*d,-.23,8.22,3.43,.46,0xddae65,stone)
      }
      pier(4.6,6.56,7,18.67,4.52)
      gallery(4.6,6.57,9.1,18.46,16,1.31,0xf0c989,stone)
      garland(9.3,6.63,9.34,10,3.77,[0xff1374,0xbc2ef2],12)
      const starX=-3.04,starY=21.45
      for(let i=0;i<3;i++){
        const radius=7.84+i*1.81,k=[10,starX,starY,.11+i*.047]
        const tilt=.49+i*.87
        ring(starX,starY,0,radius,.197,gold,tilt,k)
        for(let j=0;j<22;j++){
          const a=tau*j/22,X=starX+radius*cos(a),Y=starY+radius*sin(a)*cos(tilt),Z=radius*sin(a)*sin(tilt)
          bead(X,Y,Z,j%7===0?.81:.16,j%7===0?gold:milk,k)
        }
      }
      sparkle(starX,starY,1.1,3.48,0xffb12a,lit)
      sparkle(starX,starY,2.18,2.25,0xfff9bb,lit)
      bead(starX,starY,2.74,.94,0xfffbde)
      pipe(starX,6,0,7.3,1.81,0x99583f,stone,.71,17)
      for(let i=0;i<3;i++)ring(starX,9.5+1.8*i,0,1.58-.27*i,.13,gold,PI*.5,lit)
      for(const S of sides)carve(t=>[starX+S*(.48+4.6*t),10+4.6*t*t,0,.207],11,gold,metal)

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
