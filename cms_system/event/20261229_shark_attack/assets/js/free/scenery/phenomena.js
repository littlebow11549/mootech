// Geometry-driven motion. Positions in local are barycentrically coherent
// across adjacent triangles of the part, even after a camera turn.
export const motion=`
  if(k==52.){
    float side=local.z;
    float u=.348+side*.241*cos(.186*t);
    float c=fract(4.*u),sag=4.16*c*(1.-c);
    float origin=side<0.?.107:.589;
    float m=.037*sin(1.937*t+side);
    mat2 roll=mat2(cos(m),sin(m),-sin(m),cos(m));
    p.xy=vec2(33.24+18.71*u+side*1.83,21.16+23.41*u-sag)+roll*local.xy;
    p.z-=127.1*(u-origin);
    n.xy=roll*n.xy;
  }
  if(k==31.){
    float u=fract(local.x+.13*t);
    p+=vec3(sin(6.*local.x+u*3.14)*local.z,local.y*u,.83*u);
  }
  if(k==33.){
    float f=local.x+.92*t;
    p.xyz+=vec3(.38*cos(f+p.y*.41),.36*sin(f+p.x*.44),.46*cos(f+p.y*.51));
    n+=.18*vec3(sin(p.z*.82+f),cos(p.y*.87-f),cos(p.x*.7+f));
  }
  if(k==36.&&abs(local.y)>.001){
    float a=local.y<.1?.31*sin(t*local.y*4.):t*local.y;
    mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
    p.xz+=spin*local.xz-local.xz;
    n.xz=spin*n.xz;
  }
  if(k==34.){
    float a=t*local.z;
    mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
    p.xy+=R*local.xy-local.xy;
    n.xy=R*n.xy;
  }
`
export const hotRock=`
    if(k==52.)col=col*(1.32+.16*tex.g)+.041+.27*spec;
    if(k==27.){
      float veining=sin(7.81*(P.y+.41*P.x)+4.4*tex.r+.84*fine.g);
      float marble=.91+.26*tex.y+.17*fine.g-.084*pow(.5+.5*veining,17.);
      col=(col*1.11+vec3(.23,.156,.093)*(.33+.73*abs(sin(.871*P.x+.83*P.z))))*marble;
    }
    if(k==35.){
      float shine=pow(max(0.,dot(n,normalize(vec3(-.48,.91,.66)))),7.);
      vec3 pane=mix(C,vec3(.19,.86,1.),.36)*(.64+.51*tex.r+.17*fine.g);
      if(A.z>.5)pane*=vec3(.58,.62,.76);
      col=pane*clamp(.21+.47*n.y+.41*n.z,.18,.97)+shine*vec3(.81,.96,1.)+.117*back;
    }
    if(k==36.){
      float reflection=clamp(.63*n.y-.47*n.x+.39*n.z+.067*(tex.r-.5),-1.,1.);
      float swath=pow(.51+.49*cos(7.1*reflection+1.8),4.);
      float edge=pow(max(0.,dot(n,normalize(vec3(-.71,.73,.57)))),15.);
      col=C*(.71+.37*reflection+.43*swath)*(.86+.21*fine.r);
      col+=vec3(.58,.39,.16)*swath+vec3(.98,.91,.78)*edge;
      col+=vec3(.25,.143,.084)*back+.043;
    }
    if(k==38.){
      float face=abs(A.x-.5)*2.,fres=smoothstep(.74,.99,face);
      float glow=smoothstep(.46,.64,fine.g*.33+.67*tex.x);
      vec3 transmitted=mix(vec3(.036,.066,.25),C,.43+.34*A.y);
      col=transmitted*(.421+.62*glow+.194*n.z)+C*(fres*.69+back*.46+.26*A.y);
      col+=vec3(.51,.71,.974)*pow(.5+.5*sin(27.*A.x+21.*A.y+3.1*tex.g),6.)*glow*.44;
      col+=C*pow(A.y,6.)+.61*fres;
    }
    if(k==42.){
      vec2 q=vec2(P.x-.39*P.z,P.y+.37*P.z);
      vec2 w=vec2(q.x*.89,q.y*.63);
      float slabs=web(w*.72+tex.xy*.21+fine.xy*.09);
      float cracks=1.-smoothstep(.012,.097,slabs);
      float split=web(w*.29+tex.xy*.18+fine.xy*.086);
      float ridge=smoothstep(.006,.028,split)*(1.-smoothstep(.032,.093,split));
      float scree=.74+.68*tex.g+.27*(fine.x-.5)+.58*(fine.g-.46);
      float highlight=pow(clamp(-.79*n.x+.56*n.y+.21*n.z+.21*(tex.g-.36),0.,1.),3.);
      col=col*(.82+.12*nl)*scree*(1.-.58*cracks)+vec3(.16,.18,.23)*ridge*.53;
      col+=vec3(.55,.24,.061)*highlight*climate.y+.051*n.y*tex.r;
      col+=vec3(.159,.047,.006)*max(0.,A.z)*climate.y;
      col*=.61+.39*smoothstep(.1,1.67,P.y+.32*tex.r);
    }
    if(k==31.)col=vec3(1.,.32,.025)+C*.65;
    if(k==32.){
      float s=seconds;
      vec2 uv=vec2(A.x*.96,A.y*4.8-.31*s);
      vec2 v=texture2D(noiseTex,uv*vec2(.77,.58)+.24*tex.xy).rg;
      float w=texture2D(noiseTex,vec2(uv.x*2.9,A.y*2.-.34*s)+.91*v).r;
      float fissure=.29*v.r+.37*v.g+.26*w+.078*fine.g;
      float taper=pow(abs(A.x-.5)*2.,2.);
      float heat=clamp(1.-.93*taper+1.92*(fissure-.41)+.11*cos(10.*A.y-3.4*s),0.,1.22);
      col=mix(vec3(.337,.052,.042),vec3(1.,.16,.005),smoothstep(.18,.59,heat));
      col+=vec3(.31,.60,.041)*smoothstep(.51,1.12,heat);
      col+=vec3(.44,.47,.54)*smoothstep(1.04,1.25,heat);
      col+=vec3(.51,.17,.01)*smoothstep(.43,.74,w);
    }
    if(k==33.){
      vec2 u=vec2(P.x*.039-.026*P.z,P.y*.049-.087*seconds);
      vec2 w=texture2D(noiseTex,u*.75+vec2(.003*A.x,.26*tex.x)).rg;
      float r=texture2D(noiseTex,u*2.21+.17*w.gr).r;
      float q=.32*w.r+.23*w.g+.28*r+.17*fine.y;
      float shadow=smoothstep(.16,.67,.36*n.y-.31*n.x+.52*q);
      float heat=clamp(A.y+.75*(q-.42)-.47*n.y-.23*n.x,0.,1.);
      col=C*(.55+.63*shadow+.73*(q-.46));
      col+=vec3(.53,.28,.18)*pow(shadow,3.)*.73;
      if(A.z<.5){
        col+=vec3(1.,.24,.017)*pow(heat,2.);
        col+=vec3(.63,.31,.008)*smoothstep(.71,.998,heat);
      }else{
        col=(.55+.52*shadow+.31*(q-.43))*C;
        col+=vec3(.31,.196,.127)*max(.0,-n.x);
        opacity*=.39+.37*(1.-back)+.21*q;
      }
      opacity*=smoothstep(.11,.32,q+.21*(1.-back));
    }
    if(k==44.){
      float pitted=.61+.51*tex.x+.39*fine.g+.14*(fine.r-.5);
      float damp=1.-smoothstep(0.,4.,P.y+2.*fine.g);
      col=col*pitted*(1.-damp*.42)+vec3(.057,.12,.18)*back;
      col+=vec3(.13,.123,.107)*d*spec+.061*tex.r;
    }
    if(k==46.){
      float rust=smoothstep(.5,.81,tex.g+.19*(fine.g-.42));
      float edge=.21*smoothstep(.82,.99,abs(n.x));
      col=mix(col*vec3(1.09,.87,.86),col*vec3(.86,.55,.49),rust);
      col+=vec3(.096,.066,.051)*(edge+spec*1.37);
      col+=vec3(1.,.38,.044)*A.z;
    }
    if(k==34.)col=col*1.27+.071*tint;
`
