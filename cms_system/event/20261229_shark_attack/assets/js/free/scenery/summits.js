import {centreAt} from '../course.mjs?v=sr36'
import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

// Radiating spurs share a summit and narrow as they climb. Cross ridges
// accumulate drift snow on the lee side of the peak. The channel remains
// open through the lower valley, including the 20 -> 01 return bend.
export function massif(b){
  const {grid,range,random,pick}=b
  function peak(x,z,r,d,h,shear=0,twist=.17,ice=.51,detail=1){
    const axis=x<0?-1:1
    const rows=Math.ceil(29*detail),n=Math.ceil(66*detail),seed=range(0,6.21)
    const fracture=Array.from({length:n},()=>range(-.17,.19))
    grid(n,rows,(u,v,i,j)=>{
      const a=tau*u
      const crest=.5+.5*cos(7*a+1.84*v+seed)
      const spur=.5+.5*cos(17.6*a-.49*cos(7.3*v)+1.41*v)
      const ledge=.5+.5*cos(31.3*a+2.71*v+seed)
      const blade=fracture[i]+.34*crest**3+.176*spur**4+.053*ledge
      const az=a+twist*(1-v)**2+.043*sin(v*11+seed)
      const w=(1-v)**.921*(.89+.66*blade+range(-.044,.046))
      const q=shear*v+1.36*sin(v*11.1+seed)
      const X=x+r*cos(az)*w+q,Z=z+d*sin(az)*w+2.61*sin(7.44*v+seed)
      const track=centreAt(Z)
      const span=(X-track)*axis-8.61
      const half=8.61+.5*(span+sqrt(span*span+121.))
      const Y=h*clamp(v+(.043*sin(a*19.13+v*16.41)+range(-.019,.017))*(1-v)**.67)*smooth(-3.,30.,span)-2.13
      const fleck=.117*cos(a*54-v*1.41)+.047*random()
      const drift=clamp(.71+(v-ice)*1.117-blade*.981+fleck)
      const crag=color(0x244568,0x839bc2,clamp(v-.06*blade))
      return [[track+axis*half,Y,Z],crag,M.alps,.79+.27*v,u,v,drift]
    },true)
  }
  function teeth(s,offset=0,base=3,steps=21){
    for(let i=0;i<steps;i++){
      const t=i/(steps-1),z=-84.61-118*t,x=s*(44+17.61*sin(8.1*t+offset)+37.61*t)
      const h=base+9+11.3*sin(7.01*t+offset)+33*t+range(-1.81,6.71)
      peak(x,z,range(11.81,28.33),range(9.47,23.73),h,s*range(-1.2,6.4),.24,.993,.51)
    }
  }
  // Valley glaciers fracture into narrow runs as the grade increases.
  function glacier(path,w){
    grid(45,91,(u,v)=>{
      const [X,Y,Z]=path(v),f=2*u-1.
      const t=.5+.5*sin(u*113.74+v*2.92)
      const cleft=.5+.5*cos(71.4*v+u*1.28+.961*sin(u*23.14+v*2.81))
      const height=Y+f*f*4.74+.73*sin(21.41*v)+1.67*cleft**9+.97*t+range(-.21,.19)
      const dye=color(0x3a7bb4,0xbed5e1,clamp(t*.87+.51*cleft))
      return [[X+w*f*(.97+.14*sin(11.13*v)),height,Z+1.76*cleft],dye,M.alps,1,u,v,.63+.23*cleft]
    })
  }
  return {...b,peak,teeth,glacier}
}

