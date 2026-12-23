// Transfer the existing 2D animation into the same depth buffer as the 3D viewmodel.
// One upload per active layer. No pixel readback and no second rendering of the arms.
import { Mesh, MeshBasicMaterial } from '../../../assets/js/vendor/three-gltf.min.js';
import { GEO } from '../../../assets/js/stages.js';
export function depthLayers(camera,props,canvases){
  let Texture;
  for(const model of Object.values(props)) model.traverse(o=>{
    if(o.material?.map?.isTexture)Texture=o.material.map.constructor;
  });
  if(!Texture)throw Error('Missing model texture for the preview');
  const planes=canvases.filter(Boolean).map((canvas,i)=>{
    canvas.style.visibility='hidden';
    const depth={value:1.84};
    const mat=new MeshBasicMaterial({
      transparent:true, depthWrite:false, depthTest:true, fog:false, toneMapped:false,
      blending:5, blendSrc:201, blendDst:203, blendSrcAlpha:200, blendDstAlpha:201
    });
    const input={value:null};
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{frame32:input,dist32:depth});
      shader.vertexShader=`
      uniform float dist32;
      varying vec2 uv32;
      void main(){
        uv32=position.xy+.5;
        vec4 ray=projectionMatrix*vec4(0.,0.,-dist32,1.);
        gl_Position=vec4(position.xy*2.*ray.w,ray.z,ray.w);
      }`;
      shader.fragmentShader=`
      varying vec2 uv32;
      uniform sampler2D frame32;
      void main(){
        vec4 texel=texture2D(frame32,uv32);
        gl_FragColor=vec4(texel.rgb*texel.a,texel.a);
      }`;
    };
    const mesh=new Mesh(GEO.box,mat);
    mesh.name='Occluded-'+canvas.className;mesh.visible=false;mesh.frustumCulled=false;mesh.renderOrder=1000+i;
    camera.add(mesh);
    let w=0,h=0;
    return (back,active)=>{
      mesh.visible=!canvas.hidden;
      if(!mesh.visible)return;
      if(canvas.width!==w||canvas.height!==h){
        input.value?.dispose();
        w=canvas.width;h=canvas.height;
        const texture=input.value=new Texture(canvas);
        texture.minFilter=texture.magFilter=1006; // LinearFilter
        texture.generateMipmaps=false;
      }
      // Preserve the dark hold in the flurry and the black edge of score labels.
      mat.blendDst=canvas.classList.contains('mp-moves')&&active==='beam'?203:205;
      depth.value=back>0?back+.8:1.84;
      input.value.needsUpdate=true;
    };
  });
  return (back,active)=>planes.forEach(sync=>sync(back,active));
}
