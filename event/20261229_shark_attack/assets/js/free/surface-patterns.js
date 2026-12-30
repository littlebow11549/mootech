// Pure byte generators for both the optional startup worker and the
// synchronous fallback. No WebGL, DOM or Three imports on the worker path.
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
function dice(seed=7467){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
export function wavePattern(n){
 const arr=new Uint8Array(n*n*4),rand=dice()
 // Use the same seeded lattice as before. Interpolation weights and the
 // wrapped sample on each axis repeat across every row of a given octave.
 const layers=[2,4,8,16,32,64,128,256].map(k=>{
  const samples=new Float32Array(k*k)
  for(let i=0;i<samples.length;i++)samples[i]=rand()
  const here=new Uint16Array(n),next=new Uint16Array(n),weight=new Float64Array(n)
  for(let i=0;i<n;i++){
   const v=i*k/n
   here[i]=v|0;next[i]=(here[i]+1)%k;weight[i]=smooth(0,1,v-here[i])
  }
  const line=(v,i)=>{
   const off=i*k
   for(let x=0;x<n;x++)v[x]=mix(samples[off+here[x]],samples[off+next[x]],weight[x])
  }
  const top=new Float64Array(n),low=new Float64Array(n)
  line(low,0)
  return {line,here,next,weight,row:new Float64Array(n),top,low}
 })
 const [a,b,c,d,e,f,g,h]=layers.map(l=>l.row)
 for(let y=0,i=0;y<n;y++){
  for(let j=0;j<layers.length;j++){
   const layer=layers[j],{here,next,weight,row}=layer
   if(y===0||here[y]!==here[y-1]){
    const swap=layer.top
    layer.top=layer.low;layer.low=swap
    layer.line(swap,next[y])
   }
   const {top,low}=layer,ty=weight[y]
   for(let x=0;x<n;x++)row[x]=top[x]+(low[x]-top[x])*ty
  }
  for(let x=0;x<n;x++){
   arr[i++]=255*(.35*a[x]+.24*b[x]+.17*c[x]+.115*d[x]+.07*e[x]+.04*f[x]+.015*g[x])
   arr[i++]=255*(.31*c[x]+.24*d[x]+.19*e[x]+.16*f[x]+.06*g[x]+.04*h[x])
   arr[i++]=255*rand()
   arr[i++]=255
  }
 }
 return arr
}

const cell=128,n=cell*4
const sat=x=>Math.min(1,Math.max(0,x))
const fract=x=>x-Math.floor(x)
const edge=x=>Math.abs(fract(x)-.5)
export function engrave(noise){
  const data=new Uint8Array(n*n*4)
  const high=new Float32Array(cell*cell)
  const {sin,cos,abs,pow}=Math
  for(let k=0;k<16;k++){
    const off=(k%4+(k>>2)*n)*cell
    for(let j=0;j<cell;j++)for(let i=0;i<cell;i++){
      const u=i/cell,v=j/cell,at=(off+i+j*n)*4
      const a=noise[at]/255,b=noise[at+1]/255,s=noise[at+2]/255
      const rough=(b-.5)*.54+(s-.5)*.18
      const f=v+.068*a+.026*b+.014*sin(u*9+v)
      const vein=pow(abs(sin(f*32+2.2*a)),9)
      const fault=sat((edge((u+b*.063)*3+.48*Math.floor(f*3))-.452)*23)
      let h=a,l=.53+rough,g=.105
      if(k===0){ // salt-cracked rock
        const cut=Math.max(fault,sat((edge(f*3)-.451)*28))
        h=.7*a+.3*b-.32*cut
        l=.36+.29*b+rough-.28*cut-.085*vein
      }else if(k===1){ // layered sandstone
        h=a*.54+.24*b+.19*vein-.14*fault
        l=.44+.25*b+.72*rough+.082*sin(f*66)-.14*vein-.13*fault
      }else if(k===2){ // leaflets, chevron veins and central rib
        const x=abs(u-.5)
        const veins=pow(abs(sin(51*(v+x*.61)+a*2)),7)
        h=.62-.48*x+.19*veins+.21*b
        l=.44+.16*veins+.19*sat(1-x*22)+.7*rough
        g=.32
      }else if(k===3||k===4){ // growth rings with knots, sawn planks
        const knot=Math.hypot((u-.37)*.61,v-.68)
        const y=v+.04*b+.08*a+.107*Math.exp(-83*knot*knot)
        const fiber=sin(89*y+.87*sin(163*y)+3*a)
        const seam=k===4?sat((edge(4*v)-.455)*28):0
        h=.59+.068*fiber-.35*seam+.1*s
        l=.43+.28*a+.097*fiber-.34*seam+.103*(s-.5)
        g=k===4?.29:.115
      }else if(k===5||k===10){ // hammered brass or painted iron
        const score=pow(abs(sin(v*219+13*a)),14)
        const oxide=sat((b+.35*s-.81)*8)
        h=.58+.07*a+.075*s-.073*score
        l=.53+.38*rough-.1*score-.23*oxide
        g=(k===5?.92:.65)-.56*oxide
      }else if(k===6||k===11){ // pantiles and staggered slate
        const row=Math.floor(v*6),p=fract(9*u+row*.5),q=fract(v*6)
        const ridge=k===6?sin(p*Math.PI):.55
        const seam=sat((Math.max(abs(p-.5),abs(q-.5))-.445)*22)
        h=.3+.37*q+.25*ridge-.2*seam
        l=.25+.3*ridge+.16*q-.21*seam+.46*rough
        g=.27
      }else if(k===7){ // lime plaster with worn corners
        h=.4+.29*b+.15*s
        l=.58+rough-.17*sat((.4-a)*6)
      }else if(k===8){ // ice, etched bands in the fracture planes
        const fissure=pow(abs(sin(7*u+2*v+3*b+a*2)),32)
        h=.45+.28*a+.21*vein-.15*fissure
        l=.48+.27*fissure+.16*vein+.34*rough
        g=.81
      }else if(k===9){ // cotton sailcloth
        const thread=cos(i*Math.PI*.49)*cos(j*Math.PI*.49)
        h=.52+.11*thread
        l=.5+.07*thread+.046*sin(26*u)+.25*rough
      }else if(k===12){ // snow crust
        h=.56+.18*b+.02*s
        l=.58+.42*rough
        g=.22+.67*sat((s-.917)*16)
      }else if(k===13){ // clinker
        const dark=pow(abs(sin(11*a+6*b)),10)
        h=.28+.58*b-.2*dark
        l=.42+.19*b-.16*dark+rough
        g=.31
      }else if(k===14){ // porous living coral
        const pore=pow(abs(sin(u*97+8*b)*cos(v*87+3*a)),6)
        h=.57+.32*b-.48*pore
        l=.58-.41*pore+.73*rough
        g=.28
      }else{
        h=.5+.06*sin(u*52+.9*v)+.04*b
        l=.54+.16*rough
        g=.86
      }
      high[i+j*cell]=h
      data[at+2]=sat(l)*255
      data[at+3]=sat(g)*255
    }
    for(let y=0,q=0;y<cell;y++)for(let x=0;x<cell;x++,q++){
      const at=(off+x+y*n)*4
      data[at]=sat(.5+.88*(high[q+(x? -1:0)]-high[q+(x+1<cell?1:0)]))*255
      data[at+1]=sat(.5+.88*(high[q+(y? -cell:0)]-high[q+(y+1<cell?cell:0)]))*255
    }
  }
  return data
}

if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
  self.onmessage=({data})=>{
    const wave=wavePattern(512)
    const surface=data.art?engrave(wave):null
    self.postMessage({wave,surface},surface?[wave.buffer,surface.buffer]:[wave.buffer])
    self.close()
  }
}