export function backwall(b,knots,front=-159,thickness=123,ripples=1){
  const {grid}=b
  // Terraces in the lee, wind-carved aretes on the exposed crest. The
  // valley carved to sea level follows the circular course axis in depth.
  const ridge=X=>{
    let H=1
    for(const [x,h,l,r] of knots){
      const t=(X-x)/(X>x?r:l)
      H=max(H,h*(1-abs(t)**.86))
    }
    return H
  }
  grid(281,39,(u,v)=>{
    const X=(u-.5)*347.
    // A crest is cut in horizontal plan. Fold the upper gullies round the
    // crest axis before interpolating towards the fans below it.
    const phase=.37*X+.19*sin(.41*X)
    const facet=.51+.16*cos(.676*X)+.17*sin(.266*X)+.17*sin(1.04*X)
    const fold=.59*cos(.171*X)+.31*cos(.337*X+.137)+.11*sin(X*.761)
    const crest=.638+.084*cos(.097*X)+.046*sin(.246*X)
    const h0=ridge(X)
    const r=v<crest?v/crest:(1-v)/(1-crest)
    const rise=max(0,r)**1.141
    const high=.791*h0+5.4*fold+1.41*ripples*sin(phase*4.81)
    const funnel=sin(PI*rise)
    const driftX=-12.71*cos(X*.089)*funnel+1.36*fold*sin(14.4*v)
    const x=X+driftX
    const z=front-thickness*(.803*v+.018*fold)-6.61*cos(X*.074)
      +funnel*(7.11*fold+4.11*facet)+.86*sin(X*.39+28.41*v)
    const side=x-centreAt(z)
    const y=(high+7.41*cos(v*15.46+X*.016)*funnel+3.11*fold)*rise
    // The low foothills part at the channel. They never pinch the ridgeline.
    const margin=smooth(7.41,31.47,abs(side))
    const bank=smooth(5.41,34.7,y)*.56+.44*margin
    const outerHeight=y*bank+(.41+1.3*facet)*funnel-(1.-bank)*2.74
    // A U-shaped glacial trough tapers continuously from the seabed to the cirques.
    const cut=max(0,abs(side)-6.81)
    const Y=min(outerHeight,-2.81+cut*(1.37+1.36*facet+.39*fold))
    const snow=clamp(.36+.29*rise+.21*facet-.24*fold+.036*cos(X*.54+v*12.6))
    return [[x,Y,z],0x345c96,M.alps,.74+.29*rise,u,v,snow]
  })
}

// A foothill is a solid ridge. Individual tree trunks and needle clusters
// break up its silhouette, while a patchy forest material covers the flanks.
export function treeLine(b,s,from,to,height,seed=0,cold=true,n=78){
  const {grid,range,random,pick}=b
  const greens=cold?[0x254565,0x22455b,0x294453,0x285266]:[0x1b4737,0x184c45,0x245557,0x254858]
  function ridge(t,g=0){
    const z=mix(from[1],to[1],t)+g*.29
    const x=mix(from[0],to[0],t)+s*(g+3.1*sin(t*4.7+seed)*sin(PI*t))
    const h=height*(.06+.94*t**.77)+1.13*cos(21.87*t+seed)+.76*sin(51.27*t)
    return [x,h,z]
  }
  // Ring back over the far side to avoid open edges on entry.
  grid(68,14,(u,v)=>{
    const f=2*v-1,r=1-abs(f)**1.51
    const [x,h,z]=ridge(u,f*(4.11+6.11*u))
    const H=(h+3.11+.41*sin(22.62*u+seed+v*7))*r-2.78
    return [[x,H,z],pick(greens),M.timberline,.81+range(-.13,.2)+.13*v,u,v,.41]
  })
  for(let i=0;i<n;i++){
    const t=i/n,[x,y,z]=ridge(t,range(-1.81,1.51)),h=range(1.36,4.13)+.14*height*t
    const c=pick(greens),w=h*range(.094,.183)
    const levels=[[.23,.14],[1,.19],[.51,.367],[.883,.349],[.33,.616],[.624,.561],[.034,1.03]]
    grid(5,levels.length-1,(u,v,i,j)=>{
      const [r,H]=levels[j],d=w*r*range(.79,1.21)
      return [[x+d*cos(tau*u),y-.631+H*h,z+d*sin(tau*u)],c,M.timberline,.63+v*.46,u,v,.9]
    },true)
  }
}
