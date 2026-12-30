import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr30'

// The root and both lobes are continuous lofts. Each wing has a cambered
// underside and a ridged leading edge with individual barnacle clusters.
export function humpback(b){
  const {range,pick,random,grid,group,tube,orb,lathe,rod,block,add,face,froth,wash}=b
  const dark=0x101d38
  const shaft=[[-8.41,16.67,-42.4,6.31,7.71],[-4.43,18.78,-42.31,5.83,6.41],
    [.15,21.31,-42.21,4.39,4.56],[2.17,22.06,-42.1,4.28,5.137],
    [5.57,23.91,-42.17,3.21,4.71],[7.17,24.39,-42.36,2.41,3.31],
    [9.18,25.04,-42.41,2.23,2.88],[11.39,25.43,-42.69,1.99,2.42],
    [12.9,25.91,-43.17,1.84,1.99],[14.41,26.11,-43.71,1.67,.93],
    [15.21,26.33,-44.21,.67,.719],[15.531,26.41,-44.39,.011,.013]]
  grid(56,66,(u,v)=>{
    const j=min(shaft.length-2,Math.floor(v*(shaft.length-1)))
    const t=v*(shaft.length-1)-j
    const [y,x,z,w,d]=shaft[j].map((a,i)=>{
      const c=shaft[j+1][i]
      const p=.5*(c-shaft[max(0,j-1)][i]),q=.5*(shaft[min(shaft.length-1,j+2)][i]-a)
      return (2*t**3-3*t*t+1)*a+(t**3-2*t*t+t)*p+(-2*t**3+3*t*t)*c+(t**3-t*t)*q
    })
    const a=u*tau,r=1+.044*sin(3*a+.017*y)+.018*sin(9*a-.14*y)+.009*cos(a*15+.07*y)
    return [[x+w*cos(a)*r,y,z+d*sin(a)*r],dark,M.skin,1,u,v,.041]
  },true)
  for(const side of sides){
    const fore=side<0?
      [[26.11,15.38,-44.31],[21.71,19.78,-43.17],[14.11,16.23,-43.47],[9.36,18.61,-42.13]]:
      [[26.17,15.43,-44.34],[31.33,20.84,-44.73],[39.61,19.57,-43.31],[44.37,22.91,-42.61]]
    const aft=side<0?
      [[24.71,7.64,-41.29],[23.14,11.19,-40.61],[8.14,11.26,-41.36],[9.36,18.61,-42.13]]:
      [[25.34,7.74,-41.27],[27.17,11.81,-40.61],[45.87,13.31,-41.07],[44.37,22.91,-42.61]]
    function chord(u,v){
      const p=lerp(ease(...aft,u),ease(...fore,u),v)
      const chips=.243*sin(49*u)+.118*cos(116*u+1.03)+.055*cos(223*u)
      p[1]+=chips*v**4*smooth(0,.14,u)
      p[2]+=.66*sin(4.07*u)*sin(PI*v)+.21*cos(7.3*u)*v
      p[0]+=.611*side*cos(5.31*u-.21)*sin(PI*v)
      return p
    }
    grid(37,114,(c,u)=>{
      const a=c*tau,v=.5+.5*cos(a)
      const thick=1.11*(1-u)**.81
      const p=chord(u,v)
      const s=sin(a)
      p[2]+=s*thick*(.918+.21*v+.021*sin(12.7*u)+.016*cos(67*u))
      const edge=smooth(.014,.24,u)*(1-smooth(.861,.973,u))
      return [p,dark,M.skin,1,u,v,edge*smooth(-.41,.33,s)]
    },true)
    // Ridges on the wet upper leading edge. Draught is preserved at the
    // root so the flukes read as a single animal from the incoming bend.
    for(let j=0;j<28;j++){
      const u=range(.09,.995),K=j%3===0?6:3
      const [X,Y,Z]=chord(u,.993)
      for(let l=0;l<K;l++){
        const x=X+range(-.291,.239),y=Y+range(-.164,.043),z=Z+range(-.04,.241)
        const w=range(.046,.24),r=range(.66,1.21)*w
        lathe(x,y,z,[[r,0],[.93*r,.54*w],[.66*r,1.07*w],[.41*r,1.17*w],[.28*r,.47*w],[0,.41*w]],pick([0xb69d77,0xd79f6c,0xddc58a]),M.barnacle,7)
      }
    }
    // Drape the film along the trailing lip, split it into filaments, then
    // release beads along each stream. Vertex motion uses the same tail
    // pivot a few tenths of a second earlier at the bottom of each strand.
    for(let j=0;j<65;j++){
      const u=.117+.861*(j+range(.17,.86))/65,p=chord(u,.04)
      const H=p[1]+.36,len=min(1,.11+.93*random())
      const speed=range(1.03,6.61),r=range(.013,.053)
      const flow=(v,dx,dz)=>[p[0]+dx+.18*v*side+.049*sin(31*v+j),
        p[1]-H*v,p[2]+dz+.11+1.33*v]
      grid(4,19,(a,v)=>{
        const h=v*len,w=r*(1-.76*v)*(.74+.33*cos(v*23+speed))
        return [flow(h,w*sin(a*tau),w*cos(a*tau)),0xdaedff,M.runoff,1,h,H,speed]
      },true)
      for(let k=0;k<14;k++){
        const h=range(.073,1),w=range(.018,.104)
        const [x,y,z]=flow(h,range(-.19,.136),range(-.121,.17))
        const q=add(x-w,y,z,0xebfbff,M.runoff,1,h,H,speed)
        for(const pos of [[x+w,y,z],[x,y+w*1.87,z-w],[x,y-w*1.61,z+w]])add(...pos,0xf9ffff,M.runoff,1,h,H,speed)
        face(q,q+1,q+2);face(q,q+2,q+3);face(q,q+3,q+1)
      }
    }
  }
  const plume=(t,r=1)=>[20.21+10.41*r*cos(t*tau),-42.07+6.41*r*sin(t*tau)]
  for(let i=0;i<5;i++){
    const s=.61+i*.279
    wash(t=>plume(t,s),113,2.87,.96-i*.159)
  }
  for(let i=0;i<24;i++){
    const [x,z]=plume(i/24,range(.54,1.26))
    froth(x,.013,z,range(1.3,3.6),range(1.84,4.21),2.76,208)
  }
}
