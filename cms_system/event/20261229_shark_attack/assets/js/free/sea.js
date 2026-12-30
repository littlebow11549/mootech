import {mirrorGLSL} from './reflections.js?v=sr20'
import {skyEffects,reflection} from './weather.js?v=sr16'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
export const {sin,cos,PI,sqrt,pow,abs,max,min}=Math, tau=PI*2
export const clamp=x=>min(1,max(0,x)), mix=(a,b,t)=>a+(b-a)*t
export function smooth(a,b,x){let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
function mesh(parent,geometry,material){const node=new T.Mesh(geometry,material);parent.add(node);return node}
// A periodic multi-octave texture for sea chop, sun glints, foam and clouds.
export function dice(seed=7467){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
const textureSize=512
let wavePixels
function wavePattern(n){
 const arr=new Uint8Array(n*n*4),rand=dice()
 const layers=[2,4,8,16,32,64,128,256].map(k=>{
  const a=Float32Array.from({length:k*k},rand)
  function sample(x,y){return a[(x%k)+k*(y%k)]}
  return (x,y)=>{
   x*=k/n;y*=k/n
   const i=x|0,j=y|0,tx=smooth(0,1,x-i),ty=smooth(0,1,y-j)
   return mix(mix(sample(i,j),sample(i+1,j),tx),mix(sample(i,j+1),sample(i+1,j+1),tx),ty)
  }
 })
 const [l0,l1,l2,l3,l4,l5,l6,l7]=layers
 for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++){
  const a=l0(x,y),b=l1(x,y),c=l2(x,y),d=l3(x,y),e=l4(x,y),f=l5(x,y),g=l6(x,y),h=l7(x,y)
  arr[i++]=255*(.35*a+.24*b+.17*c+.115*d+.07*e+.04*f+.015*g)
  arr[i++]=255*(.31*c+.24*d+.19*e+.16*f+.06*g+.04*h)
  arr[i++]=255*rand()
  arr[i++]=255
 }
 return arr
}
function noiseMap(){
 // Menu and voyage own their GPU textures but share immutable pixel data.
 if(!wavePixels)wavePixels=wavePattern(textureSize)
 const tex=new T.DataTexture(wavePixels,textureSize,textureSize)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true
 return tex
}
export function makeWater(scene,revised=false){
 const uniforms={finTrack:{value:new T.Vector3()},optics:{value:new T.Vector4()},air:{value:new T.Vector4()},zenith:{value:new T.Vector3()},seconds:{value:0},climate:{value:new T.Vector4()},haze:{value:new T.Vector3()},flash:{value:0},resolution:{value:new T.Vector2()},tint:{value:new T.Vector3()},noiseTex:{value:noiseMap()},t:{value:0},boat:{value:new T.Vector3()},fish:{value:new T.Vector3()},hit:{value:0}}
 if(revised)Object.assign(uniforms,{mirrorMix:{value:0},mirrorMap:{value:null},mirrorClip:{value:new T.Matrix4()}})
 const sky=mesh(scene,new T.SphereGeometry(1220,32,20),new T.ShaderMaterial({
  uniforms,side:T.BackSide,depthWrite:false,
  vertexShader:`varying vec3 V;
    void main(){V=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
    varying vec3 V;uniform vec3 tint;uniform sampler2D noiseTex;
    ${skyEffects}
    void main(){
      vec3 v=normalize(V);
      vec3 col=mix(vec3(.86,.985,1.),vec3(.075,.63,1.),smoothstep(-.10,.10,v.y));
      col=mix(col,vec3(.018,.31,.78),smoothstep(.05,.34,v.y));
      vec3 sun=normalize(vec3(.39,.21,-1.));
      vec2 u=v.xy/vec2(1.,.65)+vec2(seconds*.009,0.);
      float a=texture2D(noiseTex,u*.77).r+.36*texture2D(noiseTex,u*2.1).r+.11*texture2D(noiseTex,u*5.5).g;
      float cloud=smoothstep(.69,.79,a+.01)*(1.-smoothstep(.065,.218,v.y));
      col=mix(col,mix(vec3(.59,.83,1.),vec3(1.,.99,.93),smoothstep(.68,.825,a)),cloud);
      col+=vec3(1.,.91,.61)*pow(max(dot(v,sun),0.),260.)*.7;
      col+=vec3(1.,.94,.65)*pow(max(dot(v,sun),0.),10.)*.38;
      col+=vec3(.25,.31,.36)*smoothstep(.5,.76,texture2D(noiseTex,v.xy*vec2(.8,5.)+vec2(seconds*.007,0.)).r)*.38;
      float heading=atan(v.x-.77,v.y-.54);
      float shafts=texture2D(noiseTex,vec2(heading*.62,.12)).g;
      col+=vec3(.99,.81,.44)*smoothstep(.3,.82,shafts)*smoothstep(.33,.9,v.x+v.y*.63)*.38;
      gl_FragColor=vec4(weatherSky(col,v),1.);
    }`
 }))
 const grid=new T.PlaneGeometry(2,2,108,96),attr=grid.attributes.position
 for(let i=0;i<attr.count;i++){
  const x=attr.getX(i),z=attr.getY(i)
  attr.setXYZ(i,17*x+890*x**7,0,18*z+815*z**7-3)
 }
 const sea=mesh(scene,grid,new T.ShaderMaterial({
  side:T.DoubleSide,uniforms,
  vertexShader:`
   uniform float t;uniform vec4 climate;varying vec3 P;varying vec2 slope;
   void main(){
    P=position;float x=P.x,z=P.z+10.*t;
    float a=x*.87+z*1.25663706,b=-x*1.8+z*.81681409,c=x*2.8+z*2.07345115;
    P.y=(.084*sin(a)+.072*sin(b)+.034*sin(c))*(1.-smoothstep(18.,74.,-P.z));
    P.y+=climate.z*.46*sin(.55*x+.7*z)*smoothstep(6.,25.,-P.z)*(1.-smoothstep(69.,142.,-P.z));
    slope=vec2(.073*cos(a)-.13*cos(b)+.095*cos(c),.106*cos(a)+.059*cos(b)+.07*cos(c));
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,
  fragmentShader:`
   uniform vec3 tint;uniform vec2 resolution;
   varying vec3 P;varying vec2 slope;
   uniform vec3 boat,fish,finTrack;uniform float t,hit;uniform sampler2D noiseTex;
   ${reflection}
   ${revised?mirrorGLSL:''}
   void main(){
    vec3 E=cameraPosition-P;float dist=length(E);E/=dist;

    vec2 uv=vec2(P.x,P.z+10.*t);
    vec2 n=texture2D(noiseTex,uv*vec2(.057,.10)).rg;
    vec2 m=texture2D(noiseTex,uv*vec2(.135,.32)+n*.049+vec2(.1*t,0.)).rg;
    vec3 N=normalize(vec3(-slope.x+(n.y-.5)*.6+(m.y-.5)*.44,1.,-slope.y+(m.x-.5)*.8+(n.x-.5)*.4));
    vec3 R=reflect(-E,N);
    float fres=pow(1.-clamp(dot(E,N),0.,1.),3.);
    vec3 c=mix(vec3(.0,.19,.51),vec3(.0,.77,.826),clamp(.45+P.y*1.5+1.12*(m.x-.48)+.65*N.z,0.,1.));
    c=mix(c,vec3(.15,.6,.904),fres*.8);
    c+=vec3(.54,.94,1.)*smoothstep(.29,.71,R.y)*.225;
    float spec=max(0.,dot(R,normalize(vec3(.47,.47,-.84))));
    c+=vec3(1.,.98,.91)*(pow(spec,265.)*1.65+pow(spec,28.)*.14);
    c+=vec3(.7,.99,1.)*smoothstep(.75,.89,m.y+P.y*.76)*.48;
    float near=clamp(10./max(7.,16.-P.z),0.,1.);
    c=mix(c*vec3(.74,.99,.92),mix(vec3(.01,.67,.8),vec3(.0,.83,.79),m.y),.18+.14*near);
    vec2 q=P.xz-boat.xz,h=P.xz-fish.xz;
    vec2 detail=texture2D(noiseTex,uv*vec2(.49,1.4)+m*.35).rg;
    c+=.145*(detail.x-.52)+.22*(detail.y-.52);
    c+=vec3(.8,.95,1.)*smoothstep(.69,.87,detail.y+.29*(N.z-.1));
    c*=1.-.81*exp(-dot(q*q,vec2(.57,.15)))-mix(.58,.17,finTrack.x)*exp(-dot(h*h,vec2(.157,.095)));
    vec2 streak=q-vec2(.11*sin(q.y*14.),3.12);
    c+=vec3(.84,.33,.04)*exp(-dot(streak*streak,vec2(1.2,.84)))*smoothstep(.25,.73,detail.y);
    vec2 back=mat2(cos(boat.y),sin(boat.y),-sin(boat.y),cos(boat.y))*q;
    float trail=2.1-back.y;
    float edge=abs(back.x)-.43-.31*trail;
    float wake=exp(-abs(edge)/(.16+.126*max(0.,trail)))*1.75;
    wake+=.72*exp(-back.x*back.x/(1.+abs(trail)))*smoothstep(2.,4.,trail);
    wake*=.73*smoothstep(-.52,.86,trail)*(1.-smoothstep(6.,21.,trail));
    float crest=abs(length(h*vec2(1.,.81))-2.04-hit*1.45);
    float foam=wake+exp(-crest*1.42)*fish.y*(1.12+hit);
    if(finTrack.x>0.){
      // Calm engine, twin crests diverging from the moving blade and a filament of bubbles.
      vec2 local=mat2(finTrack.z,finTrack.y,-finTrack.y,finTrack.z)*h;
      float d=.38-local.y;
      float e=abs(abs(local.x)-(.09+.234*d+.033*sin(13.*d-17.*t)));
      float ribbon=exp(-e/(.06+.048*max(0.,d)))*(1.-smoothstep(.6,4.1,d));
      float plume=exp(-abs(local.x)*3.1)*smoothstep(.5,1.35,d)*(1.-smoothstep(1.,6.3,d));
      float line=(ribbon*1.89+plume*.68)*smoothstep(-.27,.25,d);
      float hull=.44*exp(-abs(length(back*vec2(1.,.46))-1.12)*8.);
      foam=mix(foam,hull+line,finTrack.x);
    }
    foam=smoothstep(.12,.98,foam+(m.y-.5)*2.1+(n.y-.5)*1.1+(detail.y-.5)*2.7-.23);
    c=mix(c,mix(vec3(.34,.89,.99),vec3(1.),.5+m.x*.52),foam);
    c=mix(c,vec3(.01,.59,.76)+vec3(.13,.39,.36)*m.x,smoothstep(25.,96.,dist)*.51);
    c+=vec3(.35,.82,.99)*smoothstep(.58,.74,texture2D(noiseTex,vec2(P.x*.086,P.z*.38+t*.11)).g)*.65;
    vec2 ripple=texture2D(noiseTex,P.xz*vec2(.048,.36)+.23*n+t*.071).rg;
    vec2 chop=texture2D(noiseTex,P.xz*vec2(.011,.025)+vec2(.02*t,0.)).rg;
    c+=vec3(.35,.7,.63)*(chop.g-.5)*smoothstep(16.,65.,dist);
    c+=vec3(.52,1.,.93)*(ripple.g-.52)*.55;
    c+=vec3(.81,.98,.95)*smoothstep(.67,.79,ripple.g+.082*N.z);
    float v=gl_FragCoord.y/resolution.y;
    c+=vec3(.28,.5,.65)*smoothstep(.65,.94,n.y)*smoothstep(.36,.65,v);
    c=mix(c,c*vec3(.77,1.08,1.04),smoothstep(.27,.6,v));
    vec3 seaColor=reflectSky(c,E,ripple.g,P.y,dist);
    ${revised?'seaColor=coastReflection(seaColor,P,N,dist,detail.g);':''}
    gl_FragColor=vec4(mix(seaColor,c,foam*.84),1.);
   }`
 }))
 // Curled bow waves with a broken lip. Kept in the same water plane as the hull.
 const curls=[]
 for(let side of [-1,1])for(let hull of [true,false]){
   const mat=new T.ShaderMaterial({
     transparent:true,side:T.DoubleSide,depthWrite:false,
     uniforms:{noiseTex:uniforms.noiseTex,t:uniforms.t,force:{value:0},side:{value:side},hull:{value:hull?1:0}},
     vertexShader:`
       uniform float t,force,hull,side;varying vec2 v;
       void main(){
         v=uv;float u=v.x,f=v.y;
         float z=mix(3.3,2.24,hull)-u*mix(6.5,5.,hull);
         float slope=sin(3.14159*u);
         float crest=slope*(.75+.21*sin(13.*u-12.*t)+.14*sin(25.*u-16.*t));
         float x=mix(1.35,.21,hull)+pow(u,.7)*mix(2.2,1.59,hull)+f*(.2+slope*1.12);
         float y=crest*sin(2.72*f)*(.52+force*.38)-.08+.07*sin(26.*u+f*4.-t*12.);
         gl_Position=projectionMatrix*modelViewMatrix*vec4(side*x,y,z,1.);
       }`,
     fragmentShader:`
       varying vec2 v;uniform sampler2D noiseTex;uniform float t;
       void main(){
         vec2 p=vec2(v.x-t*.72,v.y-t*.54);
         float n=texture2D(noiseTex,p*vec2(.94,.22)).g;
         float w=texture2D(noiseTex,p*vec2(2.1,.83)).g;
         float a=smoothstep(.15,.45,n+w*.6-.63*v.y)*smoothstep(.0,.23,v.x)*(1.-smoothstep(.72,1.,v.x));
         gl_FragColor=vec4(mix(vec3(.27,.8,.99),vec3(1.),smoothstep(.27,.92,w+.45*v.y)),.93*a);
       }`
   })
   curls.push({node:mesh(scene,new T.PlaneGeometry(1,1,44,9),mat),hull})
 }
 sea.frustumCulled=false
 function update(time,camera,boat,fish,contact,impact,canvas,patrol=0){
  uniforms.finTrack.value.set(patrol,sin(fish.rotation.y),cos(fish.rotation.y))
  for(const {node,hull} of curls){
    const target=hull?boat:fish
    node.position.set(target.position.x,hull?0:Math.min(0,fish.position.y),target.position.z)
    node.rotation.y=target.rotation.y
    node.material.uniforms.force.value=hull?boat.position.y:1+impact
    node.visible=hull?boat.position.y<1&&patrol<.93:contact>0
    if(hull)node.scale.y=1-.92*patrol
  }
  uniforms.resolution.value.set(canvas.width,canvas.height)

  sky.position.copy(camera.position);uniforms.t.value=time
  uniforms.boat.value.set(boat.position.x,boat.rotation.y,boat.position.z)
  uniforms.fish.value.set(fish.position.x,contact,fish.position.z)
  uniforms.hit.value=impact
 }
 return {update,uniforms}
}
