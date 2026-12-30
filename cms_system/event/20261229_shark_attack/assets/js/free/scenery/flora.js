import {M,PI,tau,sin,cos,sqrt,hypot,min,max,pow,abs,mix,scale,lerp,color,times,sides} from './mesh.js?v=sr29'

export function foliage(b){
  const {range,pick,grid,face,add,rod,orb,tube,block,post}=b
  const rose=[0xa30640,0xce0860,0xfe1577,0xff5099,0xee1277,0xee1a93,0xfe3f80]
  const garden=[0x246122,0x497816,0x5f9027,0x779f26,0x97ae13,0x93ae19]
  // A clump of entire leaves, with a creased centreline and an arched tip.
  function blades(x,y,z,r,h,n,palette=garden){
    times(n,i=>{
      const a=i*2.399+z,t=range(.37,1.2),height=h*(1.6-.69*t),w=range(.051,.132)*r
      const c=pick(palette),dx=r*t*cos(a),dz=r*t*sin(a)
      grid(2,3,(u,v)=>{
        const side=(u*2-1)*sin(PI*v)**.65*w
        return [[x+dx*v-sin(a)*side,y+height*(v-.46*v*v)+.21*h*sin(v*PI)-.71*abs(side),z+dz*v+cos(a)*side],c,M.leaf,.49+.61*v]
      })
    })
  }
  function sprayFlower(x,y,z,w,c,seed){
    // Folded, pointed bracts. Veining and sun-facing tips are in the shader.
    const core=add(x,y,z,c,M.flower,.65)
    let start
    for(let i=0;i<6;i++){
      const a=i*PI/3+seed,L=w*(i%2?.58:1)
      const j=add(x+cos(a)*L,y+sin(a)*L,z+w*(i%2?.23:.73),c,M.flower,i%2?.9:1.27)
      if(!i)start=j
      else face(core,j-1,j)
    }
    face(core,start+5,start)
  }
  function blooms(x,y,z,r,colors=rose,n=13){
    times(n,i=>{
      const a=i*2.39,f=r*sqrt((i+.17)/n)
      sprayFlower(x+cos(a)*f,y+sin(a)*f,z+sqrt(max(0,r*r-f*f))*.59,r*range(.169,.351),pick(colors),a)
    })
  }
  function crown(x,y,z,w,h,d,palette=garden,buds=33){
    const c=pick(palette),seed=range(-4,4)
    grid(11,6,(u,v)=>{
      const a=u*tau,q=sin(PI*v)**.62*(.936+.117*cos(3*a+seed+v*4.31)+.084*cos(a*7-v*9))
      return [[x+w*q*cos(a),y+h*(v*2-1)+.16*h*cos(a*3)*q,z+d*q*sin(a)],
        color(scale(c,.68),c,v),M.leaf,.68+.46*v]
    },true)
    // Tufts extend past the shaded heart of the crown.
    times(buds,j=>{
      const a=j*2.39996323,v=(j+.31)/buds,rad=sqrt(max(.01,1-(v*1.73-.73)**2))
      const X=x+rad*w*cos(a)*.97,Y=y+(1.71*v-.73)*h,Z=z+rad*d*sin(a)
      const s=range(.064,.18)*min(w,d)
      const hue=scale(pick(palette),.69+v*.59)
      const a0=add(X,Y,Z,hue,M.leaf,.79)
      for(let k=0;k<7;k++){
        const angle=k*PI/3+a,r=k%2?s*.58:s*1.41
        const p=add(X+r*cos(angle),Y+r*(.43+.63*sin(angle)),Z+s*(.51*sin(angle)+.59),hue,M.leaf,k%2?1.05:1.27)
        if(k)face(a0,p-1,p)
      }
    })
  }
  function tree(x,y,z,h,palette=garden,n=5){
    const C=0x583622,dir=x*1.4+z
    tube(t=>[x+h*.116*sin(t*2.41),y+h*t*.78,z+h*.077*t,h*(.081-.066*t)],6,7,C,M.wood)
    times(n,i=>{
      const a=i*2.398+dir,s=h*range(.23,.36)
      const X=x+s*cos(a),Y=y+h*(.71+range(-.12,.19)),Z=z+s*sin(a)
      const X0=x+h*.103,Y0=y+.43*h
      rod([X0,Y0,z],[X,Y,Z],h*.046,C,M.wood,5,.014*h)
      crown(X,Y,Z,h*range(.21,.34),h*range(.118,.183),.26*h,palette,17)
    })
  }
  function cascadeGarden(x,y,z,width,height,colors=rose,n=14){
    times(n,i=>{
      const t=(i+.21)/n,X=x+width*(t-.5),Y=y+.17*cos(t*23),Z=z+range(-.33,.31)
      const r=width*range(.085,.18)
      const len=height*range(.19,1)*(.69+.36*sin(t*23+z))
      const stem=u=>[X+.146*sin(u*8+X),Y-len*u,Z+.47*u*u,.056*(1-u)+.014]
      tube(stem,7,4,0x466516,M.leaf)
      times(6,j=>{
        const [A,B,C]=stem(j/5),s=r*(1.01-j*.141)
        orb(A,B,C,s,s*.82,s*.91,pick(garden),M.leaf,5,3)
        if(colors&&(i+j)%4!==0)blooms(A,B,C+s*.81,s*1.05,colors,10)
      })
    })
  }
  function flowerPot(x,y,z,s=1,c=0xc96f32){
    b.lathe(x,y,z,[[.28*s,0],[.49*s,.61*s],[.53*s,.65*s],[.53*s,.77*s],[.43*s,.77*s]],c,M.ceramic,11)
    orb(x,y+.73*s,z,.56*s,.28*s,.56*s,pick(garden),M.leaf,7,4)
    blooms(x,y+.98*s,z+.22*s,.57*s,rose,17)
  }
  function palm(x,y,z,h,lean,az=0,amount=16,barbs=16){
    const c=0xa47845,twist=h*.066*cos(2.39*z)
    const trunk=t=>[x+lean*t+twist*sin(t*PI),y+h*t,z+az*t*t,h*(.021-.006*t)*(1+.064*sin(79*t))]
    tube(trunk,23,9,c,M.wood)
    const [X,Y,Z]=trunk(1)
    times(8,j=>{
      const a=j*2.398
      rod([X,Y-.076*h,Z],[X+.053*h*cos(a),Y+.016*h*sin(a*2.3),Z+.052*h*sin(a)],h*.026,0x875329,M.wood,5,.015*h)
      if(j%2===0)orb(X+h*.041*cos(a),Y-.041*h,Z+h*.041*sin(a),.017*h,.025*h,.017*h,0xbe8625,M.leaf,5,3)
    })
    times(amount,j=>{
      const a=j*2.398+z,hue=pick([0x38651c,0x629116,0x386417,0x728d14,0x739507,0x67891a])
      const grad=j/amount,S=h*range(.43,.61),shift=.53-grad*.68
      const leanX=range(.043,.25)
      const frond=t=>[X+S*t*(cos(a)+leanX),Y+S*(shift*t+.32*sin(t*PI)-.31*t*t),Z+S*t*sin(a),(.0097*(1-t)+.0016)*S]
      tube(frond,10,3,scale(hue,1.54),M.leaf)
      // Each leaflet has its own tip, droop and light-facing surface.
      for(const side of sides)times(barbs,k=>{
        const t=(k+.5)/barbs,bend=range(.86,1.18),w=S*.148*pow(sin(PI*t),.63)*bend
        const dx=-sin(a)*side+w*.062,dz=cos(a)*side
        const [A,B,C]=frond(t),[U,V,W]=frond(min(1,t+1/barbs*1.17))
        const tint=scale(hue,(1.07-.28*grad)*range(.81,1.19))
        const q=add(A,B,C,tint,M.palm,.78,t,j,S)
        add(U,V,W,tint,M.palm,1.16,t,j,S)
        add(A+w*(.52*dx+.21*cos(a)),B-w*.25,C+w*(.52*dz+.21*sin(a)),tint,M.palm,1,t+.1,j,S)
        add(U+w*(.82*dx+.53*cos(a)),V-w*range(.69,1.19),W+w*(.82*dz+.53*sin(a)),tint,M.palm,.82,t+.16,j,S)
        face(q,q+1,q+2);face(q+2,q+1,q+3)
      })
    })
  }
  return {...b,palm,crown,cascadeGarden,blades,tree,blooms,sprayFlower,rose,garden,flowerPot}
}
