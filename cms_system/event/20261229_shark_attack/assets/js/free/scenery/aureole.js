import * as T from '../../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// Transparent optics use their own small index buffer. Keeping the metal
// fittings opaque avoids a depth sort across the rest of the harbour.
export function aureole(parent,indices,shared,exposure){
  if(!indices?.length)return
  const geo=new T.BufferGeometry()
  const attrs=parent.geometry.attributes
  for(const name of ['position','paint','local'])geo.setAttribute(name,attrs[name])
  geo.setIndex(new T.BufferAttribute(indices,1))
  const mat=new T.ShaderMaterial({
    uniforms:{...shared,exposure},blending:T.AdditiveBlending,transparent:true,depthWrite:false,
    side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      uniform float seconds;
      attribute vec4 paint;
      attribute vec3 local;
      varying vec3 shade,uvs;
      varying float kind;
      void main(){
        shade=paint.rgb;
        kind=floor(paint.a*255.+.5);
        uvs=local;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 shade,uvs;
      varying float kind;
      uniform float seconds,exposure;
      uniform sampler2D noiseTex;
      void main(){
        float r=length(uvs.xy*2.-1.);
        float a=.87*exp(-3.71*r*r)+.13*exp(-18.*r);
        a*=1.-smoothstep(.74,1.,r);
        if(kind>44.5&&kind<45.5){
          float dust=texture2D(noiseTex,vec2(uvs.y*.71-.16*seconds,uvs.x*.21)).r;
          a=exp(-3.61*uvs.y)*(.32+.36*dust)*(1.-smoothstep(.63,1.,uvs.y));
        }
        if(kind>46.5){
          vec2 delta=abs(uvs.xy*2.-1.);
          float spike=pow(max(0.,1.-min(delta.x,delta.y)),19.);
          a+=spike*(1.-smoothstep(.1,.93,r));
          a*=.67+.33*sin(4.3*seconds+gl_FragCoord.y*.001);
        }
        gl_FragColor=vec4(shade,a*uvs.z*exposure);
      }`
  })
  const lights=new T.Mesh(geo,mat)
  lights.layers.enable(5);lights.renderOrder=3
  lights.name='Light spill'
  parent.add(lights)
}
