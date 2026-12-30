import {cumulusGLSL} from './scenery/cumulus.js?v=sr28'
// The direction, size and exposure of the key light follow the twenty harbours.
// These colours describe air, not bitmaps. Sky, water, reflections and distant
// terrain share the same continuously interpolated lighting, including 20 → 01.
// x, y, disc radius, radiance, horizon, cloud light, cloud cover, low fog, event
const keys={
  trade:     [.852,.623,.033,.88,0xaff1ff,0xfff9e7,.44,.21],
  reef:      [.64,.45,.029,.61,0xafeaff,0xfffded,.45,.18],
  ash:       [-.768,.267,.018,.92,0xffceb7,0xffae70,.57,.34],
  thunder:   [.02,.027,.012,.27,0xffa77e,0x94b8e0,1,.39],
  night:     [-.394,.414,.039,1,0x6b8de4,0x6869b8,.21,.13,1],
  snow:      [.808,.56,.032,.88,0xdbedff,0xfffffc,.47,.35],
  aurora:    [0,.093,.01,.918,0x64bcff,0x93affd,.13,.1],
  frost:     [-.893,.63,.024,.57,0xffdedc,0xffe2e5,.58,.65],
  mist:      [.553,.551,.042,.853,0xbcdfff,0xffffee,.46,.83],
  sunrise:   [.029,.091,.022,1,0xff983f,0xffb071,.6,.18],
  petals:    [-.59,.56,.032,.877,0x8dcfff,0xfff8fa,.27,.29],
  lanterns:  [-.12,.043,.015,.07,0x9b8fce,0x354e89,.32,.36],
  shower:    [.29,.27,.028,.74,0xc1e8ff,0xffefce,.81,.66],
  jade:      [-.19,.48,.045,.64,0xaff1ff,0xfff9d8,.57,.51],
  gusts:     [.537,.83,.033,.73,0x9cdbff,0xffffee,.66,.16],
  noon:      [.62,.53,.032,.82,0xd4edff,0xfffffd,.34,.23],
  dust:      [-.316,.393,.036,.957,0xffbf87,0xffd999,.48,.61],
  heat:      [.619,.611,.028,.68,0xffe1c2,0xfff5ee,.43,.34],
  dusk:      [.13,.106,.023,1,0xff8631,0xff845d,.61,.36],
  haze:      [-.6,.58,.027,.77,0xc9eeff,0xfff4e6,.43,.44],
  monsoon:   [.27,.4,.022,.74,0xa1e3d5,0xe6f2c5,.87,.67],
  squall:    [-.11,.1,.036,.71,0xff814b,0xffb583,.94,.32],
  eclipse:   [-.064,.24,.057,1,0x4fba98,0xbdcb91,.74,.65,2],
  smoke:     [.28,.16,.036,.86,0xffbb7f,0xffd5a3,.72,.76],
  drizzle:   [-.08,.229,.019,.79,0xffddad,0xfff4d5,.98,.57],
  neonRain:  [.5,.08,.035,.04,0x8278ff,0x475fa3,.87,.66],
  festive:   [-.05,.055,.03,.064,0xff606e,0xfc78a3,.54,.23,3],
  dawn:      [-.46,.11,.024,1,0xffbd7c,0xffadb6,.52,.62],
  sunshower: [-.53,.4,.026,.97,0xcfebff,0xfff1ca,.51,.4],
  rainbow:   [.75,.51,.032,.79,0xddf2ff,0xfffeeb,.57,.21]
}
const rgb=x=>[(x>>16)/255,(x>>8&255)/255,(x&255)/255]
export const atmosphere=['sourceLight','skyline','cloudTop','phenomena','harborLight','estuary','terrainLight']
for(const [name,row] of Object.entries(keys)){
  const [, , , ,low,light,cover,fog,id]=row
  keys[name]=[row.slice(0,4),[...rgb(low),cover],[...rgb(light),fog],
    [+(id===1),+(id===2),+(id===3),+(name==='aurora')],
    [+(name==='mist'),+(name==='sunrise'),+(name==='petals'),+(name==='lanterns')],
    [+(name==='shower'),+(name==='jade'),+(name==='gusts'),+(name==='noon')],
    [+(name==='dust'),+(name==='heat'),+(name==='dusk'),+(name==='rainbow')]]
}
export function skyKeys(weather){return keys[weather]}

