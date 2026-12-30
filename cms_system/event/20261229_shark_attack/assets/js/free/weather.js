import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// Rain is inside the camera frustum, clear of the HUD. All particles share
// the simulation clock so a pause also freezes spray, ash and wind.
export function weather(scene,shared,rand){
  const amount=921,data=[]
  for(let i=0;i<amount;i++){
    const x=rand()*41-20.5,y=rand()*22,z=rand()*38-30
    data.push(x,y,z,x+.126,y+.644,z)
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
        p-=end*vec3(.126,.644,.0);
        p.y=mod(p.y-23.*seconds,22.)-1.;
        p.x=mod(p.x-5.45*seconds+20.5,41.)-20.5;
        p.z=mod(p.z+4.84*seconds+30.,38.)-30.;
        p+=end*vec3(.126,.644,.0);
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
        // Keep a sparse set of petals distinct from the paired rain
        // vertices. Phase is tied to the simulation, even in Bonus replays.
        float seed=fract(position.x*.427+position.z*.191+position.y*.719);
        gl_PointSize=clamp(resolution.y*(.09+.169*air.y)/max(.5,-eye.z),1.25,15.);
        if(seed<.69*air.y)gl_Position=vec4(2.,2.,2.,1.);
      }`,
    fragmentShader:`
      uniform vec4 air;varying float phase;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float s=sin(phase),c=cos(phase);
        p=mat2(c,s,-s,c)*p;
        float a=length(p*vec2(1.+1.31*air.y,1.));
        float petal=air.y;
        if(petal>.01){
          vec2 g=p;
          g.x+=g.y*.37;
          g.x*=1.46+.34*cos(phase*2.);
          float shape=length(g)+smoothstep(.256,.39,g.y)*(1.-smoothstep(.01,.13,abs(g.x)))*.096;
          a=mix(a,shape,petal);
        }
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
    const phase=(time+.54)%7.35
    shared.flash.value=(reduce?0:shared.optics.value.z)*Math.exp(-(((phase-1.3)/.29)**2))*.36
  }
}

