import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'


const leaves=[0x616f20,0x788e25,0x3a611b,0x448331,0x726f19,0x597e24]
export function riverwood(b){
  const {grid,tube,rod,group,pick,range,pad,needle,spur,orb,blades,wash}=b
  function stalk(x,y,z,H,lean,depth,s=1,fine=1){
    const base=pick([0x5f751f,0x7b9025,0x68862c])
    const N=Math.ceil(.827*H)
    const node=t=>[x+lean*t*(1.44-.44*t),y+H*t,z+depth*t-.481*s*sin(t*PI)]
    for(let j=0;j<N;j++){
      const A=node(j/N),B=node((j+1)/N),r=s*(.197-.094*j/N)
      rod(A,B,r,base,M.bamboo,9,r*.931)
      rod(lerp(A,B,.87),lerp(A,B,.991),r*1.12,0x9c9d3a,M.bamboo,9,r*1.07)
      if(fine)rod(lerp(A,B,.889),lerp(A,B,.931),r*1.136,0x46491f,M.bamboo,8,r*1.134)
      if(j/N<.49||j%2&&j!==N-1)continue
      const sign=(j%4===0)?1:-1,theta=range(-.73,.73)
      const W=s*range(1.64,2.87),drop=range(-.57,.571)
      const twig=t=>[B[0]+sign*cos(theta)*W*t,B[1]+s*(.73*4*t*(1-t)+drop*t),B[2]+sin(theta)*W*t]
      tube(t=>[...twig(t),s*(.049-.041*t)],11,4,base,M.bamboo)
      for(let q=1;q<11;q++){
        const D=twig(q/10),L=range(.63,1.73)*s
        const az=theta+range(.37,1.87)*(q%2===0?-1:1)
        const R=range(.13,.27),v=range(.47,.89),c=pick(leaves)
        grid(fine?8:4,2,(t,g)=>{
          const extent=R*L*(g-.5)*sin(PI*t)**.71
          return [[D[0]+L*t*cos(az)*sign+extent*sin(az),D[1]+L*(.53*sin(PI*t)-t*v)-abs(extent)*.373,D[2]+L*t*sin(az)-extent*cos(az)],
            c,M.palm,.811+.29*t-.191*g,t,theta,s]
        })
      }
    }
  }
  function riverArch(x,y,z,w,h,d,az=0,deep=false){
    group(x,y,z,az,1,()=>{
      // Two masonry-free piers grow into a pierced limestone saddle.
      const path=(u,a)=>{
        const t=(u-.5)*PI
        const R=1+.19*sin(3*a+6.739*t)+.14*cos(7*a-3.73*t)+.12*sin(11*a+9.81*t)
        const envelope=1.11-.36*cos(t)+.14*sin(5*t+1.81)
        const span=cos(a)*R*envelope
        return [(w*.53+d*.64*span)*sin(t),-1.13+(h+d*.89*span)*cos(t)+.107*h*cos(2.81*t),d*R*envelope*sin(a)+.16*d*cos(t*4)]
      }
      const c=deep?0x365050:0x52646a
      grid(41,48,(u,v)=>[path(v,u*tau),c,M.karst,.59+.43*cos(PI*(v-.5))+.211*cos(u*tau),u,.547+.23*cos(u*tau),v],true)
      for(let j=0;j<25;j++){
        const t=range(.131,.87),a=range(-1.047,1.411)
        const [X,Y,Z]=path(t,a)
        const r=range(.133,.431)*d
        pad(X,Y,Z,r,r*range(.527,.945),r*.944,'pine',0)
      }
      for(const f of sides)wash(t=>[w*f*.531+1.164*d*cos(t*tau),1.13*d*sin(t*tau)],31,1.74,.19)
    })
  }
  return {...b,stalk,riverArch}
}
