// Contact darkening is generated from the model itself, in local metres.
// A height buffer from above and one towards the key light give each vertex
// a small two-channel visibility record. Both buffers are scratch space: no
// shadow texture, new render pass or downloads during a chase.
const size=192,extent=size*size
const heights=new Float32Array(extent)
let coords=new Int32Array(0)
const {min,max,floor}=Math
function stamp(x,y,h){
  const i=x+y*size
  if(h>heights[i])heights[i]=h
}
export function visibility(pos,faces,material,terrain){
  const n=pos.length/3
  const light=new Uint8Array(n*2)
  if(coords.length<n*2)coords=new Int32Array(n*2+2048)
  for(let mode=0;mode<2;mode++){
    heights.fill(-999)
    let l=1e5,r=-1e5,a=1e5,b=-1e5
    const sx=mode?.79:0,sz=mode?.57:0
    for(let i=0;i<pos.length;i+=3){
      const x=pos[i]-sx*pos[i+1],y=pos[i+2]-sz*pos[i+1]
      l=min(l,x);r=max(r,x);a=min(a,y);b=max(b,y)
    }
    const dx=(size-6)/max(13,r-l),dz=(size-6)/max(13,b-a)
    for(let i=0,j=0,k=0;i<n;i++,j+=3,k+=2){
      const h=pos[j+1],x=floor(3+(pos[j]-h*sx-l)*dx),y=floor(3+(pos[j+2]-h*sz-a)*dz)
      coords[k]=x;coords[k+1]=y
      const m=material[i*4]
      if(m!==3&&m!==6&&m!==7&&m!==18&&m!==19&&m!==20)stamp(x,y,h)
    }
    for(let j=0;j<faces.length;j+=3){
      const i1=faces[j],i2=faces[j+1],i3=faces[j+2],m=material[4*i1]
      if(m===3||m===6||m===7||m===18||m===19||m===20)continue
      const x1=coords[i1*2],z1=coords[i1*2+1],x2=coords[i2*2],z2=coords[i2*2+1]
      const x3=coords[i3*2],z3=coords[i3*2+1],ux=x2-x1,uz=z2-z1,vx=x3-x1,vz=z3-z1
      const det=ux*vz-uz*vx
      if(det>-3&&det<3)continue
      const y=pos[3*i1+1],p=pos[3*i2+1]-y,q=pos[3*i3+1]-y
      const lo=min(x1,x2,x3),hi=max(x1,x2,x3),start=min(z1,z2,z3),end=max(z1,z2,z3)
      for(let z=start;z<=end;z++){
        const B=vx*(z-z1),C=ux*(z-z1)
        for(let x=lo;x<=hi;x++){
          const u=((x-x1)*vz-B)/det,v=(C-(x-x1)*uz)/det
          if(u>=0&&v>=0&&u+v<=1)stamp(x,z,y+u*p+v*q)
        }
      }
    }
    const bias=terrain?.81:.29
    for(let i=0,k=0;i<n;i++,k+=2){
      const p=coords[k]+coords[k+1]*size
      const h=pos[3*i+1]+bias
      const shade=(heights[p-1]>h)+(heights[p+1]>h)+(heights[p-size]>h)+(heights[p+size]>h)
        +2*(heights[p]>h)+(heights[p+2]>h)+(heights[p-2]>h)
      light[k+mode]=min(255,shade*32)
    }
  }
  return light
}
