import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {GLTFLoader} from '../../../../20261222_porters_surprise/assets/js/vendor/GLTFLoader.js'
import {performanceAt} from './cues.js?v=sr16'
import {actor} from './actor.js?v=sr16'
import {trick,airy,sun} from './air.js?v=sr16'
import {shore} from './shore.js?v=sr30'
import {surf} from './surf.js?v=sr30'

// The same 560 × 352 virtual lens used in SRC014 is extended on each side,
// so rotating a phone preserves the shark's size, smile and logo clearance.
export async function liveMenu(container,startTime,onLost){
  const canvas=document.createElement('canvas'),bubbles=document.createElement('canvas')
  const layer=document.createElement('div')
  layer.className='live-harbor'
  layer.append(canvas,bubbles);container.append(layer)
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'})
  renderer.autoClear=false
  const c=bubbles.getContext('2d')
  const scene=new T.Scene(),lens=new T.PerspectiveCamera(24,560/352,.01,100)
  lens.position.set(0,-.1,22)
  const gltf=new GLTFLoader()
  const loader=globalThis.SharkAssets?.wrap(gltf)??gltf
  const [bay,model,ao]=await Promise.all([
    shore(loader,canvas),loader.loadAsync(EVENT_CONFIG.models.shark),
    fetch(EVENT_CONFIG.sharkLight).then(r=>{if(!r.ok)throw Error('Light bake');return r.arrayBuffer()})
  ])
  const move=actor(T,scene,model.scene,new Uint8Array(ao))
  const waves=surf(scene)
  let height=0,width=0,virtual=0,quality=1
  let active=false,frameId=0,last=0,seconds=startTime(),frames=0,delay=0
  function frame(now){
    if(!active)return
    frameId=requestAnimationFrame(frame)
    if(last&&now-last<32)return
    const delta=last?Math.min((now-last)/1000,.1):0
    last=now
    if(layer.clientHeight<=0||layer.clientWidth<=0)return
    seconds+=delta
    if(delta>0&&++frames<=26)delay+=delta
    if(frames===26){
      if(delay/frames>.052&&quality>.6){
        quality=Math.max(.6,quality*.82);height=0
      }
      frames=delay=0
    }
    try{
      if(width!==layer.clientWidth||height!==layer.clientHeight){
        width=layer.clientWidth;height=layer.clientHeight
        virtual=352*width/height
        const dpr=Math.min(2,window.devicePixelRatio||1,Math.sqrt(1250000/(width*height)))*quality
        renderer.setSize(Math.round(width*dpr),Math.round(height*dpr),false)
        bubbles.width=canvas.width;bubbles.height=canvas.height
        lens.setViewOffset(560,352,(560-virtual)/2,0,virtual,352)
      }
      const a=performanceAt(seconds)
      move(a);waves(seconds,a,canvas.height)
      renderer.clear()
      bay(renderer,seconds,virtual)
      renderer.clearDepth()
      renderer.render(scene,lens)
      const scale=bubbles.height/352
      c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,bubbles.width,bubbles.height)
      c.setTransform(scale,0,0,scale,(bubbles.width-560*scale)/2,0)
      sun(c,a);airy(c,a,true);trick(c,a)
      layer.dataset.beat=a.fury>.55?'fierce':a.laugh>.3?'laugh':a.wave>.3?'wave':'watch'
      if(!container.classList.contains('live'))container.classList.add('live')
    }catch(err){stop(err)}
  }
  function setRunning(run){
    if(active===run)return
    active=run;last=0
    if(run)frameId=requestAnimationFrame(frame)
    else cancelAnimationFrame(frameId)
  }
  function stop(){
    setRunning(false)
    container.classList.remove('live');layer.remove()
    renderer.dispose()
    onLost()
  }
  canvas.addEventListener('webglcontextlost',stop,{once:true})
  return {setRunning}
}
