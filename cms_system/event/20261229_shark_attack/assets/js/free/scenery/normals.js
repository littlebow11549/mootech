// Smooth adjacent faces sharing the same vertex. Timber faces deliberately
// use separate vertices. Use normalized shorts to keep the GPU budget small.
export function shadeNormals({positions:p,faces:f}){
  const normals=new Float32Array(p.length)
  for(let i=0;i<f.length;i+=3){
    const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
    const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2]
    const X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u
    normals[a]+=X;normals[a+1]+=Y;normals[a+2]+=Z
    normals[b]+=X;normals[b+1]+=Y;normals[b+2]+=Z
    normals[c]+=X;normals[c+1]+=Y;normals[c+2]+=Z
  }
  const packed=new Int16Array(normals.length)
  for(let i=0;i<normals.length;i+=3){
    const x=normals[i],y=normals[i+1],z=normals[i+2]
    const r=32767/(Math.sqrt(x*x+y*y+z*z)||1)
    packed[i]=Math.round(x*r);packed[i+1]=Math.round(y*r);packed[i+2]=Math.round(z*r)
  }
  return packed
}
