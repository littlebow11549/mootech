import {harbor} from "./harbor.mjs"
import {spraySurface} from "./spray.mjs"
import {sun,airy,trick} from "./air.mjs"
import {performanceAt} from "./cues.mjs"
import {portrait,visibility} from "./light.mjs"
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {GLTFLoader} from '../../../../20261222_porters_surprise/assets/js/vendor/GLTFLoader.js'

const W=560, H=352
const {sin,cos,PI}=Math
const deg=PI/180
export async function setup(scale=2){
  const renderer=new T.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true})
  const bay=await harbor(T,renderer,new GLTFLoader())
  renderer.setSize(W*scale,H*scale,false)
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(24,W/H,.01,100)
  camera.position.set(0,-.1,22)
  const {scene:fish}=await new GLTFLoader().loadAsync(EVENT_CONFIG.models.shark)
  const mesh=fish.getObjectByName('FatShark_Body')
  scene.add(fish)
  visibility(T,mesh.geometry)
  const look=portrait(T,mesh)
  const neutral={}
  fish.traverse(o=>{if(o.isBone)neutral[o.name]=o.quaternion.clone()})
  const pose=(name,x,y,z)=>{
    const bone=fish.getObjectByName(name)
    bone.quaternion.copy(neutral[name]).multiply(
      new T.Quaternion().setFromEuler(new T.Euler(x*deg,y*deg,z*deg)))
  }
  const light=(x,y,z,col,intensity)=>{
    const source=new T.DirectionalLight(col,intensity)
    source.position.set(x,y,z)
    scene.add(source)
  }
  light(-4,6,5,0xeeffff,1.77)
  light(6,4,1,0xffe5d6,1.2)
  light(2,4,-3,0xfffae5,3.01)
  light(-3,2,-5,0x96faff,3.12)
  scene.add(new T.HemisphereLight(0xfff9ff,0xb6e8ff,1.35))
  const canvas=document.createElement('canvas')
  canvas.width=W*scale;canvas.height=H*scale
  const c=canvas.getContext('2d')
  c.scale(scale,scale)
  const rear=spraySurface(scale,false),fore=spraySurface(scale,true)
  return (t,plane)=>{
    if(plane==='bay')return bay.plate
    const a=performanceAt(t)
    const {x,y,z,phase,nod,yaw,roll}=a
    fish.position.set(x,y,z)
    fish.rotation.set(nod*deg,yaw*deg,roll*deg,'YXZ')
    pose('fin_L',a.left,2*a.tap,12+9*a.tap+8*a.focus)
    pose('fin_R',a.right,-2*a.tilt,-14-5*a.tilt-8*a.focus)
    pose('fin_tip_L',3*sin(phase*3-.45)-10*a.tap-8*a.strike,0,1.5)
    pose('fin_tip_R',3*sin(phase*3-.66)-4*a.laugh-8*a.strike,0,-1.5)
    pose('jaw',a.jaw,0,0)
    pose('tongue',2.6*cos(phase*3)+a.water*6.7+6*a.strike,0,0)
    pose('dorsal',13+sin(phase*3)*2.6-4*a.strike,0,-26-5*a.strike+sin(phase*2)*4.1-2*a.laugh)
    pose('tail_base',0,0,12*sin(phase*4))
    pose('tail_mid',0,0,14*sin(phase*4-.89))
    look(...a.eyes)
    if(plane!=='fish'){
      bay.draw(c,a,scale)
      sun(c,a)
    }
    renderer.render(scene,camera)
    const shark=renderer.domElement
    if(plane==='fish')return shark
    airy(c,a,false)
    rear(c,a)
    c.drawImage(shark,0,0,W,H)
    fore(c,a)
    airy(c,a,true)
    trick(c,a)
    return canvas
  }
}
