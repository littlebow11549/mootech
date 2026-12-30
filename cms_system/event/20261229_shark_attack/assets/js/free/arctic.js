// Outlet of the glacier. The blue intrados, overhanging shelves, snow crust,
// broken seracs and icicles are separate volumes with different materials.
const {PI,sin,cos,abs,pow,max,min,exp,sqrt}=Math,tau=PI*2
const frost=0xeafaff,blue=[0x1882b8,0x28b8e1,0x4aa4df,0x3abce5,0x077db2]
export function glacier(b,shelf){
  const {surface,crag,grotto,line,carve,spray,shag,range,times,pick,sides,ice,snow}=b
  const trace=grotto(1.7,8.44,0,20.4,17.95,7.3,9.63,blue,ice,-2.78)
  const thickness=(x,v)=>.63*sin(.64*x+.133*v)+.36*sin(2.15*x-4*v)+.16*cos(3.14*x)
  // Snow cornice weighted down on the left side, exposing a folded blue edge.
  const crest=x=>23.8+6.7*exp(-((x+12)**2)/326)+1.4*cos(x*.062)+thickness(x,0)
  surface(89,14,(u,v,j)=>{
    const x=(u-.5)*70,dx=1.43*cos(x*.38)
    const top=crest(x)+2.13*sin(v*PI)+thickness(x,v)
    const side=2.95+2.13*sin(x*.32)+.62*cos(x*1.47)
    const drift=2.11*sin(x*.71)+.84*sin(2.47*x+v*1.6)
    const y=top-(.36+v)*side-(v>.86?2.31:0)+drift*.52
    return [[x+dx*.38,y,-11+20.9*sin(v*1.7)+dx*.57],
      j<11?frost:j<13?0xa9e9ff:0x45a6d5,j<11?snow:ice]
  })
  // Refrozen edges break into short teeth and long, thin blue icicles.
  times(109,j=>{
    const u=.049+(j+.4)/122
    const [x,y,z,r,d]=trace(u)
    const offset=range(.32,.83),ax=-cos(u*PI)*r*offset
    const X=x-ax,Y=y-.72*r*sin(u*PI)
    const len=range(.44,2.57)*(.7+.41*sin(j*2.4))+(j%8===0?2.8:0)
    line([X,Y+.9,z+3.3],[X+.16*cos(j),Y-len,z+3.46],
      range(.081,.35),pick([0x96d9ff,0x78e7ff,0xb9edff,0x3faad8]),ice,.029,6)
    if(j%3===0)shag(x,y+r*.62-1.37,z+d*.69,1.26+sin(u*8)*.54,1.91+sin(41*u),2.74,frost,snow,6)
  })
  for(const s of sides){
    for(let j=0;j<11;j++){
      const X=s*(23+range(.68,19)),Z=range(-22,5.33),H=range(16,36)-s*3
      crag(X,-2,Z,range(4,8),H,7.36,blue,ice,range(.28,.92),s*range(1.25,7.7),9)
      shag(X+s*3,H-.84,Z,4.51,1.88,5.41,frost,snow,9)
      carve(t=>[X+sin(t*6.18)+s*t*3,H*(.83-.78*t),Z+4+.24*cos(t*5),.16+.76*t],9,0x136da4,ice,5,.18)
    }
    for(let j=0;j<4;j++){
      shelf(s*(21+j*5.17),1.48+j*2.54,8+j*2.11,5.64+j*1.57)
    }
    spray(s*18,.27,10.71,7.67,3.2,66)
  }
}

// Both flukes share a tapering caudal peduncle. Their tip, leading edge,
// underside and notch have separate sampled profiles, rather than ellipsoids.
export function sounding(b){
  const {surface,carve,spray,range,sides,wash,dome,line,bead,pick,times,foam,stone}=b
  const navy=0x12233f,water=[12,0,0,0],skin=[41,0,0,0],ivory=[42,0,0,0]
  const mottled=[0xc4ceca,0xd6d5c2,0x78929a,0xf8ecca]
  const shape=(u,side)=>{
    const lower=9.1+10.3*u**1.42-1.23*sin(u*PI)+.24*sin(26*u)+.081*sin(106*u)
    const upper=13.18+8.32*u**.63+1.58*sin(PI*u)+1.47*sin(u*6.9)*sin(u*PI)
    return [side*(.05+17.1*u),lower+side*1.17*u,upper+side*1.17*u,2.14*u*u+sin(u*PI)*1.66]
  }
  carve(t=>[-4.61*(1-t)**1.8,-1.7+14.65*t,1.79*sin(PI*t*.72),2.33+2.24*(1-t)**1.9+1.12*t**5,1.89+1.11*(1-t)],29,navy,skin,21,.038)
  // A pale crest runs up the tail stock. The two surfaces meet in a notch.
  surface(15,19,(u,v)=>{
    const a=1.33+(u-.5)*1.17,r=2.37+2.31*(1-v)**1.9+1.04*v**5
    return [[-4.61*(1-v)**1.8+r*cos(a),-1.7+14.65*v,1.79*sin(PI*v*.72)+(1.94+1.13*(1-v))*sin(a)],0x8999a7,ivory]
  })
  for(const s of sides){
    const point=(u,v,f)=>{
      const [x,lo,hi,z]=shape(u,s)
      const bulge=(1.95-.93*u+.54*cos(PI*u))*pow(max(0,sin(PI*v)),.66)
      return [x+s*v*(1.66*sin(u*PI)+.56*u),
        lo+(hi-lo)*v+.063*cos(38*u+3*v),1.36+z+f*bulge*(1-.44*u)+.31*sin(3*u+v)]
    }
    for(const f of sides)surface(65,19,(u,v)=>[point(u,v,f),navy,skin,.61+.52*v])
    // Irregular ventral pigmentation with a scalloped dark margin.
    surface(68,11,(u,v)=>{
      const lower=.061+.093*abs(sin(32*u))+.032*cos(86*u)
      const upper=.74+.09*sin(u*51)+.054*sin(98*u)-.13*abs(u-.45)
      const p=point(.058+u*.88,lower+(upper-lower)*v,1)
      p[2]+=.045+.084*sin(PI*v)
      return [p,0xe2e5cf,ivory,.64+.45*v]
    })
    times(102,j=>{
      const u=range(.063,.991),v=j%3===0?range(.71,.99):range(.013,.29)
      const [x,y,z]=point(u,v,1),r=range(.031,.189)
      dome(x,y,z+.07,r,r*range(.7,2.14),r*.86,pick(j%3===0?mottled:[navy,0x6e7a7d,0x334052]),skin,4)
      if(j%7===0){
        bead(x+.17,y+.04,z+.076,.16,0xb59a71,stone,5)
        bead(x+.13,y+.17,z+.12,.12,0xffefc1,stone,5)
      }
    })
    times(62,j=>{
      const u=(j+.33)/63,[x,y,z]=point(u,.011,1),len=range(.61,7.2)*(.61+.46*sin(8*u+1.4))
      line([x,y+.31,z+.11],[x-.44*s,y-len,z+.22],range(.016,.077),0xd6ffff,water,.011,3)
      bead(x-.44*s,y-len-.18,z+.26,.077,0xeaffff,foam,4)
    })
    spray(-3+s*3.4,.21,4.31,5.36,6.89,81)
  }
  wash(-3,.64,9.4,6.21,.27,1.28)
  wash(-4,-.81,12.45,8.12,1.51,.68)
}
