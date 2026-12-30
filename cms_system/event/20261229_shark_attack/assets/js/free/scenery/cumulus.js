// Billowing cloud banks. A small 3D density field is built from nested lobes
// in world space. Sunlight is integrated obliquely from the upper right.
// Both channels are sampled along the view ray, with wind shear by depth.
const {sin,cos,PI,sqrt,max,min,round,exp}=Math
const nx=320,ny=124,nz=66,dx=nx/2.08,dy=ny/.806,dz=nz/.56
const stride=nx*ny
let cached
export function cloudDensity(){
  if(cached)return cached
  const count=nx*ny*nz
  const distance=new Float32Array(count).fill(-.12)
  let seed=5473
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function puff(x,y,z,R,ry,rz,children){
    const X=(x+1.04)*dx,Y=(y+.081)*dy,Z=(z-.72)*dz
    const W=R*dx,H=ry*dy,D=rz*dz
    const x0=max(0,Math.floor(X-W)-1),x1=min(nx,Math.ceil(X+W)+2)
    const y0=max(0,Math.floor(Y-H)-1),y1=min(ny,Math.ceil(Y+H)+2)
    const z0=max(0,Math.floor(Z-D)-1),z1=min(nz,Math.ceil(Z+D)+2)
    for(let k=z0;k<z1;k++)for(let j=y0;j<y1;j++){
      const lateral=((j-Y)/H)**2+((k-Z)/D)**2
      if(lateral>1.38)continue
      let a=k*stride+j*nx
      for(let i=x0;i<x1;i++){
        const v=R*(1-sqrt(lateral+((i-X)/W)**2))
        if(v>distance[a+i])distance[a+i]=v
      }
    }
    if(!children)return
    const n=children===3?24:children===2?11:6
    for(let i=0;i<n;i++){
      const u=2*PI*i/n+rand()*.23,v=.5-1.63*rand(),k=cos(v)
      const r=(.156+.29*rand())*(.67*R+.33*ry)
      puff(x+R*.899*k*cos(u),y+.919*ry*k*sin(u),z+rz*.93*sin(v),r,r*(.77+.34*rand()),r*.94,children-1)
    }
  }
  // Sunlit fronts at different depths. The air between towers remains clear.
  for(const [x,y,w,h,z] of [
    [-.596,.282,.152,.123,1.07],[-.452,.369,.119,.152,1.03],[-.396,.408,.086,.098,1.06],
    [-.295,.258,.115,.078,1.02],[-.136,.183,.132,.106,1],[-.038,.152,.101,.073,1.13],
    [.088,.121,.093,.057,1.056],[.145,.244,.084,.053,1.12],[.257,.275,.093,.061,1.056],
    [.39,.326,.14,.121,1.05],[.542,.262,.128,.08,.98],[.65,.183,.096,.052,1.05]
  ])puff(x*z,y*z,z,w*z,h*z,w*.72,3)
  for(let j=0;j<23;j++){
    const x=-.91+j*.081
    puff(x*1.07,.074+.026*sin(j*2.72),1.072,.058+.066*rand(),.012+.042*rand(),.046,2)
  }
  const output=new Uint8Array(count*2),sun=new Float32Array(count)
  for(let k=0;k<nz;k++)for(let y=ny-1;y>=0;y--)for(let x=nx-1;x>=0;x--){
    const i=k*stride+y*nx+x
    const h=max(0,min(1,distance[i]*119+.36))
    const up=i+nx
    const w=x>=nx-2||y===ny-1||k===0?1:
      .42*sun[up+1]+.26*sun[up+2]+.32*sun[up+1-stride]
    const transmission=.981*w*exp(-.66*h)+.019
    sun[i]=transmission
    output[i*2]=round(h*255)
    output[i*2+1]=round(min(1,w)*255)
  }
  return cached={data:output,nx,ny,nz}
}
export const cumulusGLSL=`
uniform highp sampler3D cloudVolume;
vec3 cloudBank(vec3 color,vec2 q,vec3 sunColor,float cover){
  float t=seconds*(.71+.26*air.w);
  float shift=.041*sin(.087*t);
  vec2 u=q+vec2(shift,.003*cos(1.13*q.x+.19*t));
  vec2 micro=texture2D(noiseTex,u*2.7+vec2(.01*t,-.001*t)).rg-.52;
  vec2 folds=texture2D(noiseTex,u*9.13+micro*.086-.003*t).rg-.51;
  vec2 p=u+micro*.026+folds*.013;
  float jitter=hash(gl_FragCoord.xy)-.5;
  float alpha=0.;
  vec3 rgb=vec3(0.);
  for(int i=0;i<33;i++){
    float d=.737+.01635*(float(i)+jitter*.032);
    vec3 point=vec3(p*d,d);
    point.x+=.061*(d-1.)*sin(t*.19);
    vec3 uv=(point+vec3(1.04,.081,-.72))*vec3(.4807692,1.2406948,1.7857143);
    vec2 gas=texture(cloudVolume,uv).rg;
    float density=clamp(gas.x*1.23+.18*folds.y+.13*micro.x-.055,0.,1.);
    float opacity=.89*density*(1.-alpha);
    float height=smoothstep(.096,.46,q.y);
    float sun=smoothstep(.22,.99,gas.y+micro.y*.67+.35*folds.r);
    vec3 dark=mix(vec3(.366,.608,.938),vec3(.51,.69,.96),height);
    vec3 sky=mix(dark,sunColor*.97,sun);
    sky+=vec3(.074,.065,.073)*sun*sun;
    sky+=vec3(.16,.13,.14)*smoothstep(.91,1.,gas.y)*smoothstep(.04,.47,q.y);
    rgb+=mix(sky,mix(dark,sunColor,gas.y),.26)*opacity;
    alpha+=opacity;
    if(alpha>.993)break;
  }
  rgb=mix(rgb,skyline.rgb*alpha,(1.-smoothstep(.034,.26,q.y))*.63);
  return mix(color,color*(1.-alpha)+rgb,cover);
}
`
