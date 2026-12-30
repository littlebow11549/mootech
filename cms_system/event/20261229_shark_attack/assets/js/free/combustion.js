import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {dice} from './sea.js?v=sr36'

// One small, tileable field: two decorrelated turbulence channels, coarse
// billows and their sun-facing gradient. No images or per-frame texture uploads.
let field
export function turbulence(){
  const n=64,mask=n-1,size=n*n*n
  if(!field){
    field=new Uint8Array(4*size)
    const rand=dice(517),data=Float32Array.from({length:size},()=>rand()-.5)
    const f=x=>x*x*(3-2*x)
    const mix=(x,y,u)=>x+(y-x)*u
    const at=(x,y,z,m)=>data[(x&m)+((y&m)<<6)+((z&m)<<12)]
    const grid=(x,y,z,step)=>{
      x/=step;y/=step;z/=step
      const i=x|0,j=y|0,k=z|0
      const u=f(x-i),v=f(y-j),w=f(z-k)
      const m=n/step-1
      const a=mix(at(i,j,k,m),at(i+1,j,k,m),u)
      const b=mix(at(i,j+1,k,m),at(i+1,j+1,k,m),u)
      const c=mix(at(i,j,k+1,m),at(i+1,j,k+1,m),u)
      const d=mix(at(i,j+1,k+1,m),at(i+1,j+1,k+1,m),u)
      return mix(mix(a,b,v),mix(c,d,v),w)
    }
    const byte=x=>Math.max(0,Math.min(255,Math.round(127.5+255*x)))
    for(let z=0,i=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i++){
      const large=grid(x,y,z,16)
      const base=grid(y+11,z,x+23,8)
      const fine=grid(z+5,x+22,y,4)*.27+grid(y,x,z,2)*.14+data[i]*.062
      field[4*i]=byte(.46*large+.51*base+fine)
      field[4*i+1]=byte(large*.82+base*.37)
      field[4*i+2]=byte(.55*grid(z+26,y+32,x,8)-fine)
    }
    for(let z=0,i=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i++){
      const j=((x+1)&mask)+(((y+2)&mask)<<6)+(((z+1)&mask)<<12)
      field[4*i+3]=byte((field[i*4]-field[j*4])/206)
    }
  }
  const tex=new T.Data3DTexture(field,n,n,n)
  tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping
  tex.magFilter=tex.minFilter=T.LinearFilter
  tex.unpackAlignment=1;tex.needsUpdate=true
  return tex
}

export const fieldDepth=`
  uniform sampler2D contactMap;
  uniform vec2 viewportSize,rangeZ;
  uniform float contact;
  float surfaceZ(){
    if(contact<.5)return 500.;
    float z=texture2D(contactMap,gl_FragCoord.xy/viewportSize).r;
    return rangeZ.x*rangeZ.y/max(.0001,mix(rangeZ.y,rangeZ.x,z));
  }
`

export const combustionVertex=`
  varying vec3 inBox,ray;
  varying float forward;
  void main(){
    vec4 v=modelViewMatrix*vec4(position,1.);
    inBox=position;
    ray=(vec4(position,1.)-inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    forward=-v.z;
    gl_Position=projectionMatrix*v;
  }
`

