import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {dice,tau} from './sea.js?v=sr34'
import {fieldDepth} from './combustion.js?v=sr34'

// Two different signatures: a thin sheet of thrown water, rupturing from
// the tips down, and a ballistic fan of lights with air drag and gravity.
const trailVertex=`
  uniform float clock,soften;
  attribute vec4 launch,flight;
  varying vec4 v;
  varying float fade,kind,eye;
  void main(){
    kind=flight.w;
    float water=step(.5,kind);
    float t=max(0.,clock-launch.w),f=clamp(t/flight.x,0.,1.);
    vec3 vel=launch.xyz;
    float drag=mix(2.78,1.16,water);
    float pull=mix(6.97,10.61,water);
    float falloff=exp(-t*drag);
    vec3 p=vel*((1.-falloff)/drag);
    p.y+=mix(.693,.021,water)-pull*t*t;
    p.z+=.61*step(1.5,kind);
    float size=flight.y;
    float J=smoothstep(.0,.016,t)*(1.-smoothstep(.56,1.,f));
    vec3 speed=vel*falloff-vec3(.0,2.*pull*t,.0);
    vec4 q=modelViewMatrix*vec4(p,1.);
    vec3 curve=mat3(modelViewMatrix)*speed;
    vec2 projected=curve.xy-curve.z*q.xy/min(-.1,q.z);
    vec2 dir=normalize(projected+vec2(.00001));
    float extent=size+min(.96,length(projected)*flight.z);
    q.xy+=dir*mix(-extent,size,uv.x)+vec2(-dir.y,dir.x)*position.y*size;
    fade=J*smoothstep(-.12,.18,p.y)*(1.-soften*.53);
    eye=-q.z;
    v=vec4(uv.x,position.y,f,fract(flight.y*231.));
    gl_Position=projectionMatrix*q;
  }
`

