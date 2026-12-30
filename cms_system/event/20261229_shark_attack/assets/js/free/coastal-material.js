import {finishGLSL} from './finishes.js?v=sr23'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

export function coastalMaterial(uniforms){
  return new T.ShaderMaterial({side:T.DoubleSide,uniforms,
    vertexShader:`
    attribute vec3 pigment;
    attribute vec2 occlusion;
    attribute vec4 motion;
    uniform float t;
    varying vec3 C,P,N,W;
    varying float family;
    varying vec2 shade;
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      P=position;C=pigment;shade=occlusion;family=motion.x;vec3 n=normal;
      if(family==4.)P.x+=sin(t*1.6+motion.z)*motion.y*motion.y*motion.w*.046;
      if(family==6.){
        float f=fract(motion.z+.37*t);
        P.xz+=vec2(cos(motion.y),sin(motion.y))*motion.w*f;
        P.y+=3.2*motion.w*f*(1.-f);
      }
      if(family==7.)P.xy+=vec2(sin(t*.38+motion.y),sin(t*.58+motion.y))*.83;
      if(family==8.||family==10.){
        mat2 r=turn(family==8.?t*1.73:t*motion.w);
        P.xy=r*(P.xy-motion.yz)+motion.yz;n.xy=r*n.xy;
      }
      if(family==11.){
        mat2 r=turn(.11*sin(t*1.72+modelMatrix[3].x*.05));
        P.xy=r*P.xy;P.y+=.24*sin(t*2.3);n.xy=r*n.xy;
      }
      if(family==12.)P.z+=.18*sin(t*9.+P.y*1.4+P.x*2.8);
      if(family==14.)P.x+=.29*sin(t*1.31+P.x*.62+P.y*.18);
      if(family==16.){
        P.z+=.14*motion.w*motion.y*sin(5.8*motion.y+motion.z-4.1*t);
        P.y+=.05*motion.w*motion.y*cos(3.6*motion.y-3.8*t);
      }
      if(family==17.)P.y+=sin(t*1.17+motion.y*.87)*motion.w*.09;
      if(family==18.)P.y+=.79*sin(t*.73+motion.y*.4);
      if(family==19.)P.x+=31.*sin(.38*t+modelMatrix[3].z*.002);
      if(family==20.)P.xy+=(turn(t*motion.w)-mat2(1.))*(motion.yz-vec2(0.,18.));
      if(family==41.||family==42.){
        P.xy=turn(.051*sin(t*.974))*P.xy;
        P.y+=.63*sin(t*1.35);
        P.z+=.065*P.y*sin(t*.782);
      }
      if(family==37.){
        float f=fract(t*(.8+.34*motion.y)+motion.y);
        P.x+=f*motion.w;P.y+=motion.z*4.*f*(1.-f);P.z+=1.87*f;
      }
      if(family==38.){
        float path=t*.37+motion.y;
        P.y+=.45*cos(path)+abs(P.x-motion.z)*(.39*sin(t*4.6+motion.y)+.06);
        P.x+=7.*sin(.3*t+.41*motion.y);
        P.z+=6.*cos(path);
      }
      N=mat3(modelMatrix)*n;W=(modelMatrix*vec4(P,1.)).xyz;
      // Fade slopes continuously in world space, not once per tile.
      W.y*=smoothstep(-397.,-172.,W.z);
      W.y-=(1.-smoothstep(-391.,-343.,W.z))*2.7;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,
    fragmentShader:`
    ${uniforms.surfaceMap?finishGLSL:''}
    varying vec3 C,P,N,W;
    varying float family;
    varying vec2 shade;
    uniform vec3 tint,haze;
    uniform vec4 optics,climate,cloudTop,skyline,sourceLight;
    uniform float t,flash;
    uniform sampler2D noiseTex;
    void main(){
      vec3 E=cameraPosition-W;float d=length(E);E/=d;
      vec3 n=normalize(N);
      if(dot(n,E)<0.)n=-n;
      float nl=max(0.,dot(n,normalize(vec3(.65,.84,.38))));
      float light=smoothstep(.04,.79,sourceLight.w);
      float luminous=.36+.64*(1.-max(climate.z,climate.w));
      float key=light*luminous;
      float rim=pow(1.-abs(dot(n,E)),3.);
      vec2 q=vec2(P.x+.45*P.z,P.y+.27*P.z);
      vec2 grain=texture2D(noiseTex,q*.125).rg;
      float dust=texture2D(noiseTex,q*.73).g;
      float fine=texture2D(noiseTex,.37*vec2(P.x-P.z,P.y*1.6)+.13*grain).r;
      float nearby=1.-smoothstep(92.,200.,d);
      float wet=1.-smoothstep(.0,.84,P.y+grain.y*.47);
      vec3 base=(.61+.56*nl+.098*n.y)*C*(.64+.48*grain.x+.28*dust);
      base*=1.-vec3(.23,.22,.18)*shade.x-vec3(.39,.35,.255)*shade.y*(.29+.71*key);
      base+=vec3(.139,.097,.03)*nl*key*(1.-shade.y)*C;
      base+=C*rim*cloudTop.xyz*.19;
      vec3 c=(base+.16*rim*vec3(.85,.95,1.))*tint;
      float k=floor(family+.5);
      if(k==1.||k==6.||k==10.)c=C*(.94+.14*sin(t*3.+P.y));
      if(k==2.){
        float heat=texture2D(noiseTex,vec2(P.x+.27*P.z,P.y+t*4.)*.076).g;
        c=mix(vec3(.76,.04,.008),C+vec3(.44,.14,.0),smoothstep(.12,.68,heat));
        c.g+=.31*smoothstep(.56,.79,heat);
      }
      if(k==3.){
        float spray=texture2D(noiseTex,.11*P.xz+vec2(.07*t,.06*t)).g;
        if(spray<.41)discard;
        c=mix(.41*C,C,smoothstep(.41,.68,spray))*(.29+.71*tint);
      }
      if(k==5.){
        float glint=pow(max(0.,dot(n,normalize(vec3(.31,.7,.57)))),25.);
        c=mix(vec3(.61,.39,.47),vec3(.94,.85,.82),smoothstep(-.8,.56,n.y));
        c+=.114*cos(vec3(.12,2.25,4.41)+5.*n.x+2.07*n.y+.24*grain.g);
        c+=.71*glint+.074*rim+vec3(.18,.4,.54)*pow(1.-abs(dot(n,E)),1.5);
        c=mix(c,c.bgr*vec3(.62,.87,1.2),1.-tint.r);
      }
      if(k==41.||k==42.){
        float fleck=texture2D(noiseTex,q*.29).b;
        c*=.76+.32*grain.g+.25*(fine-.42);
        c+=tint*(rim*.47+.39*pow(max(0.,dot(n,normalize(vec3(.2,.63,.84)))),17.));
        c+=vec3(.62,.81,.83)*smoothstep(.88,.93,fleck)*.48;
      }
      if(k==40.)c=.53*c+.73*C+vec3(.32,.151,.098)*rim;
      if(k==35.)c+=C*.42+vec3(.073,.013,.035);
      if(k==39.){
        float edge=.48+dot(n,normalize(vec3(.72,.38,.22)));
        vec3 glaze=.56+.44*cos(4.6*edge+vec3(1.36,5.3,3.75)+.84*grain.y);
        c=mix(c*1.12,vec3(.83,.734,.664)+glaze*.16,.39+.21*rim);
        c+=vec3(.88,.93,1.)*pow(max(0.,dot(n,normalize(vec3(.26,.55,.98)))),14.)*.63;
      }
      if(k==7.){
        vec2 plume=texture2D(noiseTex,q*.041+vec2(.007*t,-.032*t)).rg;
        c=mix(C*.48,1.22*C+.083,clamp(.47*plume.r+.55*plume.g+.37*nl-.17,0.,1.));
        c+=vec3(.46,.132,.026)*max(.0,.24-n.y)*smoothstep(25.,37.,P.y);
        c+=rim*cloudTop.xyz*.32;
      }
      if(k==9.){
        vec3 facet=normalize(cross(dFdx(W),dFdy(W)));
        c=C*(.42+.6*abs(facet.x)+.31*sin(P.y*.48+t*1.2))+.47*rim*vec3(.38,.78,1.);
        c+=.26*smoothstep(.69,.87,grain.y);
      }
      if(k==12.){
        vec2 stream=vec2(.23*P.x,.043*P.y+.76*t);
        float bands=texture2D(noiseTex,stream).g;
        float streak=texture2D(noiseTex,stream*vec2(2.9,1.5)+.046*grain).r;
        c=mix(vec3(.12,.65,.91),vec3(.99,1.,1.),smoothstep(.21,.68,.47*streak+.36*bands+.21*dust+.16*wet));
        c*=.39+.61*tint;
      }
      if(k==13.){
        float gloss=pow(max(0.,dot(reflect(-E,n),normalize(vec3(.23,.77,.32)))),19.);
        c=mix(c,(.85*C+.27*haze*rim)*tint,.45)+.66*gloss;
      }
      if(k==14.)c*=.72+.49*fine+.14*grain.r;
      if(k==15.){
        vec2 wall=vec2(.62*(P.x-P.z),1.42*P.y);
        wall.x+=.5*mod(floor(wall.y),2.);
        vec2 tile=abs(fract(wall)-.5);
        c*=1.-.22*nearby*smoothstep(.445,.498,max(tile.x,tile.y));
      }
      if(k==17.)c=C*vec3(1.22,1.04,.82)+vec3(.28,.18,.04)*(.41+.27*nl+.13*cos(19.*P.y));
      c*=1.+nearby*.16*(fine-.47);
      if(k==0.||k==4.)c=mix(c,vec3(.8,.97,1.)*tint,.76*(1.-smoothstep(.05,.73,W.y+grain.y*.36)));
      ${uniforms.surfaceMap?`
      float id=k>=21.&&k<=36.?k-21.:k==4.?2.:k==9.?8.:k==11.?4.:k==13.?15.:k==14.?2.:k==15.?7.:k==16.?9.:-1.;
      if(k==0.)id=(C.g>1.14*C.r&&C.g>C.b)?2.:(C.r>C.b*1.44&&C.r>.76)?1.:0.;
      c=materialFinish(c,P,n,E,id,d);
      if(k>=21.&&k<=36.)c*=.59+.41*smoothstep(-.04,1.4,W.y+.34*grain.g);
      if(k==33.)c+=vec3(.07,.11,.16)*rim;
      `:''}
      // Contact with the water and outlying banks of mist.
      if(k==0.||k>=21.){
        float edge=1.-smoothstep(-.2,.33,W.y+.14*sin(t*2.+P.x)+.28*(grain.g-.51));
        c=mix(c,c*.59+.078*haze,wet);
        c=mix(c,vec3(.81,.963,1.)*tint,edge*smoothstep(.21,.69,grain.y));
      }
      float veil=smoothstep(85.,234.,d)*(1.-smoothstep(1.,42.,W.y));
      float wisp=texture2D(noiseTex,vec2(.018*P.x+.016*t,.072*P.y)).r;
      c=mix(c,haze+.09*cloudTop.xyz,veil*(.097+.44*cloudTop.w)*(.57+.78*wisp));
      c+=flash*vec3(.38,.6,.88)*(.4+nl);
      float fog=.71*smoothstep(96.-optics.w*28.,403.-optics.w*89.,d);
      fog+=.101*smoothstep(230.,439.,d);
      gl_FragColor=vec4(mix(c,haze,fog),1.);
    }`})
}