// Integrate extinction front-to-back in a moving air volume. A fast inner
// flame and the cooler outer smoke turn over at different rates. Distant
// branches continue behind the airborne hull, never pasted over its paint.
export const combustionFragment=`
  ${fieldDepth}
  uniform highp sampler3D gas;
  uniform float clock,soften,slices;
  varying vec3 inBox,ray;
  varying float forward;
  float lobe(vec3 p,vec3 origin,vec3 span){
    vec3 d=(p-origin)/span;
    return 1.-dot(d,d);
  }
  float blendCells(float a,float b){
    float d=max(.0,.32-abs(a-b));
    return max(a,b)+d*d*.78;
  }
  vec3 radiance(float t, float grain){
    vec3 coal=vec3(.34,.062,.022);
    vec3 red=vec3(1.02,.182,.016);
    vec3 orange=vec3(1.43,.493,.039);
    vec3 gold=vec3(1.748,1.023,.212);
    vec3 c=mix(coal,red,smoothstep(.0,.29,t));
    c=mix(c,orange,smoothstep(.23,.58,t));
    c=mix(c,gold,smoothstep(.52,.84,t));
    return mix(c,vec3(2.32,1.91,1.22),smoothstep(.79,1.16,t))*(.94+grain*.12);
  }
  void main(){
    vec3 dir=normalize(ray+vec3(.000001));
    vec3 toEdge=(sign(dir)*.5-inBox)/(dir+vec3(.000001));
    float stopAt=min(min(toEdge.x,toEdge.y),toEdge.z);
    float z=surfaceZ();
    float limit=(z-forward)*length(ray)/max(.05,forward);
    if(limit<.001)discard;
    stopAt=min(stopAt,limit);
    float time=clock;
    float pop=smoothstep(.027,.214,time);
    float swell=1.-exp(-6.34*max(.0,time-.035));
    float lift=smoothstep(.22,1.36,time);
    float disperse=smoothstep(.488,1.488,time);
    float cool=smoothstep(.19,1.01,time);
    float cap=smoothstep(.164,.71,time);
    float width=.381+2.03*swell+.84*pop+.54*cap+.36*lift;
    float height=.339+1.94*swell+.29*pop+.92*cap+.66*lift;
    vec3 scales=vec3(width,height,.413+1.57*swell+.55*pop);
    vec3 center=vec3(.12*sin(5.2*time)+.94*lift,.598+.63*pop+1.56*swell+4.19*lift,-.32-.86*cap-2.*lift);
    float fade=(1.-smoothstep(1.04,1.56,time))*mix(1.,.66,soften);
    float split=smoothstep(.394,.863,time);
    float drift=1.-exp(-1.36*max(.0,time-.19));
    // Skip the empty space between the near wall and the moving puffs.
    float marchZ=dir.z*11.2;
    float dz=inBox.z*11.2-1.27-center.z;
    float range=1.76*scales.z;
    float startAt=.0;
    if(marchZ<-.0001){
      startAt=max(.0,(range-dz)/marchZ);
      stopAt=min(stopAt,(-range-dz)/marchZ);
    }
    if(startAt>=stopAt)discard;
    float d=(stopAt-startAt)/slices;
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 sum=vec3(0.);
    float transmit=1.;
    for(int i=0;i<STEPS;i++){
      if(float(i)>=slices)break;
      float travel=startAt+(float(i)+.14+.72*jitter)*d;
      vec3 local=(inBox+dir*travel)*vec3(13.4,11.8,11.2)+vec3(0.,5.73,-1.27);
      if(local.y<-.12)continue;
      vec3 p=(local-center)/scales;
      if(dot(p,p)>3.85)continue;
      float radial=length(p.xz);
      float dy=p.y+.15;
      vec3 curl=p*vec3(.77,.568,.732)+vec3(.13*time,-.38*time+.123*radial,.06*time);
      curl.xz-=p.xz*dy*.168;
      curl.y-=.146*drift*(1.73-radial);
      curl+=.041*sin(p.yzx*5.68+time*2.34);
      curl.xz=mat2(.876,.482,-.482,.876)*curl.xz;
      vec4 a=texture(gas,curl);
      vec3 flow=a.rgb-.5;
      vec4 b=texture(gas,curl*2.39+flow*.36+vec3(.029,-.22,.26)*time);
      vec4 c=texture(gas,curl*5.29+flow*.41-.281*b.grr-vec3(.11,.29,.07)*time);
      vec3 mantle=curl*3.11+.682*b.zxy-.41*a.yzx+vec3(.17,-.49,-.22)*time;
      vec4 vort=texture(gas,mantle);
      vec3 v=p+.423*flow+.315*(b.bgr-.5)+.128*(c.gbr-.5);
      // Expansion rolls the hot core into cooler outer curls. The middle
      // opens as the gas rises, exposing the rider's pursuer again.
      float ring=.346*split;
      float f=lobe(v,vec3(.05,-.014,.0),vec3(.85,.713,.84))-split;
      f=blendCells(f,lobe(v,vec3(-.584-ring,.231,.12),vec3(.513,.592,.629)));
      f=blendCells(f,lobe(v,vec3(.628+ring,.09,-.046),vec3(.565,.541,.62)));
      f=blendCells(f,lobe(v,vec3(.235+.77*ring,.753,-.147),vec3(.485,.541,.689)));
      f=blendCells(f,lobe(v,vec3(-.325-.16*ring,.573,.27),vec3(.471,.488,.623)));
      f=blendCells(f,lobe(v,vec3(-.273-ring,-.381,.189),vec3(.58,.668,.664)));
      f=blendCells(f,lobe(v,vec3(.426+ring,-.41,.241),vec3(.512,.53,.431)));
      f=blendCells(f,lobe(v,vec3(-.515,-.04,.614),vec3(.426,.485,.447)));
      f=blendCells(f,lobe(v,vec3(.573,.317,.536),vec3(.432,.421,.371)));
      float fracture=1.07*(a.x-.5)+.94*(b.y-.5)+.692*(c.x-.5);
      float grain=.43*a.r+.32*b.r+.25*c.r;
      float opening=(1.-smoothstep(.231,.937,abs(p.x-.084*sin(6.*p.y))))*(1.-smoothstep(.07,.838,p.y));
      float density=f+fracture-1.34*split*opening-.653*disperse-.223*max(.0,v.z-.25);
      if(density<-.047)continue;
      // The outside breaks into cooling islands. Oxygen-rich pockets
      // between them stay incandescent slightly longer than their rims.
      float hot=vort.b+.26*c.g-.31*b.b;
      float j=.92*smoothstep(.096,.28,time);
      float heat=.544+.656*(1.-pop)-cool*1.34-.271*cap-.071*v.y
        +.767*max(.0,f)+.928*(b.r-.5)+1.3*(c.g-.5)-.62*fracture-.778*length(p*.83)
        +j*(1.88*(hot-.466)+.57*(a.g-.5)-.19*sin(10.*v.y-7.*v.x+8.*v.z)*b.b);
      heat+=.153*sin(8.92*p.y+5.*p.z+5.*sin(p.x*3.1))*vort.g-.33*v.z*cap;
      float fire=smoothstep(.006,.33,heat+.11*f);
      float scatter=clamp(.76*a.a+.61*b.a+.46*c.a+.46*(vort.a-.5)-.381+.371*v.y+.21*v.x-.45*f,.0,1.);
      vec3 smoke=mix(vec3(.107,.113,.177),vec3(.563,.558,.634),scatter);
      smoke=mix(smoke,vec3(.933,.851,.709),smoothstep(.654,1.,scatter)*.71);
      smoke+=vec3(1.,.249,.035)*(.082+.397*grain)*(1.-smoothstep(.33,.757,time))*max(.0,.966-.54*p.y);
      smoke=mix(smoke,vec3(.699,.826,.922),.611*disperse+.193*clamp(-p.y,.0,1.));
      vec3 emitted=mix(smoke,radiance(heat,grain),fire);
      float alpha=smoothstep(-.047,.544,density+.271*(vort.g-.48))*fade*smoothstep(-.088,.728,local.y);
      alpha*=smoothstep(.0,.036,limit-travel);
      float absorb=1.-exp(-alpha*d*mix(17.5,31.63,fire)*(1.-.631*split));
      sum+=transmit*absorb*emitted;
      transmit*=1.-absorb;
      if(transmit<.013)break;
    }
    gl_FragColor=vec4(sum,1.-transmit);
  }
`
