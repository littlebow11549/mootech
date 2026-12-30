import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// Rain is inside the camera frustum, clear of the HUD. All particles share
// the simulation clock so a pause also freezes spray, ash and wind.
export function weather(scene,shared,rand){
  const amount=425,data=[]
  for(let i=0;i<amount;i++){
    const x=rand()*41-20.5,y=rand()*22,z=rand()*38-30
    data.push(x,y,z,x+.18,y+.76,z-.16)
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(data,3))
  const rain=new T.LineSegments(geom,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:shared,
    vertexShader:`
      uniform float seconds;
      void main(){
        vec3 p=position;
        float end=mod(float(gl_VertexID),2.);
        p-=end*vec3(.18,.76,-.16);
        p.y=mod(p.y-23.*seconds,22.)-1.;
        p.x=mod(p.x-5.45*seconds+20.5,41.)-20.5;
        p.z=mod(p.z+4.84*seconds+30.,38.)-30.;
        p+=end*vec3(.18,.76,-.16);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform vec4 climate;
      void main(){gl_FragColor=vec4(.75,.91,1.,.32*climate.z);}`
  }))
  rain.frustumCulled=false;scene.add(rain)
  const sparks=new T.Points(geom,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:shared,
    vertexShader:`
      uniform float seconds;uniform vec4 climate;uniform vec2 resolution;
      varying float glow;
      void main(){
        vec3 p=position;
        p.y=mod(p.y+seconds*(.4+1.8*climate.y),22.);
        p.x+=2.*sin(p.y*.48+p.z+seconds);
        p.z=mod(p.z+2.3*seconds+30.,38.)-30.;
        glow=.47+.42*sin(position.y+seconds*2.);
        vec4 view=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(resolution.y*.088*glow/-view.z,1.,9.);
      }`,
    fragmentShader:`
      varying float glow;uniform vec4 climate;
      void main(){
        float r=length(gl_PointCoord-.5);
        vec3 hue=vec3(1.,.42,.055)*climate.y+vec3(.23,.8,1.)*climate.w;
        gl_FragColor=vec4(hue,(1.-smoothstep(.08,.5,r))*glow);
      }`
  }))
  sparks.frustumCulled=false;scene.add(sparks)
  const flakes=new T.Points(geom,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:shared,
    vertexShader:`
      uniform float seconds;uniform vec2 resolution;uniform vec4 air;
      varying float phase;
      void main(){
        phase=position.x*2.71+position.z+seconds*1.9;
        vec3 p=position;
        p.x=mod(p.x+20.5+seconds*(1.+air.w*1.86)+1.63*sin(phase*.74),41.)-20.5;
        p.y=mod(p.y+20.-seconds*(1.67+.74*air.x+.63*sin(position.z))+.62*cos(phase),22.)-.7;
        p.z=mod(p.z+seconds*3.82+30.,38.)-30.;
        vec4 eye=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(resolution.y*(.09+.06*air.y)/max(.5,-eye.z),1.25,16.);
      }`,
    fragmentShader:`
      uniform vec4 air;varying float phase;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float s=sin(phase),c=cos(phase);
        p=mat2(c,s,-s,c)*p;
        float a=length(p*vec2(1.+1.31*air.y,1.));
        vec3 col=vec3(.9,.99,1.)*air.x+vec3(1.,.59+.19*c,.82)*air.y+vec3(1.,.78,.44)*air.z;
        float w=air.x+air.y+air.z;
        gl_FragColor=vec4(col/max(.001,w),(.78+.17*s)*min(1.,w)*(1.-smoothstep(.17,.5,a)));
      }`
  }))
  flakes.frustumCulled=false;scene.add(flakes)
  const reduce=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
  return time=>{
    const {y,z,w}=shared.climate.value
    const {x:snow,y:petals,z:dust}=shared.air.value
    flakes.visible=snow+petals+dust>.01
    shared.seconds.value=time
    rain.visible=z>.015;sparks.visible=y+w>.015
    const phase=(time+3.6)%7.35
    shared.flash.value=(reduce?0:shared.optics.value.z)*Math.exp(-(((phase-1.3)/.29)**2))*.57
  }
}

export const reflection=`
  uniform vec4 climate;
  uniform float flash;
  uniform vec3 haze,zenith;
  uniform vec4 optics,air;
  uniform vec4 sourceLight,phenomena,skyline,cloudTop;
  vec3 reflectSky(vec3 c,vec3 ray,float glint,float height,float d){
    float strength=sourceLight.w;
    float mobile=1.-smoothstep(.46,1.13,resolution.x/max(1.,resolution.y));
    float x=ray.x+sourceLight.x*mix(1.,.64,mobile)+.137*(glint-.5);
    float glare=smoothstep(.47,.77,glint+height*.51);
    float low=1.-smoothstep(.071,.27,sourceLight.y);
    float path=exp(-abs(x)*(8.+11.*low))*(.078+glare*.96+1.47*pow(glare,4.));
    vec3 base=c*vec3(.84,.94,.91);
    vec3 painted=mix(base,base*vec3(.7,1.09,.98)+vec3(.0,.023,.014),climate.x);
    painted=mix(painted,base*vec3(.71,.65,.68)+vec3(.06,.029,.054)+skyline.xyz*glare*.23,climate.y);
    painted=mix(painted,base*vec3(.67,.691,.79)+vec3(.012,.05,.092)+vec3(.57,.8,1.)*flash*(glare+.12),climate.z);
    vec3 night=base*vec3(.41,.33,.65)+vec3(.018,.02,.093)+vec3(.02,.16,.18)*glare;
    night+=phenomena.w*vec3(.062,.28,.22)*(.29+.56*glare+.13*cos(13.*x));
    night=mix(night,base*vec3(.28,.54,.46)+vec3(.01,.11,.065),phenomena.y);
    painted=mix(painted,night,climate.w);
    painted+=.066*air.x*vec3(.38,.66,1.);
    float mist=smoothstep(43.,181.,d);
    painted=mix(painted,painted*(.69+.38*zenith)+haze*.21,mist*.74+.074);
    vec3 column=mix(vec3(.73,.98,1.),vec3(1.,.53,.17),max(low,phenomena.y));
    painted+=column*strength*path*(.17+.81*low+.29*phenomena.y)*(.46+.54*smoothstep(14.,47.,d));
    float blazing=smoothstep(.79,.96,climate.y);
    float lava=exp(-8.3*abs(-ray.x-.46+.17*(glint-.5)))*(.24+.91*glare)*smoothstep(7.,33.,d);
    painted+=vec3(1.,.25,.042)*lava*blazing;
    return mix(painted,haze,smoothstep(175.-optics.w*75.,489.-optics.w*245.,d));
  }
`
