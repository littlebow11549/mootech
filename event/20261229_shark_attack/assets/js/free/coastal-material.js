import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

export function coastalMaterial(uniforms){
  return new T.ShaderMaterial({side:T.DoubleSide,uniforms,
    vertexShader:`
    attribute vec3 pigment;
    attribute vec4 motion;
    uniform float t;
    varying vec3 C,P,N,W;
    varying float family;
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      P=position;C=pigment;family=motion.x;vec3 n=normal;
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
      N=mat3(modelMatrix)*n;W=(modelMatrix*vec4(P,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,
    fragmentShader:`
    varying vec3 C,P,N,W;
    varying float family;
    uniform vec3 tint,haze;
    uniform float t,flash;
    uniform sampler2D noiseTex;
    void main(){
      vec3 E=cameraPosition-W;float d=length(E);E/=d;
      vec3 n=normalize(N);
      if(dot(n,E)<0.)n=-n;
      float nl=max(0.,dot(n,normalize(vec3(.65,.84,.38))));
      float rim=pow(1.-abs(dot(n,E)),3.);
      vec2 q=vec2(P.x+.45*P.z,P.y+.27*P.z);
      vec2 grain=texture2D(noiseTex,q*.125).rg;
      float dust=texture2D(noiseTex,q*.73).g;
      vec3 base=(.53+.61*nl+.12*n.y)*C*(.64+.41*grain.x+.29*dust);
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
        c=mix(vec3(.58,.34,.94),vec3(1.,.96,.92),smoothstep(-.8,.66,n.y));
        c+=.73*glint+.26*rim+vec3(.18,.4,.54)*pow(1.-abs(dot(n,E)),1.5);
        c=mix(c,c.bgr*vec3(.62,.87,1.2),1.-tint.r);
      }
      if(k==7.)c=mix(vec3(.2,.11,.19),vec3(.67,.34,.26),grain.y+.17*nl);
      if(k==9.){
        vec3 facet=normalize(cross(dFdx(W),dFdy(W)));
        c=C*(.42+.6*abs(facet.x)+.31*sin(P.y*.48+t*1.2))+.47*rim*vec3(.38,.78,1.);
        c+=.26*smoothstep(.69,.87,grain.y);
      }
      if(k==0.||k==4.)c=mix(c,vec3(.8,.97,1.)*tint,.76*(1.-smoothstep(.05,.73,W.y+grain.y*.36)));
      c+=flash*vec3(.38,.6,.88)*(.4+nl);
      gl_FragColor=vec4(mix(c,haze,.88*smoothstep(78.,366.,d)),1.);
    }`})
}
