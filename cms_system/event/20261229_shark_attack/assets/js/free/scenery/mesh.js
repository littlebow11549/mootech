// Harbour model workshop. X is across the channel, Y is elevation, +Z faces
// the helmsman. Store only physical dimensions. No camera, screen or artwork
// coordinates enter the mesh builder. Also runs without WebGL in a worker.
export const {sin,cos,sqrt,floor,atan2,hypot,min,max,abs,exp,pow,PI,round}=Math
export const tau=PI*2
export const mix=(a,b,t)=>a+(b-a)*t, clamp=t=>max(0,min(1,t))
export const smooth=(a,b,t)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
export const color=(a,b,t)=>[16,8,0].reduce((c,i)=>c*256+round(mix((a>>i)&255,(b>>i)&255,t)),0)
export const scale=(c,t)=>[16,8,0].reduce((a,i)=>a*256+max(0,min(255,round((c>>i&255)*t))),0)
export const norm=v=>{const f=1/(hypot(...v)||1);return v.map(x=>x*f)}
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
export const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
export const lerp=(a,b,t)=>a.map((x,k)=>mix(x,b[k],t))
export const ease=(a,b,c,d,t)=>a.map((x,k)=>(1-t)**3*x+3*t*(1-t)**2*b[k]+3*t*t*(1-t)*c[k]+t**3*d[k])
export const times=(n,f)=>{for(let i=0;i<n;i++)f(i)}
export const sides=[-1,1]
// Separate IDs keep the roughness, albedo, lighting and motion of each part
// independent in a single batch. RGB values are artist-facing sRGB albedos.
export const M={
  rock:0,sand:1,wood:2,stucco:3,tile:4,paint:5,brass:6,window:7,leaf:8,flower:9,
  ceramic:10,metal:11,fabric:12,rope:13,light:14,palm:15,banner:16,falls:17,rapids:18,
  foam:19,spray:20,gull:21,feather:22,mist:23,deep:24,vista:25,shadow:26,ivory:27,
  nacre:28,polyp:29,shell:30,ember:31,lava:32,plume:33,rotor:34,lens:35,orbit:36,
  glow:37,crystal:38,ice:39,snow:40,fish:41,black:42,spiral:43,mortar:44,beam:45,steel:46,twinkle:47,
  skin:48,runoff:49,barnacle:50,pelt:51,gondola:52,dust:53,slate:54,alps:55,timberline:56,emberPane:57,
  moss:58,darter:59,wing:60,fern:61,floret:62,ridge:63,
  lacquer:64,kawara:65,shintai:66,straw:67,andong:68,footing:69,pineBark:70,needles:71,blossom:72,
  ricePaper:73,elm:74,plaster:75,ironstone:76,lattice:77,streamer:78,mat:79,karst:80,canvas:81,planks:82,bamboo:83,celadon:84,ormolu:85,eye:86,sunwell:87,clapboard:88,copper:89,carpet:90,tulip:91,limewash:92,enamel:93,course:94,canopy:95,royal:96,dune:97,limestone:98,lapis:99,riverbank:100,
  sienna:101,butte:102,corroded:103,sunGlyph:104,tread:105,pistons:106,railway:107,
  gilt:108,marquee:109,pavilion:110,confetti:111,stack:112
}
export function workshop(seed=16373){
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const range=(a,b)=>a+(b-a)*random(),pick=a=>a[floor(a.length*random())]
  let num=0,idx=0
  let point=new Float32Array(196608),dye=new Uint8Array(262144)
  let attr=new Float32Array(196608),tri=new Uint32Array(294912)
  const grow=(buf,n)=>{let len=buf.length;while(len<n)len*=2;const a=new buf.constructor(len);a.set(buf);return a}
  function add(x,y,z,c,mat,k=1,f=0,q=0,r=0){
    if(num*3>=point.length){
      point=grow(point,num*3+3);dye=grow(dye,num*4+4);attr=grow(attr,num*3+3)
    }
    let i=num*3
    point[i]=x;point[i+1]=y;point[i+2]=z
    attr[i]=f;attr[i+1]=q;attr[i+2]=r
    i=num*4
    dye[i]=min(255,(c>>16&255)*k);dye[i+1]=min(255,(c>>8&255)*k)
    dye[i+2]=min(255,(c&255)*k);dye[i+3]=mat
    return num++
  }
  function face(a,b,c){
    if(idx+3>tri.length)tri=grow(tri,idx+3)
    tri[idx++]=a;tri[idx++]=b;tri[idx++]=c
  }
  function quad(p,q,r,s,c,m=M.paint,k=1){
    const a=add(p[0],p[1],p[2],c,m,k)
    add(q[0],q[1],q[2],c,m,k);add(r[0],r[1],r[2],c,m,k);add(s[0],s[1],s[2],c,m,k)
    face(a,a+1,a+2);face(a,a+2,a+3)
  }
  function grid(nx,ny,fn,closed=false){
    const n=closed?nx:nx+1,off=num
    for(let j=0;j<=ny;j++)for(let i=0;i<n;i++){
      const [p,c,m,k,f,q,r]=fn(i/nx,j/ny,i,j)
      add(p[0],p[1],p[2],c,m,k,f,q,r)
      if(j&&(i||closed)){
        const h=off+j*n+i,l=i?h-1:h+n-1
        face(l-n,h-n,h);face(l-n,h,l)
      }
    }
  }
  // Single sided-to-both closed timbers, with individually shaded faces.
  function block(x,y,z,w,h,d,c,m=M.paint,batter=1,angle=0){
    const a=cos(angle),b=sin(angle)
    const square=[[1,1],[-1,1],[-1,-1],[1,-1]]
    const row=(s,r)=>square.map(([u,v])=>[x+(u*w*a+v*d*b)*r*.5,y+h*.5*s,z+(v*d*a-u*w*b)*r*.5])
    const bottom=row(-1,1),top=row(1,batter)
    for(let j=0;j<4;j++){
      const i=(j+1)%4
      quad(bottom[j],top[j],top[i],bottom[i],c,m)
    }
    quad(...top,c,m,1.04);quad(...bottom,c,m,.74)
  }
  function beam(a,b,w,d,c,m=M.wood,up=[0,0,1]){
    const dir=norm(sub(b,a))
    if(abs(dir[2])>.991&&up[2])up=[0,1,0]
    const e=norm(cross(dir,up)),g=norm(cross(dir,e))
    const corners=base=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,v])=>base.map((p,k)=>p+.5*(e[k]*u*w+g[k]*v*d)))
    const A=corners(a),B=corners(b)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      quad(A[i],A[j],B[j],B[i],c,m)
    }
    quad(...A,c,m);quad(...B,c,m)
  }
  function lathe(x,y,z,sections,c,m=M.paint,n=16,offset=0){
    grid(n,sections.length-1,(u,v,i,j)=>{
      const [r,h,k=1,t=r]=sections[j],a=u*tau+offset
      return [[x+r*cos(a),y+h,z+t*sin(a)],c,m,k]
    },true)
  }
  function post(x,y,z,r,h,c,m=M.wood,n=8,end=r){
    lathe(x,y,z,[[r,0,.86],[end,h],[0,h]],c,m,n)
  }
  function orb(x,y,z,rx,ry,rz,c,m=M.paint,n=10,h=6){
    grid(n,h,(u,v)=>{
      const a=u*tau,b=(v-.5)*PI,f=cos(b)
      return [[x+rx*f*cos(a),y+ry*sin(b),z+rz*f*sin(a)],c,m,.82+.19*v]
    },true)
  }
  function tube(path,steps,n,c,m=M.wood,caps=false){
    const curve=Array.from({length:steps+1},(_,i)=>path(i/steps,i))
    let front=abs(norm(sub(curve[1],curve[0]))[2])>.91?[0,1,0]:[0,0,1]
    const basis=curve.map((p,i)=>{
      const d=norm(sub(curve[min(steps,i+1)],curve[max(0,i-1)]))
      const a=norm(cross(d,front));front=norm(cross(a,d))
      return [a,front]
    })
    grid(n,steps,(u,v,i,j)=>{
      const [x,y,z,r,h=r,k=1]=curve[j],a=u*tau
      const [X,Y]=basis[j],w=r*cos(a),d=h*sin(a)
      const p=[x+w*X[0]+d*Y[0],y+w*X[1]+d*Y[1],z+w*X[2]+d*Y[2]]
      return [p,typeof c==='function'?c(u,v,i,j):c,m,k]
    },true)
    if(caps){
      const base=num-n*(steps+1)
      for(let i=1;i<n-1;i++){
        face(base,base+i,base+i+1)
        face(num-n,num-n+i+1,num-n+i)
      }
    }
  }
  function rod(a,b,r,c,m=M.wood,n=6,tip=r,cap=false){
    tube(t=>[...(t?b:a),t?tip:r],1,n,c,m,cap)
  }
  function loop(x,y,z,R,r,c,m=M.brass,n=24,tilt=PI*.5,aspect=1){
    grid(n,6,(u,v)=>{
      const a=tau*u,b=tau*v,f=R+r*cos(b),p=f*sin(a)*aspect,q=r*sin(b)
      return [[x+f*cos(a),y+p*cos(tilt)-q*sin(tilt),z+p*sin(tilt)+q*cos(tilt)],c,m]
    },true)
  }
  // Place a group in the coordinate system of a parent, before normal
  // generation and shadow baking. A visitor can encode rig pivots here too.
  function group(x,y,z,azimuth,size,build,tilt=0,roll=0,visitor=null){
    const start=num
    build()
    const a=cos(azimuth),b=sin(azimuth),i=cos(tilt),j=sin(tilt),u=cos(roll),v=sin(roll)
    for(let n=start;n<num;n++){
      const k=n*3
      const px=point[k],py=point[k+1],pz=point[k+2]
      const X=px*u-py*v,Y=px*v+py*u
      const w=Y*j+pz*i
      point[k]=x+size*(X*a+w*b)
      point[k+1]=y+size*(Y*i-pz*j)
      point[k+2]=z+size*(w*a-X*b)
      if(visitor)visitor(point,k,attr,dye,n*4)
    }
  }
  function finish(){
    if(!idx)throw Error('Empty coast')
    return {positions:point.slice(0,num*3),colors:dye.slice(0,num*4),params:attr.slice(0,num*3),
      faces:num<65536?new Uint16Array(tri.subarray(0,idx)):tri.slice(0,idx)}
  }
  return {add,face,quad,grid,group,block,beam,lathe,post,orb,tube,rod,loop,finish,range,random,pick,
    report:()=>({vertices:num,triangles:idx/3})}
}
