import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'

// Local density volumes in the space of a vent or chimney. The same field
// contains the optical depth towards the sun and the heat source below.
export function vaporData(b){
  const {range}=b,clouds=[]
  function vent(x,y,z,width,height,depth,drift,mode='ash',amount=47){
    const ash=mode==='ash',small=mode==='plume'
    const nx=ash?112:56,ny=ash?86:58,nz=ash?62:39,slice=nx*ny
    const values=new Float32Array(slice*nz)
    const power=ash?1.04:.81
    const ball=(x,y,z,r,h,d,levels)=>{
      const i0=max(0,Math.floor(x-r)),i1=min(nx-1,Math.ceil(x+r))
      const j0=max(0,Math.floor(y-h)),j1=min(ny-1,Math.ceil(y+h))
      const w0=max(0,Math.floor(z-d)),w1=min(nz-1,Math.ceil(z+d))
      for(let w=w0;w<=w1;w++)for(let j=j0;j<=j1;j++){
        const front=1-((w-z)/d)**2-((j-y)/h)**2
        if(front<=0)continue
        for(let i=i0,k=i0+j*nx+w*slice;i<=i1;i++,k++){
          const f=front-((i-x)/r)**2
          if(f>0)values[k]=max(values[k],f)
        }
      }
      if(levels===0)return
      times(7,k=>{
        const a=k*2.37+range(-.27,.27),v=range(-1,1),w=sqrt(1-v*v)
        const q=range(.27,.63)
        ball(x+.81*r*cos(a)*w,y+.847*h*v,z+.88*d*sin(a)*w,r*q,h*q,d*q,levels-1)
      })
    }
    const spread=width+abs(drift)
    const radius=width/spread
    const center=t=>(width*.5+(drift<0?-drift:0)+drift*t**1.54)/spread
    for(let i=0;i<amount;i++){
      const t=i/amount,a=range(0,tau)
      const R=small?.098+.19*t:(.134+.142*sin(3.08*t)+.134*t)
      const w=range(.43,.83)*R*(1-.52*smooth(.72,.99,t))
      const u=center(t)+(R*.487*cos(a)+.06*sin(7.41*t))*radius
      const v=.071+.83*t
      const q=.5+range(.11,.21)*sin(a)
      ball(nx*u,ny*v,nz*q,w*nx*radius,w*ny*1.07,w*nz,ash?3:2)
    }
    const pixels=new Uint8Array(4*values.length)
    const gas=new Float32Array(values.length)
    for(let k=0;k<values.length;k++){
      const i=k%nx,j=(k/nx|0)%ny,l=k/slice|0
      const feather=min(smooth(0,6,i),smooth(0,6,nx-1-i),smooth(0,5,j),smooth(0,12,ny-1-j),
        smooth(0,4,l),smooth(0,4,nz-1-l))
      gas[k]=min(1,values[k]*1.71)*feather*power
    }
    // Radiation from below and from one side of the plume. Step from the
    // light-facing boundary and reuse transmittance at adjacent voxels.
    for(let z=0;z<nz;z++)for(let y=ny-1;y>=0;y--)for(let x=0;x<nx;x++){
      const i=x+y*nx+z*slice,j=i+nx
      const s=x<=1||y===ny-1||z<1?1:
        (.32*values[j-1]+.45*values[j-2]+.23*values[j-1-slice])
      values[i]=.024+.976*s*exp(-.262*gas[i])
      pixels[i*4]=gas[i]*255
      pixels[i*4+1]=s*255
    }
    for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=nx-1;x>=0;x--){
      const i=x+y*nx+z*slice,j=i-nx
      const s=y===0||x===nx-1||z===0?1:.52*values[j]+.24*values[j+1]+.24*values[j-slice]
      values[i]=.007+.993*s*exp(-.19*gas[i])
      pixels[4*i+2]=s*255
      pixels[4*i+3]=255
    }
    clouds.push({x:x+drift*.5,y:y+height*.47,z,width:spread,height,depth,nx,ny,nz,pixels,mode,seed:range(0,6.28)})
  }
  return {clouds,vent}
}
