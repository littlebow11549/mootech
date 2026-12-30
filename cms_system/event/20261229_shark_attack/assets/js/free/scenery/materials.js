import {festival,foilMotion} from './laurel.js?v=sr36'
import {runningGear,rollingStock} from './running.js?v=sr36'
import {washes} from './canyons.js?v=sr36'
import {alluvial} from './sandstone.js?v=sr35'
import {littoral,meadowMotion} from './lime.js?v=sr35'
import {waterside,watersideMotion} from './lacquer.js?v=sr34'
import {shrineFinish,shrineMotion} from './varnish.js?v=sr33'
import {riverbank,riparianMotion} from './gorge.js?v=sr33'
import {flukeMotion,marine} from './marine.js?v=sr30'
import {frozen} from './frozen.js?v=sr30'
import {motion,hotRock} from './phenomena.js?v=sr30'
import {finish} from './finish.js?v=sr30'
export const vertex=`
attribute vec4 paint;
attribute vec3 local;
uniform float seconds,railTravel;
varying vec3 P,W,N,C,A;
varying float kind;
void main(){
  vec3 p=position,n=normal;
  A=local;
  float k=floor(paint.a*255.+.5);
  kind=k;
  float t=seconds;
  if(k==15.)p.x+=sin(1.57*t+local.y)*.029*local.x*local.x*local.z;
  if(k==16.){
    p.z+=local.z*.25*local.x*sin(t*4.-local.x*7.+local.y);
    p.y+=local.z*.07*local.x*cos(t*4.-local.x*5.3);
  }
  if(k==17.||k==18.){
    p.x+=.07*sin(11.2*t+p.y+.64*p.x);
    p.z+=.14*sin(8.5*t+p.y*.83+p.x*.67);
  }
  if(k==19.)p.y+=local.z*.17*sin(p.z*2.41+p.x*3.2+4.77*t);
  if(k==20.){
    float f=fract(local.x+t*(.69+.69*local.x));
    p.x+=f*local.z;
    p.y+=4.*local.y*f*(1.-f);
    p.z+=.71*f;
  }
  if(k==21.||k==22.){
    p.x+=4.1*sin(.24*t)+1.6*cos(p.z*.63+.16*t);
    p.y+=.72*cos(.61*t);
    if(k==22.)p.y+=sin(3.83*t+local.y)*.47*local.x*local.z;
  }
  if(k==23.)p.y+=.23*sin(1.89*t+local.z);
  if(k==41.){
    float a=.87*t+local.y;
    p.x+=1.42*sin(.63*t+local.y*.21);
    p.y+=.11*sin(a*2.17);
    p.z+=.43*cos(a)+local.z*(.48-local.x)*.27*sin(9.*t-local.x*6.+local.y*3.);
  }
  ${motion}
  ${flukeMotion}
  ${riparianMotion}
  ${shrineMotion}
  ${watersideMotion}
  ${meadowMotion}
  ${runningGear}
  ${foilMotion}
  P=p;
  W=(modelMatrix*vec4(p,1.)).xyz;
  N=mat3(modelMatrix)*n;C=paint.rgb;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`

