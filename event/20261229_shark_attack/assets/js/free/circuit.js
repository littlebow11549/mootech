import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {lapLength,sectorLength} from './race.mjs'
import {dice,smooth,tau} from './sea.js'

const {sin,cos,abs}=Math
const radius=lapLength/tau
const tones=[[1,1,1],[.83,1.06,1.04],[1.18,.72,.49],[.53,.68,.85],[.32,.43,.81]]
export function relativeArc(s,d){
  return ((s-d)%lapLength+1.5*lapLength)%lapLength-.5*lapLength
}

// The boat is the moving origin. Rotate the island chain into its tangent
// frame each tick, keeping water and animation coordinates close to zero.
export function makeCircuit(scene,coast,shared){
  const rand=dice(151),stations=[],tone=shared.tint.value
  const surf=new T.ShaderMaterial({side:T.DoubleSide,uniforms:shared,vertexShader:`
    varying vec3 P,N,C;
    attribute vec3 pigment;
    void main(){
      P=position;N=normal;C=pigment;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 P,N,C;
    uniform vec3 tint;
    uniform float t;
    uniform sampler2D noiseTex,atlas;
    void main(){
      vec3 n=normalize(N);
      vec2 uv=(abs(n.x)>abs(n.z)?P.zy:P.xy)*.063;
      float rock=texture2D(noiseTex,uv).g;
      float a=.55+.57*max(0.,dot(n,normalize(vec3(.76,.79,.38))));
      vec3 c=C*a*(.59+.8*rock);
      vec2 tile=abs(fract(uv*.61)*2.-1.);
      vec3 cliff=texture2D(atlas,vec2(.344,.501)+vec2(.031,.069)*tile).rgb;
      c*=.51+.71*cliff;
      if(C.g>C.r&&C.g<1.)c*=.5+texture2D(atlas,vec2(.708,.337)+tile*.021).rgb;
      if(C.r<.4&&C.g<C.r&&rock>.57)c+=vec3(1.,.26,.01)*smoothstep(.57,.75,rock)*max(0.,tint.x-1.)*6.;
      if(C.r>1.)c+=C*(.72+.17*sin(3.*t+P.x));
      else c=mix(c,vec3(.73,.98,1.),.57*(1.-smoothstep(.0,.75,P.y)));
      gl_FragColor=vec4(mix(c,vec3(.66,.86,1.),smoothstep(55.,390.,1./gl_FragCoord.w))*tint,1.);
    }`})
  const stone=[.57,.49,.39],green=[.34,.63,.085],basalt=[.27,.22,.26],lava=[1.7,.36,.015]
  // Individual sectors share one material and a bounded number of draws.
  function station(distance,offset,zone,type){
    const pos=[],pigment=[],idx=[]
    function patch(cols,rows,paint,make){
      const first=pos.length/3
      for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
        const u=i/cols,v=j/rows
        pos.push(...make(u,v));pigment.push(...paint)
        const q=first+j*(cols+1)+i
        if(i*j)idx.push(q-cols-2,q-cols-1,q,q-cols-2,q,q-1)
      }
    }
    function mound(x,y,z,r,h,c,cap=0){
      const phase=rand()*tau
      patch(16,7,c,(u,v)=>{
        const a=tau*u
        const rough=1+.093*sin(3*a+phase)+.055*cos(7*a+v*6)+.07*sin(6*a+v+phase)
        const w=r*(cap?1-v*(1-cap):Math.cos(v*1.57))*rough
        return [x+w*sin(a),y+h*(v+.056*sin(5*a+phase)*sin(v*3.14)),z+w*.76*cos(a)]
      })
    }
    if(type==='arch'){
      const r=24,h=27
      patch(52,16,stone,(u,v)=>{
        const a=u*Math.PI,b=v*tau,w=5.6+.7*sin(13*a+3*b)+.8*cos(8*b+a*4)
        return [(r+w*cos(b))*cos(a),(h+w*cos(b))*sin(a)-1,-w*1.3*sin(b)]
      })
      for(let j=0;j<34;j++){
        const a=.19+j*.083
        mound(28*cos(a),30*sin(a)-1,0,3.3+rand()*2,2+rand()*3,green)
      }
    }else if(type==='cone'){
      mound(0,-1,0,76,56,basalt,.16)
      mound(0,53,0,13,3,lava)
      for(let j=0;j<8;j++){
        patch(1,24,lava,(u,v)=>{
          const a=j*.78+.062*sin(v*14+j)+.012*sin(v*57)+u*.05
          return [(14+v*66)*sin(a),54-53*v,(14+v*66)*cos(a)*.76]
        })
      }
    }else{
      for(let j=0;j<7;j++){
        const x=rand()*21-11,z=rand()*20-10,r=3+rand()*6
        const h=(zone===3?2.8:1)*r*(.55+rand()*.84)
        mound(x,-.6,z,r,h,zone>1?basalt:stone)
        if(zone===1||zone===0)mound(x,h*.64-.4,z,r*.85,h*.44,green)
        if(zone===4)mound(x,h-.85,z,.79,.76,[1.18,1.51,2.82])
      }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('pigment',new T.Float32BufferAttribute(pigment,3))
    geo.setIndex(idx);geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,surf)
    mesh.name=type+' at '+distance
    scene.add(mesh)
    stations.push({mesh,distance,offset})
  }
  for(let j=0;j<5;j++){
    const start=sectorLength*j
    for(let i=0;i<11;i++){
      const d=start+39+i*64
      if(d>lapLength-540||d<140)continue
      station(d,(i%2?1:-1)*(33+rand()*34),j,'reef')
    }
  }
  for(const s of [280,1160,2470,3080])station(s,0,1,'arch')
  station(1690,117,2,'cone');station(2040,-113,2,'cone')
  return (g,wide,camera)=>{
    const d=g.distance%lapLength
    const k=g.zone,m=smooth(.75,1,g.sector-k)
    tone.fromArray(tones[k])
    const target=tones[(k+1)%tones.length]
    tone.x+=(target[0]-tone.x)*m;tone.y+=(target[1]-tone.y)*m;tone.z+=(target[2]-tone.z)*m
    for(const {mesh,distance,offset} of stations){
      const arc=relativeArc(distance,d)
      mesh.visible=arc>=-375&&arc<22
      if(!mesh.visible)continue
      const a=arc/radius
      mesh.position.set((radius+offset)*cos(a)-radius,0,(radius+offset)*sin(a))
      mesh.rotation.y=-a
      mesh.scale.y=Math.max(.001,smooth(-375,-290,arc))
    }
    const journey=relativeArc(d,0)
    const a=journey/radius
    coast.visible=journey>=-93&&journey<231
    if(coast.visible){
      const scale=wide?4.78:7.84
      const z=16-16*scale
      const lift=smooth(-93,-31,journey)*(1-smooth(32,168,journey))
      coast.scale.set((wide?1.045:.515)*scale,(wide?2.875:3.2),scale)
      coast.position.set(radius*(cos(a)-1)+z*sin(a),0,-radius*sin(a)+z*cos(a))
      coast.rotation.y=a
      coast.userData.strength.value=lift
      coast.worldToLocal(coast.userData.eye.copy(camera.position))
    }
    // A mild turn into the bend as the chase camera trails the boat.
    camera.rotateZ(.018*sin(tau*d/lapLength*5))
  }
}
