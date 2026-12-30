// ENV 11–15. Temple carpentry, lanterns, battened sails and a stone grotto.
export function orient(i,bank,b){
  const {box,pipe,line,chain,bead,arch,roof,house,spindle,windowFrame,pier,parasol,bunting,flag,gallery,
    outcrop,crag,vine,hedge,coconut,branching,torrent,wash,shag,shade,range,rng,pick,times,sides,spruce,tree,cold,bulb,flower,grass,cloth,slate,flow,
    dome,ring,surface,stone,sand,wood,leaf,metal,tile,boards,plaster,glass,iron,coral,ice,snow,lit,foam,basalt,
    white,milk,navy,oak,pine,gold,red,lamp,teal,rockColors,coal}=b
  const {PI,sin,cos,abs}=Math,tau=2*PI
  const ink=0x312037,cypress=0x922824,clay=0xe73314,azure=0x1b5360
  const blossoms=[0xff91bf,0xffb5d8,0xe85292,0xffc7df],lichen=[0x39585b,0x647476,0x38434d]
  function lantern(x,y,z,d,hue=0xff520c){
    dome(x,y,z,d,.16+1.13*d,d,hue,lit,11)
    for(const s of sides)pipe(x,y+s*d*1.08-.074,z,.19,d*.47,s<0?gold:ink)
    line([x,y-d,z],[x,y-d*2.07,z],.04,gold,cloth,.125)
    for(let j=0;j<4;j++){
      const a=PI*(j+.5)/4
      chain(6,t=>[x+1.01*d*cos(a)*sin(PI*t),y+(.16+1.14*d)*cos(PI*t),z+1.02*d*sin(a)*sin(PI*t)],.024,0x902819,metal)
    }
  }
  function temple(x,y,z,w,h,d,n){
    times(n,j=>{
      const Y=y+h*j,W=w-j*1.56,D=d-j*1.3,trim=i===11?0x71281a:clay
      box(x,Y+h*.51,z,W,.97*h,D,cypress,boards)
      box(x,Y+.03,z,W+2.25,.38,D+2.07,ink,wood)
      gallery(x,Y+.24,z+D*.5+.93,W+2.05,10,.98,i===10?white:clay,wood)
      times(5,m=>{
        const xx=x+W*(-.5+m*.25),Z=z+D*.5+.35
        pipe(xx,Y,Z,h,.196,trim,wood)
        pipe(xx,Y+.82,Z,.2,.24,gold)
        times(3,k=>box(xx,Y+h-.75+k*.17,Z,.61+.31*k,.19,.75+.48*k,k===1?gold:trim,wood))
        if(m<4)windowFrame(xx+W*.125,Y+h*.48,Z-.29,W*.198,.61*h,true,ink,wood)
      })
      roof(x,Y+h,z,W+5,h*.6,D+4.8,azure,tile,1.34)
      for(const s of sides){
        lantern(x+s*(W*.5+.98),Y+h-.67,z+D*.5+1.8,.43)
        chain(8,u=>[x+s*(W+5)*u*.5,Y+h-.13+1.34*u**4,z+D*.5+2.45],.077,gold,metal)
      }
    })
  }
  function steps(x,z,w,n,h,d,c=0x989a93){
    times(n,j=>box(x,h*(n-j)/2-.05,z+j*d,w,h*(n-j)+.27,d+.04,j%2?c:shade(c,.9),stone))
  }
  if(i===10){
    if(bank){
      outcrop(-4,0,19,5,12,lichen);tree(-7,4,1,23.8,blossoms,1.3)
      pier(8,2.44,4,12,7);temple(8,2.51,2,7,4.6,5,1)
      for(let j=0;j<2;j++){
        const x=-10+10*j,y=3.44-j,z=7+j*2
        spindle(x,y,z,[[1.59,-.98],[1.21,.6],[.52,.97],[.39,3.41],[1.32,3.71],[1.25,4.02]],0x989286,stone,8)
        bulb(x,y+4.77,z,1.41)
        spindle(x,y+5.17,z,[[1.74,0],[.63,.96],[.36,1.6],[0,2.48]],0x626c78,stone,6)
      }
      hedge(-6,4.86,6,18,3)
    }else{
      outcrop(0,-2,19.8,5.23,14.9,lichen)
      temple(0,5.47,-1,13.5,4.09,11,5)
      spindle(0,27.4,-1,[[.77,0],[1.15,1.1],[.5,1.8],[.22,6.57],[0,7.33]],gold)
      times(7,j=>pipe(0,29.7+.54*j,-1,.18,.94-.078*j,gold))
      for(const s of sides)tree(s*12.45,3,-3,s>0?16.5:12.45,blossoms,1.39)
      hedge(-5,4.75,7.5,17,2.55,blossoms);torrent(-7,5.6,9.7,4,5.6)
      steps(3,6,5,14,.38,.75)
      arch(14,1.1,7,7.86,4.56,1.22,4.86,clay,wood)
      for(let s of sides){
        chain(19,t=>[14+8.7*cos(PI*t),2.72+5.36*sin(PI*t),7+2.4*s],.149,clay,wood,
          ([x,y,z])=>pipe(x,y-1.61,z,1.79,.1,clay,wood))
      }
    }
  }
  if(i===11){
    if(bank){
      outcrop(5,-5,17,6.43,9.1,lichen);steps(6,1.31,14,16,.42,.57)
      temple(5,6.7,-5,14.2,5.6,8,2);tree(-5,3.51,-2,9.24,blossoms)
      // Covered sampan. Planked hull and split cane ribs over a curved roof.
      const skin=[11,0,0,0]
      surface(25,12,(u,v)=>{
        const t=u*2-1,a=v*PI
        return [[-6+9*t,1.46+1.31*t*t-2.4*sin(a),11+2.03*cos(a)*(1-t*t)],ink,skin]
      })
      surface(10,15,(u,v)=>[[-7+8*u,1.34+3.15*sin(PI*v),11+1.84*cos(PI*v)],0xa8662e,skin,.6+.39*sin(PI*v)])
      times(5,j=>chain(9,t=>[-7+j*2,1.34+3.26*sin(t*PI),11+1.91*cos(t*PI)],.092,ink,skin))
      pipe(-11,1.64,11,3,.095,gold,skin)
      lantern(-11,3.7,11,.65)
    }else{
      pier(-4,3,0,22,13);temple(-3,3.12,0,14.32,6.25,8.57,3)
      outcrop(24,-2,5.09,3.38,5,lichen)
      arch(14,.17,-2,7.46,6.31,2.48,7.08,0xd49d75)
      for(const d of [-1,1])chain(16,t=>[14+9.36*cos(PI*t),2.4+7.4*sin(PI*t),-2+3.21*d],.135,cypress,wood,
        ([x,y,z])=>pipe(x,y-1.62,z,1.81,.113,clay,wood))
      // The strings traverse above the racing lane. Pivots are part of this mesh.
      for(let j=0;j<2;j++){
        let z=-j*16-2
        for(const x of [3,70]){
          if(x===70||j===1)pier(x,2.2,z,5,5)
          pipe(x,2,z,24,.26,cypress,wood);bead(x,26,z,.43,gold)
        }
        chain(32,t=>[3+67*t,25-4*t*(1-t)*(8.1-j*2.35),z],.088,ink,iron,([x,y,z],k)=>{
          if(k%2===0){
            pipe(x,y-.98,z,1,.055,gold)
            lantern(x,y-1.52,z,.77+.157*cos(k),[0xff5711,0xffbd33,0xff2f03,0xffecac][k/2%4])
          }
        })
      }
    }
  }
  if(i===12){
    if(bank){
      pier(-3,3,0,21,10);temple(-6,3.15,-1.72,13,5.52,7,2)
      coconut(-11,3.21,-6,19,4.2)
      const mast=[8,10,6]
      line([2,2,1],mast,.32,oak,wood,.19)
      pipe(3,2.67,2,10,.28,0xdca546,wood)
      line([3,12.65,2],mast,.068,white,cloth)
      const net=(u,v)=>[8+11*(u-.5),4.26-2.69*sin(PI*u)*sin(PI*v),6+9*(v-.5)]
      for(const x of [0,1])for(const z of [0,1])line(mast,net(x,z),.126,0xf7bc69,wood,.084)
      for(let k=0;k<=11;k++){
        chain(7,t=>net(t,k/11),.029,white,cloth)
        chain(7,t=>net(k/11,t),.029,white,cloth)
      }
    }else{
      // Curved fan sails on real battens. Embroidered edge, side ladders and a raised prow.
      const jade=[0x138e84,0x037068,0x39b883]
      surface(41,10,(u,v)=>{
        const q=u*2-1,a=v*PI
        return [[13.6*q,3+2.77*q*q-5.73*sin(a)*(1-.57*q*q),3.57*cos(a)*(1-q*q)],0x5b231e,boards]
      })
      for(let s of sides){
        for(let o of [0,1])chain(25,t=>{
          const q=2*t-1
          return [13.6*q,3+2.77*q*q+.68*o,s*3.57*(1-q*q)]
        },.164,o?red:gold,wood)
        dome(11*s,4.45,1.23,.84,.49,.21,white,plaster);bead(11*s,4.45,1.38,.34,ink,glass)
      }
      for(let j=0;j<2;j++){
        const x=j?4.96:-5.43,h=j?22:16,w=j?11.21:8.81
        pipe(x,1.15,0,h+1.61,.236,ink,wood,.119);flag(x,h+.57,0,4.45,1.24,clay)
        const p=(u,v)=>[x+w*(u-.48)*(1-.38*v)+1.16*sin(v*PI),
          5.15+v*(h-6.7)+(u-.41)*(1+3.17*v),.16+2.88*sin(PI*u)*(.73+.093*sin(12*PI*v))]
        surface(20,36,(u,v,k,l)=>[p(u,v),l>13&&k>16||l<4&&k>28?white:jade[Math.floor(k/7)%3],[16,u*(1-u),k*.2,1],.7+.23*u])
        times(7,k=>chain(12,u=>p(u,k/6),.121,0xeab064,wood))
        for(let s of sides)line([x,h+1,0],[x+5.12*s,3.57,2.4],.053,white,cloth)
        times(8,k=>line([x-.64,2.95+k*.77,3.47],[x+.64,2.95+k*.77,3.47],.058,white,cloth))
        for(let s of sides)line([x+.64*s,2.17,3.47],[x+.64*s,9.14,3.47],.064,white,cloth)
      }
      wash(0,0,12.4,3.51)
    }
  }
  if(i===13){
    if(bank){
      outcrop(-5,0,12.87,8.2,12,lichen);steps(3,4,6,19,.45,.54)
      temple(-6,8.23,-1,9,4.78,7,1)
      hedge(-7,7.92,4,12,2);vine(-6,7.12,10,9,4)
      for(let j=0;j<4;j++)bulb(j*1.34-6,5.61-j*1.23,10+j*.61)
    }else{
      // Grotto and two coiling guardian sculptures. The pearl and hanging bells
      // sit above both snouts, leaving the middle of the channel clear.
      arch(0,-2,-9,24,34,8.4,17,0x254d42,basalt,40)
      times(32,j=>{
        const a=PI*(.175+j*.65/32),y=-2+34*sin(a)
        pipe(24*cos(a),y-1.38-rng()*3,-7,5.1,.033,0x326e62,stone,1.07,7)
      })
      for(const s of sides){
        const c=s<0?0x678f93:0x099370
        outcrop(24*s,-1,10.45,10.73,11,lichen)
        const spine=t=>[s*(18.5+4.28*sin(t*9.82)-6.03*t*t),2.81+17*t,1+3.46*cos(t*9.82)]
        let a=spine(0)
        times(34,j=>{
          const q=(j+1)/34,v=spine(q)
          line(a,v,2.35,c,metal,2.37,12)
          dome(...v,2.48,1.77,2.5,j%4?shade(c,1.22):0xcb8734,metal,9)
          line(v,[v[0]+s*4,v[1]+2.45,v[2]],.62,gold,metal,.045)
          bead(v[0]-s*1.33,v[1],v[2]+2.21,.39,lamp,metal)
          a=v
        })
        dome(s*11.16,20.02,1,4.22,3.99,4.12,c,metal,16)
        dome(s*8,19.4,2.72,4.12,1.71,3.18,shade(c,1.31),metal,13)
        dome(s*8.4,17.01,2.42,3.57,1.12,2.99,0x8b0d23,boards)
        for(let j=0;j<5;j++)pipe(s*(6.1+.94*j),16.91+(j%2)*.41,5.11,1.46,.017,white,plaster,.29)
        bead(s*10.37,21.46,4.51,1.04,lamp);bead(s*10.13,21.51,5.19,.61,0x00ef93)
        line([8.32*s,21.66,4.48],[13.37*s,23.91,3.06],.48,gold,metal,.23)
        for(let q=0;q<2;q++){
          const x=s*(12+q*2)
          chain(11,t=>[x+s*(t*5.1+sin(t*5)),22.1+6.53*t,-1+q*2+sin(t*PI)],.38,gold)
          line([x+2.8*s,25.05,1],[x+6*s,25.31,1],.36,gold,metal,.028)
          chain(18,t=>[s*(7.63+10.72*t),19.15+1.7*sin(t*8+q),5.63+1.6*t],.088,gold)
        }
        torrent(s*7.97,18.14,5.24,1.94,18.14,6.6)
        hedge(23*s,10,4,11,3);vine(23*s,9,6.82,9,6)
      }
      pipe(0,21.64,-4,14,.153,gold);bead(0,21.68,-4,2.31,0xfff092,lit,16)
      ring(0,21.68,-4,2.59,.16,gold,0,metal)
      for(const s of sides){
        pipe(s*5,24.14,-5,8,.055,gold);bulb(s*5,24.42,-5,1.56)
      }
    }
  }
  if(i===14){
    if(bank){
      outcrop(0,-1,18,5.3,11,lichen)
      house(-3,5.46,0,13.31,8.9,8.4,white,0xe24b1d,4)
      box(-7,15,-1,1.7,6,1.68,0xac5127,tile)
      vine(-6,14,4.43,6,5.14,true,7)
      hedge(0,5.13,6,20,3,[0x206bec,0xc370ff,0x9144b6],2.1,26)
      pipe(8,4,2,12.37,.149,navy)
      times(8,j=>line([8+j*.87,15-.135*j,2],[8+(j+1)*.87,14.865-.135*j,2],1-.088*j,
        j%2?milk:clay,[16,j/8,0,2.5],.912-.088*j,9))
    }else{
      for(let j=0;j<3;j++){
        const x=10.84+j*3.86,z=-4.46-j*3,y=4.61+j*3.16
        crag(x,-1,z,15,y+1,7,lichen,stone,.94)
        hedge(x,y,z+1.71,25,2,[j===1?gold:0xff2855],1.04,26)
      }
      for(let j=0;j<2;j++){
        const h=7.1+j*11.2,r=5.56-j*.82
        pipe(0,h,0,.55,r,oak,wood)
        times(28,k=>{
          const a=k*tau/28
          const p=[(r+.22)*cos(a),h+.27,(r+.22)*sin(a)]
          line(p,[p[0],h+1.49,p[2]],.08,white,wood)
        })
        ring(0,h+1.5,0,r+.22,.13,milk,PI*.5,wood)
      }
      outcrop(-17.1,-2.1,3.88,2.22,4.6,lichen)
      arch(-11.62,.28,-2.1,4.86,4.45,1.45,5,0xddc0a3)
      const spin=[10,5.08,3.48,-.82]
      for(let z of [8,10]){
        ring(5.08,3.48,z,3.73,.34,0x853711,0,spin)
        times(12,j=>{
          let a=j*tau/12,x=5.08+cos(a)*3.87,y=3.48+sin(a)*3.87
          line([5.08,3.48,z],[x,y,z],.133,oak,spin)
          if(z===8)line([x,y,z],[x,y,z+2],.26,oak,spin,.26,4)
        })
      }
      wash(5.08,9.87,3.16,1.86)
    }
  }
}
