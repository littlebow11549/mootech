import * as T from '../../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// The camera ray is transformed into the volume's local coordinates. This
// preserves the gasses' parallax and depth as a boat passes the chimney.
export function exhaust(spec,shared,visibility){
  const {x,y,z,nx,ny,nz,pixels,width,height,depth,mode,seed}=spec
  const smoke=new T.Data3DTexture(pixels,nx,ny,nz)
  smoke.magFilter=T.LinearFilter;smoke.minFilter=T.LinearFilter
  smoke.unpackAlignment=1;smoke.needsUpdate=true
  const material=new T.ShaderMaterial({
    uniforms:{...shared,gas:{value:smoke},exposure:visibility,seed:{value:seed},
      fire:{value:mode==='ash'?1:0},steam:{value:mode==='steam'?1:mode==='fog'?-1:mode==='spray'?-2:0}},
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec3 start,view;
      void main(){
        vec3 eye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
        start=position+vec3(.5);
        view=position-eye;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform highp sampler3D gas;
      uniform sampler2D noiseTex;
      uniform float seed,exposure,seconds,fire,steam;
      uniform vec3 tint;
      varying vec3 start,view;
      void main(){
        vec3 dir=normalize(view);
        vec3 end=(step(vec3(0.),dir)-start)/(dir+vec3(.000001));
        float dl=min(end.x,min(end.y,end.z))*.0295;
        float t=.098*seconds+seed;
        float j=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        vec4 sum=vec4(0.);
        for(int i=0;i<34;i++){
          vec3 p=start+dir*(float(i)+j*.08)*dl;
          vec2 q=p.xy+vec2(.49,-.62)*p.z+vec2(.28,-.69)*t;
          vec2 a=texture2D(noiseTex,.79*q).rg-.48;
          vec2 c=texture2D(noiseTex,q*2.64+.16*a+.28*t).rg-.51;
          vec2 f=texture2D(noiseTex,q*7.8+.45*a+.16*c-.56*t).rg-.48;
          vec2 k=.156*a+.072*c+.026*f;
          vec3 u=p+vec3(k,.092*a.y+.021*c.x);
          vec3 s=texture(gas,u).rgb;
          float grain=dot(a,vec2(.53,.45))+dot(c,vec2(.26,.28))+dot(f,vec2(.11,.07));
          float w=s.x*(1.+1.36*grain)-.041;
          if(w<=.0)continue;
          float sun=smoothstep(.06,1.09,s.y+.49*grain+.66*f.y);
          float heat=pow(1.-smoothstep(.0,.76,p.y),2.2)*(.39+.55*s.z+.42*grain);
          vec3 firelit=mix(vec3(.137,.103,.182),vec3(.62,.391,.384),sun);
          firelit+=vec3(1.,.293,.037)*heat*1.21;
          firelit+=vec3(1.,.661,.181)*pow(sun,3.)*(1.-p.y)*.74;
          firelit+=vec3(.44,.37,.14)*smoothstep(.37,.71,heat);
          vec3 cool=mix(vec3(.435,.297,.42),vec3(1.,.931,.83),sun);
          cool=mix(vec3(.24,.187,.263)+sun*vec3(.36,.251,.263),cool,max(0.,steam));
          cool=mix(cool,vec3(.693,.773,.843)+.234*sun,max(0.,steam)*.84);
          if(steam<-.5)cool=vec3(.49,.57,.64)+sun*.27;
          if(steam< -1.5)cool=vec3(.709,.816,.917)+sun*.16;
          float alpha=(1.-sum.a)*clamp((14.+15.*fire)*dl*w,0.,.93);
          sum.rgb+=mix(cool,firelit,fire)*alpha;
          sum.a+=alpha;
          if(sum.a>.994)break;
        }
        if(sum.a*exposure<.008)discard;
        gl_FragColor=vec4(sum.rgb/sum.a,sum.a*exposure*(steam< -1.5?.88:steam<-.5?.43:.72+.28*fire));
      }`
  })
  const body=new T.Mesh(new T.BoxGeometry(1,1,1),material)
  body.position.set(x,y,z)
  body.scale.set(width,height,depth)
  body.name='Vent · '+mode
  return body
}
