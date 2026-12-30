// Sunshine Island. Survey in metres: the main pier runs 91 m, the beacon
// stands on a terraced headland, and a 39 m void passes through the spur.
import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,scale,times,sides} from './mesh.js?v=sr36'

export function sunlightCove(b){
  const {range,pick,grid,block,post,orb,rod,loop,tube,beam,lathe,quad,cliff,seaArch,boulder,
    reefs,rimStone,wharf,parasol,boathouse,pennants,hawser,rail,window,villa,loggia,lighthouse,
    palm,blades,crown,cascadeGarden,tree,flowerPot,blooms,rose,garden,rock,lime,
    gull,wash,waterfall,froth}=b
  const clay=[0xb87745,0xe6a656,0xc98142,0xf5c075],cream=0xfff0d5
  const path=t=>[-35+21.94*t**1.83+1.29*cos(t*12),9.6+5.71*sin(PI*t)**.47-15*smooth(.69,1,t),6-112*t]
  cliff(path,76,26,1,.26,clay,M.sand,1.16)
  cliff(t=>[-54+32*t,11.2-1.5*t,-47.91+1.98*sin(t*8)],32,18,-.014,1,clay,M.sand,.92)
  rimStone(t=>{const [x,y,z]=path(t);return [x+.44,y-1.14,z]},34,1.41,2.77,2.42,clay,M.sand)
  // Seating for the tower, with rim stones, curved supports and a balustrade.
  const X=-24.55,Z=-68,R=10.41,H=19.11
  grid(64,24,(u,v,j,k)=>{
    const a=u*tau,r=R+5.12*(1-v)**2+.56*sin(17*a-v*3)+.28*cos(37*a)+.67*cos(33*v+.53*sin(a*6))
    return [[X+r*cos(a),v*(H+1)-1.48+.43*cos(4*a),Z+r*sin(a)],clay[j%3],M.sand,.74+.28*v]
  },true)
  lathe(X,H-.59,Z,[[R-.49,0],[R+.26,.28],[R+.43,.89],[R+.28,1.13],[0,1.13]],cream,M.stucco,68)
  const Y=H+.54
  lighthouse(X,Y,Z,16.34,4.5)
  for(const h of [.18,1.72])loop(X,Y+h,Z,R,.134,cream,M.stucco,84)
  times(67,i=>{
    const a=i*tau/67,x=X+R*cos(a),z=Z+R*sin(a)
    if(i%6)lathe(x,Y,z,[[.17,.21],[.12,.61],[.2,.96],[.084,1.41],[.14,1.71]],cream,M.stucco,6)
    else{
      block(x,Y+.89,z,.54,1.78,.56,cream,M.stucco)
      block(x,Y+1.84,z,.8,.24,.78,cream,M.stucco)
      if(i<33)flowerPot(x,Y+1.98,z,1.14)
    }
  })
  // Houses on offset contours. The gallery is visible between the flower banks.
  villa(-35.56,16.81,-43,9.72,5.52,8.5,0xffad4d,2)
  villa(-45.14,18.15,-48.9,11.8,6.18,8.4,0xee972f,3,true)
  villa(-28.14,18.31,-52.71,8.67,4.49,7.2,0xeaa530,2)
  loggia(-29.54,8.74,-27.76,16.41,3.45,4)
  loggia(-28.69,14.12,-44.91,10.08,2.87,3)
  villa(-37.31,15.21,-34.76,6.57,5.71,6.84,0xffab41,2)
  block(-32.91,12.73,-39.13,14.94,10.29,12.16,0xc57d32,M.stucco)
  block(-32.13,5.71,-30.44,20.18,5.46,7.16,0xe6a369,M.sand)
  rail(-26.41,19.37,-47.54,13.34,19,1.43)
  for(const [x,y,z,w,h] of [[-33,15.24,-25.86,5.57,6.37],[-25,17.5,-38,5.82,5.74],[-23.86,18.91,-55.09,7.42,5.25],[-20.14,19.21,-56.57,6.37,8.93],[-14.32,19.62,-65,4.11,6.51],[-25.11,10.58,-28.01,3.65,5.61]])
    cascadeGarden(x,y,z,w,h,rose,10)
  cascadeGarden(-32.41,16.36,-25.11,7.81,7.96,rose,17)
  cascadeGarden(-19.73,13.67,-27.2,5.4,5.66,rose,14)
  cascadeGarden(-20.54,10.74,-35.86,8.65,4.95,false,10)
  cascadeGarden(-18.31,19.42,-54.41,6.98,7.13,rose,16)
  cascadeGarden(-14.32,19,-63.84,3.9,8.27,false,12)
  cascadeGarden(-17.32,10.73,-52.38,7.69,4.21,rose,13)
  for(let i=0;i<10;i++){
    const X=-19.81+i*.84,Y=8.54+.63*sin(i*1.1),Z=-54.76-i
    boulder(X,Y-2.1,Z,1.8,2.87,3.67,clay,M.sand,7)
    blades(X,Y+.11,Z,1.87,2.11,10)
  }
  palm(-22.58,7.22,-9.41,7.83,2.29,.16,14,36)
  palm(-33.81,18.1,-43.12,8.79,2.51,0,13,23)
  palm(-38.79,17.39,-52.13,11.93,2.34,1.16,13,19)
  palm(-28.93,19.3,-61.2,6.37,-1.75,.55,13,17)
  palm(-22.92,8.44,-36.7,6.94,1.42,0,11,13)
  palm(-14.7,3.39,-82.61,7.49,.89,0,11,13)
  times(22,i=>{
    const u=.26+i/34,[x,y,z]=path(u)
    const yy=y+range(-1.9,.73)
    crown(x+.74,yy,z,1.73,1.12,2.31,garden,12)
    if(i%3===0)blades(x+.88,yy-.53,z+1.48,1.89,2.39,14)
  })
  times(27,j=>{
    const X=-13.41-3.42*cos(j*.813),Z=-54-j*1.34,h=range(1.68,6.4)
    boulder(X,-.71,Z,2.46,h,3.43,clay,M.sand,9,-.98)
    if(j%3===0)crown(X,h-.79,Z,1.77,1.11,1.06,garden,14)
  })
  // Closest wharf: overlapping roofs step back in perspective.
  wharf([-17.46,-4.83],[-16.71,-89.7],11.31,1.97,18)
  boathouse(-22.43,2.04,-19.56,1.014,0x1881a0,1.27)
  boathouse(-20.74,2.02,-33.37,.768,0xf4b916,1.03)
  boathouse(-20.51,2.02,-51.91,.681,0x187a9d,.62)
  pennants([-23.28,7.71,-8.48],[-22.55,7.24,-21.94],13,.61)
  parasol(-19.71,1.97,-9.06,1.96)
  parasol(-18.36,2.03,-38.85,2.78)
  parasol(-17.91,2.03,-55.41,3.06)
  for(const z of [-23.46,-47.71,-69.48]){
    const x=-17.82
    post(x,1.92,z,.107,4.7,0x463326,M.metal,7)
    tube(t=>[x+t*1.27,6.19+.53*sin(t*PI)-.29*t,z,.074],7,6,0x423327,M.metal)
    lathe(x+1.21,5.03,z,[[.22,0],[.278,.58],[.37,.68],[.05,.87]],0xe98923,M.light,7)
    post(x+1.21,5.54,z,.37,.14,0x352620,M.metal)
  }
  const strand=t=>[-15.49+.74*t,-1.31-91*t]
  reefs(t=>{const [x,z]=strand(t);return [x-2.31,-.16,z]},.93,61,clay,M.sand,.76)
  wash(strand,149,4.84,.32)
  wash(t=>[-14.86+.43*t,-2.54-96*t],145,2.73,.14)
  boulder(-17.28,-1.31,-3.58,1.83,2.02,3.11,clay,M.sand)
  froth(-15.31,.1,-4.82,.97,1.32,.83,331)
  for(let j=0;j<17;j++)froth(-15.66+.63*j/17,.1,-4.99-j*4.56,1.18,range(.48,1.32),1.57,111)
  // The arch is deeper and cooler in colour than the ochre headland.
  const top=x=>28.51+.317*(x-19)+1.28*sin(x*.23)+.42*cos(.75*x)
  seaArch(53.82,10.49,-138,18.91,19.37,20.6,top,lime,M.rock)
  cliff(t=>[74+44*t,top(74+44*t)-48*smooth(.2,.98,t),-118+24*t],40,24,0,1,lime,M.rock,1.91)
  const archGreens=[0x3c6c1d,0x85a730,0x488533,0x7ead22,0x698f18]
  for(let j=0;j<36;j++){
    const x=22.82+j*2.21,z=-116.34+range(-2.14,1.14)+max(0,x-74)*.41,h=top(x)-48*smooth(.2,.98,(x-74)/44)
    const s=range(2.41,5.68)
    if(j%4===0)tree(x,h-1.36,z-2.97,range(4.8,9.11),archGreens,4)
    crown(x,h-.53,z,s,s*.74,s,archGreens,26)
    if(j%2===0)cascadeGarden(x,h-1.12,z+2.1,4.61,12.3,false,6)
    if(j%11===2)blooms(x,h-1.34,z+3.01,1.38,[0xf53b1d,0xe80f18],11)
  }
  for(const [X,Z] of [[24.7,-119],[75.62,-114]]){
    times(22,j=>{
      const h=range(2.33,9.99)
      boulder(X+range(-7.4,6.97),-1.51,Z+range(-6.12,8.41),range(3.4,7.21),h,5.27,lime,M.rock,8,1.23)
    })
    wash(t=>[X-14+27*t,Z+9.91+2.27*sin(t*PI)],40,6.41,.38)
  }
  for(const [X,Y,Z] of [[36.61,13.54,-113.4],[22.92,12.94,-111.6],[73.6,12.1,-111]]){
    boulder(X,-1.5,Z,4.21,Y+1.5,4.53,lime,M.rock,11,2.38)
    crown(X,Y+.13,Z,3.7,1.64,3.3,archGreens,21)
    cascadeGarden(X,Y,Z+2.76,5.2,7.14,false,5)
  }
  wash(t=>[13+31*t,-106+5*t],71,6.14,.52)
  waterfall(33.34,top(33.34)-.32,-116.41,6.31,16.8,-4.74,8.81,1)
  waterfall(28.61,top(33.34)-16.97,-107.48,6.02,top(33.34)-17.05,-6.98,8.47)
  waterfall(76.31,top(76.31)-.69,-113.96,10.63,top(76.31)-.83,-17.7,14.67)
  // Rough tidal shelves break up the legs of the sea arch.
  for(const [X,Z,H,W] of [[33,-104,9.3,4],[19,-112,15,4.8],[69.4,-130,13,4.1],[76.4,-109,14,4.3]]){
    times(10,i=>{
      const x=X+range(-3,2.4),z=Z+range(-3.44,.9),top=range(.23,1.1)*H
      boulder(x,-1.91,z,W*.77,top+2,3.7,lime,M.rock,7,2.13)
      if(i%3===1)crown(x+1.91,top,z,1.68,.88,1.33,garden,16)
    })
    wash(t=>[X+W*(t*2-1),Z+4.13+1.1*sin(t*PI)],23,4.83,.41)
  }
  // Right yacht club on a smaller, pale, braced promenade.
  cliff(t=>[53.9+10.6*t,4.9+11.88*t,-69+47*t],36,13,-.89,.61,lime,M.rock,1.16)
  wharf([37.33,-48.1],[35.74,-28.16],12,2.92,7,[0x796647,0xc69961],true)
  villa(47.41,2.98,-38,10.17,5.81,8.32,0xef942c,3)
  villa(47.91,7.53,-41.8,8.75,5.42,9.3,0xffcc7e,2)
  villa(51.92,4.12,-54.19,11.73,5.35,8.79,0xffb365,3,true)
  villa(57.8,6.97,-58.4,9.11,5.36,8.79,0xffdc99,3,true)
  for(const [x,y,z] of [[42.1,5.57,-37.74],[42.1,5.57,-40.27],[43.42,10.4,-40.28],[46.03,6.44,-55.04],[46.03,6.44,-51.93]]){
    block(x,y,z,.26,2.57,1.48,0x185077,M.window)
    for(let j=0;j<3;j++)block(x-.16,y+j*.82-.81,z,.151,.093,1.58,cream,M.paint)
    for(const s of sides){
      block(x-.12,y,z+s*.81,.22,2.68,.11,cream,M.paint)
      block(x-.1,y,z+s*1.06,.17,2.61,.42,0x1367ad,M.wood)
    }
    block(x-.18,y-1.36,z,.62,.144,1.93,cream,M.stucco)
  }
  cascadeGarden(47.21,6.43,-48.76,5.43,1.87,rose,9)
  cascadeGarden(42.76,8.36,-37.03,3.44,2.66,rose,7)
  palm(43.68,8.47,-39.1,6.92,.61,.64,13,15)
  palm(52.79,5.26,-60.87,7.43,-1.03,0,13,14)
  palm(54.61,10.17,-57.9,10.2,1.7,.14,11,13)
  parasol(36.31,2.97,-33.61,2.92)
  parasol(38.73,2.96,-45.12,2.99)

  reefs(t=>[39+4*cos(t*PI),.24,-24-31*t],4,39,rock,M.rock,1.02)
  reefs(t=>[31.8+4.17*sin(t*3.14),-.26,-21-9*t],4.51,27,clay,M.rock,1.12)
  froth(32.27,.11,-30.3,4.92,1.46,2.31,246)
  wash(t=>[32.66+.43*t,-24-31*t],66,7.25,.47)
  froth(38,.28,-32.18,6.51,1.7,4.6,229)
  // Return the escarpments into planted slopes as the camera draws away.
  cliff(t=>[-32-41*t,11*(1-t)+.6*cos(t*13),6-6*t],36,13,.21,1,clay,M.sand,.92)
  cliff(t=>[-66+32*t,10.5+6*sin(t*PI),-27.6-4*t],32,16,-.11,1,clay,M.sand,1.26)
  cliff(t=>[-68+38*t,13.1+6*sin(t*PI),-37-2*t],32,17,0,1,clay,M.sand,.93)
  cliff(t=>[55+57*t,13.98*sin(t*PI)**.51+2.86,-30+12*sin(t*4)],37,18,-.11,1,lime,M.rock,1.39)
  cliff(t=>[60+47*t,22*sin(t*PI)**.62,-62+4*sin(t*7)],35,22,0,1,lime,M.rock,1.94)
  for(const side of sides){
    times(46,i=>{
      const u=i/46,s=range(2.6,7.94)
      const x=side*(side<0?36+35*u:56+52*u)
      const z=side<0?4-22*(i%3)+range(-6.1,1.34):-26-15*(i%3)+range(-3.17,6.1)
      const H=(side<0?11:14)*(1.1-u)+s
      boulder(x,-2.48,z,1.22*s,H,s*1.68,side<0?clay:lime,side<0?M.sand:M.rock,8,2.17*side)
      if(i%3!==1)crown(x+side*1.73,H-2.12,z,s*.87,s*.66,s,garden,16)
      if(i%7===3)palm(x,H-3.81,z,9.27,2.15*side,.48,9,9)
    })
  }
  for(let j=0;j<23;j++){
    const x=16+j*.64,z=-119+range(1.54,4.86)
    const h=top(x)-3.7-17.91*(1-smooth(16,25,x))
    boulder(x,-2.37,z,range(1.5,3.26),h,2.11,lime,M.rock,7,3.94)
    if(j<11||j>=21)crown(x+3.16,h-2.31,z,2.16,1.54,1.87,archGreens,21)
  }
  wash(t=>[-29-44*t,9-7*t],60,7.8,.38)
  wash(t=>[37+47*t,-17+sin(t*PI)*4],59,8.4,.42)
  for(const Z of [-46,-54.91,-57,-63,-69]){
    const x=48.61+range(1,5.64),y=range(6.3,10.5)
    tree(x,y-2.11,Z,range(5.27,8.78),garden,4)
  }
  for(let i=0;i<15;i++){
    const x=39+2.93*i+2*cos(i)
    tree(x,top(x)-2.09,-119,range(4.9,8.17),archGreens,4)
  }
  gull(8.33,61,-111,2.6,-2.81,.27)
  for(let j=0;j<10;j++){
    const a=PI*(.03+j/10),x=X+10.65*cos(a),z=Z+10.63*sin(a)
    cascadeGarden(x,19.34,z+.47,3.14,5.15,j%3?false:rose,6)
  }
  for(const [x,y,z,h,l] of [[-27.2,17.8,-49,6,-.53],[-27.93,18.6,-53.7,6.9,-1.33],[-18,10.6,-46.2,5.73,-.92],[-48,16,-47,10,.91],[48.83,9.7,-54.6,7.76,-1.87],[50.16,9.7,-49.2,7.12,.91]])
    palm(x,y,z,h,l,.57,10,15)
  // Lower two forested terraces towards the water.
  for(let i=0;i<28;i++){
    const a=i/28,x=16.31+4.2*a,z=-117+sin(11*a)*1.71
    const h=6.38+22.13*a,w=1.42+cos(i*4)*.41
    boulder(x-1.91,h-4.12,z,w,4.27,3.64,lime,M.rock,7,2.69)
    if(i%3===0)crown(x+.81,h-.89,z+1.97,w*1.27,1.18,1.71,garden,14)
  }
  for(let i=0;i<22;i++){
    const r=range(1.28,3.78),x=47.31+i*1.36,z=-66+i*1.42
    boulder(x,-1.7,z,1.28*r,5.68+r+min(5,.62*i),r*1.1,lime,M.rock,9,2)
    crown(x+1.73,3.46+r+min(5,.62*i),z,r,r*.83,r*1.27,garden,23)
  }
  wash(t=>[-15.8+7.81*t,-72-21*t],43,3.46,.38)
  gull(-9.54,52.83,-109,1.51,2.3,-.18)
  gull(19.87,53.4,-114,1.58,-1.17,.13)
}
