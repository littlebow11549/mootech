import {makeCircuit} from './circuit.js?v=sr09b'
import {loadBay} from './bay.js?v=sr09b'
import {createExpression,expressionAt} from './expression.js?v=sr09'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {GLTFLoader} from '../../../../20261222_porters_surprise/assets/js/vendor/GLTFLoader.js'
import {mergeGeometries} from '../../../../20261222_porters_surprise/assets/js/vendor/BufferGeometryUtils.js'
import {makeWater,dice,smooth,clamp} from './sea.js?v=sr09'

const {sin,cos,PI}=Math
// Paired floating course markers recede into the wake in world space.
function markers(scene){
  const pieces=[]
  function ring(top,bottom,height,y,col){
    const g=new T.CylinderGeometry(top,bottom,height,24)
    g.translate(0,y,0)
    const c=new T.Color(col),attr=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3)
    for(let i=0;i<attr.count;i++)attr.setXYZ(i,c.r,c.g,c.b)
    g.setAttribute('color',attr);pieces.push(g)
  }
  ring(.44,.34,.38,.1,0xff4015);ring(.445,.445,.11,.185,0xfffbd6)
  ring(.18,.34,.47,.49,0xff6711);ring(.215,.27,.15,.57,0xfffee6)
  ring(.08,.14,.32,.86,0xc92316);ring(.11,.11,.1,1.03,0xffde45)
  const mesh=new T.InstancedMesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true}),14)
  scene.add(mesh);mesh.frustumCulled=false
  const obj=new T.Object3D()
  return (t,wide)=>{
    for(let j=0;j<14;j++){
      const z=10-((j>>1)*10+t*9)%70
      obj.position.set((j%2?1:-1)*(wide?5.45:4.2),.12*sin(3*t+j),z)
      obj.scale.setScalar(smooth(-29,-20,z));obj.rotation.z=.12*cos(t*4+j);obj.updateMatrix();mesh.setMatrixAt(j,obj.matrix)
    }
    mesh.instanceMatrix.needsUpdate=true
  }
}
function spray(scene){
  const count=1120, rand=dice(235), points=new T.BufferGeometry()
  const pos=new T.BufferAttribute(new Float32Array(count*3),3)
  const seeds=Float32Array.from({length:count*4},rand)
  points.setAttribute('position',pos)
  const foam=new T.Points(points,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{size:{value:9}},
    vertexShader:'uniform float size;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(size/-v.z,1.,26.);}',
    fragmentShader:'void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.86,.99,1.,.84*(1.-smoothstep(.19,.5,r)));}'
  }))
  foam.frustumCulled=false;scene.add(foam)
  return (t,boat,fish,impact,boost,height)=>{
    foam.material.uniforms.size.value=height*.082
    for(let i=0;i<count;i++){
      const k=i*4, aft=i<690,base=aft?boat:fish,side=i%2?1:-1
      const f=(seeds[k]+t*(1.2+seeds[k+1]))%1
      const y=4*f*(1-f)*seeds[k+2]
      const z=aft?1.87-seeds[k+3]*3-f*2.3:3-seeds[k+3]*4-f*3
      pos.setXYZ(i,base.x+side*((aft?.8:2.05)+f*(.72+seeds[k+1]*1.9))+z*(aft?boat.yaw:0),
        (aft?.04:Math.min(0,fish.y+.3))+y*(aft?(boost?1.6:.88):1+impact*1.9),base.z+z)
    }
    pos.needsUpdate=true
  }
}
export async function createWorld(canvas,buildEffects,progress){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(48,1,.15,1400)
  const sun=new T.DirectionalLight(0xfff1d4,1.84);sun.position.set(5,9,6)
  const rim=new T.DirectionalLight(0xc1efff,2.8);rim.position.set(-3,5,-6)
  const sky=new T.HemisphereLight(0xeeffff,0xb6e8ff,1.52)
  scene.add(sun,sky,rim);scene.fog=new T.FogExp2(0x8fddff,.012)
  const loader=new GLTFLoader()
  let loaded=0
  const [buildBay,sharkGLB,boatGLB]=await Promise.all([
    loadBay(loader),
    loader.loadAsync(EVENT_CONFIG.models.shark),loader.loadAsync(EVENT_CONFIG.models.boat)
  ].map(asset=>asset.then(data=>{progress?.(24+20*++loaded);return data})))
  const fish=sharkGLB.scene,boat=boatGLB.scene
  scene.add(fish,boat)
  const mixer=new T.AnimationMixer(fish)
  const express=createExpression(fish)
  const actions=['chase_swim','lunge_bite','miss_recover'].map((name,i)=>{
    const clip=T.AnimationClip.findByName(sharkGLB.animations,name)
    // The source starts at Blender frame 1. Remove the common leading 1/24 s, never rescale the rig.
    const offset=Math.min(...clip.tracks.map(track=>track.times[0]))
    for(const times of new Set(clip.tracks.map(t=>t.times))){
      for(let k=0;k<times.length;k++)times[k]-=offset
    }
    clip.resetDuration()
    const action=mixer.clipAction(clip)
    action.setLoop(i?T.LoopOnce:T.LoopRepeat,i?1:Infinity)
    action.clampWhenFinished=true;action.paused=true;action.play()
    return action
  })
  const {update:sea,uniforms}=makeWater(scene),foam=spray(scene),buoys=markers(scene)
  const coast=buildBay(scene,uniforms)
  const circuit=makeCircuit(scene,coast,uniforms)
  const effects=buildEffects?.(scene)
  let time=0,water=0,quality=1,width=0,height=0
  function size(q=quality){
    if(!canvas.clientWidth||!canvas.clientHeight)return
    quality=q;width=canvas.clientWidth;height=canvas.clientHeight
    const ratio=Math.min(devicePixelRatio,2,Math.sqrt(1550000/(width*height)))*quality
    renderer.setSize(Math.round(width*ratio),Math.round(height*ratio),false)
    camera.aspect=width/height;camera.fov=camera.aspect>1?50:51
    if(effects){
      const wide=canvas.dataset.wide==='true'
      camera.clearViewOffset()
      camera.fov=wide?35:Math.max(36,32/camera.aspect)
      if(wide)camera.setViewOffset(width,height,-width*.17,0,width,height)
    }
    camera.updateProjectionMatrix()
  }
  function chasePose(g,crash,review){
    const a=g.attack,u=g.left,age=g.last?g.time-g.last.at:99
    const fake=a.type==='fake'?smooth(1.7,1.28,u)*smooth(.88,1.18,u):0
    const dive=a.type==='dive'?smooth(2,1.37,u)*smooth(.1,.9,u):0
    const active=Math.max(0,1-u/Math.min(1.2,a.window+.2))
    const bite=smooth(0,.36,active), recovery=smooth(0,.18,age)*(1-smooth(1.22,1.75,age))
    const elapsed=g.ended?crash:age
    const follow=g.last?smooth(.78,0,elapsed):0
    const hit=g.ended?smooth(.72,0,crash):Math.max(smooth(.6,1,active),follow)
    const lunge=g.ended?1-smooth(.22,.65,crash):Math.max(bite,1-smooth(0,.26,age))
    const miss=review?review.miss:g.ended?0:recovery*(1-lunge)
    const snap=review?review.bite:lunge
    const turn=g.choice?smooth(0,.18,g.early-u)*g.choice:(g.last?.d||0)*(1-smooth(.16,.68,age))
    const side=g.ended?a.side*hit:(a.side*(bite-fake)+(g.last?.side||0)*follow)
    return {turn,side,hit,dive,miss,snap,flip:g.ended?smooth(.04,1.18,crash):0,
      bt:review?review.bt:active>0&&!g.ended?active*1.16:1.16+elapsed,mt:review?review.mt:age,
      pose:expressionAt(g,time,review,crash)}
  }
  function draw(g,dt,crash=0,review=null,shot=null){
    if(width!==canvas.clientWidth||height!==canvas.clientHeight)size()
    const wide=shot?g.wide:width>height
    const boost=shot?shot.boost:g.boost>0?Math.min(1,5*g.boost,5*(3-g.boost)):0
    time+=dt;water+=dt*(shot?shot.swell:1+boost)
    const {turn,side,hit,dive,miss,snap,flip,bt,mt,pose}=shot||chasePose(g,crash,review)
    const air=shot?shot.air:sin(PI*flip)
    // The race clock owns contact, even at low FPS. Sample clamped single shots with mixer weights.
    const weights=[(1-snap)*(1-miss),snap,miss*(1-snap)]
    const times=[time%2,bt,mt]
    actions.forEach((act,i)=>{act.time=Math.min(act.getClip().duration,Math.max(0,times[i]));act.setEffectiveWeight(weights[i])})
    mixer.update(0)
    express(...pose)
    const dominant=actions[weights.indexOf(Math.max(...weights))].getClip().name
    if(canvas.dataset.clip!==dominant)canvas.dataset.clip=dominant
    const sy=1.27+sin(time*3.3)*.155+hit*.82-dive*3.98-boost*.66
    fish.position.set(side*.99+.33*sin(time*1.57),sy,-4.35+hit*3.26-boost*4)
    fish.rotation.set(-.13-hit*.16+.04*sin(time*2),side*.115+.09*cos(time*1.57),-.11*side+.055*sin(2*time))
    boat.position.set(1.31*turn,.295+.085*sin(time*6)+air*2.25+boost*.24,4.25+.16*sin(time*3)+boost*.8)
    boat.rotation.set(-.062+.047*sin(time*6+.9)+.99*air-.12*boost,turn*.23-.12*sin(time*1.5)+.65*air,turn*-.29+sin(time*3)*.043+flip*2*PI)
    if(review){
      fish.position.set(0,1.28+review.bite,-4.4+review.bite*2.55)
      fish.rotation.set(-.14,0,0)
      boat.position.set(0,.32+2.35*sin(PI*review.flip),4.25)
      boat.rotation.set(-.15+1.08*sin(PI*review.flip),.18,review.flip*2*PI)
    }
    fish.rotation.z+=pose[2]*.16
    const pull=boost*1.6+air*1.7
    camera.position.set(.29*sin(.64*time)+turn*.42,wide?4.6:5.15,(wide?16:16.3)+pull)
    // Orbit around the chase so near piers and distant cliffs separate in the model viewer.
    if(review){
      const t=review.expressionTime
      const arc=sin(t*PI/4)*(1-smooth(7,8,t))* (wide?.047:.034)
      camera.position.x=sin(arc)*16
      camera.position.z=cos(arc)*16
    }
    camera.lookAt(turn*.38,wide?3.16:1.56,0)
    if(shot){
      fish.position.z+=shot.close
      boat.rotation.x-=shot.lift
      camera.position.set(.22*sin(.64*time)+turn*.44,4.1+shot.rise,15.65+pull-shot.zoom)
      camera.lookAt(turn*.41,1.78+shot.rise*.44,0)
      camera.rotateZ(shot.roll)
      effects(shot,time,boat.position)
    }
    circuit(g,wide,camera,time)
    buoys(water,wide)
    const {y:heat,z:storm,w:night}=uniforms.climate.value
    sky.intensity=1.52-.39*night-.3*storm+uniforms.flash.value
    sun.color.setRGB(1,.88-.41*heat,.66-.46*heat)
    rim.color.setRGB(.52+.44*heat-.26*night,.86-.44*heat,1-.63*heat)
    rim.intensity=2.8+1.1*night+uniforms.flash.value
    sea(water,camera,boat,fish,clamp(sy+1),hit,canvas)
    foam(water,Object.assign(boat.position,{yaw:boat.rotation.y}),fish.position,hit,boost,canvas.height)
    renderer.render(scene,camera)
  }
  return {draw,size,renderer,actions,boat,fish}
}
