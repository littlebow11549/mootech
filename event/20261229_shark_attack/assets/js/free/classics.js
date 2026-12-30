// ENV 16–20. Aegean galleries, desert ports, a canyon railway and an aqueduct.
export function classics(i,bank,b){
  const {box,pipe,line,chain,bead,arch,roof,house,spindle,windowFrame,pier,parasol,bunting,flag,gallery,
    outcrop,crag,vine,hedge,coconut,branching,torrent,wash,shag,shade,range,rng,pick,times,sides,spruce,tree,cold,bulb,flower,grass,cloth,slate,flow,
    dome,ring,surface,stone,sand,wood,leaf,metal,tile,boards,plaster,glass,iron,coral,ice,snow,lit,foam,basalt,
    white,milk,navy,oak,pine,gold,red,lamp,teal,rockColors,coal}=b
  const {PI,sin,cos,abs}=Math,tau=2*PI
  const chalk=[0xefc887,0xf4e4cc,0xc2af96],terracotta=[0xb33411,0xd9470c,0xa54113,0xe86b25,0xff9842,0xf5762e]
  const lapis=0x075cdb,ink=0x262032,indigo=0x00357e
  function stair(x,z,n,h,w,d,c){
    times(n,j=>box(x,h*(n-j)/2-.12,z+j*d,w,h*(n-j)+.2,d+.04,shade(c,j%2?.86:1),stone))
  }
  function canopy(x,y,z,w,d,c,n){
    surface(n*2,10,(u,v,j,k)=>[[x+w*(u-.5),y-v*d*.21-d*.073*sin(v*PI),z+v*d],Math.floor(k/2)%2?white:c,cloth])
    times(n,j=>dome(x+w*((j+.5)/n-.5),y-.21*d,z+d,w*.49/n,.51,.15,j%2?white:c,cloth,6))
    for(let s of sides)pipe(x+s*w*.5,y-d,z+d,d*.82,.129,oak,wood)
  }
  function stratum(x,z,w,h,d){
    // Continuous eroded ledges. Separate bedding and wind-sculpted sidewalls.
    const seed=range(0,PI),color=pick(terracotta)
    surface(33,35,(u,v,j)=>{
      const a=tau*u,t=Math.min(1,v*1.032)
      const f=1.0-.21*t+.061*cos(t*24)+.049*cos(56*t+seed)+.094*sin(5*a+seed+t*5)+.111*sin(3*a+seed)
      const p=j===35?0:f
      return [[x+w*p*cos(a)+.12*w*sin(t*PI*2),-1+h*t+.038*h*sin(a*4+t*5)*p,z+d*p*sin(a)],
        j%8===2||j%13===8?0xffaa64:j%5===1?0x922514:color,sand,(.82+.28*v)*(.88+.1*sin(2.7*j))]
    })
    wash(x,z,w,d)
  }
  function yucca(x,y,z,r){
    times(21,j=>{
      const a=j*2.4,h=range(.71,1.93)*r,w=r*(1.97-h/(r*1.72))
      surface(2,4,(u,v)=>[[x+w*v*cos(a)+r*(.56-u)*sin(a)*(1-v),y+h*v*(1-.24*v)+.118*sin(PI*u),
        z+w*v*sin(a)+r*(u-.56)*cos(a)*(1-v)],j%2?0x6b9213:0xa2ac26,leaf,.46+.69*v])
    })
  }
  if(i===15){
    if(bank){
      outcrop(4,-2,16.4,5.66,10,rockColors)
      pier(1,2.09,6.2,20.4,6.88)
      house(3,2.05,1.28,10,7.56,7,white,lapis,3)
      canopy(3,7.2,4.95,10.2,4.37,lapis,13)
      for(let s of sides){
        coconut(3+7.85*s,4,-4,17.24,s*2.46)
        bulb(3+4.16*s,5.48,8.86,.8)
      }
      dome(-9,.52,8,5.02,1.55,1.96,0xfaf6d3,wood)
      pipe(-9,.75,8,12.44,.092,oak,wood)
      surface(11,9,(u,v)=>[[-9-u*5.28*(1-v),2.26+10.05*v,8+1.84*sin(PI*u)*(1-v)],milk,cloth])
    }else{
      outcrop(0,-4,21.1,5.87,14.12,chalk)
      for(let j=0;j<6;j++){
        const x=5.9+(j%3)*5.81,z=-3-8.11*(j>>1),h=6.27+2.06*j
        box(x,h*.5+2,z,5.77,h,6.81,white)
        box(x,h+2,z,6.28,.42,7.29,0xc8dff4)
        windowFrame(x,h-1,z+3.57,1.51,2.31,false,lapis)
        if(j%3===1)dome(x,h+2.16,z,2.62,2.84,2.62,lapis,tile,17)
        vine(x,h+2.13,z+3.58,4.8,1.73,true)
      }
      const x=-6.73,y=4.51,z=3.72
      pipe(x,y,z,10.5,5.5,milk,plaster,5.5,37)
      dome(x,y+10.14,z,5.5,5.4,5.5,lapis,tile,28)
      pipe(x,14.63,z,.47,5.69,white,plaster,5.69,36)
      spindle(x,19.7,z,[[.22,0],[.22,.44],[.57,.73],[.29,1.09],[.01,2.56]],gold)
      times(9,j=>{
        const a=PI*j/8,px=x+5.46*cos(a),pz=z+5.46*sin(a)
        line([px-.12*cos(a),13.24,pz-.12*sin(a)],[px+.08*cos(a),13.24,pz+.08*sin(a)],.73,lapis,glass,.57,14)
      })
      box(x,7.22,9.32,3.78,5.3,.64,lapis,boards)
      dome(x,9.84,9.34,1.95,1.87,.37,lapis,boards)
      arch(x,9.87,9.4,1.87,1.93,.48,.96,white,plaster)
      stair(x,9.44,12,.417,5.04,.56,white)
      for(let j=0;j<2;j++){
        const y=12.55+6.62*j
        if(!j)box(1.72,y*.5,3,5.82,y,4.24,milk)
        else box(1.72,y-.11,3,5.97,.42,4.36,milk)
        arch(1.72,y+4.18,3,1.79,1.81,.92,4.27,white,plaster)
        for(let s of sides)pipe(1.72+s*2.31,y,3,4.31,.61,white,plaster)
        spindle(1.72,y+2.75,4.3,[[.05,-.53],[1.3,0],[.86,.49],[.68,1.67],[0,1.95]],0x995720)
        pipe(1.72,y+4.13,4.3,2.2,.11,0x995720)
      }
      // Open bell arches with Tuscan arches on the lower seafront.
      for(let j=0;j<3;j++){
        const x=4+j*5
        arch(x,4.45,7.4,1.96,2.68,1.26,5,white,plaster)
        if(j===2)pipe(x+2.5,0,8,4.49,.72,white,plaster)
        pipe(x-2.5,0,8,4.49,.72,white,plaster)
      }
      hedge(-11.76,9.15,6.42,6,2,flower,2);vine(-11.76,9.06,7.51,7.14,4.55,true)
      hedge(6.71,8.18,6.52,12,3,flower,1.62);vine(6.71,8,8.33,13,3,true)
    }
  }
  if(i===16){
    if(bank){
      outcrop(-1,-6,19,5.41,12,rockColors,sand)
      pier(0,2.42,5,24,7.14)
      for(let x of [-10,-3,4]){
        pipe(x,2,1,8.9,1.07,0xd89a49,sand,.87,13)
        spindle(x,8.85,1,[[.92,0],[1,.51,lapis],[1.24,1],[1.57,1.14,lapis],[1.76,1.81],[1.86,2,lapis]],gold)
      }
      canopy(-3,10.92,1,16,6.38,indigo,11)
      times(5,j=>coconut(j*6.61-14,3,-3,range(12,22),range(-5.2,3.4),false))
      times(7,j=>yucca(-10+j*1.8,2.13,8,1.21))
      // A counterweighted shaduf over the water.
      pipe(10,1.6,4,8.52,.39,oak,wood)
      line([6,7.81,4],[17,12.42,4],.37,oak,wood,.22)
      bead(6,7.67,4,1.24,0x45261b,stone)
      pipe(17,2,4,10.43,.061,white,cloth);pipe(17,1.63,4,1.27,.54,oak,boards,.71)
    }else{
      const x=4,z=16,c=0xe09e43
      times(5,j=>box(x,1+j*.74,z,16-j*1.19,.81,9.62-j*.66,0xeab051,sand))
      // Seated guardian, separate paws, collar bands, lapis inlay and a gold mask.
      dome(x,9,z,3.54,6.46,3.46,c,sand,17);dome(x,15.45,z,4.07,3.74,3.39,c,sand,23)
      times(4,j=>ring(x,11.51+.4*j,z,3.41-.086*j,.295,j%2?gold:indigo,PI*.5,metal))
      for(let s of sides){
        pipe(x+s*1.87,4.41,z+2.03,6.61,1,c,sand,.74)
        dome(x+s*1.88,5,z+3.34,1.27,.9,2.17,c,sand)
        line([x+s*2.49,17.12,z],[x+s*3.48,20.82,z+.28],1.43,c,metal,.024,5)
        dome(x+s*1.43,16.22,z+2.96,.89,.5,.41,ink,glass,11)
        bead(x+s*1.31,16.32,z+3.23,.31,lamp)
        dome(x+s*.67,14.89,z+3.22,1.01,.78,.46,0xffdb90,sand)
        pipe(x+s*10,1,z+1,15,.99,c,sand,.73,4)
        pipe(x+s*10,16,z+1,2.6,.78,gold,metal,0,4)
        flag(x+s*9.81,13.33,z+1,5.86,2.35,teal)
      }
      bead(x,15.44,z+3.63,.43,ink,metal)
      stair(-5.76,16.55,11,.41,6.21,.72,0xffda89)
    }
  }
  if(i===17){
    if(bank){
      stratum(7,-7,12,16,12);stratum(11,-11,5,26,7);stratum(12,-8,6,1.8+26,8)
      pier(-1,2.96,1,20.03,10)
      house(3,3,0,9,4.92,7.16,0x77472a,0x62301d,2,true,wood)
      for(let j=0;j<7;j++)yucca(3+j*1.35,2.8,5.21,.91)
      const pulley=[-3,17,3.5]
      for(let s of sides){
        line([2+4*s,3,4+2*s],pulley,.37,oak,wood)
        line([2.02+4*s,3,6],[-2,13,3],.24,oak,wood)
      }
      ring(...pulley,1.27,.27,ink,0,iron)
      line(pulley,[-14.8,13,4.65],.22,ink,iron)
      pipe(-13.75,8,4.56,5.46,.048,ink,iron)
      spindle(-13.75,6,4.56,[[1.29,-.31],[1.67,1.92],[1.56,2,ink],[1.31,1.85]],0xab551e,wood,10)
    }else{
      stratum(-.61,0,17,13.6,10.4)
      // A true hole cut through an irregular toroidal ridge.
      surface(91,43,(u,v,j)=>{
        const a=u*tau,b=v*tau
        const f=.49*sin(7*a+b*8)+.38*cos(a*25-8*b)+.28*sin(14*a+21*b)
        const r=13.76+(5.62+1.14*cos(3*a)+1.26*sin(6*a))*cos(b)+f+sin(5*a+2*b)*.43
        const y=17.76+r*.85*sin(a)+1.63*cos(3*a)+.37*sin(2*b)
        return [[-2.35+1.16*r*cos(a)+.13*y,y,7.03*sin(v*tau)+1.22*sin(4*a)+f],
          terracotta[Math.floor(y*.78+8.3+.35*cos(a))%6],sand,.81+.17*sin(a)+.12*f]
      })
      stratum(-14,-4,7.1,25.65,10)
      pier(0,5.04,10.38,29,4.58,26)
      times(8,j=>yucca(-14.61+j*3.55,4.83,8.54,1.25))
      const x=-3.88,y=8.87,z=10.29
      ring(x,y,z,1.96,.13,teal,0,metal)
      times(18,k=>{
        const a=k*tau/18
        line([x+cos(a)*2.4,y+sin(a)*2.4,z],[x+cos(a)*3.12,y+sin(a)*3.12,z],.15,0xeab86b,stone)
      })
      for(const s of sides)line([-2,20,2],[-2+3*s,21,1],.46,ink,wood,.04,5)
    }
  }
  if(i===18){
    if(bank){
      stratum(-7,-2,17,12,10.25)
      pier(3,2.97,6,19,5.5)
      house(1,3.07,4.28,11,5.18,5.39,0x96512d,0x472c29,3,true,boards)
      arch(-4,16,-2,4.61,5.52,1.53,7.43,0x563520)
      // Stone side portal and a shaded tunnel recess.
      box(-4,13.92,-2,12.5,5.33,7,0x5e382f,stone)
      dome(-4,16,-2.26,4.46,5.63,.19,ink,basalt)
      box(-4,13.72,-1.96,8.9,4.75,.09,ink,basalt)
      times(6,j=>yucca(-9+j*1.64,12.24,2,1.35))
    }else{
      const mover=[19,0,0,0],brick=0x9f341f
      for(const s of sides){
        stratum(40*s,1,11.84,17.8,9.24)
        for(const a of [1,-1]){
          const z=2.95*a
          for(let j=0;j<2;j++){
            const x=s*(19+j*6.7),y=1
            box(x,1,z,4.17,3.32,3.37,0x8b532b,stone,.76)
            line([x,y,z],[s*(21+j*3.6),13.87,z],.57,0x914918,wood,.39)
          }
          for(let j=0;j<2;j++){
            const y=j*5.88+1.67
            line([s*18.91,y,z],[s*25.9,y+5.88,z],.28,oak,wood)
            line([s*25.9,y,z],[s*18.91,y+5.88,z],.28,oak,wood)
          }
        }
      }
      for(let z of [-3.16,3.16]){
        box(0,13.63,z,85,.56,.55,brick,iron)
        box(0,17.03,z,85,.55,.41,brick,iron)
        times(20,j=>{
          let x=-42+j*4.2
          line([x,13.68,z],[x+4.22,17.02,z],.17,brick,iron)
          line([x,17.02,z],[x+4.22,13.68,z],.16,brick,iron)
          line([x,13.63,z],[x,16.98,z],.175,ink,iron)
        })
      }
      times(52,j=>box(-42+j*1.65,17.09,0,.31,.26,6.98,oak,boards))
      for(let s of sides)box(0,17.43,1.81*s,86,.21,.37,ink,iron)
      // One freely translating train. Rods, rims, axle hubs, front lamp and chimney move with it.
      times(4,j=>{
        const x=13.36-8.43*j
        box(x,19.27,0,8.44,.88,4.37,ink,mover)
        box(x-(j?0:2.47),20.83,0,j?7.96:3.09,3.57,3.92,j?0x912e12:indigo,mover)
        box(x-(j?0:2.47),22.73,0,j?8.27:3.62,.41,4.22,ink,mover)
        if(!j){
          line([x-1.71,20.91,0],[x+4.11,20.91,0],1.49,ink,mover,1.48,15)
          pipe(x+2.35,21.72,0,2.64,.48,ink,mover,1.16)
          bead(x+4.13,21.31,.31,.56,lamp,mover)
          times(6,m=>shag(x+1.55-m*1.5,25.46+1.08*m,0,1.01+.43*m,1.16+.25*m,1.76,0xd7c2aa,mover,7))
        }
        for(const s of sides){
          times(j?4:1,k=>box(x-2.79+1.8*k,21.18,s*2,1.31,1.51,.12,0xffc368,mover))
          for(let u of sides){
            const X=x+2.37*u
            dome(X,18.68,s*2.1,1.17,1.17,.31,ink,mover,10)
            ring(X,18.68,s*2.31,1.02,.088,gold,0,mover)
            bead(X,18.68,s*2.49,.28,red,mover)
          }
          line([x-2.39,18.68,s*2.61],[x+2.39,18.68,s*2.61],.095,white,mover)
        }
      })
      for(let j=0;j<4;j++){
        const x=36+j%2*3,z=-2+4*(j>>1)
        pipe(x,15,z,9,.25,oak,wood)
      }
      spindle(37,24,0,[[3.86,0],[3.73,5.64],[4.03,5.73,ink],[.03,7.12,ink]],oak,boards)
      times(3,k=>ring(37,25+k*1.68,0,3.85,.12,ink,PI*.5,iron))
      times(5,k=>{
        const x=k*19-38
        pipe(x,14.46,-3,10,.17,oak,wood)
        box(x,23.36,-3,.32,.37,5.04,oak,wood)
        if(k<4)for(let z of [-5,-1])chain(8,u=>[x+u*19,23.51-5.22*u*(1-u),z],.042,ink)
      })
    }
  }
  if(i===19){
    const marble=0xffdb97,green=0x088f8e
    if(bank){
      outcrop(1,-5,18,5,9.79,chalk);outcrop(12,-7,7,12,9,chalk)
      for(let k=0;k<2;k++){
        const y=k*8.06
        for(let j=0;j<5;j++){
          const x=j*7.04-14
          box(x,y+2.01,0,2,4.26,5,0xdda978,stone)
          if(j<4){
            arch(x+3.52,y+4.01,0,2.54,3.13,1.4,4.97,marble)
            box(x+3.52,y+8.04,0,7.41,.64,5.11,marble,stone)
          }
        }
      }
      times(5,j=>shag(j*6.63-12,11+2*j,-4.73,1.31,8+j,1.63,pine,leaf))
      hedge(7,16.82,.43,14,2,grass,1.01)
      vine(8,16.73,2.58,13,4,true)
      torrent(-3.58,8.47,2.83,4.2,8.47);torrent(10.65,8.37,2.76,3.37,8.37)
    }else{
      times(6,j=>pipe(0,j*.69-.5,0,.78,15.26-.74*j,marble,stone,15.26-.74*j,32))
      times(11,j=>{
        const a=j*tau/11,x=9.55*cos(a),z=9.55*sin(a)
        const h=j===7?7:j===5?9:13.23
        spindle(x,3.82,z,[[1.39,0],[1.27,.47],[.99,.72],[.76,h],[1.32,h+.22],[1.42,h+.99]],marble,stone)
        times(11,k=>{
          let t=tau*k/11
          line([x+.93*cos(t),4.62,z+.93*sin(t)],[x+.72*cos(t),3.88+h,z+.72*sin(t)],.137,0xf6ce94,stone,.101,4)
        })
        ring(x,h+4.29,z,1.41,.128,gold,PI/2,metal)
      })
      // Broken, gilded entablature, supported only by full columns.
      {
        const a=-3,b=4
        surface(51,6,(u,v,j)=>{
          const p=(a+(b-a)*u)*tau/11,r=[8.12,11.11,11.4,11.09,11.37,11.4,8.12][j]
          return [[r*cos(p),17.88+.55*j,r*sin(p)],j===3?green:j%2?gold:marble,stone]
        })
      }
      const x=1.79,z=14.3
      line([x-1.42,1.67,z],[x+2.83,13.44,z],.27,green,metal)
      for(let j=-1;j<=1;j++){
        const y=11.86-.76*j,X=x+2.27+2.01*j
        line([x+2.27,11.86,z],[X,y,z],.19,gold)
        line([X,y,z],[X+.87,y+2.48,z],.25,gold,metal,.091)
        line([X+.87,y+2.48,z],[X+1.22,y+3.68,z],.53,gold,metal,.005)
      }
      times(14,j=>{
        const a=.24+j*.195
        line([.81,2.74,13.76],[.81+4.02*cos(a),2.74+3.57*sin(a),13.72],.15,0xe5a76b,stone,.56,9)
      })
      wash(0,0,15.43,15.43)
    }
  }
}
