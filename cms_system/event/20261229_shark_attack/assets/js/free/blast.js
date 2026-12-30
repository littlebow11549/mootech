import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {smooth} from './sea.js?v=sr34'
import {combustionVertex,combustionFragment,turbulence} from './combustion.js?v=sr34'
import {pressureSpray} from './surf-burst.js?v=sr34'

// Render only the local event at a capped resolution. The ordinary game,
// UI, text, AA and colour output are untouched. The flare samples only
// overbright pixels of the plume, never the midday sun, snow or white hull.
const mixFlash=`
  varying vec2 coord;
  uniform sampler2D lightBuffer;
  uniform vec2 center,span;
  uniform float clock,soften,exposure;
  vec3 spill(vec2 p,float level){
    vec3 rgb=textureLod(lightBuffer,p,level).rgb;
    return rgb*smoothstep(.928,1.44,max(rgb.x,max(rgb.y,rgb.z)));
  }
  void main(){
    vec2 delta=(coord-center)*span;
    float r=length(delta);
    float t=max(.0,clock-.031);
    float burn=smoothstep(.0,.037,t)*(1.-smoothstep(.047,.292,t));
    float ripple=exp(-3.19*abs(r-7.19*(1.-exp(-4.12*t))))*burn;
    vec2 uv=coord-.018*delta/span*ripple;
    vec4 ink=texture2D(lightBuffer,uv);
    vec3 fx=ink.rgb;
    if(exposure>.5){
      vec2 tap=vec2(.18,.27)/span;
      vec3 glow=spill(uv,2.24)+.51*spill(uv,3.78);
      glow+=.31*(spill(uv+tap,3.02)+spill(uv-tap,3.02)+spill(uv+tap*vec2(-1.,1.),3.02)+spill(uv-tap*vec2(-1.,1.),3.02));
      fx+=.104*glow;
    }
    fx+=vec3(1.,.47,.117)*exp(-.159*r*r)*burn*.27;
    fx+=vec3(.71,.446,.18)*exp(-3.3*abs(delta.y)-.33*abs(delta.x))*burn*.39;
    fx+=vec3(.187,.091,.021)*exp(-.048*r*r)*smoothstep(.0,.093,t)*(1.-smoothstep(.13,.53,t));
    vec3 knee=max(vec3(.0),fx-.79);
    fx=min(fx,vec3(.79))+.244*(1.-exp(-knee*4.1));
    gl_FragColor=vec4(fx,clamp(ink.a,.0,1.))*(1.-.37*soften);
  }
`

