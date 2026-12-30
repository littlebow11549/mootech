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

export const skyEffects=`
  uniform float seconds,flash;
  uniform vec4 climate;
  uniform vec3 haze,zenith;
  uniform vec4 optics,air;
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.61,27.34)))*13758.542);}
  vec3 weatherSky(vec3 c,vec3 v){
    vec2 q=v.xy/max(.35,-v.z);
    float h=smoothstep(-.04,.39,v.y);
    vec2 drift=vec2(seconds*(.008+.006*air.w),0.);
    vec2 skyUV=q*vec2(.54,1.65)+drift;
    float clouds=texture2D(noiseTex,skyUV).r*.72+texture2D(noiseTex,skyUV*1.9).g*.28;
    float mask=smoothstep(.45,.65,clouds);
    vec3 reef=mix(vec3(.62,.99,.95),vec3(.04,.44,.96),h);
    reef=mix(reef,vec3(1.,.95,.91),mask*.89);
    c=mix(c,reef,climate.x);
    if(climate.y>0.){
      vec3 dusk=mix(vec3(1.,.61,.31),vec3(.36,.12,.44),h);
      dusk=mix(dusk,mix(vec3(1.,.34,.13),vec3(.32,.1,.24),h),mask*.79);
      float sun=length(q-vec2(-.105,.163));
      dusk+=vec3(1.,.72,.23)*(.89*exp(-11.*sun)+1.-smoothstep(.049,.052,sun));
      c=mix(c,dusk,climate.y);
    }
    if(climate.z>0.){
      vec3 storm=mix(vec3(.5,.67,.77),vec3(.032,.067,.18),sqrt(h));
      storm+=vec3(.17,.24,.33)*(clouds-.32)+vec3(.13,.16,.2)*mask;
      float zig=texture2D(noiseTex,vec2(.1,q.y*.5)).g;
      float bolt=abs(q.x-.13-.053*(zig-.46)+.21*q.y);
      storm+=flash*vec3(.58,.78,1.)*(.55+exp(-bolt*21.)+2.2*exp(-bolt*598.));
      c=mix(c,storm,climate.z);
    }
    if(climate.w>0.){
      vec3 night=mix(vec3(.13,.2,.53),vec3(.014,.016,.12),h);
      vec2 star=q*83.;
      float grain=hash(floor(star));
      float dotSize=length(fract(star)-.5);
      night+=smoothstep(.894,1.,grain)*(1.-smoothstep(.01,.14,dotSize));
      float ribbon=q.y-.195-.068*sin(q.x*6.+seconds*.18)-.039*cos(q.x*14.);
      night+=optics.y*vec3(.03,.67,.59)*exp(-abs(ribbon)*16.)*(.18+.7*clouds);
      night+=optics.y*vec3(.41,.08,.51)*exp(-abs(ribbon+.055)*15.)*.72;
      float moon=length(q-vec2(-.089,.152));
      night+=vec3(.67,.93,1.)*(.54*exp(-moon*16.)+1.-smoothstep(.041,.043,moon));
      c=mix(c,night,climate.w);
    }
    float daylight=1.-max(climate.w,climate.z);
    float cumulus=smoothstep(.51,.68,clouds)*daylight;
    c=mix(c,zenith,clamp(.14+.34*h,0.,.46)*(1.-.84*cumulus));
    c=mix(c,vec3(1.,.98,.94)*(.97+.12*clouds),.57*cumulus);
    c=mix(c,haze,optics.w*(1.-.63*h)*(.48+.26*mask));
    if(optics.x>.01){
      float arc=length(q-vec2(.02,-.137));
      float band=(arc-.309)*30.;
      vec3 rainbow=.56+.44*cos(6.28*(vec3(.02,.30,.63)+band*.67));
      c=mix(c,rainbow+.24,optics.x*.67*smoothstep(0.,.15,band)*(1.-smoothstep(.85,1.,band)));
    }
    return mix(haze,c,smoothstep(-.018,.062+optics.w*.073,v.y));
  }
`

export const reflection=`
  uniform vec4 climate;
  uniform float flash;
  uniform vec3 haze,zenith;
  uniform vec4 optics,air;
  vec3 reflectSky(vec3 c,vec3 ray,float glint,float height,float d){
    vec3 painted=c;
    vec3 base=c*vec3(.82,1.,.97);
    float glitter=smoothstep(.45,.83,glint+height*.74);
    float streak=exp(-abs(ray.x-.10+.071*(glint-.5))*12.)*(.18+glitter);
    painted=mix(painted,base*vec3(.62,1.,.93)+vec3(.02,.069,.038),climate.x);
    painted=mix(painted,vec3(.19,.066,.19)+base*vec3(.46,.23,.33)+vec3(1.,.46,.12)*(streak+.38*glitter),climate.y);
    painted=mix(painted,base*vec3(.48,.55,.73)+vec3(.04,.08,.11)+vec3(.57,.8,1.)*flash*(glitter+.16),climate.z);
    painted=mix(painted,base*vec3(.33,.25,.66)+vec3(.032,.028,.15)+vec3(.26,.58,.96)*streak+vec3(.1,.47,.53)*glitter,climate.w);
    painted+=vec3(.15,.26,.33)*air.x+vec3(.015,.11,.08)*optics.y;
    painted=mix(painted,painted*(.62+.43*zenith)+haze*.15,.52);
    return mix(painted,haze,smoothstep(165.-optics.w*83.,520.-optics.w*302.,d));
  }
`
