import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// Only layer 5 contains the coastline. Its reflection uses the current meshes,
// including their moving lanterns, turbines and waterfalls, and never the atlas art.
export function waterMirror(renderer,scene,uniforms){
  if(!renderer.setRenderTarget)return null
  const target=new T.WebGLRenderTarget(352,192,{depthBuffer:true,stencilBuffer:false})
  const mirror=new T.PerspectiveCamera()
  mirror.layers.set(5)
  const forward=new T.Vector3(),mark=new T.Vector3(),clear=new T.Color()
  const vertical=new T.Vector3(0,1,0)
  uniforms.mirrorMap.value=target.texture
  let prev=-1,shape=0
  return (camera,time,quality)=>{
    const strength=quality<=.65?0:Math.min(1,(quality-.65)*4)
    uniforms.mirrorMix.value=strength
    if(!strength)return
    if(time-prev<(quality<.88?.11:.068)&&shape===camera.aspect)return
    prev=time;shape=camera.aspect
    const wide=camera.aspect>=1
    target.setSize(wide?352:192,wide?192:320)
    mirror.projectionMatrix.copy(camera.projectionMatrix)
    mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse)
    mirror.position.copy(camera.position);mirror.position.y*=-1
    camera.getWorldDirection(forward);forward.y*=-1
    mirror.up.copy(vertical).applyQuaternion(camera.quaternion);mirror.up.y*=-1
    mirror.lookAt(mark.copy(mirror.position).add(forward))
    mirror.updateMatrixWorld()
    uniforms.mirrorClip.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
    const alpha=renderer.getClearAlpha(),previous=renderer.getRenderTarget()
    renderer.getClearColor(clear)
    renderer.setRenderTarget(target)
    renderer.setClearColor(0x000000,0)
    try{renderer.render(scene,mirror)}
    finally{
      renderer.setRenderTarget(previous)
      renderer.setClearColor(clear,alpha)
    }
  }
}

export const mirrorGLSL=`
  uniform sampler2D mirrorMap;
  uniform mat4 mirrorClip;
  uniform float mirrorMix;
  vec3 coastReflection(vec3 c,vec3 p,vec3 n,float d,float m){
    if(mirrorMix<=.01||d<3.2)return c;
    vec4 point=mirrorClip*vec4(p,1.);
    if(point.w<=.05)return c;
    vec2 q=.5*point.xy/point.w+.5;
    q+=vec2(n.x*.078,n.z*.161)*(1.-smoothstep(67.,186.,d))
      +vec2((m-.5)*.059,(m-.5)*.159);
    vec2 edges=min(q,1.-q);
    float mask=smoothstep(.0,.061,min(edges.x,edges.y));
    vec4 reflected=texture2D(mirrorMap,q);
    float grazing=smoothstep(4.2,8.2,d)*(1.-smoothstep(22.,122.,d));
    float ripple=smoothstep(-.16,.26,n.z+.64*(m-.49));
    float w=mirrorMix*mask*reflected.a*smoothstep(3.6,7.,d)*
      mix(.24+.31*m,.051+.66*ripple,grazing);
    // The amber of a roof and an open doorway ripple differently. Retain
    // cool sky scatter in the darker bands, warm pigments in the bright ones.
    float energy=max(reflected.r,max(reflected.g,reflected.b));
    vec3 delta=reflected.rgb-vec3(dot(reflected.rgb,vec3(.29,.59,.12)));
    reflected.rgb+=.24*delta+.082*energy;
    return mix(c,reflected.rgb*vec3(.96,.95,1.)+vec3(.0,.06,.083),w);
  }
`
