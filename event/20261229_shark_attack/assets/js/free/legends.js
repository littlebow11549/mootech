// ENV 21–25. Jungle shrine, tall ship, cliff fort, a tidal foundry and docks.
export function legends(i,bank,b){
  const {box,pipe,line,chain,bead,arch,roof,house,spindle,windowFrame,pier,parasol,bunting,flag,gallery,
    outcrop,crag,vine,hedge,coconut,branching,torrent,wash,shag,shade,range,rng,pick,times,sides,spruce,tree,cold,bulb,flower,grass,cloth,slate,flow,
    dome,ring,surface,stone,sand,wood,leaf,metal,tile,boards,plaster,glass,iron,coral,ice,snow,lit,foam,basalt,
    white,milk,navy,oak,pine,gold,red,lamp,teal,rockColors,coal}=b
  const {PI,sin,cos,abs}=Math,tau=2*PI
  const jungle=[0x223d29,0x485c29,0x89834b],slab=[0x554242,0x74635c,0x947865]
  const skin=0xc39752,ink=0x18142d,brass=0xff9324,steel=0x23324a,furnace=0xff4f08
  function lookout(x,y,z,h,c){
    pipe(x,y,z,h,4.39,c,stone,3.63,16)
    times(5,j=>pipe(x,y+h*(j+.5)/5,z,.19,4.53-.15*j,0x574341,stone,4.34-.15*j,15))
    pipe(x,y+h-.36,z,.7,4.13,c,stone,4.17,16)
    times(10,j=>{
      const a=j*tau/10,q=x+3.61*cos(a),r=z+3.61*sin(a)
      box(q,y+h+.76,r,1.2,1.55,1.17,c,stone,1,-a)
      if(j%2)pipe(x+3.09*cos(a),y+h,r,4.4,.151,oak,wood)
    })
    bulb(x,y+h+2,z,2.22)
    pipe(x,y+h+4.28,z,3.02,4.5,ink,tile,.084,10);pipe(x,y+h+7,z,5,.087,oak,wood)
    flag(x,y+h+10.37,z,5.41,1.56,ink)
    for(let j=0;j<3;j++){
      const a=j*2.04
      box(x+3.8*cos(a),y+h*.71,z+3.8*sin(a),.86,2.95,.39,ink,iron,1,PI*.5-a)
    }
  }
  function torch(x,y,z,h){
    pipe(x,y,z,h,.27,0x341623,iron)
    pipe(x,y+h-.24,z,.76,.39,steel,metal,.88)
    times(4,j=>{
      const v=x+.32*sin(j*4),w=z+.35*cos(4*j),len=1.71+.48*sin(j)
      line([v,y+h+.41,w],[v+.35,y+h+len,w],.46,j?0xff8012:0xffd433,[2,0,0,0],0)
    })
  }
  function cog(x,y,z,r,speed){
    const k=[10,x,y,speed]
    ring(x,y,z,r,.32,brass,0,k)
    times(14,j=>{
      const a=tau*j/14,u=cos(a)*r,v=sin(a)*r
      line([x+u,y+v,z],[x+1.14*u,y+1.14*v,z],.34,brass,k,.35,4)
      if(!(j%2))line([x,y,z],[x+u,y+v,z],.127,brass,k)
    })
    bead(x,y,z,.61,gold,k)
  }
  function truck(x,y,z,w,h,d,c){
    box(x,y,z,w,h,d,c,metal)
    times(14,j=>box(x+w*((j+.5)/14-.5),y,z+d*.5,.123,h,.176,shade(c,1.31),metal))
    for(let s of sides){
      box(x,y+s*h*.5,z,w+.05,.14,d+.21,shade(c,.74),metal)
      box(x+w*s*.5,y,z,.19,h,d+.14,shade(c,.82),metal)
      box(x+w*s*.5+s*.11,y,z,.18,h*.85,.06,white,metal)
    }
  }
  if(i===20){
    if(bank){
      outcrop(-2,0,16.54,5.41,12,jungle)
      // Buttress roots, woven vines and a jaguar carved into the landing.
      pipe(-4,4,-4,20,3.65,oak,wood,1.93,11)
      for(let j=0;j<9;j++){
        const a=j*2.4,X=-4+9.83*cos(a),Z=-4+9.83*sin(a)
        line([-4,14,-4],[X,3.12,Z],1.78,0x653818,wood,.26)
        line([-4,15,-4],[X,26,Z],.96,oak,wood,.18)
        shag(X,25,Z,7,3.15,6,pick(grass),leaf)
        vine(X,24.6,Z+3.3,8,9.3,false,8)
      }
      hedge(1,5.28,6,17,5)
      dome(3,8,6,3,3.02,2.71,skin,stone,13)
      for(let s of sides){
        bead(3+1.87*s,10.07,6.54,1.02,0xc38830,stone)
        bead(3+1.15*s,8.61,8.4,.46,lamp)
        dome(3+s*.68,7.47,8.4,.96,.77,.73,0xf1bb79,stone)
        dome(3+s*2.2,5,8,1.36,1.2,2.2,skin,stone)
      }
      bead(3,7.89,9.15,.44,ink,stone)
    }else{
      const x=0,y=29.56,z=4.18
      ring(x,y,z,3.27,.52,gold,0,metal)
      dome(x,y,z,2.98,2.96,.48,0x14a38c,metal,18);bead(x,y,z+.49,.98,lamp)
      times(18,j=>{
        const a=j*tau/18
        line([cos(a)*1.14,y+sin(a)*1.14,z+.6],[cos(a)*2.67,y+sin(a)*2.67,z+.58],.22,gold,metal,.078)
      })
      for(let s of sides){
        for(let j=0;j<7;j++){
          const X=(10.14-1.15*j)*s,Y=4.68+j*2.61,Z=15.3-1.53*j
          box(X,Y,Z,13-j*1.56,.44,.92,0xe49b36,stone)
          vine(X,Y+.19,Z+.26,9-j*1.03,2.78,false,6)
        }
        chain(29,u=>[s*3.19,3.81+19.12*u,16.7-12.3*u],.5,0xb58236,stone)
        torch(4.09*s,3.13,17.3,3.74)
        crag(16.3*s,-1,5.31,5.81,15.6,5.75,jungle,stone)
        hedge(16.3*s,14,6,7,2.41)
      }
      torrent(15.5,14.41,8.12,5.39,14.44,5.9)
      wash(0,0,22.6,17.5)
    }
  }
  if(i===21){
    if(bank){
      outcrop(4,-3,17,10.46,12,slab)
      lookout(5,9.46,-4,10.67,0xb39b8b)
      box(-2,11,-3,11,9,8,0x9b7457,stone)
      times(6,j=>box(-7.35+2*j,16.17,.43,1.19,1.91,1.25,skin,stone))
      pier(-3,3.51,6,21.5,7)
      for(let s of sides){
        coconut(5+9*s,8,-1.17,15.68,s*5.34)
        pipe(-5+6*s,3.54,7,7.29,.21,oak,wood)
        pipe(-5+6*s,4.48,-.78,9.25,.22,oak,wood)
        torch(-5+s*5.76,3.47,8.9,3.65)
      }
      surface(14,8,(u,v)=>[[-11+12*u,10.87+2.83*v-2.54*u*(1-u),7.11-7.86*v],0xbf2e10,cloth])
      times(7,j=>box(-9.2+j*2.61,4.45,4.02,2.1,2,2,oak,boards))
    }else{
      surface(57,14,(u,v,j)=>{
        const t=2*u-1,a=v*PI,r=1-.84*t*t
        return [[t*16.5,5.2+2.68*t*t-(7.73-4*t*t)*sin(a),4.84*r*cos(a)],j%4?0x51231d:oak,boards]
      })
      for(let s of sides){
        for(let j of [0,1,2])chain(25,u=>{
          const t=2*u-1
          return [t*16.5,2.55+2.52*t*t+j*1.37,4.89*s*(1-.84*t*t)*(j===0?.86:1)]
        },.185,j===1?ink:brass,metal)
        times(8,j=>{
          const t=(j-3.5)/5.6,x=t*16
          line([x,3.27+t*t*2.64,0],[x,3.53+t*t*2.64,s*(5.45-3.83*t*t)],.47,ink,iron,.32,8)
        })
      }
      box(-11.58,7.14,.38,7.84,5.66,6.47,0x4c2018,boards)
      gallery(-11.61,6.78,4.34,8.67,11,1.33,gold,metal)
      roof(-11.57,10.13,.39,9.16,2.56,7.63,ink,boards,1.16)
      times(5,j=>windowFrame(-14.63+j*1.57,8.78,3.68,.91,1.71,true,gold,wood))
      for(let s of sides)bulb(-11.57+3.71*s,10.17,3.78,1.14)
      times(3,j=>{
        const x=-9.3+j*9.05,h=j===1?29.12:j?24.33:21.14
        pipe(x,3,0,h-2,.37,0x7a3d1f,wood,.16)
        pipe(x,h-2,0,.61,1.23,oak,boards,1.41)
        flag(x,h-.4,0,5.1,1.52,ink)
        for(const s of sides)line([x,h-1,0],[x+s*6,5.32,1.13],.081,skin,cloth)
        times(j?2:1,k=>{
          const Y=h-(k+1)*7.42,W=k?9.61:8.52
          line([x-W*.56,Y+5.75,0],[x+W*.56,Y+5.75,0],.162,oak,wood)
          const sail=(u,v)=>[x+(u-.5)*W*(1.04-v*.21),Y+v*5.78-1.26*sin(PI*u)*(1-v),2.5*sin(PI*u)*sin(PI*v*.86+.42)]
          surface(15,12,(u,v,m,n)=>[sail(u,v),n===0||n===15?skin:ink,[16,u*(1-u),Y,2.1]])
          chain(17,t=>sail(t,0),.085,brass,metal)
          if(j)chain(15,t=>{
            const a=PI*(.42+t*1.28)
            const [X,Y,Z]=sail(.5+.137*cos(a),.51+.29*sin(a))
            return [X,Y,Z+.12]
          },.26,gold)
        })
        for(let s of sides)line([x+.17*s,h-1,0],[x+1.37*s,5,4.41],.057,0xdab981,cloth)
        times(18,m=>{
          const t=m/18,w=1.37-t*1.2,y=5+(h-6)*t
          line([x-w,y,4.41*(1-t)],[x+w,y,4.41*(1-t)],.049,skin,cloth)
        })
      })
      wash(0,0,15.9,4.5)
    }
  }
  if(i===22){
    if(bank){
      outcrop(1,-2,18,6.36,10,slab)
      for(let s of sides)lookout(s*9,4.08,-2,11+s*3.21,0x69636a)
      box(0,7.16,2,15.27,7.19,5,0x686570,stone)
      arch(0,3.34,4.44,2.76,3.4,.92,2.67,0x967363)
      dome(0,3.42,5,2.56,3.53,.214,ink,iron)
      times(6,j=>box(-6+j*2.4,11.63,3.43,1.42,2.44,1.71,0x848184,stone))
      for(let j=0;j<4;j++)chain(9,u=>[-7.14+3.67*j,1+6.3*sin(PI*u*.66),10-4.71*u*u],.56,white,stone)
      wash(0,5.41,16,6.41)
    }else{
      for(let s of sides){
        ring(s*5,16.37,7.15,4.44,.85,0xc69a6b,0,stone)
        for(let j=0;j<5;j++)crag(s*(12.31+j),-1.16,2-j*1.78,5.11,8+j*2.03,7.09,slab,stone,.73)
        hedge(13.71*s,11.42,2.16,8,4);vine(s*6,24.36,6.65,8,3.42,false,13)
        torch(9.41*s,4.5,9.1,4.46)
      }
      hedge(0,27.43,1,13,3)
      torrent(5.74,12.61,8.32,3.62,12.62,4.2)
      pier(-9,1.96,13,8.1,4.7);torch(-12,1.92,13,4.11)
    }
  }
  if(i===23){
    if(bank){
      pier(0,3.61,0,31.6,12)
      for(let j=0;j<3;j++){
        const x=(j-1)*8.56
        box(x,9.71,0,8.5,12.49,8.12,0x7f3725,tile)
        roof(x,15.92,0,9.68,3.61,10,0x217384,metal)
        for(let s of sides)pipe(x+3.98*s,1.36,4.34,14.58,.36,steel,iron)
        windowFrame(x,11.37,4.34,4.46,5.51,true,ink,iron)
        dome(x,13.86,4.22,2.17,2.15,.23,lamp,lit)
        arch(x,13.76,4.55,2.28,2.23,.57,.35,steel,metal)
        times(5,k=>box(x+(k-2)*.89,12.29,4.79,.1,6.69,.09,steel,iron))
        windowFrame(x,5.31,4.39,3.22,2.96,false,steel,wood)
        gallery(x,7.84,5.68,8.61,10,1.41,0x5f98a1,iron)
      }
      const x=-12
      for(let s of sides)pipe(x+s*1.76,3.67,0,20,.31,steel,iron)
      times(7,j=>line([x-1.76,4.15+j*2.75,0],[x+1.76,7+j*2.75,0],.173,steel,iron))
      line([x+1.7,20.2,0],[-21.31,25.16,0],.48,steel,iron)
      line([-21.31,25.16,0],[-21.31,14.16,0],.075,ink)
      box(-21.31,12.25,0,3.61,3.91,4,oak,boards)
    }else{
      outcrop(0,-1,18,4.02,12,coal,basalt)
      box(0,6.14,0,18,5.42,12,steel,iron)
      dome(0,13.11,1,8.64,8.51,8.19,0xc55518,metal,29)
      for(let j of [-1,0,1]){
        const h=13.11+4.57*j,r=j?7.48:8.78
        ring(0,h,1,r,.312,steel,PI*.5,iron)
        times(18,q=>bead(r*cos(PI*q/17),h,1+r*sin(PI*q/17),.214,brass,metal))
      }
      const x=2.52,y=12.53,z=9.45
      dome(x,y,z-.27,3.79,3.77,1.83,0xff7513,flow,18)
      ring(x,y,z,3.74,.53,brass,0,metal)
      for(let s of sides)line([x-s*2.74,y-2.74,z+1.46],[x+s*2.74,y+2.74,z+1.46],.29,steel,iron)
      cog(-5.71,14.66,8.15,2.61,.6);cog(-8.98,11.04,7.79,1.81,-.89);cog(10,5,6,4.92,-.82)
      for(let j=0;j<3;j++){
        const x=-7.34+j*7.91,h=33.94-j*3
        pipe(x,6,-4,h-6,2.44,0xac4023,tile,1.41,16)
        times(5,k=>pipe(x,h-2.41-k*3.12,-4,1.46,1.59+.133*k,k?milk:steel,metal))
        pipe(x,h-.61,-4,.72,1.93,steel,iron)
        times(6,k=>shag(x+k*k*.44,h+1.11+k*2,-4,1.96+k*.51,2.29+.32*k,2.91,0xaeb3b3,[7,k*.73+x,0,0]))
      }
      chain(32,t=>[-17+15*t,4.2+17.51*sin(PI*t),1],.83,brass,metal,([x,y,z],j)=>{
        if(j%4===0)bead(x,y,z,.98,steel,iron)
      })
      wash(10,6.27,6,2)
    }
  }
  if(i===24){
    if(bank){
      box(0,.91,0,31,4.4,13,0x596375,stone)
      arch(-6,6.4,-1,9.31,9.62,1.37,10.63,steel,iron,26)
      box(-6,5.13,-1,21.77,3.35,10.71,steel,metal)
      dome(-6,6.27,-1,9.5,9.87,.47,0x365890,glass,20)
      times(13,j=>pipe(-15+1.5*j,6,4.41,1+9.39*sin(j*PI/12)**.6,.101,0x121b2d,iron))
      for(let j=0;j<3;j++)times(3-j,k=>truck(10.71-j*8.43,5.05+3.75*k,3,8.22,3.66,5.41,[teal,0xec4923,steel][(j+k)%3]))
      times(8,j=>{
        ring(-13.65+3.64*j,1.82,6.98,1.04,.41,ink,0,iron)
        pipe(-13.65+3.64*j,3.15,5.96,.68,.34,gold)
      })
    }else{
      // Dock crane with lattice boom, four suspension cables and single spreader.
      const orange=0xff5906
      box(14,1.26,6,13,4.84,8,steel,stone)
      for(const z of [3.53,8.71]){
        for(let s of sides){
          line([14+s*5.45,3.1,z],[14+1.34*s,27.71,z],.63,orange,metal)
          line([14+s*1.34,27.71,z],[-21,22.38,z],.108,ink,iron)
        }
        for(let y of [20.86,23.25])box(.5,y,z,43,.58,.43,orange,metal)
        times(16,j=>{
          let x=-21+j*2.66
          line([x,20.91,z],[x+2.68,23.29,z],.186,orange)
          line([x,23.29,z],[x+2.68,20.91,z],.146,orange)
        })
      }
      box(10,18.76,6,5.43,4.07,5.26,orange,metal)
      windowFrame(10,18.82,8.74,4.11,2.1,false,white,metal)
      truck(-4.21,15.7,7.24,9.54,3.56,4.17,0x05b8af)
      box(-4.21,17.84,7.24,9.67,.69,4.41,gold,metal)
      for(let s of sides)for(let q of sides)pipe(-4.21+4.01*s,17.9,7.24+q*1.74,3.36,.094,ink,iron)
      gallery(0,2.89,5.13,38,24,1.05,white,metal)
      times(5,j=>bulb(-17.32+j*7.69,3.76,5.23,.66))
      wash(0,0,21,5.24)
    }
  }
}