export const fragment=`
uniform sampler2D field,noiseTex;
uniform float seconds,exposure,flash;
uniform vec3 tint,haze,zenith;
uniform vec4 climate,sourceLight,optics,harborLight,estuary,terrainLight;
varying vec3 P,W,N,C,A;
varying float kind;
${finish}
float tap(vec2 uv,float ceiling,float h,float bias){
  vec4 rgba=texture2D(field,uv);
  vec2 packedHeight=mix(rgba.rg,rgba.ba,ceiling);
  float top=dot(packedHeight,vec2(127.5,.498046875))-6.;
  return smoothstep(bias*.63,bias*1.54,top-h);
}
vec2 lightField(vec3 p,vec3 n,float nl){
  vec2 offset=vec2(108.,191.);
  vec2 shadeUV=(p.xz-p.y*vec2(.84,.354)+offset)/218.;
  vec2 skyUV=(p.xz+offset)/218.;
  float bias=.175+.44*(1.-nl);
  float h=p.y;
  float s=.00079;
  float sun=1.-.25*(tap(shadeUV+vec2(s,.25*s),0.,h,bias)
    +tap(shadeUV+vec2(-s,-.25*s),0.,h,bias)+tap(shadeUV+vec2(.25*s,-s),0.,h,bias)
    +tap(shadeUV+vec2(-.25*s,s),0.,h,bias));
  float sky=1.-.25*(tap(skyUV+vec2(.002,.001),1.,h,.77)+tap(skyUV+vec2(-.002,-.001),1.,h,.77)
    +tap(skyUV+vec2(-.002,-.003),1.,h,1.62)+tap(skyUV+vec2(.002,.003),1.,h,1.62));
  return vec2(sun,sky);
}
vec4 whitewater(float k,vec3 p){
  if(k==17.||k==18.){
    vec2 s=vec2(A.x*.104,p.y*.024+seconds*.57);
    vec2 v=texture2D(noiseTex,s).rg;
    s.x+=.063*(v.y-.48)+.012*cos(s.y*13.2+s.x*12.);
    float r=texture2D(noiseTex,vec2(s.x*5.7,s.y*1.37)+v*.069).g;
    float streak=texture2D(noiseTex,s*vec2(1.71,.473)+v*.097).r;
    float water=v.y*.26+v.x*.24+.34*r+.18*streak-.014;
    float edge=(1.-smoothstep(.27,.5,abs(fract(A.x*.14)-.5)));
    float a=k==17.?smoothstep(.226,.52,water):smoothstep(.448,.629,water);
    vec3 bottom=vec3(.11,.337,.559)+vec3(.04,.09,.23)*v.y;
    vec3 jet=mix(bottom,vec3(.969,.996,1.),smoothstep(.28,.63,water+.019*float(k==18.)));
    return vec4(jet+vec3(.18,.09,.06)*smoothstep(.56,.7,streak),a);
  }
  if(k==19.){
    vec2 q=p.xz*.21;
    vec2 v=texture2D(noiseTex,q+.061*seconds).rg;
    vec2 m=texture2D(noiseTex,q*3.7+.29*v+vec2(-.197*seconds,.083*seconds)).rg;
    float edge=1.-abs(A.y*2.-1.);
    float spume=.29*v.r+.53*m.g+.18*m.x+.36*edge;
    float a=smoothstep(.57,.809,spume)*smoothstep(.025,.19,edge);
    return vec4(mix(vec3(.36,.71,.94),vec3(.97,.999,1.),smoothstep(.57,.92,spume)),a);
  }
  if(k==23.){
    vec2 q=P.xy*.28+.17*A.z;
    float w=texture2D(noiseTex,q-vec2(0.,.34*seconds)).g;
    float a=1.-smoothstep(.081,.48,length(A.xy-.5));
    return vec4(.81,.95,1.,a*smoothstep(.19,.61,w)*.93);
  }
  return vec4(1.);
}
void main(){
  float k=floor(kind+.5);
  vec3 E=cameraPosition-W;float dist=length(E);E/=dist;
  float opacity=1.;
  vec3 col;
  if(k==17.||k==18.||k==19.||k==20.||k==23.){
    vec4 foam=whitewater(k,P);
    opacity=foam.a;col=foam.rgb*(.33+.67*tint)+vec3(.151,.116,.091)*smoothstep(.8,1.,optics.w)*float(k==17.||k==18.);
  }else{
    vec3 n=normalize(N+vec3(.00001));n*=dot(n,E)<0.?-1.:1.;
    vec2 q=vec2(P.x-P.z*.68,P.y+.47*P.z);
    vec3 tex=texture2D(noiseTex,q*.108).rgb;
    vec3 fine=texture2D(noiseTex,(q+vec2(.13,-.08)*tex.r)*.776).rgb;
    vec3 sun=normalize(vec3(.84,1.,.354));
    vec3 H=normalize(E+sun);
    float nl=clamp(dot(n,sun),0.,1.);
    vec2 sky=lightField(P,n,nl);
    float d=sky.x,ao=sky.y;
    if(k==8.||k==9.||k==15.){d=.49+.51*d;ao=.41+.59*ao;}
    float gloss=.039;
    vec3 albedo=surfacing(P,n,E,C,k,tex,fine,d,gloss);
    if(k==43.){
      float trim=fract(A.x+A.y*1.66+A.z);
      float band=smoothstep(.003,.014,trim)*(1.-smoothstep(.456,.471,trim));
      albedo=mix(vec3(1.,.94,.88),vec3(.964,.066,.113),band)*(.96+.09*fine.g);
    }
    float back=pow(1.-max(0.,dot(E,n)),3.);
    vec3 lit=vec3(1.08,.988,.81)*(.72*nl+.14)*d;
    vec3 dome=vec3(.405,.528,.738)*(.81+.21*n.y)*(.64+.36*ao);
    vec3 bounced=vec3(.244,.156,.084)*(1.-max(.0,n.y)*.71)*(.59+.41*ao);
    if(k<1.5){
      if(k==0.){
        albedo*=vec3(1.36,1.33,1.31);
        lit+=vec3(.33,.234,.134)*(.62+.53*tex.g);
      }
      vec3 rough=normalize(n+.39*vec3(tex.g-.46,fine.g-.48,tex.r-.47));
      lit*=.92+.33*(dot(rough,sun)-nl);
      albedo*=.64+.36*smoothstep(.1,1.67,P.y+.32*tex.r);
    }
    if(k==8.||k==9.||k==15.){
      lit+=vec3(.25,.21,.041)*max(0.,dot(n,-sun));
      lit+=vec3(.17,.137,.034)*back;
      albedo*=1.08;
    }
    if(k==2.||k==13.)lit+=vec3(.37,.26,.143)*(.41+.54*ao);
    if(k==3.||k==4.||k==5.||k==10.){
      float lee=1.-smoothstep(-.79,.11,n.x);
      lit+=vec3(.318,.233,.162)*lee*(.42+.83*ao);
    }
    float irradiance=.69+.31*ao;
    col=albedo*(lit+dome+bounced)*(.84+.16*irradiance);
    float spec=pow(clamp(dot(n,H),0.,1.),mix(13.,56.,gloss));
    col+=vec3(1.,.96,.78)*d*gloss*(.25*back+1.54*spec);
    col+=vec3(.11,.164,.227)*back*(.19+.68*d);
    col*=tint;
    if(k==44.||k==46.)col+=vec3(.37,.223,.114)*C;
    if(k==14.){
      col=mix(vec3(.97,.34,.015),vec3(1.,.92,.38),max(0.,n.z))+.64*spec;
      col+=vec3(1.,.68,.38)*pow(max(0.,n.z),13.);
    }
    if(k==21.||k==22.)col=max(col,C*.91);
    if(k==28.){
      // A nacre coat catches a cool rim and warm reflections from the reef.
      float inner=abs(A.z);
      float Film=8.19*back+3.71*n.y+2.42*n.x+tex.g+1.16*fine.r+inner*(3.5*sin(A.y*12.+A.x*3.)+2.82*A.x);
      vec3 pearl=.76+.097*cos(Film+vec3(.17,2.26,4.21));
      float shine=.55*pow(clamp(dot(H,n),0.,1.),24.);
      if(inner<.1){
        pearl=.85+.079*cos(Film+vec3(0.,2.,4.));
        pearl+=vec3(.06,.027,.012)+vec3(.026,.058,.097)*back;
        pearl*=.88+.15*n.y;
        shine+=.88*pow(max(0.,dot(n,normalize(vec3(-.43,.36,.91)))),43.);
      }
      col=(pearl*vec3(1.02,.951,.94)*(.79+.19*nl+.068*ao)+vec3(.97,.94,1.)*shine+.13*back)*tint;
    }
    if(k==29.){
      float branch=.9+.28*tex.g+.092*cos(19.*P.x+18.*P.y+15.*fine.r);
      float pores=1.-smoothstep(.031,.17,web(39.*q));
      col=col*branch*(.94+.05*pores)+(.19+.11*back)*C*tint;
      col+=vec3(.17,.085,.061)*pow(back,.78)*tint;
      if(C.r>C.b&&C.g<C.r*.53)col+=vec3(.25,.037,.027)*(.22+.86*tex.r)*tint;
    }
    if(k==30.){
      float stripe=.7+.2*cos(78.*A.x+1.17*tex.x)+.11*fine.g;
      col=col*(.69+.16*stripe)+tint*C*(.101+.024*max(0.,n.y));
    }
    ${hotRock}
    ${frozen}
    ${marine}
    ${riverbank}
    ${shrineFinish}
    ${waterside}
    ${littoral}
    ${alluvial}
    ${washes}
    ${festival}
    ${rollingStock}
    if(k==41.){
      float glitter=.5+.5*sin(39.*P.x+4.*sin(28.*P.z)+3.*seconds);
      col=mix(col+C*.27*tint,vec3(.21,.86,.91),.175+.21*glitter);
    }

  }
  col+=vec3(.12,.18,.23)*flash;
  float mist=smoothstep(.77,1.,optics.w);
  if(mist>.0){
    float depth=smoothstep(24.,132.,dist);
    float slope=1.-smoothstep(.0,42.+.14*dist,P.y);
    float stratum=.5+.5*sin(.74*P.y+.11*P.x+.34*seconds);
    float pale=mist*depth*slope*(.33+.271*slope+.056*stratum);
    if(k==63.)pale*=.39;
    if(k==55.){
      vec3 baseRock=mix(vec3(.071,.238,.38),vec3(.41,.637,.76),.61+C.r*.39);
      col=mix(col,baseRock,mist*(1.-smoothstep(92.,135.,P.y))*.89);
      float farGlacier=smoothstep(338.,971.,dist);
      col=mix(col,vec3(.441,.662,.886)+vec3(.412,.324,.212)*smoothstep(.55,1.62,col.r),farGlacier*.844);
      // Distant snow falls into the same blue air as the tree line.
      float shoulder=(1.-smoothstep(101.,434.,P.y+14.*sin(.039*P.x)))*farGlacier;
      col=mix(col,vec3(.469,.667,.828),shoulder*.84);
      pale*=.28;
    }
    float low=smoothstep(41.,95.,dist)*(1.-smoothstep(.0,17.,P.y+2.11*sin(P.x*.36)+3.41*(texture2D(noiseTex,.031*P.xz).g-.5)));
    col=mix(col,vec3(.777,.882,.993),min(.98,pale+low*mist*.412));
  }
  float fog=1.-exp(-max(0.,dist-32.)*.0011);
  fog+=.238*smoothstep(105.,251.,dist);
  if(k==31.||k==32.||k==33.||k==37.)fog*=.19;
  if(k==42.)fog*=.53;
  if(k==55.)fog*=.53-.331*mist;
  col=mix(col,mix(haze,vec3(.32,.58,.94),.33),clamp(fog,.0,.93));
  if(opacity*exposure<.015)discard;
  gl_FragColor=vec4(col,opacity*exposure);
}`
