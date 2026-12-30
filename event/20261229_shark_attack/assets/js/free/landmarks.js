// Coordinate system shared with the bay. No image planes. Models are built
// once per silhouette, then reused around the moving tangent of the course.
export function destination(kind,b){
  const {surface,rod,dome,ring,rock,shoal,palm,crystals,rng,range,pick,solid,lit,flow,foam}=b
  const {sin,cos,PI}=Math,turn=2*PI
  const stone=[0x966646,0xd39d61,0xf7be78],sand=[0xcf743e,0xea9953,0xffc366]
  const slate=[0x344060,0x405882,0x5e81a3],ice=[0x64ace2,0x7fe2ff,0xb8eeff]
  const jade=[0x326e5e,0x478572,0x6ba276],chalk=[0xd0d7de,0xe3ded0,0xffedd7]
  const cream=0xfff5cd,red=0xec3935,gold=0xffc24b,navy=0x132451,aqua=0x18caef
  const wood=0x8d472b,leaf=0x31924e,snow=0xedffff,iron=0x354865
  const water=[12,0,0,0],glass=[13,0,0,0],twig=[14,0,0,0],brick=[15,0,0,0],gem=[9,0,0,0]
  const sides=[-1,1]
  const each=(n,fn)=>{for(let i=0;i<n;i++)fn(i)}
  // Each wall has an independent normal, sill and bevel. Widths are full span.
  function block(x,y,z,w,h,d,c,k=solid,cap=1,ang=0){
    const edge=[[-1,-1],[1,-1],[1,1],[-1,1]]
    const p=(i,j,f,v)=>{
      const a=i*w*f*.5,q=j*d*f*.5
      return [x+a*cos(ang)-q*sin(ang),y+(v-.5)*h,z+q*cos(ang)+a*sin(ang)]
    }
    each(4,i=>{
      surface(1,1,(u,v)=>{
        const [l,r]=edge[(i+u)%4]
        return [p(l,r,v?cap:1,v),c,k,.72+.23*v+(i===2?.08:0)]
      })
    })
    for(const upper of [0,1])surface(1,1,(u,v)=>{
      return [p(2*u-1,2*v-1,upper?cap:1,upper),c,k,upper?1.12:.68]
    })
  }
  const pole=(x,z,h,c=wood,r=.22,y=0,k=solid)=>rod([x,y,z],[x,y+h,z],r,c,r*.96,k,8)
  function flag(x,y,z,w,h,c){
    surface(9,3,(u,v)=>[[x+w*u,y+v*h+.13*h*sin(7*u),z+.18*w*u*sin(u*6)],c,[16,u,y,w],.76+.3*v])
  }
  function fir(x,y,z,h,iced=false){
    pole(x,z,h*.68,wood,.04*h,y)
    each(3,i=>{
      const a=y+(.16+.19*i)*h,r=(.27-.045*i)*h
      rod([x,a,z],[x,a+h*.49,z],r,[0x174754,0x227464,0x32a785][i],.023*h,solid,9)
      if(iced)rod([x,a+h*.115,z],[x,a+h*.51,z],.86*r,snow,0,solid,9)
    })
  }
  function tree(x,y,z,h,pink=false){
    pole(x,z,h*.76,wood,.068*h,y)
    const c=pink?[0xee5288,0xff8eb2,0xffbfd1]:[0x277a40,0x70b439,0xb3d84d]
    each(6,j=>{
      const u=j*2.4,r=j===5?0:.31*h,X=x+r*cos(u),Z=z+r*sin(u),Y=y+h*(.57+j*.071)
      rod([x,y+h*.29,z],[X,Y,Z],h*.052,wood,.02*h)
      dome(X,Y,Z,h*.32,h*.2,h*.31,c[j%3],twig,8)
    })
  }
  function lamp(x,y,z,r=1){
    pole(x,z,r*1.98,navy,.1*r,y-r)
    dome(x,y,z,r,1.26*r,r,red,[17,x,z,r],11)
    for(const s of sides)rod([x,y+.95*r*s,z],[x,y+1.13*r*s,z],r*.66,gold,r*.61,lit,9)
    rod([x,y-r,z],[x,y-r*2.16,z],.079*r,gold,.16*r)
  }
  function windows(x,y,z,width,floors,num,shade=0xffdf8e,k=lit){
    each(floors,j=>each(num,i=>{
      const gap=width/num
      block(x+(i+.5-num*.5)*gap,y+j*2.35,z,gap*.55,1.13,.15,shade,k)
    }))
  }
  function villa(x,y,z,w,h,c,roof=red){
    block(x,y+h*.5,z,w,h,w*.76,c,brick)
    block(x,y+h+.25,z,w*1.18,.58,w*.98,cream)
    block(x,y+h+1.36,z,w*1.22,2,w*1.06,roof,solid,.22)
    windows(x,y+h*.62,z+w*.386,w*.86,1,3,navy,glass)
    block(x,y+1,z+w*.39,1.27,2.25,.19,wood)
    for(const s of sides)pole(x+w*.42*s,z+w*.45,h,cream,.13,y)
    block(x,y+.15,z+w*.43,w,.28,w*.22,cream)
  }
  function waterfall(x,z,h,w){
    surface(19,17,(u,v)=>{
      const fall=v*v
      return [[x+(u-.5)*w*(1+.3*fall),h*(1-fall),z+v*h*.16+.22*cos(11*u)],0x90eaff,water]
    })
    each(12,i=>dome(x+range(-.7,.7)*w,.7,z+h*.16+range(-1,2),w*.27,range(.65,2.4),2.1,0xe8ffff,foam,7))
  }
  function spire(x,y,z,h,r,c){
    rod([x,y,z],[x,y+h,z],r,c,r*.38,gem,6)
    rod([x,y+h,z],[x+r*.16,y+h+r*1.7,z],r*.4,0xe0ffff,0,gem,6)
  }
  function junk(x,y,z,s,black=false){
    const hull=0x7f3422
    block(x,y+.68*s,z,15*s,2.8*s,4.4*s,hull,solid,1.23)
    block(x,y+2*s,z,19*s,.41*s,6*s,gold)
    each(6,i=>dome(x+(i-2.5)*2.5*s,y+1.14*s,z+2.57*s,.42*s,.42*s,.23*s,navy,solid,6))
    each(2,i=>{
      const X=x+(i?3.1:-4.1)*s,H=(i?17:13)*s
      pole(X,z,H,wood,.19*s,y)
      each(3,j=>{
        const wide=(7.6-j*.96)*s,dy=(H-3*s)*.295,Y=y+3*s+j*dy
        rod([X-wide*.54,Y,z],[X+wide*.54,Y,z],.102*s,gold)
        surface(8,5,(u,v)=>[[X+(u-.5)*wide*(1-v*.11),Y+v*dy,z+1.52*s*sin(PI*u)*(.48+sin(PI*v))],
          black?0x252441:j===1?0xff9a45:red,[16,u,Y,2.6*s],.76+.24*u])
      })
      flag(X,y+H-1.33*s,z,3.4*s,1.2*s,black?red:gold)
    })
    if(black){
      dome(x+3*s,y+9.2*s,z+2.3*s,1.41*s,1.23*s,.17*s,cream)
      for(const j of sides)dome(x+(3+j*.52)*s,y+9.3*s,z+2.55*s,.36*s,.37*s,.22*s,navy)
      for(const j of sides)rod([x+1.6*s,y+(7.5+j*.64)*s,z+2.3*s],[x+4.6*s,y+(7.5-j*.64)*s,z+2.3*s],.18*s,cream)
    }
  }
  function globe(x,y,z,r,c){
    // Radially sewn aerostat with a low basket and four rigging lines.
    surface(32,15,(u,v,j,i)=>{
      const a=turn*u,L=r*(.15+.85*sin(PI*v)**.68)*(.66+.66*v)*(1+.038*cos(8*a))
      return [[x+L*cos(a),y+r*(2.45*v-1),z+L*sin(a)],i%4<2?cream:c,[18,y,0,0],.7+.38*v]
    })
    const float=[18,y,0,0]
    block(x,y-r*1.48,z,.55*r,.47*r,.52*r,wood,float,1.3)
    for(const i of sides)for(const j of sides)rod([x+.23*r*i,y-1.4*r,z+.23*r*j],[x+.34*r*i,y-r*.74,z+.34*r*j],.075,navy,.052,float)
    dome(x,y-r*1.03,z,.12*r,.32*r,.12*r,0xffb737,lit)
  }
  function column(x,y,z,h,r){
    rod([x,y,z],[x,y+h,z],r,cream,.87*r,brick,12)
    for(const t of [0,.91])block(x,y+h*t+.35,z,r*2.73,.85,r*2.73,0xffda9b)
    for(const t of [.1,.87])rod([x,y+h*t,z],[x,y+h*t+.28,z],r*1.12,gold,r*1.12)
  }
  function cactus(x,y,z,h){
    const c=0x43814b
    pole(x,z,h,c,h*.1,y)
    dome(x,y+h,z,.102*h,.16*h,.102*h,c)
    for(const s of sides){
      const Y=y+h*(s<0?.32:.53)
      rod([x,Y,z],[x+s*.29*h,Y+.1*h,z],.071*h,c)
      pole(x+s*.29*h,z,h*.32,c,h*.071,Y+.08*h)
      dome(x+s*.29*h,Y+.41*h,z,.085*h,.09*h,.085*h,0xff6a66)
    }
  }

  // Distant terrain follows the same curve as the navigable coast.
  const far={
    lagoon:[12,20,stone,.41],caldera:[18,42,slate,.17],lunar:[14,43,[0x775cbe,0x302e74],.14],
    glacier:[19,36,ice,.65],alps:[30,58,slate,.06],karst:[21,47,jade,.23],
    limestone:[14,30,chalk,.39],desert:[13,30,sand,.71],jungle:[17,38,jade,.46]
  }
  if(far[kind]){
    const [low,high,colors,cap]=far[kind]
    each(15,i=>{
      const x=range(-31,31),z=range(-24,24),h=range(low,high),r=range(6,15)
      rock(x,-1,z,r,h,colors,cap,range(-4,4),8)
      if(kind==='alps')rock(x,h*.67,z,r*.43,h*.35,[snow],.03,0,9)
      if(kind==='jungle'||kind==='lagoon'||kind==='karst')dome(x,h*.91,z,r*.66,h*.18,r*.54,pick([0x418957,0x7ebc39,0x226a4b]),twig,7)
    })
    return
  }
  if(kind==='skyline'){
    each(19,i=>{
      const x=range(-30,30),z=range(-9,9),h=range(13,57)
      block(x,h*.5,z,range(3,8),h,7,pick(slate),glass)
      pole(x,z,5,iron,.15,h)
      dome(x,h+5,z,.6,.6,.6,red,lit,5)
    })
  }
  if(kind==='beacon'){
    shoal(0,0,14,5,stone)
    each(7,j=>rod([0,4+j*2.82,-1],[0,6.82+j*2.82,-1],4.44-j*.22,j%2?red:cream,4.22-j*.22,solid,20))
    rod([0,23,-1],[0,24,-1],4.1,navy,4.1,solid,24)
    rod([0,24,-1],[0,28.5,-1],2.68,gold,2.68,lit,20)
    rod([0,28.5,-1],[0,31,-1],3.5,0x0460bf,.32,solid,18)
    each(14,i=>pole(3.75*cos(i*turn/14),-1+3.75*sin(i*turn/14),1.52,cream,.084,24))
    ring(0,25.5,-1,3.75,.12,cream,PI/2)
    pole(0,-1,5,navy,.11,30);flag(0,33.6,-1,6,1.53,red)
    villa(-5,3.6,4,7,4.6,0xffba38);palm(6,4,3,11,2)
    each(5,j=>block(0,6.1+j*3.18,3.46-.21*j,.95,1.44,.21,navy,glass))
  }
  if(kind==='crater'){
    shoal(0,0,12,2,slate)
    each(9,i=>{
      const x=7*cos(i*turn/9),z=7*sin(i*turn/9),h=range(3,8)
      rock(x,0,z,3.31,h,slate,.67)
      dome(x,h,z,1.62,.5,1.6,0xff7215,flow)
    })
    each(25,i=>dome(0,4,0,.41,.61,.39,0xff8733,[6,i*2.4,i/25,range(4,14)],5))
  }
  if(kind==='crystal'){shoal(0,0,8,2,slate);crystals(0,.46,0,18)}
  if(kind==='icegate'||kind==='window'||kind==='prism'){
    const icy=kind==='icegate',desert=kind==='window'
    const c=icy?ice:desert?sand:[0x7950e7,0x46ffe0,0xff68cd]
    for(const s of sides){
      shoal(s*21,0,10,3,c)
      rock(s*20,1,0,7.5,17,c,.72,-s,12)
      if(!desert)each(5,i=>spire(s*(16+i*2),0,range(-5,4),range(7,24),range(1,4),pick(c)))
      else cactus(s*15,2,5,7)
    }
    surface(38,12,(u,v)=>{
      const a=PI*u,r=19+(desert?5.05:3.85)*cos(turn*v)+.31*sin(u*28)
      return [[r*cos(a),12+r*.68*sin(a),sin(turn*v)*6],c[Math.floor(u*12)%3],desert?brick:gem]
    })
    if(icy)each(25,i=>{
      const a=(i+.5)*PI/25,X=16*cos(a),Y=12+12*sin(a)
      rod([X,Y,3],[X,Y-range(2,6),3],.76,snow,0,gem)
    })
    if(kind==='prism')for(const s of sides)ring(0,9,s*4,19,.32,s<0?0xff59c8:0x95fff8,0,lit)
  }
  if(kind==='floe'||kind==='berg'){
    const large=kind==='berg'
    each(large?8:4,i=>{
      const X=range(-7,7),Z=range(-5,5),h=large?range(6,20):range(.55,2.6)
      rock(X,-1,Z,range(3,8),h+1,ice,large?.26:.84,0,10)
      if(!large)dome(X,h*.96,Z,3.8,.32,3.35,snow)
      else spire(X,0,Z,h,3,pick(ice))
    })
  }
  if(kind==='flukes'){
    dome(0,-2,0,6,10.5,4.6,0x245687,glass,19)
    for(const s of sides)surface(24,9,(u,v)=>{
      const arc=sin(PI*u),x=s*(17*u+.64*sin(v*PI)),y=6+3.8*u+6.8*u*u+arc*(v*9-3.4),z=2*arc+2.9*sin(v*PI)*arc
      return [[x,y,z],v<.15?cream:0x2762aa,glass,.71+v*.42]
    })
    each(17,i=>{
      const a=i*2.39
      dome(7*cos(a),range(.7,2),6*sin(a),2.3,1.54,2.1,snow,foam)
    })
  }
  if(kind==='pine'||kind==='lodge'){
    shoal(0,0,12,3.3,slate)
    each(10,i=>fir(8*cos(i*1.81),2,6*sin(i*1.81)-1,range(8,16),true))
    if(kind==='lodge'){
      villa(0,3.2,2,12,7,wood,0xaf3327)
      block(0,11.84,2,14,2.9,12.6,snow,solid,.21)
      windows(0,7.3,6.62,10,1,3)
      block(4,12,2,1.74,6,1.91,iron,brick)
      each(6,i=>dome(4+.42*i,15+1.43*i,2,1+.38*i,1.42,1.53,snow,[7,i*.8,0,0],7))
    }
  }
  if(kind==='pillar'||kind==='cascade'){
    const falls=kind==='cascade'
    shoal(0,-2,14,3,jade)
    each(6,i=>{
      const x=(i-2.5)*4.3,h=range(15,31)
      rock(x,0,-4,6,h,jade,.76,0,12)
      tree(x,h-.43,-4,range(4,7))
      if(falls&&i%2===1)waterfall(x,1,h-.37,4.6)
    })
  }
  if(kind==='bonsai'||kind==='blossom'){
    shoal(0,0,10,2.8,slate)
    each(6,i=>tree(6*sin(i*2.4),2.5,5*cos(i*2.4),range(6,13),kind==='blossom'))
    lamp(0,4,6,.93)
  }
  if(kind==='torii'){
    for(const s of sides){
      rod([s*15,0,0],[s*13.6,22,0],1.41,red,1.23,solid,12)
      rod([s*15,-1,0],[s*14.8,4,0],1.66,navy,1.66)
      block(s*13.6,21.2,0,4.9,.7,3.66,gold)
      lamp(11.4*s,14.6,.6,1.34)
      shoal(18*s,-2,7,1.87,slate)
    }
    block(0,17.72,0,38,1.53,1.55,red)
    block(0,20.8,0,44,1.5,2.44,red)
    block(0,19.43,.84,3.53,4.72,1.24,navy)
    block(0,19.4,1.61,2.72,3.83,.23,gold)
    surface(22,3,(u,v,j)=>[[47*u-23.5,21.5+2.16*(u*2-1)**4+(j===1||j===2?1.37:0),j<2?2.27:-2.27],navy])
  }
  if(kind==='pagoda'||kind==='canal'){
    shoal(0,0,15,2.7,slate)
    const tiered=kind==='pagoda'
    each(tiered?5:3,i=>{
      const x=tiered?0:(i-1)*8,z=tiered?0:Math.abs(i-1)*2,w=tiered?15-i*1.75:8,y=2.51+(tiered?i*5.2:0)
      block(x,y+2,z,w*.72,4.8,w*.64,tiered?red:cream)
      windows(x,y+2.11,z+w*.327,w*.64,1,4)
      for(const q of sides)pole(x+w*.32*q,z+w*.37,4.13,wood,.21,y)
      block(x,y+4.72,z,w*1.18,2.22,w,0x173648,solid,.53)
      for(const s of sides){
        rod([x,y+3.9,z+w*.49],[x+w*.6*s,y+4.68,z+w*.5],.245,gold,.12)
        lamp(x+w*.54*s,y+3.56,z+w*.49,.63)
      }
    })
    if(tiered){pole(0,0,6,gold,.28,28);dome(0,33,0,1.09,1.39,1.09,gold,lit)}
    else each(6,i=>lamp((i-2.5)*4,range(10,17),range(-6,3),1.33))
    tree(-9,2,4,8,true)
  }
  if(kind==='lamp'){
    shoal(0,0,6,2,slate)
    each(3,i=>{const h=5+i*2;pole(-3+i*3,0,h,red);lamp(-3+i*3,h,0,1.42)})
    each(5,i=>lamp(range(-6,5),range(12,23),range(-4,3),1.2))
  }
  if(kind==='junk'||kind==='fleet'||kind==='galleon'){
    junk(0,0,0,kind==='galleon'?1.54:1,kind==='galleon')
    if(kind==='fleet')for(const s of sides)junk(13*s,0,-10+.51*s,.79)
  }
  if(kind==='bamboo'){
    shoal(0,0,9,2,jade)
    each(29,i=>{
      const x=range(-6,6),z=range(-6,6),h=range(5,17)
      pole(x,z,h,0x80ae3c,.17)
      each(3,j=>dome(x+(j-1)*.9,h-j*.74,z,1.71,.65,.77,pick([0x468643,0x85b834,0xbae249]),twig,6))
    })
  }
  if(kind==='dragons'){
    for(const s of sides){
      shoal(21*s,0,9,3,jade)
      each(22,i=>{
        const u=i/21,x=s*(20+3.48*sin(u*9.2)-u*u*6),y=2+u*21,z=4*cos(u*9.2)
        dome(x,y,z,2.68,2.11,2.71,i%4?0x18a082:gold,glass,10)
        rod([x,y,z],[x+s*3.84,y+2.86,z],1.02,gold,0)
      })
      dome(s*12,24,-2,5.8,3.72,4.7,0x13856c)
      dome(s*9,23,1,4.3,1.7,3,0x4bd6b3)
      dome(s*11.2,25.25,2,1.25,1.39,.83,cream)
      dome(s*10.8,25.1,2.65,.56,.76,.48,navy)
      for(const q of sides)rod([s*(12+2*q),26,-2],[s*(15+3*q),32,-3],1.3,gold,0)
    }
    dome(0,24,-2,3.62,3.62,3.62,0xffd05c,lit,20)
  }

  if(kind==='mill'){
    shoal(0,0,13,2.3,stone)
    rod([0,1,0],[0,20,0],5.5,cream,3.8,brick,20)
    rod([0,20,0],[0,26,0],5.08,navy,.54,solid,18)
    block(0,4,5.26,2.41,4.4,.68,red)
    dome(0,16,5,1.28,1.28,1.8,gold)
    each(4,i=>{
      const spin=[8,0,16,0],a=PI*.5*i
      const arm=(t,r)=>[cos(a)*t-sin(a)*r,16+sin(a)*t+cos(a)*r,5.86]
      rod(arm(0,0),arm(13,0),.32,wood,.15,spin)
      surface(4,5,(u,v)=>[arm(3+10*v,u*(2.8-.96*v)),u>.8?red:cream,spin])
      each(7,j=>rod(arm(3+j*1.6,0),arm(3+j*1.6,2.9-.16*j),.078,wood,.078,spin))
    })
    villa(7,2,2,5,3.8,0x81cdee)
  }
  if(kind==='domes'){
    shoal(0,0,17,4,chalk)
    each(8,i=>{
      const x=(i%4-1.5)*6.31,z=5-10*(i>>2),y=3,h=range(3.6,6)+8*(i>>2)
      block(x,y+h*.5,z,6.13,h,7,0xfffbee)
      windows(x,y+h-1.68,z+3.52,6,1,3,0x0b61b4,glass)
      block(x,y+h+.18,z,6.44,.51,7.35,0xc9e8ff)
      dome(x,y+h+.39,z,3.05,3.44,3.05,0x0c83e3,glass,16)
    })
    pole(3,-5,10,cream,1.68,13);dome(3,23,-5,2.13,2.33,2.13,0x167be0)
    pole(3,-5,3,gold,.16,25)
    rod([2,27,-5],[4,27,-5],.13,gold)
    tree(-9,4,9,6,true)
  }
  if(kind==='pyramid'){
    shoal(0,0,25,2.2,sand)
    each(16,i=>block(0,3+i*1.97,0,36-i*2.19,2.13,36-i*2.19,i%2?0xfbc05a:0xffd789,brick,.96,.33))
    block(0,35,0,5,4,5,gold,lit,.01,.33)
    for(const s of sides){
      block(s*12,6,14,3.91,11,4.01,gold,brick,.77)
      block(s*12,13,14,3.51,3.71,3.51,0xf09125,lit,.02)
    }
  }
  if(kind==='oasis'){
    shoal(0,0,12,2.64,sand)
    dome(0,2.58,0,7,.43,5,0x14d0cc,glass)
    each(4,i=>palm(7*cos(i*1.57),2.33,5*sin(i*1.57),range(6,12),range(-3,3)))
  }
  if(kind==='obelisk'){
    shoal(0,0,9,3,sand)
    block(0,11,0,5,18,5,0xffb239,brick,.71)
    block(0,22,0,3.71,4,3.71,gold,lit,0)
    each(5,i=>block(0,5+i*2.68,2.47-i*.11,1.76,.51,.16,navy))
  }
  if(kind==='butte'||kind==='cactus'){
    shoal(0,0,12,2,sand)
    if(kind==='butte'){
      each(4,i=>{
        const x=6*cos(i*2.4),z=5*sin(i*2.4)
        each(6,j=>rock(x,1+j*3.44,z,5.9-j*.48,4.7,[0x9b4625,0xcd6531,0xf09145].slice(j%3,j%3+1),.84,.3,8))
      })
    }else each(8,i=>cactus(7*cos(i*2.43),1.63,6*sin(i*2.43),range(3.5,9)))
  }
  if(kind==='trestle'){
    for(const s of sides){
      rock(36*s,-1,0,15,16,sand,.71)
      for(const z of sides)for(const x of [13,22,31]){
        pole(x*s,2.34*z,16,wood,.53)
        for(let j=0;j<2;j++){
          rod([x*s,j*7,2.34*z],[(x+9)*s,j*7+7,2.34*z],.34,0x582b2c)
          rod([(x+9)*s,j*7,2.34*z],[x*s,j*7+7,2.34*z],.34,wood)
        }
      }
    }
    block(0,15.38,0,82,2.01,7,wood)
    for(const z of sides)rod([-41,16.74,z*2],[41,16.74,z*2],.22,iron)
    each(4,i=>{
      const x=14-i*9.23,moving=[19,0,0,0]
      block(x,19.54,0,8.6,3.74,4.41,i?0xe64b30:navy,moving)
      block(x,21.52,0,9,.48,4.85,0x4b3242,moving)
      each(3,j=>block(x+(j-1)*2.52,20.28,2.26,1.63,1.51,.32,gold,moving))
      for(const s of sides)dome(x+s*2.6,17.96,2.36,1.21,1.21,.32,iron,moving,9)
      if(i===0)pole(x+2,0,3.6,navy,1.04,21,moving)
    })
  }
  if(kind==='column'||kind==='forum'){
    const hall=kind==='forum',n=hall?7:3
    shoal(0,0,hall?18:8,2,chalk)
    block(0,2,0,n*4.4,2,10,cream,brick)
    for(const s of sides)each(n,i=>column((i-(n-1)*.5)*4.21,3,3.18*s,hall?13:range(4.5,11.5),1.05))
    if(hall){
      block(0,16.46,0,30,2.4,10,cream,brick)
      block(0,19,0,32,4,12,0xdf794c,solid,.03)
      block(0,16.71,0,30.5,.63,10.38,gold)
      each(5,i=>fir(13.5-i*6.6,1.3,-6.8,14))
    }
  }
  if(kind==='ziggurat'){
    shoal(0,0,21,3,jade)
    each(8,i=>block(0,3.65+i*2.61,0,33-i*3.36,2.71,30-i*3.06,i%2?0xb89761:0xc5bc76,brick,.91))
    each(28,i=>block(0,2.9+i*.69,16-i*.48,4.96,.76,1.54,0xe3c58e))
    block(0,25,0,9.5,6,7,0x947045,brick)
    block(0,24.6,3.63,3.21,5.21,.32,navy)
    block(0,28.63,0,11,1.83,9.12,gold,brick,.75)
    for(const s of sides)palm(13*s,2,8,14,s*2.7)
  }
  if(kind==='idol'){
    shoal(0,0,8,2,jade)
    block(0,7,0,8,12,6,0x51655d,brick,.89)
    block(0,14,0,10,3,7,0x698f51)
    for(const s of sides){
      block(2*s,9,3,.95,1.28,.63,gold,lit)
      block(2*s,10.57,3.24,4,1.02,1.16,0x344032)
    }
    block(0,6,3.53,1.51,4,2.5,0x768572)
    block(0,3,3.36,4,1,.38,navy)
  }
  if(kind==='fort'){
    shoal(0,0,13,3,stone)
    block(0,6,0,16,9,9,0xaa937e,brick)
    for(const s of sides){
      pole(7*s,1,14,0xbca78d,3.53,1,brick)
      each(8,i=>block(7*s+3*cos(i*PI/4),15,1+3*sin(i*PI/4),1.37,1.8,1.43,cream))
      rod([7*s,12,4],[7*s,12.8,7],.84,iron)
    }
    block(0,5,4.6,4.2,6,.23,wood)
    pole(0,0,8,navy,.13,10);flag(0,16,0,6,2,red)
  }
  if(kind==='skull'){
    shoal(0,0,18,5,slate)
    dome(0,15,-2,14,13.5,10.8,0xd7c49d,brick,24)
    for(const s of sides){
      dome(5*s,16,7.09,4.23,4.35,2.13,0x19132a)
      dome(5*s,15,9,1.23,1.28,.58,0xff572b,lit)
      rod([s*2,18,9],[s*10,21,6],1.52,0xdec99d,1.32)
    }
    dome(0,11.43,8.17,1.68,2.62,1.35,navy)
    each(7,i=>block((i-3)*2.06,6.37,6,1.83,5.5,3.23,0xffe1bc,brick,.86))
    each(4,i=>palm((i-1.5)*3.84,24,-3,range(5,10),range(-4,4)))
  }

  if(kind==='boiler'){
    shoal(0,0,16,2,slate)
    for(const s of sides){
      const x=7*s
      pole(x,0,24+s*5,0xb74a37,3.37,0,brick)
      each(5,i=>ring(x,4+i*(4+s),0,3.48,.43,iron,PI/2))
      each(6,i=>dome(x+.24*i*i,25+s*5+2*i,0,2.21+i*.45,2.8,2.58,0x966058,[7,i*.8+s,0,0],7))
    }
    block(0,8,0,18,12,11,iron,brick)
    ring(0,9,6.02,5.71,1.21,0xcf783b,0)
    dome(0,9,6,4.84,4.84,2.23,0xff5604,flow)
    each(10,i=>{
      const u=i*turn/10
      rod([0,9,8.4],[4.69*cos(u),9+4.69*sin(u),8.4],.22,iron,.32,[10,0,9,.42])
    })
  }
  if(kind==='crane'){
    block(0,.56,0,19,2.66,12,iron)
    for(const s of sides){
      pole(2.4*s,0,24,gold,.51)
      each(6,i=>rod([s*2.4,i*4,0],[-s*2.4,i*4+4,0],.22,0xe7802c))
      rod([0,24,0],[13*s,19,0],.14,navy)
    }
    block(0,18.93,0,29,1.42,2.24,gold)
    block(-6,18,0,5.42,4.75,4.26,red)
    windows(-6,19,2.21,4.41,1,2,0x50beee,glass)
    for(const s of sides)pole(10+s,0,10,navy,.084,9)
    block(10,8,0,7.4,3.83,4.31,aqua,brick)
  }
  if(kind==='depot'||kind==='cargo'){
    const ship=kind==='cargo',n=ship?6:3
    block(0,1,0,n*6.47,3.66,10,ship?navy:iron,solid,1.14)
    each(n,i=>each(ship?3:2,j=>{
      const x=(i-(n-1)*.5)*6.37,y=4.41+j*3.15
      block(x,y,0,6.21,3,7.59,pick([red,gold,0x2267c5,0x208b73]),brick)
      each(5,l=>block(x+(l-2)*1.15,y,3.84,.12,2.9,.14,iron))
    }))
    if(ship){
      block(-12,16,0,10,8,10,cream)
      windows(-12,16,5.08,10,2,4,0x1a90d7,glass)
      pole(-12,0,7,iron,.33,19);flag(-12,24,0,5,2,red)
    }
  }
  if(kind==='tower'||kind==='neon'){
    const night=kind==='neon'
    block(0,.42,0,night?29:13,2.78,12,iron)
    each(night?7:3,i=>{
      const x=(i-(night?3:1))*4.68,h=range(12,night?43:27),z=(i%2)*6-3,c=pick([0xff46a6,0x4affea,gold,0x68caff])
      block(x,h*.5,z,4.57,h,6,pick([0x183474,0x196b91,0x414685]),glass)
      windows(x,3,z+3.07,4,Math.floor((h-3)/2.35),2,c)
      block(x,h,z,4.74,.46,6.14,c,lit)
      block(x-2,h*.5,z+3.14,.16,h,.18,c,lit)
      pole(x,z,5,iron,.127,h)
      dome(x,h+5,z,.34,.34,.34,red,lit,5)
    })
  }
  if(kind==='ferris'){
    block(0,1,0,31,3,9,iron)
    for(const s of sides)rod([s*11,1,4],[0,18,1],1,cream)
    for(const z of sides)ring(0,18,z,14,.39,0xff6386,0,lit)
    dome(0,18,1,2.56,2.56,1.62,gold,lit)
    each(16,i=>{
      const a=turn*i/16,x=14*cos(a),y=18+14*sin(a),spin=[10,0,18,.34]
      rod([0,18,0],[x,y,0],.16,cream,.16,spin)
      const car=[20,x,y,.34]
      block(x,y-1,1,3.12,2.59,2.53,[red,aqua,gold,0x6cee69][i%4],car,.91)
      block(x,y-.59,2.37,2.49,1.06,.1,navy,car)
      dome(x,y+.32,1,1.82,.61,1.62,cream,car,8)
    })
  }
  if(kind==='kiosk'){
    block(0,.39,0,18,2.41,10,wood)
    each(3,i=>{
      const x=(i-1)*5.88
      block(x,3.14,0,5.27,4,4.84,[aqua,red,gold][i])
      block(x,4,2.47,4.37,2.23,.2,navy)
      surface(24,4,(u,v,j,l)=>[[x+3.74*(1-v)*cos(turn*u),5.23+4*v,3.74*(1-v)*sin(turn*u)],l%4<2?cream:red])
      pole(x,0,3,wood,.1,8);flag(x,10,0,2.6,.84,red)
    })
  }
  if(kind==='globe'||kind==='flotilla'){
    globe(0,20,0,8,red)
    if(kind==='flotilla')for(const s of sides)globe(12*s,20+7*s,-12,5.33,s>0?gold:aqua)
  }
  if(kind==='finish'){
    for(const s of sides){
      block(s*20,.4,0,12,2.67,10,iron)
      pole(18*s,0,24,cream,.74)
      for(let j=0;j<5;j++){
        pole(s*18,0,2.1,red,.8,3.77*j)
        pole(s*(16+j*2),0,8+j*1.5,navy,.12)
        flag(s*(16+j*2),6+j*1.5,0,4.47,2.51,j%2?gold:aqua)
      }
      dome(18*s,24,0,1.21,1.21,1.21,gold,lit)
    }
    each(24,i=>each(3,j=>block((i-11.5)*1.5,19.8+1.5*j+.0075*(i-11.5)**2,0,1.51,1.56,.37,(i+j)%2?cream:navy)))
    each(19,i=>{
      const x=(i-9)*1.75
      block(x,16.66+.009*x*x,0,1.62,2.27,.26,[red,gold,aqua][i%3],solid,.1)
    })
  }
}
