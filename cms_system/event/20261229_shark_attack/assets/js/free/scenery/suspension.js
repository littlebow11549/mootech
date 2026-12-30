import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'

export function suspension(b){
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {beacon,ashlar,halo}=b
  const red=0xb3442d,scarlet=0xe14a2d,oxidised=0x7b3326,iron=0x471c1c,highlight=0xff8061
  const ash=[0x787066,0x706964,0x80786e,0x756e6b,0x81766c,0x6f665f]
  const slate=[0x252736,0x38394c,0x353947,0x414551]
  const pillar=(s)=>{
    const x=5.1+51.4*s,z=-115.32
    // Foundation with five courses of battered granite facing and a
    // narrower cap. Two uprights leave a clear space for the deck.
    times(29,i=>{
      const t=i/29
      boulder(x+13.8*cos(t*tau),-1.7,z+10.1*sin(t*tau),range(2.31,4.3),range(6.83,9.2),3.89,slate,M.mortar,7,-.72*s)
    })
    boulder(x,-1.91,z,17.57,10.43,15.67,slate,M.mortar,17)
    ashlar(x,6.71,z,23.6,13.38,19.87,9,5,ash,.827)
    block(x,20.06,z,20.11,.731,16.79,0xbdab9b,M.mortar,.97)
    block(x,20.64,z,18.51,.821,15.65,0x6d6661,M.mortar,.927)
    for(const sign of sides){
      const Z=z+sign*5.48
      const girder=(u,h,w,H,d,c,trim=1)=>{
        const fill=(p,k,a)=>{const y=p[k+1],X=p[k]-x
          a[k+2]=.68*exp(-.82*abs(y-23.72)-.53*abs(X))+.43*exp(-.64*abs(y-34.64)-.79*abs(X))}
        group(0,0,0,0,1,()=>block(x+u,h+H*.5,Z,w,H,d,c,M.steel,trim),0,0,fill)
      }
      girder(0,20.86,12.31,2.56,7.24,iron)
      girder(0,22.82,9.73,12.36,5.68,red,.91)
      girder(0,34.61,3.32,34.28,3.12,0x5b2022)
      for(const dir of sides){
        girder(dir*3.43,21.78,2.26,36.72,4.64,red,.84)
        girder(dir*3.02,58.31,1.33,11.41,4.12,scarlet,.84)
        girder(dir*2.1,68.73,1.53,4.17,3.21,red,.84)
        girder(dir*1.08,71.33,.99,2.49,3.29,scarlet,.94)
        for(const level of [21.86,23.71,34.89,48.17,57.73,58.31,69.64,71.39]){
          const w=level<58?2.33:1.51
          const shift=level<58?3.36:(level>71?1.07:2.9)
          girder(dir*shift,level,w,.291,4.75,highlight)
        }
        for(let j=0;j<2;j++){
          const X=x+dir*(2.49+1.77*j)
          block(X,40.1,Z+2.38,.171,35.74,.23,scarlet,M.steel)
          for(let i=0;i<31;i++)orb(X,23.51+1.07*i,Z+2.52,.09,.08,.069,0xff8468,M.metal,5,3)
        }
        block(x+dir*1.41,64.91,Z+2.46,.29,13.62,.54,scarlet,M.steel)
      }
      girder(0,53.13,6.21,6.11,4.11,red)
      girder(0,58.9,5.4,11.47,4.63,oxidised,.94)
      girder(0,70.3,4.52,2.11,4.41,red)
      girder(0,35.16,5.06,14.91,2.72,0x4f1b1e)
      // The round-headed opening has a rounded soffit and riveted trim.
      tube(t=>[x+2.58*cos(PI*t),49.78+3.24*sin(PI*t),Z+1.72,.54,1.17],29,8,red,M.steel)
      tube(t=>[x+2.24*cos(PI*t),49.78+3.14*sin(PI*t),Z+2.39,.134,.21],31,6,0xe56043,M.steel)
      for(let j=0;j<10;j++){
        const a=(j+.46)*PI/10
        orb(x+2.62*cos(a),49.83+3.51*sin(a),Z+2.58,.084,.084,.071,0xff9675,M.metal,6,3)
      }
      const y=61.67
      for(const dir of sides)block(x+dir*.42,y+2.71,Z+2.43,.57,5.38,.19,0xe48519,M.light)
      block(x,y+2.6,Z+2.61,.24,5.88,.18,iron,M.steel)
      for(const l of [0,1.24,3.34,4.86])block(x,y+l,Z+2.59,1.36,.132,.23,red,M.steel)
      halo(x,y+2.3,Z+2.84,3.6,7.86,0xff6c06,.42)
      for(const side of sides){
        const X=x+side*2.91
        orb(X,23.9,Z+2.83,.56,.49,.73,0xffbb66,M.light,8,5)
        halo(X,24.71,Z+3.59,4.36,8.17,0xff6523,.91)
        halo(X,23.92,Z+3.69,2.3,2.6,0xffb522,.96)
      }
      for(const h of [22.91,24.74,31.18,34.81,54.31,58.34,59.11,68.41])
        block(x,h,Z+2.37,h<55?6.71:4.86,.204,.23,oxidised,M.steel)
    }
    for(const h of [23.83,35.16,58.41,69.7])block(x,h,z,4.83,h<23.9?6.36:2.04,11.14,red,M.steel)
    for(const Z of [-104.6,-126.4])wash(t=>[x+34*(t-.5),Z+3.66*sin(t*PI)],57,3.71,.38)
  }
  for(const side of sides)pillar(side)
  // Cables follow shallow catenaries over the channel and descend to the
  // anchorages at the sides. Each hanger terminates at a deck crossbeam.
  for(const side of sides){
    const z=-115.44+side*5.17
    const run=(A,B,h,N)=>{
      const X=t=>mix(A,B,t)
      const track=t=>[X(t),h(t),z]
      tube(t=>[...track(t),.374],N*3,9,scarlet,M.steel)
      tube(t=>[X(t),h(t)+.29,z+.131,.078],N*3,4,0xff9164,M.steel)
      times(N+1,i=>{
        const t=i/N,x=X(t),height=h(t)
        rod([x,34.11,z],[x,height-.26,z],.081,0xc15b47,M.steel,5)
        if(i%2===1){
          const A=track(max(0,t-.21/N)),B=track(min(1,t+.21/N))
          rod(A,B,.49,oxidised,M.steel,8,.49,true)
          rod(A,lerp(A,B,.17),.51,0xe89b7c,M.metal,8)
        }
      })
    }
    const catenary=t=>40.13+29.91*(Math.cosh((t-.5)*2.71)-1)/(Math.cosh(1.355)-1)
    run(-46.3,56.5,catenary,37)
    for(const s of sides)run(5.1+51.4*s,5.1+103*s,t=>36.19+33.85*(1-t)**2.08,18)
    for(const h of [28.73,29.31,33.39,34.26,35.78,36.34]){
      const thin=h>34.4
      block(5.1,h,z,206,thin?.133:.42,thin?.17:.68,h<30?iron:red,M.steel)
    }
    times(40,i=>{
      const x=5.1-102.8+5.14*i,z1=z+.13*side
      for(const dir of sides){
        const a=dir<0?x:x+5.14,e=dir<0?x+5.14:x
        beam([a,29.36,z1],[e,33.31,z1],.42,.49,dir===1?red:oxidised,M.steel)
      }
      block(x,31.29,z1,.531,4.86,.55,red,M.steel)
      block(x,31.29,z1+.36,.163,4.86,.16,scarlet,M.steel)
      post(x,34.42,z,.103,1.94,red,M.steel,5)
      post(x+2.57,34.42,z,.083,1.94,red,M.steel,5)
      if(i%2===1)beacon(x,34.18,z,1.34,iron)
      if(i%2===0){
        orb(x,29.31,z+.61,.24,.19,.24,0xffbf72,M.light,6,4)
        halo(x,29.44,z+.77,3.47,2.04,0xff6314,.82)
      }
      beam([x,28.69,z],[x+5.15,28.69,z-10.38*side],.29,.39,iron,M.steel)
    })
    for(const s of sides)for(const dir of sides){
      const X=5.1+51.4*s+4.38*dir
      tube(t=>[X+dir*11.46*(1-cos(t*1.57)),21.73+7.19*sin(t*1.57),z,.37,.42],25,7,red,M.steel)
      for(let i=1;i<=5;i++){
        const a=i*.25,X1=X+dir*11.46*(1-cos(a))
        block(X1,25.44+3.61*sin(a),z,.21,7.32*(1-sin(a)),.27,oxidised,M.steel)
      }
    }
  }
  block(5.1,33.97,-115.44,206,.733,11.63,iron,M.steel)
  for(let j=0;j<41;j++)block(5.1-102.8+j*5.14,28.74,-115.44,.641,.54,11.64,oxidised,M.steel)
}