export const reflection=`
  uniform vec4 climate;
  uniform float flash;
  uniform vec3 haze,zenith;
  uniform vec4 optics,air;
  uniform vec4 sourceLight,phenomena,skyline,cloudTop,harborLight,estuary,terrainLight;
  vec3 reflectSky(vec3 c,vec3 ray,float glint,float height,float d){
    float strength=sourceLight.w;
    float mobile=1.-smoothstep(.46,1.13,resolution.x/max(1.,resolution.y));
    float x=ray.x+sourceLight.x*mix(1.,.64,mobile)+.137*(glint-.5);
    float glare=smoothstep(.47,.77,glint+clamp(height,-.174,.148)*.51);
    float low=1.-smoothstep(.071,.27,sourceLight.y);
    float path=exp(-abs(x)*(8.+11.*low))*(.078+glare*.96+1.47*pow(glare,4.));
    vec3 base=c*vec3(.84,.94,.91);
    vec3 painted=mix(base,base*vec3(.7,1.09,.98)+vec3(.0,.023,.014),climate.x);
    painted=mix(painted,base*vec3(.71,.65,.68)+vec3(.06,.029,.054)+skyline.xyz*glare*.23,climate.y);
    painted=mix(painted,base*vec3(.67,.691,.79)+vec3(.012,.05,.092)+vec3(.32,.38,.49)*flash*(glare+.12),climate.z);
    vec3 night=base*vec3(.41,.33,.65)+vec3(.018,.02,.093)+vec3(.02,.16,.18)*glare;
    night+=phenomena.w*vec3(.062,.28,.22)*(.29+.56*glare+.13*cos(13.*x));
    night=mix(night,base*vec3(.28,.54,.46)+vec3(.01,.11,.065),phenomena.y);
    painted=mix(painted,night,climate.w);
    float fjord=smoothstep(.32,.44,air.x)*(1.-smoothstep(.5,.66,air.x));
    if(fjord>.01){
      float window=exp(-15.*abs(ray.x-.317+.22*(glint-.521)))+exp(-13.*abs(ray.x+.567+.27*(glint-.51)));
      vec3 inlet=min(base*vec3(.63,.737,.764),vec3(.691,.827,1.));
      inlet+=vec3(1.,.46,.103)*window*(.184+1.416*glare);
      painted=mix(painted,inlet,fjord);
    }
    float floe=smoothstep(.51,.96,air.x);
    float station=exp(-11.*abs(ray.x-.474+.26*(glint-.52)));
    painted=mix(painted,min(base,vec3(.54,.81,1.092))*vec3(.733,.563,.657)+vec3(.007,.026,.087),floe);
    painted+=floe*station*vec3(1.,.49,.116)*(.14+glare*.98);
    float mist=smoothstep(43.,181.,d);
    painted=mix(painted,painted*(.69+.38*zenith)+haze*.21,mist*.74+.074);
    vec3 column=mix(vec3(.73,.98,1.),vec3(1.,.53,.17),max(low,phenomena.y));
    painted+=column*strength*path*(.17+.81*low+.29*phenomena.y)*(.46+.54*smoothstep(14.,47.,d));
    if(harborLight.y>.0){
      float gate=exp(-13.8*abs(abs(x)-.24))*(.061+.147*glare);
      float sunBeam=exp(-15.1*abs(x))*(.47+.37*glare+2.04*pow(glare,3.));
      vec3 dusk=min(base,vec3(.76,.991,1.11))*vec3(.723,.697,.59)+vec3(.041,.014,.021);
      dusk*=1.-.647*exp(-11.*abs(x));
      dusk+=vec3(.47,.128,.019)*exp(-12.7*abs(x))*(.21+.76*glare);
      dusk+=vec3(1.,.387,.061)*sunBeam*(.47+1.031*smoothstep(8.,51.,d));
      dusk+=vec3(.98,.117,.016)*gate*(.57+.43*smoothstep(9.,63.,d));
      dusk+=vec3(.199,.097,.071)*smoothstep(41.,143.,d);
      painted=mix(painted,dusk,harborLight.y);
    }
    if(harborLight.w>.001){
      // The quayside lamps break into short, moving streaks at grazing angles.
      float narrow=mix(1.,.37,mobile);
      float u=(-ray.x+.223*(glint-.51)+.057*sin(2.31*height+.13*t))/narrow;
      float r=abs(u-.026);
      float amber=exp(-36.1*abs(r-.293))+.93*exp(-32.4*abs(r-.492))+.63*exp(-47.*abs(r-.162));
      float crimson=.71*exp(-35.*abs(r-.453))+.84*exp(-31.*abs(r-.354));
      float edge=.44*sin(73.*height+.417*d)+.21*cos(21.*height+.773*d+.143*t);
      float flashLight=smoothstep(.52,.73,glint+.217*edge);
      float light=.083+.573*glare+1.817*flashLight;
      vec3 canal=base*vec3(.241,.319,.404)+vec3(.011,.047,.094);
      canal+=vec3(.026,.094,.169)*glare;
      canal+=light*(vec3(1.,.421,.054)*amber+vec3(.99,.136,.014)*crimson)*(.43+.582*smoothstep(4.,27.,d));
      canal+=vec3(.02,.05,.11)*smoothstep(12.,57.,d);
      painted=mix(painted,canal,harborLight.w);
    }
    if(terrainLight.w>.0){
      float u=-ray.x+.171*(glint-.51);
      float glimmer=smoothstep(.61,.773,glint+.131*sin(77.1*height+.37*d));
      vec3 bay=base*vec3(.57,.843,1.03)+vec3(.011,.067,.075);
      bay+=vec3(.191,.371,.417)*glimmer*.841;
      float reef=smoothstep(.493,.83,abs(u))*(1.-smoothstep(9.,27.,d));
      bay=mix(bay,bay*vec3(.71,1.16,.67)+vec3(.069,.187,.11),reef*.811);
      bay+=vec3(.93,.541,.367)*exp(-14.61*abs(abs(u)-.637))*(.061+.347*glare+.63*glimmer);
      painted=mix(painted,bay,terrainLight.w);
    }
    if(terrainLight.z>.0){
      float v=abs(ray.x+.127);
      float line=smoothstep(.58,.731,glint+.191*cos(67.21*height+.41*d));
      vec3 river=base*vec3(.547,.731,.791)+vec3(.043,.053,.047);
      river+=vec3(1.,.391,.081)*(.691*path+(.094+line*.611)*exp(-v*3.73));
      river+=vec3(.741,.183,.097)*(.139+.451*line)*exp(-13.41*abs(v-.629));
      river+=vec3(.283,.174,.177)*line;
      painted=mix(painted,river,terrainLight.z);
    }
    if(terrainLight.y>.0){
      float u=abs(-ray.x+.224*(glint-.51));
      float hot=exp(-9.71*abs(u-.519));
      float fleck=smoothstep(.571,.736,glint+.157*sin(77.17*height+.319*d));
      vec3 river=base*vec3(.647,.876,.883)+vec3(.016,.089,.083);
      river+=vec3(.973,.331,.131)*hot*(.11+.59*glare+.56*fleck);
      river+=vec3(.391,.249,.216)*fleck;
      painted=mix(painted,river,terrainLight.y);
    }
    if(terrainLight.x>.0){
      float u=-ray.x+.227*(glint-.51);
      float lamp=exp(-12.61*abs(u-.646))+.67*exp(-9.61*abs(u+.477));
      float flicker=smoothstep(.579,.736,glint+.129*cos(77.*height+.331*d));
      vec3 stream=base*vec3(.731,.94,.931)+vec3(.011,.059,.061);
      stream+=vec3(.991,.464,.17)*(path*.443+lamp*(.077+.63*glare+.741*flicker));
      stream+=vec3(.29,.236,.163)*flicker;
      painted=mix(painted,stream,terrainLight.x);
    }
    if(estuary.w>.0){
      float u=-ray.x+.171*(glint-.512);
      float fuchsia=exp(-23.31*abs(u+.374));
      float amber=exp(-19.73*abs(u-.551));
      float highLight=smoothstep(.623,.769,glint+.19*sin(49.*height+.77*d));
      vec3 sea=base*vec3(.633,.741,.911)+vec3(.011,.029,.111);
      sea+=vec3(.21,.371,.499)*highLight*.687;
      sea+=vec3(.973,.11,.311)*fuchsia*(.039+.273*glare+.79*highLight);
      sea+=amber*vec3(.783,.396,.139)*(.12+.347*glare);
      painted=mix(painted,sea,estuary.w);
    }
    if(estuary.z>.0){
      float u=-ray.x+.213*(glint-.51);
      float reflected=exp(-17.*abs(u-.451));
      float swell=smoothstep(.61,.773,glint+.16*sin(26.*height+1.41*d));
      vec3 bay=base*vec3(.76,.751,.769)+vec3(.027,.071,.079);
      bay+=vec3(.543,.663,.794)*swell*.39;
      bay+=reflected*vec3(.694,.361,.134)*(.146+.463*glare);
      bay+=vec3(.147,.21,.25)*smoothstep(23.,99.,d);
      painted=mix(painted,bay,estuary.z);
    }
    if(estuary.y>.0){
      float gleam=smoothstep(.54,.703,glint+.13*sin(73.*height+.711*d));
      float lane=-ray.x+.143*(glint-.53)+.039*sin(.91*d+.33*t);
      float lamp=exp(-22.31*abs(abs(lane+.05)-.49));
      float jade=exp(-12.17*abs(lane-.23));
      vec3 bay=base*vec3(.621,.534,.433)+vec3(.006,.111,.093);
      bay+=vec3(.273,.689,.281)*jade*(.083+.283*glare+.871*gleam);
      bay+=vec3(1.,.53,.116)*lamp*(.057+.29*glare+.941*gleam);
      bay+=vec3(.231,.37,.49)*smoothstep(10.,63.,d);
      painted=mix(painted,bay,estuary.y);
    }
    if(estuary.x>.0){
      float reflection=exp(-18.*abs(-ray.x+.437+.23*(glint-.5)));
      float breakLight=smoothstep(.54,.73,glint+.187*sin(31.*height+.671*d));
      vec3 gulf=base*vec3(.71,.778,.719)+vec3(.021,.079,.071);
      gulf*=.63+.229*smoothstep(3.,21.,d)+.19*glare;
      gulf+=vec3(.756,.327,.053)*reflection*(.061+.813*breakLight);
      gulf+=smoothstep(27.,112.,d)*vec3(.17,.16,.19);
      painted=mix(painted,gulf,estuary.x);
    }
    if(phenomena.x>.001){
      float spread=mix(1.,.46,mobile);
      float tower=exp(-10.81*abs(-ray.x-.421*spread+.174*(glint-.5)));
      float high=smoothstep(.534,.694,glint+.133*sin(56.*height+.331*d));
      float path=exp(-25.6*abs(-ray.x+.191*spread+.132*(glint-.5)));
      painted=mix(painted,painted*vec3(.74,.89,.71)+vec3(.021,.046,.061),.84*phenomena.x);
      painted+=vec3(1.,.567,.126)*tower*(.138+.49*glare+1.93*high)*smoothstep(4.4,10.5,d)*phenomena.x;
      painted+=vec3(.89,.906,.998)*path*(.179+1.61*high+.78*glare)*smoothstep(4.7,17.,d)*phenomena.x;
    }
    if(phenomena.w>.01){
      float w=smoothstep(.51,.671,glint+.179*cos(height*32.+.72*d));
      float gleam=.12+.75*w+.67*glare;
      float u=-ray.x+.19*(glint-.5)+.061*sin(2.9*height+.167*t);
      float green=exp(-11.9*abs(u))+.59*exp(-18.3*abs(u-.26));
      float violet=exp(-17.*abs(u+.18))+.81*exp(-19.9*abs(u-.226));
      float copper=exp(-13.8*abs(u+.49));
      vec3 trail=green*vec3(.086,.796,.397)+violet*vec3(.413,.056,.49)+copper*vec3(.91,.46,.09);
      vec3 bay=min(vec3(.413,.561,.74),base*vec3(.191,.424,.435)+vec3(.011,.047,.053));
      bay+=gleam*trail+vec3(.038,.196,.151)*glare;
      painted=mix(painted,bay,.93*phenomena.w);
    }
    float blazing=smoothstep(.79,.96,climate.y);
    float lava=exp(-8.3*abs(-ray.x-.46+.17*(glint-.5)))*(.24+.91*glare)*smoothstep(7.,33.,d);
    painted+=vec3(1.,.25,.042)*lava*blazing;
    float windy=optics.z;
    if(windy>.01){
      float pole=exp(-14.*abs(abs(ray.x+.036)-.372+.15*(glint-.5)));
      painted=mix(painted,painted*vec3(.56,.637,.591)+vec3(.013,.084,.083),windy*.87);
      painted+=vec3(1.,.51,.119)*pole*(.16+glare*1.21)*smoothstep(6.,24.,d)*windy;
    }
    return mix(painted,haze,smoothstep(175.-optics.w*75.,489.-optics.w*245.,d));
  }
`
