import {loadPorts} from './scenery/stage.js?v=sr36'
import {anchor,cameraPlan,finishPort} from './scenery/navigation.js?v=sr36'
import {supply} from './scenery/supply.js?v=sr36'
import {makeScreenFX} from './screen-fx.js?v=sr36'
import {mapFinishes} from './finishes.js?v=sr23'
import {waterMirror} from './reflections.js?v=sr28'
import {makeCircuit} from './circuit.js?v=sr36'
import {loadBay} from './bay.js?v=sr23'
import {createExpression,expressionAt} from './expression.js?v=sr36'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {GLTFLoader} from '../../../../20261222_porters_surprise/assets/js/vendor/GLTFLoader.js'
import {makeWater,dice,smooth,clamp} from './sea.js?v=sr36'

import {choreography} from './choreography.js?v=sr36'
import {actionPose,steerOffset} from './motion.js?v=sr36'
import {makeCollectibles} from './collectibles.js?v=sr36'
import {makePickups} from './pickups.js?v=sr36'
import {burst} from './blast.js?v=sr36'

const {sin,cos,PI}=Math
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
  return (t,boat,fish,impact,boost,height,patrol=0,yaw=0)=>{
    foam.material.uniforms.size.value=height*.082*(1-.76*patrol)
    const drops=Math.ceil(count*(1-.93*patrol))
    foam.geometry.setDrawRange(0,drops)
    const dx=sin(yaw),dz=cos(yaw)
    for(let i=0;i<drops;i++){
      const k=i*4, aft=i<690,base=aft?boat:fish,side=i%2?1:-1
      const f=(seeds[k]+t*(1.2+seeds[k+1]))%1
      const y=4*f*(1-f)*seeds[k+2]
      if(i<80&&patrol>.67){
        const along=.35-f*(1.1+seeds[k+3]),across=side*(.07+.13*seeds[k+1]+f*.47)
        pos.setXYZ(i,fish.x+dx*along+dz*across,.04+y*.21,fish.z+dz*along-dx*across)
        continue
      }
      const z=aft?1.87-seeds[k+3]*3-f*2.3:3-seeds[k+3]*4-f*3
      pos.setXYZ(i,base.x+side*((aft?.8:2.05)+f*(.72+seeds[k+1]*1.9))+z*(aft?boat.yaw:0),
        (aft?.04:Math.min(0,fish.y+.3))+y*(1-patrol)*(aft?(boost?1.6:.88):1+impact*1.9),base.z+z)
    }
    pos.needsUpdate=true
  }
}
export async function createWorld(canvas,buildEffects,progress,startDistance=0){
  const revised=canvas.dataset.art==='1'||(typeof SharkText!=='undefined'&&SharkText.art===true)
  const parade=canvas.dataset.role==='menu'
  const study=canvas.dataset.role==='study'
  let lensMode='',nativeFov=48
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:parade?'low-power':'high-performance'})
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(48,1,.15,1400)
  const sun=new T.DirectionalLight(0xfff1d4,1.84);sun.position.set(5,9,6)
  const rim=new T.DirectionalLight(0xc1efff,2.8);rim.position.set(-3,5,-6)
  const sky=new T.HemisphereLight(0xeeffff,0xb6e8ff,1.52)
  scene.add(sun,sky,rim);scene.fog=new T.FogExp2(0x8fddff,.012)
  const gltf=new GLTFLoader()
  const loader=globalThis.SharkAssets?.wrap(gltf)??gltf
  let loaded=0
  const clouds=revised?supply('cloud'):null
  const [buildBay,sharkGLB,boatGLB]=await Promise.all([
    revised?loadPorts(startDistance):loadBay(loader),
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
  const {update:sea,uniforms}=makeWater(scene,revised,await clouds),foam=spray(scene)
  if(revised)uniforms.surfaceMap={value:mapFinishes(uniforms.noiseTex.value)}
  const mirror=revised?waterMirror(renderer,scene,uniforms):null
  const coast=buildBay(scene,uniforms)
  const circuit=makeCircuit(scene,coast,uniforms,revised)
  const effects=buildEffects?.(scene)
  const pickups=effects?null:revised?makeCollectibles(scene,uniforms):makePickups(scene)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const screenFX=revised&&canvas.closest&&typeof document!=='undefined'?makeScreenFX(canvas,reduced):null
  const impact=burst(scene,renderer,uniforms,boat,fish,reduced)
  const patrolPoint=new T.Vector3()
  let swimClock=0
  let time=0,water=0,quality=1,width=0,height=0
  function size(q=quality){
    if(!canvas.clientWidth||!canvas.clientHeight)return
    quality=q;width=canvas.clientWidth;height=canvas.clientHeight
    const ratio=Math.min(devicePixelRatio,2,Math.sqrt((parade?1080000:revised?2160000:1550000)/(width*height)))*quality
    renderer.setSize(Math.round(width*ratio),Math.round(height*ratio),false)
    camera.aspect=width/height;camera.fov=camera.aspect>1?50:51
    if(parade)camera.fov=Math.max(32,23/camera.aspect)
    else if(effects){
      const wide=canvas.dataset.wide==='true'
      camera.clearViewOffset()
      camera.fov=wide?35:Math.max(36,32/camera.aspect)
      if(wide)camera.setViewOffset(width,height,-width*.17,0,width,height)
    }
    nativeFov=camera.fov
    camera.updateProjectionMatrix()
  }
  function chasePose(g,crash,review){
    const a=g.attack,u=g.left,age=g.last?g.time-g.last.at:99
    const fake=a.type==='fake'?smooth(1.7,1.28,u)*smooth(.88,1.18,u):0
    const dive=a.type==='dive'?smooth(2,1.37,u)*smooth(.1,.9,u):0
    const lead=revised?a.window:a.window+.2
    const active=Math.max(0,1-u/Math.min(1.2,lead))
    const bite=smooth(0,.36,active), recovery=smooth(0,.18,age)*(1-smooth(1.22,1.75,age))
    const elapsed=g.ended?crash:age
    const follow=g.last?smooth(.78,0,elapsed):0
    const hit=g.ended?smooth(.72,0,crash):Math.max(smooth(.6,1,active),follow)
    const lunge=g.ended?1-smooth(.22,.65,crash):Math.max(bite,1-smooth(0,.26,age))
    const miss=review?review.miss:g.ended?0:recovery*(1-lunge)
    const snap=review?review.bite:lunge
    const steering=steerOffset(g)
    const turn=g.choice?smooth(0,.18,g.early-u)*g.choice:steering||((g.last?.d||0)*(1-smooth(.16,.68,age)))
    const side=g.ended?a.side*hit:(a.side*(bite-fake)+(g.last?.side||0)*follow)
    return {turn,side,hit,dive,miss,snap,flip:g.ended?smooth(.04,1.18,crash):0,
      bt:review?review.bt:active>0&&!g.ended?active*1.16:1.16+elapsed,mt:review?review.mt:age,
      pose:expressionAt(g,time,review,crash)}
  }
  function draw(g,dt,crash=0,review=null,shot=null){
    if(width!==canvas.clientWidth||height!==canvas.clientHeight){size();lensMode=''}
    if(study){
      const lens=shot?.actor?'menu':shot?'bonus':'chase'
      if(lens!==lensMode){
        lensMode=lens
        camera.fov=lens==='menu'?Math.max(32,23/camera.aspect):lens==='bonus'?36:camera.aspect>1?50:51
        nativeFov=camera.fov
        camera.updateProjectionMatrix()
      }
      if(shot){
        pickups({ended:true},time,boat,g.wide)
      }
    }
    const wide=shot?g.wide:width>height
    const boost=shot?shot.boost:g.boost>0?Math.min(1,5*g.boost,5*(3-g.boost)):0
    time+=dt;water+=dt*(shot?shot.swell:1+boost)
    const base=shot||chasePose(g,crash,review)
    const act=revised&&!shot&&!review?choreography(g,time,crash,base,wide,reduced):null
    const {turn,miss,snap,flip,bt,mt}=base
    const {side,hit,dive}=act||base
    const pose=act?act.expression:base.pose
    const move=shot||review?null:act||actionPose(g,crash,time)
    const air=shot?shot.air:sin(PI*flip)+(move?.air||0)
    swimClock+=dt*(g.resting?.36:1+boost*.3)
    // The race clock owns contact, even at low FPS. Sample clamped single shots with mixer weights.
    const weights=[(1-snap)*(1-miss),snap,miss*(1-snap)]
    // In the V2 bite the jaw is widest just before frame 17. It meets
    // the bow at frame 19. Sample these from the race clock, not frame rate.
    let clip=bt
    if(act){
      const lead=Math.min(1.2,g.attack.window)
      const jawAt=t=>t<-.12?.63*clamp((t+lead)/(lead-.12)):.63+1.17*(t+.12)
      clip=g.ended?jawAt(crash):g.warning?jawAt(-g.left):g.last?jawAt(g.time-g.last.at):0
    }
    const times=[swimClock%2,clip,mt]
    actions.forEach((act,i)=>{act.time=Math.min(act.getClip().duration,Math.max(0,times[i]));act.setEffectiveWeight(weights[i])})
    mixer.update(0)
    express(...pose)
    const dominant=actions[weights.indexOf(Math.max(...weights))].getClip().name
    if(canvas.dataset.clip!==dominant)canvas.dataset.clip=dominant
    const sy=1.27+sin(time*3.3)*.155+hit*.82-dive*3.98-boost*.66+(move?.rise||0)
    fish.position.set(side*.99+.33*sin(time*1.57),sy,-4.35+hit*3.26-boost*4)
    fish.rotation.set(-.13-hit*.16+.04*sin(time*2),side*.115+.09*cos(time*1.57),-.11*side+.055*sin(2*time))
    boat.position.set(1.31*turn,.295+.085*sin(time*6)+air*2.25+boost*.24,4.25+.16*sin(time*3)+boost*.8)
    boat.rotation.set(-.062+.047*sin(time*6+.9)+.99*air-.12*boost,turn*.23-.12*sin(time*1.5)+.65*air,turn*-.29+sin(time*3)*.043+flip*2*PI)
    if(move){
      fish.position.x+=move.x;fish.position.z+=move.z
      fish.rotation.x+=move.pitch;fish.rotation.y+=move.yaw;fish.rotation.z+=move.roll
      boat.rotation.z+=move.sway*.42
      boat.position.y+=.21*Math.abs(move.sway)
      pickups(g,time,boat,wide,camera.aspect)
    }else if(review){
      pickups(g,time,boat,wide,camera.aspect)
    }
    if(review){
      fish.position.set(0,1.28+review.bite,-4.4+review.bite*2.55)
      fish.rotation.set(-.14,0,0)
      boat.position.set(0,.32+2.35*sin(PI*review.flip),4.25)
      boat.rotation.set(-.15+1.08*sin(PI*review.flip),.18,review.flip*2*PI)
    }
    fish.rotation.z+=pose[2]*.16
    const patrol=revised&&shot?shot.patrol||0:0
    if(patrol){
      // A level keel keeps the tail submerged. V2 in swim has a 3.078 m fin tip,
      // a 1.82 m crown and a 1.2 m tail. Local water travel is less than .20 m.
      const u=time*.73
      fish.position.lerp(patrolPoint.set(2.19*sin(u),-2.25+.04*sin(u*3.1),-5.55+.51*cos(u)),patrol)
      fish.rotation.set(fish.rotation.x*(1-patrol),
        fish.rotation.y*(1-patrol)+.98*cos(u)*patrol,fish.rotation.z*(1-patrol))
      boat.rotation.y*=1-.87*patrol
      boat.rotation.z*=1-.48*patrol
    }
    const e=revised&&!wide&&!shot?g.supply:null
    const framing=e?smooth(0,.29,g.time-e.from)*(1-smooth(.36,0,e.at-g.time)):0
    const pull=boost*1.6+air*1.7+framing*(1-smooth(.43,.58,camera.aspect))*1.05
    const port=revised&&(wide||shot)?anchor(g.distance):null
    const bonusView=shot&&!shot.actor
    uniforms.bonusLens.value=bonusView?1:0
    // Open up the Bonus lens only on the last harbour. Derive the pose
    // from the course so seeking, pausing and rotating yield the same framing.
    const reveal=bonusView&&port?.area===finishPort?port.lens:0
    if(bonusView){
      const fov=nativeFov+Math.max(0,51-nativeFov)*reveal
      if(camera.fov!==fov){
        camera.fov=fov
        camera.updateProjectionMatrix()
      }
    }
    const [horizon,altitude]=cameraPlan(port?.area)
    const lensShift=port?.lens||0
    const shoreTilt=(horizon-.5)*Math.tan(camera.fov*PI/360)*2
    const focalY=altitude+16*shoreTilt
    camera.position.set(.29*sin(.64*time)+turn*.42,wide?4.6+(altitude-4.6)*lensShift:5.15,(wide?16:16.3)+pull)
    camera.position.x*=1-.68*framing
    // Orbit around the chase so near piers and distant cliffs separate in the model viewer.
    if(review){
      const t=review.expressionTime
      const arc=sin(t*PI/4)*(1-smooth(7,8,t))* (wide?.047:.034)
      camera.position.x=sin(arc)*16
      camera.position.z=cos(arc)*16
    }
    let center=turn*.38
    if(act){
      const phone=1-smooth(.5,.78,camera.aspect)
      const follow=phone*(1-framing)
      const sweep=Math.abs(sin(act.sweep))
      const moveTo=follow*(fish.position.x*.37+boat.position.x*.09+.36*sin(fish.rotation.y))
      center=center*(1-follow*.87)+moveTo
      camera.position.x+=.33*moveTo-.25*turn*follow
      const extra=Math.max(0,.49/Math.max(.35,camera.aspect)-1)
      const reach=.62+18*extra+1.97*act.hit+2.65*sweep
      camera.position.z+=follow*reach
      camera.position.z-=act.surge
      camera.position.y+=act.up*.41
      camera.position.x+=.135*act.side
    }
    camera.lookAt(center,(wide?3.16+(focalY-3.16)*lensShift:1.56)+(act?.up||0)*.69,0)
    if(act)camera.rotateZ(act.stageRoll)
    if(!shot&&g.ended&&!reduced){
      const pulse=1-smooth(.05,.79,crash)
      camera.rotateZ(sin(32*crash)*.063*pulse)
      camera.position.y+=.18*sin(25*crash)*pulse
    }
    if(shot?.actor){
      const p=shot.actor,b=shot.hull
      fish.position.set(p[0],p[1],p[2])
      fish.rotation.set(p[3],p[4],p[5])
      boat.position.set(b[0],b[1],b[2])
      boat.rotation.set(b[3],b[4],b[5])
      camera.position.set(.34*turn,4.95+shot.rise,19.1-shot.zoom)
      camera.lookAt(.48*turn,1.28+shot.rise*.18,0)
      camera.rotateZ(shot.roll)
    }else if(shot){
      fish.position.z+=shot.close
      boat.rotation.x-=shot.lift
      camera.position.set(.22*sin(.64*time)+turn*.44,4.1+shot.rise,15.65+pull-shot.zoom)
      camera.lookAt(turn*.41,1.78+shot.rise*.44+1.617*reveal,0)
      if(!reduced)camera.rotateZ(shot.roll)
      effects?.(shot,time)
    }
    if(progress&&!study&&!parade)impact.warm(camera)
    impact.update(shot?shot.burst:!review&&g.ended?crash:-1)
    circuit(g,wide,camera,time)
    const {y:heat,z:storm,w:night}=uniforms.climate.value
    sky.intensity=1.52-.39*night-.3*storm+uniforms.flash.value
    sun.color.setRGB(1,.88-.41*heat,.66-.46*heat)
    rim.color.setRGB(.52+.44*heat-.26*night,.86-.44*heat,1-.63*heat)
    rim.intensity=2.8+1.1*night+uniforms.flash.value
    const splash=Math.max(hit,move?.spray||0)
    sea(water,camera,boat,fish,clamp(fish.position.y+1),splash,canvas,patrol)
    foam(water,Object.assign(boat.position,{yaw:boat.rotation.y}),fish.position,splash,boost,canvas.height,patrol,fish.rotation.y)
    mirror?.(camera,time,quality)
    renderer.render(scene,camera)
    impact.composite(camera,quality)
    screenFX?.(g,dt,time,boost,review)
  }
  return {draw,size,renderer,actions,boat,fish,prepare:coast.userData.prepare}
}
