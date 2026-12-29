import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
export const {sin,cos,PI,sqrt,pow,abs,max,min}=Math, tau=PI*2
export const clamp=x=>min(1,max(0,x)), mix=(a,b,t)=>a+(b-a)*t
export function smooth(a,b,x){let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
function mesh(parent,geometry,material){const node=new T.Mesh(geometry,material);parent.add(node);return node}
// A periodic multi-octave texture for sea chop, sun glints, foam and clouds.
export function dice(seed=7467){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function noiseMap(){
 const n=256,arr=new Uint8Array(n*n*4),rand=dice()
 const layers=[2,4,8,16,32,64,128].map(k=>{
  const a=Float32Array.from({length:k*k},rand)
  function sample(x,y){return a[(x%k)+k*(y%k)]}
  return (x,y)=>{
   x*=k/n;y*=k/n
   const i=x|0,j=y|0,tx=smooth(0,1,x-i),ty=smooth(0,1,y-j)
   return mix(mix(sample(i,j),sample(i+1,j),tx),mix(sample(i,j+1),sample(i+1,j+1),tx),ty)
  }
 })
 for(let i=0;i<n*n;i++){
  let [a,b,c,d,e,f,g]=layers.map(fn=>fn(i%n,i/n|0))
  arr.set([255*(.35*a+.24*b+.17*c+.115*d+.07*e+.04*f+.015*g),255*(.31*c+.24*d+.19*e+.16*f+.10*g),255*rand(),255],4*i)
 }
 const tex=new T.DataTexture(arr,n,n)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true
 return tex
}
export const bayShader=`
  uniform vec2 resolution;
  uniform sampler2D backdrop;
  uniform float pan;
  uniform vec3 tint;
  vec3 bay(){
    vec2 uv=gl_FragCoord.xy/resolution;
    bool wide=resolution.x>resolution.y;
    float x=.50+(uv.x-.50)*(wide?.96:.58)+pan;
    float t=uv.y-.635;
    float y=wide?t*1.97+.29:t*2.82+.29;
    if(y>.94)y=.94+.06*(1.-exp(-17.*(y-.94)));
    vec3 img=texture2D(backdrop,vec2(x,min(1.,y))).rgb;
    vec3 upper=mix(vec3(.018,.255,.64),vec3(.03,.48,.83),x);
    return mix(img,upper,smoothstep(.858,1.,y))*tint;
  }
`
export function makeWater(scene,backdrop){
 const uniforms={backdrop:{value:backdrop},resolution:{value:new T.Vector2()},pan:{value:0},tint:{value:new T.Vector3()},noiseTex:{value:noiseMap()},t:{value:0},boat:{value:new T.Vector3()},fish:{value:new T.Vector3()},hit:{value:0}}
 const sky=mesh(scene,new T.SphereGeometry(115,32,20),new T.ShaderMaterial({
  uniforms,side:T.BackSide,depthWrite:false,
  vertexShader:`varying vec3 V;
    void main(){V=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:bayShader+'void main(){gl_FragColor=vec4(bay(),1.);}'
 }))
 const grid=new T.PlaneGeometry(2,2,108,96),attr=grid.attributes.position
 for(let i=0;i<attr.count;i++){
  const x=attr.getX(i),z=attr.getY(i)
  attr.setXYZ(i,17*x+65*x**7,0,18*z+62*z**7-3)
 }
 const sea=mesh(scene,grid,new T.ShaderMaterial({
  side:T.DoubleSide,uniforms,
  vertexShader:`
   uniform float t;varying vec3 P;varying vec2 slope;
   void main(){
    P=position;float x=P.x,z=P.z+10.*t;
    float a=x*.87+z*1.25663706,b=-x*1.8+z*.81681409,c=x*2.8+z*2.07345115;
    P.y=.084*sin(a)+.072*sin(b)+.034*sin(c);
    slope=vec2(.073*cos(a)-.13*cos(b)+.095*cos(c),.106*cos(a)+.059*cos(b)+.07*cos(c));
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,
  fragmentShader:bayShader+`
   varying vec3 P;varying vec2 slope;
   uniform vec3 boat,fish;uniform float t,hit;uniform sampler2D noiseTex;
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
    vec2 q=P.xz-boat.xz,h=P.xz-fish.xz;
    vec2 detail=texture2D(noiseTex,uv*vec2(.49,1.4)+m*.35).rg;
    c+=.145*(detail.x-.52)+.22*(detail.y-.52);
    c+=vec3(.8,.95,1.)*smoothstep(.69,.87,detail.y+.29*(N.z-.1));
    c*=1.-.81*exp(-dot(q*q,vec2(.57,.15)))-.58*exp(-dot(h*h,vec2(.157,.095)));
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
    foam=smoothstep(.12,.98,foam+(m.y-.5)*2.1+(n.y-.5)*1.1+(detail.y-.5)*2.7-.23);
    c=mix(c,mix(vec3(.34,.89,.99),vec3(1.),.5+m.x*.52),foam);
    c=mix(c,vec3(.22,.63,.91),smoothstep(25.,84.,dist)*.84);
    float v=gl_FragCoord.y/resolution.y;
    c+=vec3(.28,.5,.65)*smoothstep(.65,.94,n.y)*smoothstep(.36,.65,v);
    c=mix(c,c*vec3(.75,1.28,1.12),smoothstep(.27,.6,v));
    gl_FragColor=vec4(mix(c*tint,bay(),smoothstep(.535,.615,v)),1.);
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
 return (time,camera,boat,fish,contact,impact,canvas,zone)=>{
  for(const {node,hull} of curls){
    const target=hull?boat:fish
    node.position.set(target.position.x,hull?0:Math.min(0,fish.position.y),target.position.z)
    node.rotation.y=target.rotation.y
    node.material.uniforms.force.value=hull?boat.position.y:1+impact
    node.visible=hull?boat.position.y<1:contact>0
  }
  uniforms.resolution.value.set(canvas.width,canvas.height)
  uniforms.pan.value=camera.position.x*.013
  uniforms.tint.value.fromArray([[1,1,1],[.86,1.06,1.03],[1.21,.74,.54],[.57,.69,.83],[.33,.46,.78]][zone])
  sky.position.copy(camera.position);uniforms.t.value=time
  uniforms.boat.value.set(boat.position.x,boat.rotation.y,boat.position.z)
  uniforms.fish.value.set(fish.position.x,contact,fish.position.z)
  uniforms.hit.value=impact
 }
}