const trailFragment=`
  ${fieldDepth}
  varying vec4 v;
  varying float fade,kind,eye;
  void main(){
    float ink=fade*smoothstep(.0,.164,surfaceZ()-eye);
    if(ink<.005)discard;
    float r=abs(v.y),head=1.-smoothstep(.92,1.,v.x);
    float glow=smoothstep(.023,.913,v.x)*head;
    vec3 col;
    float a;
    if(kind<.5){
      float core=exp(-r*r*21.);
      float heat=smoothstep(.0,.79,v.x)*(1.-v.z)+v.w*.13;
      col=mix(vec3(1.56,.18,.01),vec3(2.34,1.53,.48),heat)*(core*1.27+.337);
      col+=vec3(1.07,.891,.588)*core*smoothstep(.56,.93,v.x);
      a=glow*(1.-smoothstep(.0,.84,r));
    }else{
      vec2 w=vec2((v.x-.618)*1.67,v.y);
      float drop=length(w);
      float bead=1.-smoothstep(.55,.91,drop);
      col=mix(vec3(.284,.713,.929),vec3(.963,1.,1.),v.w*.47+.51*bead);
      col+=.73*exp(-dot(w+vec2(.11,.34),w+vec2(.11,.34))*13.);
      a=max(glow*(1.-r),bead)*.92;
    }
    gl_FragColor=vec4(col,ink*a);
  }
`
const curtainVertex=`
  uniform float clock,soften;
  varying float fade,eye,height;
  varying vec2 coord;
  varying vec3 tint;
  void main(){
    float a=uv.x*6.2831853,f=uv.y;
    float side=sin(a),toward=cos(a);
    float teeth=.461+.254*cos(13.*a+.8)+.17*sin(21.*a)+.118*cos(35.*a);
    float front=max(.0,toward);
    float delay=.027+.048*teeth;
    float t=max(.0,clock-delay);
    float life=1.-smoothstep(.44,.882,t);
    float power=1.-soften*.42;
    float peak=(9.19+6.21*teeth+1.7*sin(5.*a))*(1.-.64*front*front);
    float push=1.-exp(-2.36*t);
    float h=max(.0,peak*push*.456-9.81*t*t);
    float radius=.83+(.78+.26*teeth+f*.27)*push*5.71;
    radius+=.33*teeth+.214*f*f*h;
    float fall=max(.0,clock-1.027-.026*cos(8.*a));
    float low=(5.94+2.41*teeth-2.34*front)*fall-11.61*fall*fall;
    float lip=max(.0,low*1.22);
    float second=smoothstep(.864,.991,clock);
    radius=mix(radius,1.07+5.46*fall+.59*teeth+.55*lip*f,second);
    h=mix(h,lip*.931,second)*power;
    radius*=mix(1.,.76,soften);
    vec3 p=vec3(side*radius,f*h+.079*sin(31.*a+f*4.+11.*clock)-.03,toward*radius*.82+second*.732);
    p.x+=.078*f*sin(a*9.+t*14.)*h;
    vec4 v=modelViewMatrix*vec4(p,1.);
    fade=mix(smoothstep(.0,.06,t)*life,smoothstep(.0,.076,fall)*(1.-smoothstep(.237,.512,fall)),second);
    fade*=smoothstep(.03,.4,h)*smoothstep(-.07,.11,p.y);
    eye=-v.z;
    height=p.y;
    coord=vec2(uv.x,f);
    tint=vec3(.32,.82,1.)+.19*side;
    gl_Position=projectionMatrix*v;
  }
`
const curtainFragment=`
  ${fieldDepth}
  uniform float clock;
  uniform sampler2D noiseTex;
  varying float fade,eye,height;
  varying vec2 coord;
  varying vec3 tint;
  void main(){
    float depth=surfaceZ()-eye;
    if(depth<.001||fade<.004||height<.0)discard;
    vec2 p=vec2(6.*coord.x,.676*coord.y-.784*clock);
    vec2 a=texture2D(noiseTex,p*.41).rg;
    vec2 b=texture2D(noiseTex,p*1.14+a*.097).rg;
    vec2 c=texture2D(noiseTex,p*vec2(3.,1.78)+b*.051).rg;
    float lace=textureLod(noiseTex,vec2(coord.x*2.3,coord.y*.49-clock*.21)+a*.013,0.).b;
    float mist=.23*a.x+.68*b.y+.32*c.y+.319*(lace-.5)-.124;
    float iridescence=smoothstep(.449,.611,mist+.145*coord.y+.09*b.g);
    float broken=smoothstep(.379,.603,mist+.224*b.x-.288*coord.y+.178*(c.x-.53))*(1.-smoothstep(.51,.96,coord.y));
    float lip=smoothstep(.482,.79,coord.y)*.21;
    float opacity=fade*smoothstep(.0,.19,depth)*broken*(.691-.331*coord.y+lip);
    vec3 col=mix(tint*.81,vec3(.98,1.04,1.112),iridescence);
    col+=vec3(.207,.081,.023)*(1.-smoothstep(.31,.78,clock))*(1.-coord.y*.64);
    gl_FragColor=vec4(col,opacity);
  }
`
function plume(random,n,water,second=false){
  const geo=new T.InstancedBufferGeometry()
  const quad=new T.PlaneGeometry(2,2)
  geo.setIndex(quad.index)
  geo.setAttribute('position',quad.attributes.position)
  geo.setAttribute('uv',quad.attributes.uv)
  const launch=new Float32Array(n*4),flight=new Float32Array(n*4)
  for(let i=0;i<n;i++){
    const a=random()*tau,x=Math.sin(a),z=Math.cos(a)
    const cone=Math.round(17*a/tau)*tau/17
    const fast=i%4===1
    const power=.45+random()*.75
    const gain=second?.736:1
    const radius=power*gain*(water?13.3:fast?21.94:15.58)
    const tip=.65+.35*Math.cos(13*cone)+.27*random()
    const h=water?gain*(6.91+10.71*random()*tip):(.1+random())*(fast?23.5:16.5)
    const delay=second?1.005+.106*random():water?.038+random()*.128:.018+random()*(fast?.084:.28)
    const life=second?.523:water?.37+random()*.673:.22+random()*.94
    const size=water?.013+.044*random()**2:.024+.079*random()**2
    const trail=water?.002+.012*random():.01+random()*(fast?.063:.023)
    launch.set([x*radius,h*(1-.54*Math.max(0,z)),z*radius*.87,delay],i*4)
    flight.set([life,size,trail,water?(second?2:1):0],i*4)
  }
  geo.setAttribute('launch',new T.InstancedBufferAttribute(launch,4))
  geo.setAttribute('flight',new T.InstancedBufferAttribute(flight,4))
  geo.instanceCount=n
  return geo
}

export function pressureSpray(scene,shared,reduce){
  const rng=dice(876)
  function layer(geometry,vertexShader,fragmentShader,additive=false){
    const material=new T.ShaderMaterial({
      uniforms:shared,transparent:true,side:T.DoubleSide,depthWrite:false,depthTest:false,
      vertexShader,fragmentShader,blending:additive?T.AdditiveBlending:T.NormalBlending
    })
    material.forceSinglePass=true
    const node=new T.Mesh(geometry,material)
    node.frustumCulled=false;node.renderOrder=scene.children.length
    scene.add(node)
    return node
  }
  const crest=layer(new T.PlaneGeometry(1,1,211,16),curtainVertex,curtainFragment)
  const drops=layer(plume(rng,reduce?84:1884,true),trailVertex,trailFragment)
  const stars=layer(plume(rng,reduce?29:279,false),trailVertex,trailFragment,true)
  const landing=layer(plume(rng,reduce?76:825,true,true),trailVertex,trailFragment)
  return t=>{
    crest.visible=t>.03&&t<1.56
    drops.visible=t>.04&&t<1.18
    stars.visible=t>.017&&t<1.35
    landing.visible=t>1.02&&t<1.59
  }
}