// The sky is evaluated in view rays. Drift varies by height. A second, smaller
// cloud sample above the ray is used to shade its sunward rim and shadow.
export const atmosphereGLSL=`
  uniform vec4 sourceLight,skyline,cloudTop,phenomena,harborLight,estuary,terrainLight;
  uniform vec2 resolution;
  uniform vec4 climate,optics,air;
  uniform vec3 haze,zenith;
  uniform float seconds,flash,bonusLens;
  float hash(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711,.005837))));}
  ${cumulusGLSL}
  float puff(vec2 p){
    vec2 uv=p+vec2(.019,.036);
    vec2 a=texture2D(noiseTex,uv).rg;
    vec2 b=texture2D(noiseTex,mat2(1.71,1.08,-1.08,1.71)*uv+.134*a).rg;
    vec2 f=texture2D(noiseTex,uv*6.4-.056*b).rg;
    return (a.x*.49+a.y*.15+.218*b.x+.082*b.y+.043*f.x+.017*f.y-.489)*5.2;
  }
  float fork(vec2 q,float seed){
    float y=q.y;
    float fuzz=texture2D(noiseTex,vec2(.27*seed,y*1.97)).g-.54;
    float zig=.007*sin(44.*y+seed)+.005*sin(121.*y+seed)+.0016*sin(387.*y);
    float x=abs(q.x+zig+.058*fuzz);
    return .22*exp(-31.*x)+.51*exp(-168.*x)+1.58*exp(-1321.*x);
  }
  vec3 clouds(vec3 base,vec2 q,float h,float warmth,float occlusion){
    vec2 drift=vec2(seconds*(.005+.0046*air.w),0.);
    float cover=skyline.w;
    float shag=1.-smoothstep(.0,.55,climate.w);
    vec2 uv=q*vec2(.76,1.81)+drift+vec2(.13,climate.y*.13);
    float top=smoothstep(.05,.277,q.y);
    float low=.15+.85*smoothstep(-.032,.12,q.y);
    float band=(1.-smoothstep(.045,.32,abs(q.y-.151)))*.22;
    float density=puff(uv)+cover*1.06+band-.76-.21*top;
    float exposed=puff(uv+vec2(.016,.065));
    float depth=clamp(.47+exposed-.45*density,0.,1.);
    float fringe=clamp(.39+.54*(density-exposed)+.24*top-.13*cover,0.,1.);
    float halo=exp(-5.9*abs(density))*(.33+warmth);
    float envelope=smoothstep(-.049,.128,density);
    vec3 shadow=mix(haze*.76+zenith*.22,zenith*.59+haze*.19,max(climate.z,climate.w));
    vec3 albedo=mix(shadow,cloudTop.xyz,pow(fringe,1.3));
    float roll=puff(uv*2.71+vec2(.014,.43));
    albedo*=.97+.13*roll-.08*depth;
    albedo+=cloudTop.xyz*(.3*halo+.15*warmth);
    albedo=mix(albedo,albedo*(.41+.45*fringe),climate.z*.89+climate.w*.41);
    albedo=mix(albedo,albedo*(.37+.5*fringe),phenomena.y);
    // Rain banks fill the upper hemisphere, leaving a lit slit on the horizon.
    float grey=clamp(climate.z*1.28,0.,1.)*smoothstep(.013,.17,q.y);
    vec3 squall=mix(zenith*.53+.07,cloudTop.xyz*.81,
      clamp(.17+.51*fringe-.18*depth+.32*roll,.01,1.));
    base=mix(base,squall,grey);
    albedo=mix(albedo,squall*.91,grey*.74);
    float a=envelope*low*mix(.41,.94,shag)*occlusion;
    vec3 result=mix(base,albedo,a);
    // Thin, stretched layer of high cirrus with differently advected edges.
    float wisps=puff(q*vec2(.58,4.3)+vec2(.577,.33)-drift*.44);
    return mix(result,cloudTop.xyz,smoothstep(.07,.69,wisps)*(.09+.153*cover)*(.35+top));
  }
  // Three sheared curtains overlap. Every fold is sampled at an
  // independent drift velocity along its lower emission edge.
  vec3 ribbon(vec2 q,float cut,float shift,float t,float h){
    float p=q.x+.073*q.y+.021*sin(2.3*q.y+2.11*t);
    float trail=.5+.5*sin(5.71*p-2.71*cut+.613*t);
    float b=q.y-cut;
    float z=p*1.37+shift;
    vec2 r=texture2D(noiseTex,vec2(z,.057*t+q.y*.109)).rg;
    float e=texture2D(noiseTex,vec2(4.97*z,.163*q.y+.21*t)).g;
    float i=texture2D(noiseTex,vec2(11.41*z-.13*t,.27*t)).g;
    float fine=.81*r.r+.58*e+.29*i+.18*r.g-.43;
    float haze=(.691+.43*trail)*smoothstep(-.043,.024,b)*exp(-max(0.,b)/h);
    float purple=smoothstep(.009,.135,b+.07*cos(p*16.+t));
    vec3 col=mix(vec3(.017,1.12,.587),vec3(.726,.079,1.03),purple);
    return haze*max(.026,fine+.16)*col+vec3(.019,.174,.112)*exp(-abs(b-.021)*36.);
  }
  vec3 aurora(vec2 q,float t){
    float x=q.x+.031*sin(t*.74);
    float a=.229-.179*sin(x*6.77+.47*t)+.058*sin(x*19.21+t-.039);
    float b=.31+.161*sin(8.*x-.94+.68*t)+.053*cos(19.47*x+1.096);
    float hide=1.-smoothstep(-.271,.213,x);
    vec3 curtain=ribbon(q,a,.276+.024*t,t,.133)*(.39+.79*hide);
    curtain+=ribbon(q,b,.771-.028*t,.89*t,.176)*(.36+.69*(1.-hide));
    float deep=.217-.081*sin(8.01*x+1.87+.32*t)+.041*sin(21.13*x-1.);
    curtain+=ribbon(q,deep,.181-.017*t,.684*t,.083)*.51;
    return curtain*.88;
  }
  vec3 weatherSky(vec2 q){
    float mobile=1.-smoothstep(.46,1.13,resolution.x/max(1.,resolution.y));
    float stars=climate.w*(1.-climate.z)*(1.-phenomena.y);
    float storm=climate.z;
    vec2 s=sourceLight.xy*mix(vec2(1.),vec2(.64,.81),mobile);
    s+=vec2(.101,-.046)*mobile*phenomena.x;
    vec2 delta=q-s;
    float r=length(delta);
    float h=smoothstep(-.057,.434,q.y);
    float light=exp(-5.7*r)*sourceLight.w;
    vec3 c=mix(skyline.xyz,zenith,pow(h,.54));
    c+=cloudTop.xyz*.34*light;
    float moon=phenomena.x,umbra=phenomena.y;
    if(stars>.002){
      vec2 p=q*84.;
      float k=hash(floor(p));
      float sparkle=smoothstep(.919,.998,k)*(1.-smoothstep(.018,.164,length(fract(p)-.49)));
      vec2 uv=mat2(.85,.5,-.5,.85)*q;
      float galaxy=exp(-21.*abs(uv.y-.328))*(puff(uv*.96)*.41+.71);
      c+=stars*(vec3(.31,.226,.42)*galaxy+sparkle*(.64+.36*sin(31.*k+seconds)));
    }
    if(moon>.01){
      vec2 milky=vec2(q.x+.54*q.y,q.y+.69*q.x);
      vec2 hazePoint=vec2(milky.x*.87,milky.y*4.3);
      float mass=puff(.57*hazePoint)+.59*puff(1.46*hazePoint)+.29*puff(hazePoint*3.3);
      float skyway=exp(-12.41*abs(milky.y-.419-.048*mass));
      vec2 uv=q*201.;
      vec2 mid=floor(uv);
      float point=hash(mid);
      float flare=(1.-smoothstep(.019,.223,length(fract(uv)-.42)))*smoothstep(.52,.99,point);
      c+=moon*vec3(.17,.139,.329)*(.71+.77*mass)*skyway;
      c+=moon*flare*vec3(.9,.86,.98)*(.311+.671*skyway);
      for(int i=0;i<2;i++){
        float j=float(i);
        float a=mod(.14*seconds+.51*j,1.);
        vec2 f=q-vec2(-.13+.083*j,.37-.07*j)+vec2(.381,.257)*(a-.08);
        float line=abs(f.y-.58*f.x);
        float tail=exp(-1246.*line-36.*abs(f.x))*smoothstep(-.012,0.,f.x);
        c+=vec3(.89,.808,1.)*moon*(1.-smoothstep(.134,.46,a))*
          (tail+exp(-166.*length(f)));
      }
    }
    float cumulus=(1.-smoothstep(.01,.57,max(max(climate.z,climate.w),climate.y)))*(1.-.921*estuary.w-.37*terrainLight.y);
    if(cumulus<.998)c=mix(c,clouds(c,q,h,light,1.-.76*phenomena.w),1.-cumulus);
    if(cumulus>.002&&q.y>-.01&&q.y<.69)c=cloudBank(c,q,cloudTop.xyz,cumulus);

    float volcanic=smoothstep(.76,.98,climate.y);
    if(volcanic>.002&&q.y>-.01&&q.y<.64){
      vec2 plume=vec2(q.x*.72-.29,.77*q.y-.059);
      vec3 banks=cloudBank(c,plume,vec3(1.,.896,.668),1.);
      c=mix(c,banks,(1.-smoothstep(.17,.51,q.y))*.84*volcanic);
    }
    if(terrainLight.z>.001){
      float v=max(.0,q.y);
      vec2 wind=vec2(.0021*seconds,-.017);
      vec2 cap=vec2(q.x*.79+.513,v*1.77+.367)+wind;
      float billow=puff(cap)+.417*puff(2.41*cap)+.114*puff(7.3*cap);
      float lightEdge=puff(cap+vec2(.016,-.011))+.471*puff(2.41*cap+vec2(.021,-.014))+.137*puff(7.3*cap);
      vec3 fire=mix(vec3(1.,.593,.179),vec3(.913,.347,.321),smoothstep(.091,.257,v));
      fire=mix(fire,vec3(.347,.22,.586),smoothstep(.213,.714,v));
      vec3 duskCloud=mix(vec3(.78,.311,.381),vec3(1.11,.751,.391),smoothstep(.114,.71,lightEdge-billow+.291));
      fire=mix(fire,duskCloud,smoothstep(-.291,.231,billow)*smoothstep(.121,.246,v));
      fire+=vec3(.73,.361,.039)*exp(-14.79*r)+vec3(.273,.083,.061)*exp(-6.61*abs(.137-v));
      c=mix(c,fire,terrainLight.z*.913);
    }
    if(terrainLight.x>.001){
      vec2 sweep=vec2(q.x+.187*q.y,q.y-.111*q.x);
      float strata=puff(sweep*vec2(7.1,26.7)+vec2(.0031*seconds,.281));
      float silk=puff(sweep*vec2(3.13,11.81)+vec2(.0017*seconds,1.31))+.31*strata;
      vec3 gold=mix(vec3(1.,.703,.46),vec3(.133,.394,.697),smoothstep(.043,.611,q.y+.057*strata));
      gold+=vec3(1.,.527,.171)*light*.77+vec3(.771,.387,.173)*smoothstep(.56,1.13,silk)*.417;
      c=mix(c,gold,.883*terrainLight.x);
    }
    // In the squall the underside of a second, folded cumulus layer is
    // visible above the deck. A warm gap stays open beyond both piers.
    if(optics.z>.005){
      float roll=puff(q*vec2(.49,1.47)+vec2(.11+seconds*.013,.26));
      float veil=smoothstep(.028,.205,q.y+.033*roll);
      vec3 bank=cloudBank(c,vec2(.68*q.x+.072,.67-.89*q.y+.09*roll),
        vec3(.48,.61,.82),.96);
      vec3 overcast=mix(c,bank*vec3(.61,.68,.81),.61);
      vec3 stormColor=mix(vec3(.039,.107,.186),overcast,smoothstep(-.32,.43,roll+.2)*.47+.53);
      vec3 sunset=mix(vec3(1.,.66,.429),vec3(.74,.44,.52),smoothstep(.019,.103,q.y));
      sunset+=exp(-10.*abs(q.x-.079))*vec3(.38,.35,.274);
      sunset+=vec3(.29,.142,.111)*puff(vec2(q.x*1.04,7.64*q.y));
      c=mix(c,mix(sunset,stormColor,veil),optics.z*.86);
    }
    if(moon>.001&&q.y>-.001&&q.y<.387){
      vec3 layer=cloudBank(c,vec2(q.x*1.23,.03+q.y*1.42),vec3(.69,.574,.91),.78);
      c=mix(c,layer*vec3(.66,.64,.86),moon*(1.-smoothstep(.06,.36,q.y))*.63);
    }
    if(phenomena.w>.005)c=c*mix(vec3(1.),vec3(.61,.548,.741),phenomena.w)+phenomena.w*aurora(q,seconds*.1);
    float R=sourceLight.z;
    vec3 fire=mix(vec3(1.,.671,.326),vec3(1.,.934,.76),moon);
    if(storm>.15){
      float ridge=q.y;
      float x=q.x-.21-.829*(ridge-.451);
      float split=q.x-.168+.31*(ridge-.39);
      float bolt=fork(vec2(x,ridge),seconds*.038)*smoothstep(.273,.34,ridge);
      bolt+=.71*fork(vec2(split,ridge),.21)*smoothstep(.273,.35,ridge)*(1.-smoothstep(.389,.408,ridge));
      bolt+=.49*fork(vec2(q.x-.097-1.47*(ridge-.315),ridge),.71)*smoothstep(.234,.316,ridge)*(1.-smoothstep(.312,.349,ridge));
      bolt+=.36*fork(vec2(q.x-.177+1.31*(ridge-.404),ridge),1.03)*smoothstep(.283,.387,ridge)*(1.-smoothstep(.388,.405,ridge));
      float arc=exp(-18.*length(q-vec2(.192,.461)));
      c+=vec3(.76,.84,1.)*flash*(.13+bolt*2.11+2.74*arc);
    }
    float angle=atan(delta.x,delta.y);
    float rays=texture2D(noiseTex,vec2(angle*.446,.72+.006*seconds)).g;
    float falloff=exp(-r*5.);
    float shafts=.62*smoothstep(.41,.716,rays)*(1.-smoothstep(.47,.92,r));
    c+=(1.-.89*terrainLight.x)*sourceLight.w*(1.-moon)*(1.-phenomena.w)*(.48+.9*storm)*(.24+falloff)*shafts*vec3(1.,.736,.38)*smoothstep(.065,.31,s.y);
    float sunny=(1.-.63*storm)*(1.-.56*climate.w)*(1.-phenomena.w);
    c+=(1.-.71*terrainLight.z)*fire*(.82*sunny+.32*umbra)*exp(-r*9.4)*sourceLight.w;
    if(harborLight.y>.01){
      // Luminous apricot horizon with filaments of backlit cirrus.
      float z=clamp(q.y,0.,1.);
      vec2 cirrus=q*vec2(.71,2.87)+vec2(seconds*.0018,0.);
      float line=puff(cirrus+vec2(.34,.01))+.38*puff(cirrus*vec2(1.27,3.96));
      vec3 base=mix(vec3(1.,.51,.349),vec3(.988,.674,.681),smoothstep(.01,.214,z));
      base=mix(base,vec3(.443,.536,.797),smoothstep(.131,.518,z));
      base+=vec3(.377,.246,.056)*smoothstep(.52,.876,line);
      float haloCloud=puff(cirrus*vec2(1.27,.691)+vec2(-.391,.043))+.47*puff(cirrus*vec2(1.19,3.1)+.11);
      float d=smoothstep(.48,.73,haloCloud);
      base+=vec3(.239,.143,.073)*d*(.3+.7*smoothstep(.114,.41,q.y));
      c=mix(c,base,.58*harborLight.y);
      c+=harborLight.y*exp(-9.17*r)*vec3(.421,.254,.043);
    }
    float lunar=length(delta-vec2(.019,.008));
    vec3 disc=vec3(1.,.973,.787)+light*.55;
    float mask=(1.-smoothstep(R-.0016,R+.0016,r))*sourceLight.w;
    float cut=smoothstep(.039,.041,lunar);
    disc*=.89+.28*texture2D(noiseTex,15.*delta+vec2(.813,.433)).g;
    disc=mix(disc,vec3(1.,.873,.536),terrainLight.x);
    mask*=1.-.81*storm;
    c+=vec3(1.,.69,.19)*exp(-abs(r-R)*177.)*umbra*1.97;
    c=mix(c,mix(disc,vec3(.091,.094,.125),umbra),mask*mix(1.,cut,moon));
    c+=vec3(1.,.8,.46)*(.19*moon*exp(-12.*r)+.42*sunny*light*exp(-18.*r));
    c-=moon*vec3(.18,.127,.011)*exp(-15.*r)*(1.-cut);
    if(optics.x>.001){
      float arc=length(q-vec2(.0,-.21));
      float arch=mix(mix(.678,.403,mobile),.586,bonusLens);
      float band=(arc-arch)/.051;
      vec3 ribbon=.55+.45*cos(6.28*(vec3(.02,.31,.62)-(1.-band)*.72));
      float b=smoothstep(-.21,.24,band)*(1.-smoothstep(.72,1.13,band));
      c=mix(c,ribbon+.24,optics.x*.69*b);
    }
    return mix(haze,c,smoothstep(-.041,.04,q.y));
  }
`
