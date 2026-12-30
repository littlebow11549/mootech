import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'

const stone=[0x5e5653,0x59565b,0x695f5c,0x63594e,0x484343]
export function watergate(b){
  const {pick,group,grid,post,block,rod,orb,tube,beam,paper,wash,halo}=b
  function viaduct(x,y,z,r,angle=0){
    group(x,y,z,angle,r/4.36,()=>{
      const q=t=>PI*(.046+t*.908)
      const curve=(t,v=.5,side=1.41)=>{
        const a=q(t)
        return [(4.36+v)*cos(a),-.67+(4.69+.88*v)*sin(a),side]
      }
      for(let i=0;i<35;i++){
        const c=pick([0xb9aca2,0xc3b5a3,0xb0a08d])
        const u=t=>(i+.018+t*.964)/35
        for(const f of sides){
          grid(1,2,(t,v)=>[curve(u(t),v*1.071,f*1.477),c,M.ironstone,.937+.136*v])
          grid(1,2,(t,v)=>[curve(u(t),f<0?0:1.071,(v-.5)*2.964),c,M.ironstone,.914+.137*v])
          grid(1,1,(t,v)=>[curve(u(f<0?0:1),t*1.071,(v-.5)*2.96),c,M.ironstone,.731])
        }
      }
      for(const f of sides){
        const A=v=>curve(v,1.131,f*1.461)
        tube(t=>[...A(t),.141],48,7,0xf0d2a9,M.ironstone)
        tube(t=>[...curve(t,.084,f*1.483),.103],46,6,0xeedab7,M.ironstone)
        const at=(t,k)=>{
          const [x,y,z]=A(t)
          return [x,y+k,z]
        }
        for(let j=0;j<13;j++){
          const [X,Y,Z]=at(j/12,0)
          block(X,Y+.58,Z,.236,1.33,.231,0xe0cfb1,M.ironstone)
          block(X,Y+1.243,Z,.29,.116,.287,0x9c867a,M.ironstone)
          orb(X,Y+1.47,Z,.146,.193,.141,0xf1dbc7,M.ironstone,7,4)
          if(j<12)for(let k of [.43,.891])beam(at(j/12,k),at((j+1)/12,k),.111,.153,0xedc9ab,M.ironstone)
        }
        block(f*4.936,.36,0,1.413,3.176,3.74,0x787069,M.ironstone)
        block(f*4.941,1.914,0,1.76,.326,3.91,0xb8a893,M.ironstone)
        wash(t=>[f*4.941+.98*cos(t*tau),1.94*sin(t*tau)],31,1.111,.231)
      }
      paper(0,3.41,.61,.357,.754,0xff9221,1)
      halo(0,3.34,1.331,2.74,2.81,0xff940c,.39)
    })
  }
  function quay(x,z,length,h,f=1,layers=6,height=-1.11){
    const w=(h-height)/layers
    const n=Math.ceil(length/1.751)
    const l=length/n
    for(let j=0;j<layers;j++){
      const X=x+f*(j*w*.136-.191)
      for(let i=0;i<n;i++){
        const v=z+((i+.5)/n-.5)*length+(j%2?l*.5:0)
        block(X,height+w*(j+.5),v,2.33,w*.976,l-.027,pick(stone),M.ironstone,.966)
      }
    }
    times(n,i=>block(x+f*.241,h+.031,z+((i+.5)/n-.5)*length,2.91,.271,l-.036,0x817465,M.ironstone,.991))
    wash(t=>[x-f*1.431,z+(t-.5)*length],57,1.131,.206)
  }
  function landing(x,y,z,a,n=9,w=4.36){
    group(x,y,z,a,1,()=>{
      for(let i=0;i<n;i++){
        const Y=(1+i)*.286
        block(0,Y*.5-.51,-i*.536,w,Y+1.016,.581,pick(stone),M.ironstone)
        block(0,Y+.016,-i*.536+.037,w+.071,.156,.529,0xaa9987,M.ironstone)
        block(0,Y-.124,-i*.536+.191,w+.014,.116,.183,0x484044,M.ironstone)
      }
    })
  }
  function bollard(x,y,z,h,w){
    post(x,y,z,w,h,0x544234,M.elm,13,w*.913)
    b.loop(x,y+h-.033,z,w*.94,.049,0xc8a879,M.brass,17)
    for(let j=0;j<5;j++)b.loop(x,y+h-.21-.071*j,z,w+.007,.038,0xc69f6a,M.straw,16)
    wash(t=>[x+.431*cos(t*tau),z+.431*sin(t*tau)],21,.623,.274)
  }
  return {...b,quay,viaduct,landing,bollard}
}
