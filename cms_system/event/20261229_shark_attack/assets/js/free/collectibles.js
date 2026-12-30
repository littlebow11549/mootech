import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {clamp,smooth,PI,tau,sin,cos} from './sea.js?v=sr28'
import {lacquer,paints,workshop} from './workshop.js?v=sr23'
import {supplyModel} from './supplies.js?v=sr23'
import {eventModel} from './encounters.js?v=sr23'

function shieldBubble(){
  // Fresnel edge on a closed ellipsoid, with a polar fade at the equator seam.
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.FrontSide,
    uniforms:{seconds:{value:0}},
    vertexShader:`
      varying vec3 N,V,P;
      void main(){
        N=normalize(normalMatrix*normal);
        P=position;
        vec4 view=modelViewMatrix*vec4(position,1.);
        V=view.xyz;gl_Position=projectionMatrix*view;
      }`,
    fragmentShader:`
      varying vec3 N,V,P;
      uniform float seconds;
      void main(){
        float edge=pow(1.-clamp(dot(normalize(N),normalize(-V)),0.,1.),2.);
        // Hexagonal facets on the illuminated rim, clear over the cockpit.
        vec2 q=vec2(atan(P.x,P.z)*4.41,P.y*5.1+.16*seconds);
        vec2 a=vec2(1.,1.73205),h=.5*a;
        vec2 b=mod(q,a)-h,c=mod(q-h,a)-h;
        vec2 k=abs(dot(b,b)<dot(c,c)?b:c);
        float lines=smoothstep(.451,.49,max(k.x,dot(k,vec2(.5,.866))));
        float flare=.51+.49*sin(P.y*11.-3.6*seconds);
        float f=(.15+.68*edge)*lines*(1.-smoothstep(.73,.99,abs(P.y)));
        gl_FragColor=vec4(mix(vec3(.02,.58,1.),vec3(.59,1.,1.),max(edge,f)),.029+.45*edge+f*(.37+.4*flare));
      }`
  })
  return new T.Mesh(new T.SphereGeometry(1,36,22),mat)
}

function signal(root,shader,danger){
  const p=workshop(root,shader,danger?'caution':'pick-up')
  const bright=danger?paints.pink:paints.aqua
  for(let j=0;j<4;j++){
    p.ring(0,0,0,.83,.025,bright,.12,[PI/2,0,j*PI/2],.91,1.31,13)
    p.ring(0,0,0,.72,.016,danger?paints.gold:paints.white,.23,[PI/2,0,j*PI/2+.65],.8,.64,9)
  }
  for(let j=0;j<16;j++){
    const a=tau*j/16
    p.gem(.94*cos(a),.017+.081*(j%3),.94*sin(a),.029,j%2?paints.white:bright)
  }
  return p.mesh()
}

export function makeCollectibles(scene,uniforms){
  const shader=lacquer(),entries=new Map(),root=new T.Group()
  root.name='Encounters';scene.add(root)
  function build(kind,isEvent){
    const node=new T.Group()
    node.name=kind+'-root'
    node.visible=false;root.add(node)
    const animate=(isEvent?eventModel:supplyModel)(node,shader,kind)
    return {node,animate}
  }
  const safe=signal(root,shader,false),hazard=signal(root,shader,true)
  const cover=shieldBubble(),globe=shieldBubble()
  scene.add(cover);root.add(globe)
  cover.scale.set(1.63,1.46,2.66)
  cover.visible=globe.visible=root.visible=false

  const burst=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffffff}),32)
  const tmp=new T.Object3D(),col=new T.Color()
  burst.frustumCulled=false;burst.visible=false;scene.add(burst)
  let current,lastId=null
  function particles(last,age,boat){
    const warning=last?.bad&&!last?.cleared
    burst.visible=!!(last&&(last.contact||last.cleared)&&age>=0&&age<.59)
    if(!burst.visible)return
    if(lastId!==last){
      const palette=warning?[0xff0e7e,0xffb106,0x9e25ff]:[0xe5ffff,0x49efff,0xffda3d]
      for(let i=0;i<burst.count;i++)burst.setColorAt(i,col.setHex(palette[i%3]))
      burst.instanceColor.needsUpdate=true;lastId=last
    }
    for(let i=0;i<burst.count;i++){
      const a=i*2.39996,v=age/.59,r=(.33+1.72*v)*(.62+.123*(i%5))
      tmp.position.set(boat.x+r*cos(a),.37+4*v*(1-v)*(.88+(i%6)*.39),boat.z+.98+r*sin(a))
      tmp.rotation.set(v*a,2*v,a)
      const w=(.049+.011*(i%4))*(1-v)
      tmp.scale.set(w,w*2.11,w)
      tmp.updateMatrix();burst.setMatrixAt(i,tmp.matrix)
    }
    burst.instanceMatrix.needsUpdate=true
  }
  return (g,t,boat,wide,aspect)=>{
    const e=g.supply
    const last=g.ended?null:g.lastPickup
    uniforms.vortex.value.set(0,0,0)
    particles(last,last?g.time-last.at:Infinity,boat.position)
    cover.visible=!!g.shield&&!g.ended
    if(cover.visible){
      cover.position.copy(boat.position);cover.rotation.copy(boat.rotation)
      cover.material.uniforms.seconds.value=t
    }
    root.visible=!!e
    if(!e)return
    if(current)current.visible=false
    if(!entries.has(e.kind))entries.set(e.kind,build(e.kind,e.isEvent))
    const {node,animate}=entries.get(e.kind)
    current=node;node.visible=true
    const u=clamp((g.time-e.from)/(e.at-e.from))
    const pull=g.magnet&&!e.isEvent&&!e.bad?smooth(.5,1,u):0
    const contact=!e.isEvent&&e.lane===e.side?smooth(.79,1,u):0
    const narrow=wide?1:Math.min(1,aspect/.54)
    const track=(wide?2.23:(e.isEvent?1.23:1.39)*narrow)*e.side
    const x=track+(boat.position.x-track)*Math.max(pull,contact)
    const depth=wide?8.49-2.34*u:7.11-1.43*u
    const life=smooth(0,.125,u)*(1-smooth(.907,1,u))
    const s=life*(wide?1.09:.83)
    const scale=s*narrow*(e.isEvent?wide?.865:.704:e.kind==='turbo'?.8:1)
    root.position.set(x,0,depth)
    const water=e.kind==='maelstrom'
    node.position.set(0,e.isEvent?water?.073:.039:1.19+.096*sin(6*t)+.28*contact,0)
    node.scale.setScalar(Math.max(.0001,scale))
    animate(t,u,e.side)
    if(water)uniforms.vortex.value.set(x,depth,scale*1.255)
    safe.visible=!e.bad
    hazard.visible=!!e.bad
    const wave=e.bad?hazard:safe
    wave.position.y=.118
    wave.rotation.y=t*(e.bad?-3.31:2.39)
    wave.scale.setScalar(narrow*s*(e.isEvent?1.36:1)*(.98+.061*sin(6.2*t)))
    globe.visible=e.kind==='shield'
    if(globe.visible){
      globe.position.copy(node.position);globe.scale.setScalar(.865*s)
      globe.material.uniforms.seconds.value=t
    }
  }
}
