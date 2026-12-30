export const meadowMotion=`
  if(k==91.){
    float wave=.151*sin(t*2.61+.211*p.x+.353*p.z)+.089*sin(t*3.47-.23*p.z);
    p.x+=local.z*wave;
    p.z+=local.z*.067*sin(.347*p.x+1.761*t);
  }
  if(k==95.) {
    float loose=sin(local.x*3.141593);
    p.z+=local.z*.077*loose*sin(local.y*7.33+t*3.41);
    p.y+=local.z*.127*loose*sin(1.97*t-local.x*6.61+local.y);
  }
`
export const littoral=`
  if(estuary.z>.01&&k==54.){
    vec3 reef=mix(col*vec3(.919,.931,.886),vec3(.391,.511,.667),smoothstep(94.,237.,dist));
    col=mix(col,reef,estuary.z);
  }
  if(estuary.w>.001&&k==55.){
    float d=grainAt(P.xy*vec2(.19,.261)+.087*tex.gr);
    float spur=grainAt(P.xy*vec2(.101,.052)+.42*tex.gr);
    float line=.237*n.x+.234*spur+.217*d+.081*tex.g-.119;
    line+=.071*sin(.917*P.y-.153*P.x+7.471*spur)*smoothstep(.26,.74,d);
    vec3 cliff=mix(vec3(.113,.272,.536),vec3(.524,.631,.841),.311+line+.173*n.y);
    cliff+=vec3(.391,.34,.294)*smoothstep(32.,37.,P.y+4.73*tex.r+4.71*spur);
    col=mix(col,cliff,estuary.w);
  }
  if(estuary.w>.001&&k==0.){
    float a=rockVeins(P.xy*vec2(.171,.443)+tex.rg*.53);
    float rift=grainAt(vec2(P.x+.41*P.z,P.y)*vec2(.631,.221));
    col=mix(col,col*vec3(.861,.913,1.011)*(.631+.32*a+.367*rift)+vec3(.031,.071,.117),estuary.w);
  }
  if(k==88.){
    float grain=texture2D(noiseTex,A.xy*vec2(.41,.093)+.037*tex.rg).r;
    float joist=(.8+.17*grain+.087*cos(grain*71.241+A.x*37.2+.631*A.z)+.037*cos(134.*A.x+24.*tex.r));
    float seal=.679+.321*smoothstep(0.,.071,min(A.x,1.-A.x));
    col=C*joist*seal*(lit+dome+bounced+.21)*tint;
    col+=vec3(.281,.091,.043)*back*(.23+.53*grain);
  }
  if(k==89.){
    vec2 position=vec2(P.x+P.z*.67,P.y);
    float oxidation=grainAt(.263*position+.031*tex.rg);
    col=C*vec3(.91,1.13,1.01)*(.713+.486*oxidation+.33*fine.r)*(lit+.67*dome+bounced+.301);
    col+=vec3(.13,.083,.043)*(1.-smoothstep(.31,.51,oxidation));
    col+=vec3(.721,.731,.634)*(.41*back+.61*spec);
  }
  if(k==90.){
    float bed=grainAt(P.xz*.17+.31*tex.rg);
    float lawn=texture2D(noiseTex,P.xz*.016+vec2(.11,.069)).g;
    float grass=grainAt(P.xz*2.147+.321*tex.rg);
    float stripe=.443+.43*bed+.29*lawn+.17*tex.r+.12*sin(P.x+P.z*.41)+.264*grass+.217*fine.r;
    col=C*stripe*(.531+.431*nl+.31*ao)*tint;
    col+=vec3(.117,.094,.01)*max(.0,dot(-sun,n));
  }
  if(k==90.&&estuary.z>.001){
    float grass=rockVeins(.729*P.xz+.361*tex.rg);
    col*=.83+.19*grass+.15*fine.r;
  }
  if(k==91.){
    float rib=cos(37.7*A.x+.33*fine.x);
    float cup=.71+.137*tex.g+.17*A.y+.111*rib;
    col=C*cup*vec3(1.23,1.13,1.21)*tint*(.811+.39*nl+.21*max(0.,dot(-sun,n)));
    col+=vec3(.297,.21,.031)*back*back+.079*spec;
  }
  if(k==92.){
    float fleck=texture2D(noiseTex,.67*vec2(P.x+P.y,P.z-P.x*.17)).g;
    float pore=.719+.191*tex.r+.119*fleck+.107*fine.g;
    float shadow=clamp(.43+.391*n.y+.37*nl+.34*ao,.28,1.13);
    vec3 plaster=mix(vec3(.361,.511,.787),vec3(1.11,1.061,.967),shadow);
    col=C*pore*plaster*(.77+.17*d+.184*ao)*tint;
    col+=vec3(.087,.061,.057)*back;
  }
  if(k==93.){
    vec3 reflection=vec3(.163,.341,.717)*(.231*back+.13*max(.0,n.y));
    col=C*(.93+.46*nl+.17*ao)*tint+reflection+pow(max(.0,dot(n,H)),41.)*.817;
    col+=vec3(.31,.43,.69)*pow(max(.0,dot(n,normalize(vec3(-.17,.56,.911)))),111.);
  }
  if(k==94.){
    vec2 uv=vec2(P.x-.717*P.z,P.y+.16*P.z);
    float pit=grainAt(uv*.671+.07*tex.rg);
    float crack=rockVeins(uv*1.761+.247*tex.rg);
    float slab=.79+.21*pit+.117*tex.r+.121*fine.g+.12*crack;
    float moss=smoothstep(.3,1.16,1.2-P.y+.38*tex.r+.176*pit);
    col=C*slab*(.537+.431*nl+.147*ao+.083*back)*tint;
    col=mix(col,vec3(.143,.197,.047)*(.53+.61*pit),moss*.79);
  }
  if(estuary.z>.001&&(k==90.||k==58.||k==54.)){
    float hill=smoothstep(57.,189.,dist);
    col=mix(col,vec3(.391,.533,.731)+.143*tex.r,hill*.69*estuary.z);
  }
  if(k==95.){
    float canvas=.872+.148*tex.r+.036*cos(172.1*A.x)+.032*sin(147.9*A.y);
    canvas=mix(canvas,.926,smoothstep(.007,.033,fwidth(A.x)+fwidth(A.y)));
    col=C*canvas*tint*(.907+.31*nl+.071*ao)+vec3(.03,.057,.09)*back;
  }
`
