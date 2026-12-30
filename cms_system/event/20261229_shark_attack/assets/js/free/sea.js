import {waves} from './scenery/ocean.js?v=sr29'
import {cloudDensity} from './scenery/cumulus.js?v=sr28'
import {wavePattern} from './surface-patterns.js?v=sr23'
import {mirrorGLSL} from './reflections.js?v=sr28'
import {atmosphere,atmosphereGLSL} from './atmosphere.js?v=sr36'
import {reflection} from './weather.js?v=sr36'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
export const {sin,cos,PI,sqrt,pow,abs,max,min}=Math, tau=PI*2
export const clamp=x=>min(1,max(0,x)), mix=(a,b,t)=>a+(b-a)*t
export function smooth(a,b,x){let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
function mesh(parent,geometry,material){const node=new T.Mesh(geometry,material);parent.add(node);return node}
// A periodic multi-octave texture for sea chop, sun glints, foam and clouds.
export function dice(seed=7467){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
const textureSize=512
let wavePixels
function noiseMap(){
 // Menu and voyage own their GPU textures but share immutable pixel data.
 if(!wavePixels)wavePixels=globalThis.SharkAssets?.pattern?.('wave')||wavePattern(textureSize)
 const tex=new T.DataTexture(wavePixels,textureSize,textureSize)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true
 return tex
}
export function makeWater(scene,revised=false,clouds=null){
 const uniforms={strike:{value:new T.Vector4(0,0,-1,0)},finTrack:{value:new T.Vector3()},optics:{value:new T.Vector4()},air:{value:new T.Vector4()},zenith:{value:new T.Vector3()},seconds:{value:0},climate:{value:new T.Vector4()},haze:{value:new T.Vector3()},flash:{value:0},resolution:{value:new T.Vector2()},tint:{value:new T.Vector3()},noiseTex:{value:noiseMap()},t:{value:0},boat:{value:new T.Vector3()},fish:{value:new T.Vector3()},hit:{value:0}}
 const {data,nx,ny,nz}=clouds||cloudDensity()
 const volume=new T.Data3DTexture(data,nx,ny,nz)
 volume.format=T.RGFormat
 volume.minFilter=T.LinearFilter;volume.magFilter=T.LinearFilter
 volume.unpackAlignment=1;volume.needsUpdate=true
 uniforms.cloudVolume={value:volume}
 uniforms.bonusLens={value:0}
 for(const name of atmosphere)uniforms[name]={value:new T.Vector4()}
 if(revised)Object.assign(uniforms,{vortex:{value:new T.Vector3()},mirrorMix:{value:0},mirrorMap:{value:null},mirrorClip:{value:new T.Matrix4()}})
 const sky=mesh(scene,new T.SphereGeometry(1220,32,20),new T.ShaderMaterial({
  uniforms,side:T.BackSide,depthWrite:false,
  vertexShader:`varying vec3 V;
    void main(){V=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
    varying vec3 V;uniform vec3 tint;uniform sampler2D noiseTex;
    ${atmosphereGLSL}
    void main(){
      vec3 v=normalize(V);
      gl_FragColor=vec4(weatherSky(v.xy/max(.35,-v.z)),1.);
    }`
 }))
 const grid=new T.PlaneGeometry(2,2,176,152),attr=grid.attributes.position
 for(let i=0;i<attr.count;i++){
  const x=attr.getX(i),z=attr.getY(i)
  attr.setXYZ(i,14*x+7*x**3+880*x**9,0,18*z+5*z**3+815*z**9-3)
 }
 const sea=mesh(scene,grid,new T.ShaderMaterial({
  side:T.DoubleSide,uniforms,
  vertexShader:`
   uniform float t;uniform vec4 climate,strike;varying vec3 P;varying vec2 slope;
   void main(){
    P=position;float x=P.x,z=P.z+7.7*t;
    float a=x*.87+z*1.25663706,b=-x*1.8+z*.81681409,c=x*2.8+z*2.07345115;
    P.y=(.068*sin(a)+.06*sin(b)+.027*sin(c))*(1.-smoothstep(16.,82.,-P.z));
    P.y+=climate.z*.46*sin(.55*x+.7*z)*smoothstep(6.,25.,-P.z)*(1.-smoothstep(69.,142.,-P.z));
    P.y+=.033*cos(.291*x+.53*z-1.1*t)+.014*sin(3.6*z+1.6*x);
    slope=vec2(.061*cos(a)-.108*cos(b)+.072*cos(c),.085*cos(a)+.044*cos(b)+.056*cos(c));
    if(strike.z>=.0){
      float age=strike.z;
      float front=1.11+10.46*(1.-exp(-2.43*max(.0,age-.052)));
      vec2 q=P.xz-strike.xy;
      float d=length(q)-front;
      float a=smoothstep(.009,.137,age)*(1.-smoothstep(.23,1.16,age))*strike.w;
      float crest=exp(-d*d*2.41);
      P.y+=a*(crest*.397-.183*exp(-.69*(d+.848)*(d+.848)));
      slope-=.919*a*d*crest*q/max(.004,length(q));
    }
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,
  fragmentShader:`
   uniform vec3 tint;uniform vec2 resolution;
   varying vec3 P;varying vec2 slope;
   uniform vec4 strike;uniform vec3 boat,fish,finTrack;uniform float t,hit;uniform sampler2D noiseTex;
   ${reflection}
   ${waves}
   ${revised?mirrorGLSL+'uniform vec3 vortex;':''}
   void main(){
    ${revised?`
    if(vortex.z>0.0001&&distance(P.xz,vortex.xy)<vortex.z)discard;
    `:''}
    vec3 E=cameraPosition-P;float dist=length(E);E/=dist;

    vec2 uv=vec2(P.x,P.z+7.7*t);
    vec2 n=texture2D(noiseTex,uv*vec2(.057,.10)).rg;
    vec2 m=texture2D(noiseTex,uv*vec2(.135,.32)+n*.049+vec2(.1*t,0.)).rg;
    vec2 ripple=texture2D(noiseTex,P.xz*vec2(.048,.36)+.23*n+t*.071).rg;
    vec2 gradient=slope*.81+normalWaves(uv,t,dist)*(.94+.19*climate.z);
    vec3 N=normalize(vec3(-gradient.x,1.,-gradient.y));
    vec3 c=offshore(uv,t,E,N,dist,P.y,m,ripple);
    vec2 q=P.xz-boat.xz,h=P.xz-fish.xz;
    vec2 detail=texture2D(noiseTex,uv*vec2(.49,1.4)+m*.35).rg;
    float air=smoothstep(.167,.461,strike.z)*(1.-smoothstep(.758,1.051,strike.z));
    c*=1.-(.81-.514*air)*exp(-dot(q*q,vec2(.57,.15))*(1.-air*.27))-mix(.58,.17,finTrack.x)*exp(-dot(h*h,vec2(.157,.095)));
    vec2 streak=q-vec2(.11*sin(q.y*14.),3.12);
    c+=vec3(.84,.33,.04)*exp(-dot(streak*streak,vec2(1.2,.84)))*smoothstep(.25,.73,detail.y);
    vec2 back=mat2(cos(boat.y),sin(boat.y),-sin(boat.y),cos(boat.y))*q;
    float trail=2.1-back.y;
    float edge=abs(back.x)-.43-.31*trail;
    float wake=exp(-abs(edge)/(.16+.126*max(0.,trail)))*1.75;
    wake+=.72*exp(-back.x*back.x/(1.+abs(trail)))*smoothstep(2.,4.,trail);
    wake*=(.73-.57*air)*smoothstep(-.52,.86,trail)*(1.-smoothstep(6.,21.,trail));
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
    foam=smoothstep(.097,1.,foam+(.35+.65*min(1.,foam*1.8))*((m.y-.5)*1.68+(n.y-.5)*.95+(detail.y-.5)*3.7)-.172);
    c=mix(c,mix(vec3(.34,.89,.99),vec3(1.),.5+m.x*.52),foam);
    vec3 seaColor=reflectSky(c,E,ripple.g+.092*(detail.x-.5),P.y,dist);
    ${revised?'seaColor=coastReflection(seaColor,P,N,dist,detail.g);':''}
    seaColor=mix(seaColor,c,foam*.84);
    // Dark jade, cooler reflections and a scattering veil at the plunge pools.
    float fresh=smoothstep(.77,1.,optics.w);
    if(fresh>.0){
      float froth=smoothstep(.64,.98,seaColor.r);
      seaColor*=mix(vec3(1.),vec3(.69,.71,.666),fresh*(1.-froth)*.97);
      seaColor+=fresh*vec3(.041,.063,.036)*(.7+.63*m.r);
      seaColor=mix(seaColor,vec3(.76,.842,.939),fresh*smoothstep(31.,88.,dist+4.71*(m.g-.5))*.93);
    }
    if(strike.z>=.0){
      vec2 s=P.xz-strike.xy;
      float age=strike.z;
      float range=length(s);
      float phase=range-1.11-10.46*(1.-exp(-2.43*max(.0,age-.052)));
      float lace=detail.r*.63+detail.g*.37;
      float foamFront=1.-smoothstep(.0,.21+1.11*age,abs(phase+(lace-.5)*1.23));
      float wash=smoothstep(.145,.76,m.x+lace-.49)*smoothstep(.0,1.,-phase)*(1.-smoothstep(.06,4.,-phase));
      float white=smoothstep(.0,.12,age)*(1.-smoothstep(.42,1.24,age))*strike.w;
      seaColor=mix(seaColor,vec3(.76,1.,1.),.91*white*clamp(foamFront*(.26+lace)+wash,.0,1.));
      float reflected=abs(s.x+1.62*N.x+.83*(m.g-.5));
      float spread=exp(-.716*reflected*reflected/(1.+.28*max(.0,s.y)));
      float column=spread*smoothstep(-.54,.73,s.y)*exp(-.18*abs(s.y));
      float ripples=smoothstep(.23,.83,lace+.53*N.z+.36*detail.r);
      float nearGlow=exp(-.151*range*range);
      float flash=smoothstep(.0,.096,age)*(1.-smoothstep(.141,.831,age))*strike.w;
      seaColor*=1.-flash*column*.51;
      seaColor+=mix(vec3(1.61,.799,.147),vec3(1.14,.257,.033),smoothstep(.13,.54,age))*
        flash*(nearGlow*.47+column*(.12+2.13*ripples));
    }
    gl_FragColor=vec4(seaColor,1.);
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