const depthLayer=7
export function burst(scene,renderer,water,boat,fish,reduced){
  const light=new T.PointLight(0xffaf55,0,16,2)
  scene.add(light)
  for(const item of [boat,fish])item.traverse(child=>{if(child.isMesh)child.layers.enable(depthLayer)})
  const film=new T.Scene(),local=new T.Group(),final=new T.Scene()
  film.add(local)
  const hdr=renderer.extensions.has('EXT_color_buffer_float')&&!reduced
  const depth=new T.WebGLRenderTarget(1,1)
  depth.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
  const silhouette=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
  const sky=new T.Color()
  const color=new T.WebGLRenderTarget(1,1,{
    type:hdr?T.HalfFloatType:T.UnsignedByteType,depthBuffer:false,
    generateMipmaps:hdr,minFilter:hdr?T.LinearMipmapLinearFilter:T.LinearFilter
  })
  const center=new T.Vector3(),aim=new T.Vector3(),up=new T.Vector3(),side=new T.Vector3()
  const shared={
    gas:{value:turbulence()},noiseTex:water.noiseTex,
    viewportSize:{value:new T.Vector2()},rangeZ:{value:new T.Vector2()},
    slices:{value:36},clock:{value:-1},soften:{value:reduced?1:0},
    contact:{value:1},contactMap:{value:depth.depthTexture},
    center:{value:new T.Vector2()},span:{value:new T.Vector2()},
    lightBuffer:{value:color.texture},exposure:{value:hdr?1:0}
  }
  // Both targets have no tone mapping. Premultiplied alpha preserves the
  // extinction solution at the ragged, partly transparent edges.
  const shell=new T.Mesh(new T.BoxGeometry(1,1,1),new T.ShaderMaterial({
    defines:{STEPS:reduced?22:36},uniforms:shared,vertexShader:combustionVertex,fragmentShader:combustionFragment,
    transparent:true,premultipliedAlpha:true,depthWrite:false,depthTest:false
  }))
  shell.position.set(0,5.73,-1.27);shell.scale.set(13.4,11.8,11.2)
  shell.renderOrder=-2
  local.add(shell)
  const jets=pressureSpray(local,shared,reduced)
  const screen=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    transparent:true,premultipliedAlpha:true,depthWrite:false,depthTest:false,uniforms:shared,
    vertexShader:'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:mixFlash
  }))
  screen.frustumCulled=false;final.add(screen)
  let age=-1,primed=false
  // Contact originates below the cockpit. Do not let an airborne boat drag
  // the flame up with it. Rewind, retry and a replay seek can all restart it.
  function update(t){
    if(!(t>=0&&t<1.59)){
      light.intensity=0;age=-1
      water.strike.value.z=-1
      return
    }
    if(age<0||t<age){
      center.set(boat.position.x,0,boat.position.z-.74)
      local.position.copy(center)
    }
    age=t
    shared.clock.value=t
    shell.visible=t<1.56
    jets(t)
    const pulse=(.29+.71*smooth(.012,.088,t))*(1-smooth(.093,.53,t))
    const red=smooth(.106,.61,t)
    light.position.set(center.x,.67+1.84*smooth(.073,.511,t),center.z)
    light.color.setRGB(1,.61-.43*red,.167-.129*red)
    light.intensity=(reduced?3:15.4)*pulse
    water.strike.value.set(center.x,center.z,t,reduced?.49:1)
  }
  function composite(camera,quality,warming=false){
    if(age<0)return
    const w=renderer.domElement.width,h=renderer.domElement.height
    const limit=quality<.68||reduced?146000:quality<.91?239000:341000
    const scale=Math.min(1,Math.sqrt(limit/(w*h)))
    const W=warming?8:Math.max(2,Math.round(w*scale)),H=warming?8:Math.max(2,Math.round(h*scale))
    shared.slices.value=reduced||quality<.68?22:quality<.91?29:36
    color.setSize(W,H);depth.setSize(W,H)
    shared.viewportSize.value.set(W,H)
    shared.rangeZ.value.set(camera.near,camera.far)
    shared.exposure.value=hdr&&quality>=.68?1:0
    aim.copy(center);aim.y=.87
    side.copy(aim);side.x+=1
    up.copy(aim);up.y+=1
    aim.project(camera);side.project(camera);up.project(camera)
    shared.center.value.set(.5+.5*aim.x,.5+.5*aim.y)
    shared.span.value.set(2/Math.max(.0001,Math.abs(side.x-aim.x)),2/Math.max(.0001,Math.abs(up.y-aim.y)))
    const mask=camera.layers.mask,material=scene.overrideMaterial
    const bg=renderer.getClearAlpha(),target=renderer.getRenderTarget()
    renderer.getClearColor(sky)
    const clear=renderer.autoClear
    try{
      // Only solid GLB hull / shark meshes feed this pass. No effect sampling
      // the depth texture can be visible while it is bound for writing.
      renderer.autoClear=true
      renderer.setClearColor(0x000000,0)
      camera.layers.set(depthLayer)
      scene.overrideMaterial=silhouette
      renderer.setRenderTarget(depth);renderer.render(scene,camera)
      camera.layers.mask=mask;scene.overrideMaterial=material
      renderer.setRenderTarget(color);renderer.render(film,camera)
      renderer.autoClear=false
      renderer.setRenderTarget(target)
      if(warming)renderer.compile(final,camera)
      else renderer.render(final,camera)
    }finally{
      camera.layers.mask=mask;scene.overrideMaterial=material
      renderer.autoClear=clear
      renderer.setRenderTarget(target)
      renderer.setClearColor(sky,bg)
    }
  }
  function warm(camera){
    if(primed)return
    primed=true
    // Exercise all programs and upload the static turbulence field while
    // the mode loader is on screen. Never paint the warm-up into the game.
    try{
      update(.29)
      jets(1.07)
      composite(camera,1,true)
    }finally{
      update(-1)
    }
  }
  function dispose(){
    update(-1)
    color.dispose();depth.dispose()
    scene.remove(light)
    for(const actor of [fish,boat])actor.traverse(node=>node.layers.disable(depthLayer))
    for(const node of [...local.children,screen]){
      node.geometry.dispose();node.material.dispose()
    }
    shared.gas.value.dispose()
    silhouette.dispose()
  }
  return {update,composite,warm,dispose}
}
