// ENV 26–30. Light rails, amusement pier, tethered balloon and final approaches.
export function carnival(i,bank,b){
  const {box,pipe,line,chain,bead,arch,roof,house,spindle,windowFrame,pier,parasol,bunting,flag,gallery,
    outcrop,crag,vine,hedge,coconut,branching,torrent,wash,shag,shade,range,rng,pick,times,sides,spruce,tree,cold,bulb,flower,grass,cloth,slate,flow,
    dome,ring,surface,stone,sand,wood,leaf,metal,tile,boards,plaster,glass,iron,coral,ice,snow,lit,foam,basalt,
    white,milk,navy,oak,pine,gold,red,lamp,teal,rockColors,coal}=b
  const {PI,sin,cos,abs}=Math,tau=2*PI
  const berry=0xce1535,brick=0xed4618,pink=0xff3496,laser=0x00e4ff,ink=0x171036
  function star(x,y,z,r,k=lit){
    const edge=(a,d)=>[x+d*sin(a),y+d*cos(a),z]
    times(10,j=>{
      const p=edge(j*PI/5,r*(j%2?.46:1)),q=edge((j+1)*PI/5,r*(j%2?1:.46))
      line(p,q,.107*r,gold,k)
      surface(1,1,(u,v)=>[v?[x,y,z+r*.36]:u?p:q,j%2?gold:0xff8b06,k])
    })
  }
  function marquee(x,y,z,r){
    surface(48,9,(u,v,j,l)=>{
      const a=tau*u,d=r*(1-v)**1.9
      return [[x+d*cos(a),y+v*r*.98+.075*r*cos(12*a)*(1-v),z+d*sin(a)],l%4<2?white:berry,cloth]
    })
    spindle(x,y+r*.86,z,[[.42,0],[.28,.93],[.41,1.29],[.044,2.64]],gold)
    times(24,j=>{
      const a=j*tau/24
      bead(x+cos(a)*r,y-.67,z+sin(a)*r,.18,lamp)
    })
    ring(x,y-.56,z,r,.15,gold,PI*.5,metal)
  }
  if(i===25){
    if(bank){
      pier(0,2.83,3.75,32,10.2,16)
      for(let j=0;j<3;j++){
        const x=-9.21+j*8.64,h=10.1+j*3.54
        box(x,4.73,1,8.96,4.86,9.47,0x33367d,metal)
        windowFrame(x,5.29,5.86,6.66,3,true,ink,metal)
        // Three nested luminous, convex sail shells with structural ribs.
        const sail=(u,v)=>[x+(u-.5)*10.7*(1-v)-5.27*v*v,6.89+h*sin(v*PI*.5),5.84-9.35*v+2.47*sin(PI*u)*(1-v)]
        surface(16,15,(u,v,k,l)=>[sail(u,v),l%4?0x08adb9:0x83ffff,l%4?glass:lit,.71+.22*v])
        for(let s of [0,1])chain(16,v=>sail(s,v),.12,laser,lit)
        surface(16,15,(u,v)=>[[x+(u-.5)*10.7*(1-v)-5.27*v*v,6.89+h*v,5.84-9.35*v-10.46*(1-v)],0x1373ed,glass])
      }
      for(let s of sides)coconut(13*s,2.96,-3,20.42,3.52*s)
      times(9,j=>bulb(j*3.74-14.66,4.52,8,.65))
    }else{
      outcrop(0,-1,16,2.66,11,coal,basalt)
      const post=(u,v,p=0)=>{
        const a=tau*u+v*2.62,r=3.41+6.67*(1-v)**2+.91*sin(v*16.24)+p
        return [r*cos(a),2.66+32*v,r*.78*sin(a)]
      }
      surface(40,71,(u,v,k,l)=>[post(u,v),k%5===3?0x43bffa:l%7===2?0x324674:0x09133c,k%5===3?lit:glass])
      times(10,j=>chain(35,t=>post(j/10,t,.11),.146,j%2?laser:0x516dff,lit))
      for(let y of [23.4,24.3,25.56]){
        ring(0,y,0,12.73,.167,pink,PI*.5,lit)
        times(10,j=>line([0,y,0],[12.74*cos(tau*j/10),y,12.74*sin(tau*j/10)],.138,0x4d83fb,metal))
      }
      times(36,j=>pipe(12.73*cos(tau*j/36),23.42,12.73*sin(tau*j/36),2.15,.11,j%2?white:pink,lit))
      pipe(0,34,0,7,.17,laser,lit);bead(0,41,0,.6,pink)
      // Rail viaduct around the foot of the tower.
      times(4,j=>{
        const x=j*8.82-18
        arch(x,2.61,10,3.72,3.5,1.31,2.72,0x695587,metal)
        box(x-4.41,1,10,1.47,3.48,2.62,0x41488d,metal)
        box(x,7.34,10,8.91,.93,2.87,ink,iron)
        box(x,7.71,11.53,8.91,.21,.24,pink,lit)
      })
      box(12.86,1,10,1.47,3.48,2.62,0x41488d,metal)
    }
  }
  if(i===26){
    if(bank){
      outcrop(-2,-5,16.43,4.21,11,coal)
      pier(0,3.71,2,22,12)
      const x=1,z=3,r=7.22
      marquee(x,15.3,z,r+1.3)
      pipe(x,4,z,10.88,1.27,berry,boards)
      pipe(x,3.67,z,.79,8.11,gold,metal,8.17,22)
      const pulse=[0x40bdcd,0xff3359,0xe7c86b,0xfff2cf]
      times(12,j=>{
        const a=j*tau/12,u=x+r*cos(a),v=z+r*sin(a)
        pipe(u,4.2,v,10.86,.17,gold,metal)
        bulb(u,13.92,v,.69)
        // Small carousel mounts on polished spindles.
        const y=7.84+sin(a*3)*.81,c=pulse[j%4],k=[17,j,0,3]
        dome(u,y,v,1.26,.64,.6,c,k)
        line([u+.69,y,v],[u+1.05,y+.85,v],.49,c,k,.37)
        dome(u+1.36,y+.89,v,.67,.41,.44,c,k)
        for(let s of sides)line([u+.73*s,y-.14,v],[u+1.19*s,y-1.3,v],.21,c,k,.14)
      })
      hedge(1,4.3,8.65,17,2.23,flower)
      for(let s of sides){
        pipe(x+9*s,3.57,9,10,.111,navy,iron)
        bulb(x+9*s,13.56,9,1.3)
      }
    }else{
      pier(0,2.81,1.2,33,8.75,20)
      for(let s of sides){
        ring(0,18,1.31*s,13.42,.168,0xffcc71,0,lit)
        box(6.82*s,3.47,4.84,1.98,1.33,2.07,berry,metal)
      }
      const k=[10,0,18,.34]
      times(16,j=>{
        const a=tau*j/16
        for(let s of sides)line([s*1.06,18,1.32],[cos(a)*13.58,18+sin(a)*13.58,1.38],.089,gold,k)
        for(let m=0;m<7;m++){
          const w=3.35+m*1.49
          bead(w*cos(a),18+w*sin(a),1.56,.147,lamp,k,4)
        }
      })
      star(0,18,3.24,3.43,k)
      for(let s of sides){
        box(13.32*s,5,5,4.14,4.37,4.37,s<0?berry:teal,wood)
        marquee(13.32*s,8,5,3.22)
        windowFrame(13.32*s,5.39,7.26,2.83,1.97,true,gold)
      }
      bunting(-10.91,5.54,5.71,21.82,1.75,16)
    }
  }
  if(i===27){
    if(bank){
      outcrop(4,-6,19,6.27,13,rockColors)
      pier(-3,2.37,2,21.2,11.37,15)
      house(4,5,-4,8.12,8.42,8.74,oak,brick,3,true,boards)
      for(let j=0;j<5;j++)spruce(-12+j*6.5,4,-7.21,range(10,20))
      box(-6,4.13,.71,10.41,4.53,8.93,oak,boards)
      arch(-6,5.93,1.41,4.65,5.51,1.19,9.48,0x91522d,boards)
      dome(-6,6.12,-1,4.61,5.83,.1,ink,wood)
      box(-6,4.26,5.34,8.74,4.29,.09,ink,iron)
      times(5,j=>{
        const x=-1.67+j*1.73
        pipe(x,2.54,6,2.51,.74,0xc58443,wood)
        for(let y of [3,4.55])ring(x,y,6,.76,.068,ink,PI*.5,iron)
      })
      pipe(-9.7,6.62,5,10.72,.169,oak,wood)
      times(8,j=>line([-9.7+j*.74,16.13-j*.13,5],[-8.96+j*.74,16-j*.13,5],.82-.051*j,j%2?white:red,[16,j/8,0,2.7],.769-.051*j))
      bulb(-6,9.54,5.6,1.5)
    }else{
      function aerostat(x,y,z,r,c){
        const k=[18,y,0,0]
        const pos=(u,v,p=0)=>{
          const a=u*tau,q=r*(.14+.894*sin(v*PI)**.66)*(.54+v*.71)*(1+.028*cos(12*a))+p
          return [x+q*cos(a),y+(v-.45)*r*2.43,z+q*sin(a)]
        }
        surface(72,30,(u,v,j,l)=>[pos(u,v),Math.floor((l+3)/6)%2?c:white,k,.67+.4*v])
        times(12,j=>{
          const t=j/12
          const arc=(u,v)=>pos(t+u/12,.56-.082*sin(PI*u)+.076*v,.126)
          surface(7,2,(u,v)=>[arc(u,v),navy,k])
          chain(8,t=>arc(t,0),.082,gold,k)
          chain(8,t=>arc(t,1),.087,gold,k)
          bead(...arc(.5,.32),.186,gold,k)
          chain(16,u=>pos(t+.04,u,.066),.026,0xdd9046,k)
        })
        box(x,y-1.52*r,z,r*.52,.33*r,r*.51,0xbb6b32,k,1.2)
        box(x,y-1.36*r,z,r*.68,.056*r,r*.6,0x502118,k)
        for(let s of sides)for(let q of sides)
          line([x+s*.28*r,y-1.37*r,z+q*.23*r],pos(.25*s+q*.115,.134),.065,ink,k)
        dome(x,y-1.18*r,z,.112*r,.18*r,.126*r,0xffb505,k,9)
      }
      aerostat(2,19,0,10.14,berry);aerostat(17,18.62,-31,5.64,gold);aerostat(-12,26,-32,4.87,0x7c3df3)
    }
  }
  if(i===28){
    if(bank){
      times(3,j=>{
        const x=-6+j*5.23,y=14-j*4.58,z=-5.03+j*5.33
        crag(x,-1,z,8,y+1,6,coal,basalt,.86)
        hedge(x,y,z,12,3,grass,1.61)
        torrent(x,y,z+4,5.16,4.74,2.01)
      })
      b.crystals(-11.61,11,-2,9.4)
      coconut(-9.02,12,-2,12.68,5.17)
    }else{
      // Tapered buttresses, a split basalt bridge and teeth of quartz.
      for(let s of sides){
        outcrop(s*20,-2,10.53,17+2.68*s,10.62,coal,basalt)
        crag(19.22*s,4,-3.54,9.16,20+3.64*s,8.1,coal,basalt,.73,-1.75*s,14)
        hedge(s*20,16.77+2.49*s,3.73,14,3,grass,2.1)
        vine(s*20,17+2.49*s,5,12,6.24)
        torrent(s*14.24,17.09+s*2.68,4.84,3.61-s,17.09+s*2.68,6.7)
      }
      surface(58,24,(u,v)=>{
        const a=PI*u,q=tau*v
        const r=15.75+(3.76+.41*sin(17*a)+.6*cos(12*a))*cos(q)+.42*sin(35*a)+.61*cos(5*q+a)
        return [[r*cos(a),9+sin(a)*r+2.53*cos(a)+.22*sin(5*q+5*a),-2+7.4*sin(q)+.74*cos(a*17)],
          0x485579,basalt,.67-.24*cos(q)]
      })
      times(23,j=>{
        const x=range(-3,18),y=24.8+sin(x*.25),z=range(-6,0)
        const length=range(5.45,14.67),angle=range(-.51,1.17),r=range(1,2.29)
        const c=pick([0x7f4ff8,0x21ddf7,0x99eaff,0x4e82ff])
        surface(7,4,(u,v,k,q)=>{
          const d=[1,.93,.88,.62,0][k]*r,l=length*v
          return [[x+d*cos(tau*u)+l*sin(angle),y+l*cos(angle),z+d*sin(tau*u)],k===3&&q%3===0?white:c,glass,.49+.55*v+.18*(q%2)]
        })
      })
      b.crystals(22,1,8,8.11)
      hedge(-4.1,28.76,-1,11.67,4.51)
      vine(-3.11,27.63,4.33,9.2,4.61)
    }
  }
  if(i===29){
    if(bank){
      outcrop(-2,-4,18.61,6.85,9.33,rockColors)
      house(-3,6.1,-4,11.82,9.47,8.16,0xffad39,brick,4,true)
      pier(2,3.53,5.7,22,9.33)
      times(3,j=>{
        const x=-6.83+8*j
        marquee(x,11.92,4.5,4.99)
        for(let s of sides)pipe(x+3.22*s,3.57,5.9,8.55,.171,oak,wood)
        gallery(x,3.52,9.82,8,7,1.37,white)
      })
      coconut(-11,5,-1,17.34,4.94)
      bunting(-12,9.03,8,22,2.63,19)
    }else{
      for(let s of sides){
        const x=20*s
        outcrop(x,0,8.54,5.17,8.3,rockColors)
        pipe(x,4,0,13.97,4.51,white,plaster,3.87,25)
        spindle(x,4,0,[[4.57,0],[4.61,.81],[4.51,1.64,gold],[4.48,1.97]],navy,metal,22)
        pipe(x,17.82,0,1.63,4.31,navy,metal,5.96,23)
        pipe(x,19.44,0,4,3.92,0x186cb1,glass,3.92,22)
        times(17,j=>{
          const a=tau*j/17
          pipe(x+3.93*cos(a),19.44,3.93*sin(a),4,.17,gold)
          pipe(x+5.71*cos(a),19.44,5.71*sin(a),1.36,.086,gold)
        })
        ring(x,20.8,0,5.73,.13,gold,PI*.5,metal)
        pipe(x,23.44,0,3.56,4.85,navy,metal,.56,23)
        pipe(x,26.8,0,6.37,.16,gold);flag(x,31.31,0,7.67,2.39,navy)
        star(x,12.42,4.27,1.64)
        for(let j=0;j<3;j++)bulb(x+(j-1)*2.6,7.46,4.2,.87)
      }
      const bridge=(u,y,z)=>[35*(u-.5),16.34+y+6*sin(u*PI),z]
      for(let z of [-1.72,1.72]){
        for(let y of [-2.1,0,2.43,3.01])chain(32,u=>bridge(u,y,z),.21,y===2.43?gold:navy,metal)
        times(20,j=>line(bridge(j/20,-2.1,z),bridge((j+1)/20,0,z),.16,navy,iron))
        for(let j=0;j<2;j++)times(28,k=>surface(1,1,(u,v)=>[bridge((u+k)/28,1.21*(v+j),z),(j+k)%2?milk:ink,cloth]))
      }
      star(0,28.48,1.82,3.36)
      ring(0,28.45,1.48,3.93,.21,gold,0,metal)
      for(let s of sides)times(7,j=>{
        const p=s*(2.3+j*.78),y=25.61+.22*j*j
        line([p,y-.45,1.78],[p+1.06*s,y+1.62,1.83],.42,gold,metal,.022)
        if(j<6)line([p,y-.42,1.77],[p+.78*s,25.19+.22*(j+1)**2,1.77],.114,gold)
      })
    }
  }
}
