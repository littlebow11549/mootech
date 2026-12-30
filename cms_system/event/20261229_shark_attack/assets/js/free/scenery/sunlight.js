// Two local depth fields: sky occlusion (vertical) and sunlight. Rasterized
// from the same triangles as the visible models. The field moves with the
// harbour, so it never swims on a rock or a wall while the boat is in motion.
import {M,max,min} from './mesh.js?v=sr36'
const {ceil,floor}=Math
export const sunlight=[.84,.354]
export function bakeShade(model,size=1024){
  const {positions:p,faces:t,colors:c}=model
  const n=p.length/3
  const pixels=new Uint8Array(4*size*size),u=new Float32Array(n),v=new Float32Array(n)
  const raster=new Float32Array(size*size)
  const ratio=(size-1)/218
  for(let pass=0;pass<2;pass++){
    const dx=pass?0:sunlight[0],dz=pass?0:sunlight[1]
    raster.fill(-6)
    for(let a=0,j=0;a<n;a++,j+=3){
      const y=p[j+1]
      u[a]=(p[j]-dx*y+108)*ratio
      v[a]=(p[j+2]-dz*y+191)*ratio
    }
    for(let j=0;j<t.length;j+=3){
      const a=t[j],b=t[j+1],d=t[j+2],m=c[a*4+3]
      if((m>=M.tread&&m<=M.railway)||m===M.stack||m===M.confetti)continue
      if(m>=M.falls&&m<=M.vista||m===M.light||m===M.plume||m===M.glow||m===M.rotor||m===M.twinkle||m===M.beam||m===M.darter||m===M.wing)continue
      const x=u[a],z=v[a],i=u[b]-x,k=u[d]-x,l=v[b]-z,r=v[d]-z
      const det=i*r-l*k
      if(det<1e-6&&det>-1e-6)continue
      const f=1/det
      const lo=max(0,ceil(min(x,u[b],u[d]))),hi=min(size-1,floor(max(x,u[b],u[d])))
      const start=max(0,ceil(min(z,v[b],v[d]))),end=min(size-1,floor(max(z,v[b],v[d])))
      const h=p[3*a+1],q=p[3*b+1]-h,w=p[3*d+1]-h
      for(let y=start;y<=end;y++){
        const A=(y-z)*k,B=(y-z)*i,stride=y*size
        for(let s=lo;s<=hi;s++){
          const m=((s-x)*r-A)*f,N=(B-(s-x)*l)*f
          if(m>=0&&N>=0&&m+N<=1){
            const f=h+q*m+w*N
            if(f>raster[stride+s])raster[stride+s]=f
          }
        }
      }
    }
    for(let i=0,j=pass*2;i<raster.length;i++,j+=4){
      const h=min(65535,max(0,(raster[i]+6)*512))
      pixels[j]=h>>8;pixels[j+1]=h&255
    }
  }
  return {size,pixels}
}
