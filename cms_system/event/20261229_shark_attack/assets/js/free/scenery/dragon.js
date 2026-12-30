import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

import {halls} from './eaves.js?v=sr36'
import {niwaki} from './niwaki.js?v=sr36'
import {lanterns} from './lanterns.js?v=sr36'
import {karsts} from './karst.js?v=sr36'
import {escarpment} from './glacial.js?v=sr36'
import {riverwood} from './riverwood.js?v=sr36'
import {lightworks} from './lightworks.js?v=sr36'
import {gardenCourt} from './garden.js?v=sr36'
import {relics} from './reliquary.js?v=sr36'
import {guardian} from './serpent.js?v=sr36'

export function pearlCave(raw){
  const b=relics(gardenCourt(lightworks(riverwood(karsts(lanterns(niwaki(halls(escarpment(raw)))))))))
  const {range,pick,post,rod,block,group,beam,lathe,loop,orb,grid,tube,stalk,rockery,toro,steps,pad,spur,needle,riverArch,roof,tile,
    wash,waterfall,froth,halo,paper,cone}=b
  const wyvern=guardian(b)
  wyvern(-11.476,16.931,-18.476,1.014)
  wyvern(15.777,16.931,-19.331,.984,true)
  beam([-11.373,29.461,-23.431],[13.31,29.461,-23.431],.631,3.17,0x513828,M.elm)
  // Channels through the jaws feed curving fountains. The arc recedes
  // in depth, so the falling sheets land inside their own splash rings.
  function fountain(x,y,z,f){
    const at=v=>[x+f*(4.9*v-1.336*v*v),y-.781*v-(y-.838)*v*v,z+.771*v]
    for(let i=0;i<12;i++){
      const size=i?range(.036,.147):.471
      const a=i*2.47,loose=i*.11
      grid(i?4:13,29,(t,v)=>{
        const [X,Y,Z]=at(v),r=(.31+v*v*.733)*loose
        const R=size*(1.17-.24*v+.12*sin(PI*5.7*v+a))
        const F=t*tau
        const gx=r*cos(a)+R*cos(F),gz=r*sin(a)+R*sin(F)
        return [[X+gx*v,Y+gx*(1.-v),Z+gz],0xe4feff,i?M.rapids:M.falls,1,gx+i,v,.67]
      },true)
    }
    const [X,Y,Z]=at(1)
    for(let i=0;i<3;i++){
      wash(t=>[X+(1.131+i*.43)*cos(t*tau),Z+(1.331+i*.461)*sin(t*tau)],36,1.216,.36-i*.073)
      froth(X,.041,Z,3.13-i*.431,1.481+.27*i,2.881,159)
    }
    for(let j=0;j<13;j++){
      const x=X+range(-1.311,1.311),z=Z+range(-1.11,1.11)
      grid(5,4,(u,v)=>[[x+(u-.5)*3.1,.621+(v-.391)*1.311,z],0xceeeff,M.mist,1,u,v,j*.481])
    }
  }
  fountain(-8.507,16.363,-17.731,1)
  fountain(12.861,16.31,-18.473,-1)
  b.pearl(.913,18.356,-22.577,1.051)
  for(const row of [[-3.427,17.423,-24.211,1.041],[-1.911,14.791,-23.616,.731],
    [4.231,14.971,-22.341,.834],[5.754,17.713,-24.317,1.031]])b.bell(...row)
  const cave=[0x475451,0x354241,0x384247,0x52534b,0x5e5752]
  // The cave is an asymmetric bored tunnel. The bridge across the rear
  // portal is joined to a broken roof with a real gap above the medallion.
  const cap=(u,v)=>{
    const a=.023+u*(PI-.046)
    const x=cos(a),y=sin(a)
    const k=.73*sin(14.37*a+v*1.647)+.47*cos(31*a-v*5.1)+.42*sin(a*73.61-v*16.33)
    const h=30.61+4.71*v+4.23*sin(PI*v)+1.761*x+k
    const w=29.771-10.671*v+6.11*x*x*(1-v)+k
    return [1.231+x*w,-1.413+y*h,-23.617-46.43*v+k*1.49]
  }
  const N=131,H=39,edges=new Float32Array(132*40),base=b.report().vertices
  const hole=(x,z)=>((x-6.13)/8.17)**2+((z+34.11)/6.21)**2+.094*sin(x*3+z)
  for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){
    const u=i/N,v=j/H,[x,y,z]=cap(u,v)
    const r=hole(x,z)
    const k=b.add(x,y,z,0x363c31,M.sunwell,.53+.31*v+.17*sin(u*51+v*17),u,v,r)
    // Workshop vertex IDs are global. This patch only stores its own ring.
    const point=k-base
    edges[point]=r
    if(i&&j&&r+edges[point-1]+edges[point-1-N]+edges[point-2-N]>4.){
      b.face(k-2-N,k-1-N,k);b.face(k-2-N,k,k-1)
    }
  }
  // The outer crown hides the edge of the cutaway when the camera has
  // passed the dragons. A scalloped face ties the roof to the flank walls.
  for(const edge of [0,1])grid(N,9,(u,v)=>{
    const [x,y,z]=cap(u,edge)
    const a=sin(PI*u)
    const swell=1+v*(.141+.073*sin(25.71*u))
    return [[x*swell,y+v*(6.711+3.816*a+1.931*sin(19.73*u)+.791*cos(u*61)),z+sin(v*PI)*1.831+(edge?-4:4)*v],
      0x3a4c37,M.sunwell,.9+.1*sin(44*u),u,v,0]
  })
  for(let j=0;j<101;j++){
    const [x,y,z]=cap(range(.247,.791),range(.004,.99))
    if(hole(x,z)<1.477)continue
    const k=range(.29,1.161)
    const l=range(1.096,6.71)*(j%3===0?1.17:.77)
    const mat=j%11===1?M.celadon:M.sunwell
    const c=mat===M.celadon?0x2c9586:pick(cave)
    tube(t=>[x+sin(t*2.64+j)*.147,y+3.131-t*(l+3.11),z+.391*t,
      .029+k*(1.001-t)**.67*(1+.143*cos(15.71*t))],7,6,c,mat,true)
  }
  for(const f of sides){
    for(let i=0;i<8;i++){
      const X=f*(34.916-i*1.11),z=-19.93-6.316*i
      spur(X,-1.716,z,range(5.07,7.611),range(25.14,35.131),6.417,.411,.22,0,-f*1.37,13,cave,M.sunwell)
    }
    for(let i=0;i<13;i++){
      const t=i/12,z=3.71-t*30.61
      const x=f*(16.831+.931*sin(t*9.476)+t*2.971)
      const r=range(1.461,3.131),h=range(1.11,3.76)+t*3.71
      rockery(x,z,h,r,r*1.11,-1.737,i%2,cave)
      if(i%3===2)pad(x,h,z,r*.71,r*.37,r*.71,'pine',0)
    }
    wash(t=>[f*(10.713+t*1.661+.91*sin(11.23*t)),4.21-27.31*t],83,1.69,.297)
  }
  for(const [x,z,r,h,d] of [[-10.83,-7.311,2.31,1.171,2.14],[-12.31,-11.71,2.431,2.31,2.31],
    [-17.11,-12.91,3.71,4.91,3.41],[-22.31,-13.37,4.11,7.71,4.31],
    [-20.91,-19.14,4.71,8.71,5.61],[-14.11,-22.671,4.91,6.91,4.071],
    [13.47,-15.37,2.71,4.27,3.171],[15.11,-16.616,3.47,5.13,4.136],
    [17.81,-9.91,4.61,5.431,4.417],[20.11,-17.31,5.81,7.73,6.17],
    [16.31,-28.216,5.116,10.961,5.81],[12.21,-8.11,2.914,3.33,3.417]]){
    rockery(x,z,h,r,d,-1.137,1,cave)
  }
  // Cliff shrine behind the left bank, covered path and warm stone lamps.
  group(-21.381,8.31,-16.661,.973,.94,()=>{
    block(.0,-.417,0,11.883,.91,7.317,0x686a5e,M.footing)
    block(.0,1.723,-1.411,9.31,4.386,3.33,0x582c1d,M.lacquer)
    for(let j=0;j<5;j++){
      const X=-4.51+2.23*j
      post(X,.061,2.171,.184,4.197,0xbc3621,M.lacquer,10)
      post(X,.041,2.171,.21,.514,0x625842,M.footing,9)
      if(j<4)block(X+1.113,2.173,.27,1.731,2.47,.116,0xa04a17,M.plaster)
      for(let h of [1.59,2.59])block(X+1.113,h,.41,1.73,.083,.17,0x2c201a,M.elm)
      paper(X,3.431,2.836,.231,.631,0xff9c36,0)
    }
    roof(0,4.131,-.131,12.131,8.611,3.41,1,.467,0x1e4c49)
    b.rails([-5.916,.031,3.441],[5.916,.031,3.441],9,1.16,0xd5c496)
  })
  steps(-10.83,-.261,1.061,1.011,9,3.831,.317,.577)
  steps(14.031,3.689,-12.09,-.893,11,3.41,.37,.596)
  for(const [x,y,z,s] of [[-11.431,1.041,-2.531,.84],[-15.981,7.841,-13.11,.64],[16.631,4.46,-12.73,.71],
    [20.73,7.211,-18.71,1.53],[11.671,2.981,-8.871,.61]])toro(x,y,z,s)
  for(let j=0;j<3;j++)stalk(-14.73+j*.533,.121,2.116+j*.761,range(10.441,12.19),3.281+j*.273,-1.93,.783,1)
  waterfall(10.716,2.549,-5.391,2.473,2.561,-.27,1.73)
  // Three different depth ranges on the illuminated side of the tunnel.
  for(const f of sides)for(let i=0;i<7;i++){
    const t=i/6
    const x=f*(17.031+t*19.431)+range(-2,2)
    needle(x,-94.33-17.91*i,range(16.61,29.311)+t*27.131,range(4.81,7.131),range(6.31,10.31),f*1.31,0)
  }
  for(const f of sides){
    for(let i=0;i<13;i++){
      const t=i/12,az=f*1.17+t*.71
      const X=f*(23.714+7.91*t)+range(-2.21,1.731)
      const Y=22.71+6.231*cos(7.91*t)+range(-2.71,1.87)
      const Z=-20.71-28.11*t
      spur(X,-1.731,Z,3.671,Y,4.316,az,.19,0,-f*.61,10,cave,M.sunwell)
      pad(X,Y,Z,2.717,2.11,2.13,'pine',0)
    }
    for(let i=0;i<8;i++){
      const X=(11.73+1.371*sin(2.47*i))*f
      const Z=-3.731-1.716*i
      const Y=1.31+1.661*sin(i*.713)**2
      rockery(X,Z,Y,.874,.913,-1.41,0,cave)
      b.blades(X,Y-.061,Z,1.04,.913,27,[0x5d8c29,0x5b7f21,0x36511d])
    }
  }
  for(let i=0;i<9;i++){
    const x=-19.11+4.711*i
    if(abs(x)<11)continue
    needle(x,-76.31-13.71*sin(i),range(10.67,18.391),3.431,4.431,1.33,0)
  }
  // A wooded crown breaks the outline of the rock when leaving the grotto.
  for(let i=0;i<27;i++){
    const u=(i+.5)/27
    const [x,y,z]=cap(u,0)
    const a=sin(PI*u)
    const h=y+6.53+3.81*a+1.931*sin(19.73*u)+.791*cos(61*u)
    const X=x*(1.14+.073*sin(25.711*u))
    pad(X,h-.41,z+3.841,range(1.47,2.641),1.63,1.971,'pine',0)
  }
  for(const f of sides)for(let i=0;i<8;i++){
    const t=i/7
    const x=f*(23.71+4.41*t+range(-1.31,1.717)),z=-18.61-3.171*i
    rockery(x,z,11.713+14.31*t,4.617,4.471,-1.33,0,cave)
    pad(x,11.71+14.31*t,z+2.311,2.311,1.41,2.071,'pine',0)
    if(i%2===1)pad(x*.953,8.511+13.91*t,z+3.31,2.731,1.019,1.51,'pine',0)
  }
  for(const f of sides){
    needle(f*12.371-2.37,-125.611,17.363,4.91,5.11,f*1.071,0)
    needle(f*17.331-4.93,-187.611,22.413,6.37,4.41,f*.741,0)
    for(let i=0;i<5;i++)rockery(f*(11.617+i*.831),-36.71-5.811*i,3.936+i*1.671,2.49,4.311,-1.117,0,cave)
  }
  for(let i=0;i<7;i++){
    const x=2.316+i*.77
    cone([x,29.63,-30.416],[x-4.11,7.99,-20.67],.11+range(0,.47),range(.471,1.771),0xedffbd,.243+i*.027)
  }
  halo(4.311,23.41,-27.87,9.71,8.81,0xffeb9b,.691)
}
