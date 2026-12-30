// Wings on both sides fold about the thorax. The two pairs have a phase
// offset. The body only makes the longer, slower hunting movement.
export const riparianMotion=`
  if(k==59.||k==60.){
    float phase=local.x;
    float hunt=t*1.73+phase;
    float beat=sin(t*51.8+phase+local.z);
    if(k==60.){
      p.y+=abs(local.y)*(.72*beat+.17);
      n.y+=.31*beat;
    }
    p+=vec3(.31*sin(hunt)+.17*sin(2.44*hunt),.107*cos(hunt*3.1)+.064*sin(hunt*1.33),.23*cos(hunt));
  }
  if(k==61.||k==62.){
    float pulse=sin(2.32*t+.33*p.z+.4*p.x)+.37*sin(t*4.11-.61*p.z);
    p.x+=.047*pulse*local.x;
    p.y+=.018*pulse*local.x;
  }
`
export const riverbank=`
  if(k==63.){
    float ridge=.63+.363*n.y+.24*tex.r+.19*fine.r;
    float needle=texture2D(noiseTex,P.xy*vec2(.167,.032)+tex.r*.11).r;
    col=C*ridge*vec3(1.,1.07,1.26)*(.783+.48*needle);
    col+=vec3(.06,.089,.116)*smoothstep(31.,181.,dist);
    col=mix(col,vec3(.36,.597,.801),.43*smoothstep(45.,169.,dist));
  }
  if(k==58.){
    vec2 r=vec2(P.x-.58*P.z+.11*P.y,P.y+.19*P.x+.36*P.z);
    vec2 v=texture2D(noiseTex,r*.186+.087*tex.xy).rg;
    float erode=rockVeins(r*1.91+v*.91);
    float detail=grainAt(r*21.1+v*3.14);
    float grain=grainAt(r*39.4);
    vec2 g=r*vec2(.26,.53)+.56*v+.241*fine.gr+.13*erode;
    float seam=web(g);
    float joint=1.-smoothstep(.008,.053,seam);
    float rim=smoothstep(.007,.027,seam)*(1.-smoothstep(.031,.088,seam));
    float vein=pow(.5+.5*sin(38.*r.y+7.1*v.r+6.37*tex.r+3.1*fine.r),9.);
    vec3 rough=normalize(n+.31*(vec3(v.xy,fine.g)-.5));
    float cover=.261*rough.y+.21*tex.g+.12*fine.g+.29*v.r-.11*vein+.414*erode+.241*detail;
    float high=smoothstep(-.19,1.68,P.y+.74*fine.g);
    float moss=smoothstep(.763,.914,cover)*high;
    vec3 slate=mix(vec3(.141,.176,.197),C*1.19,.25+.61*tex.r+.31*fine.r);
    slate*=.37+.81*erode+.361*detail+.21*grain+.116*vein+.106*rim-.284*joint;
    slate*=vec3(1.071,.981,.947);
    float glint=pow(max(.0,dot(rough,H)),11.)*(.39+.58*d);
    vec3 rock=slate*(lit+dome+bounced+.16)*(.69+.31*high);
    rock+=vec3(.79,.94,1.)*(glint+.31*back)*(.086+.24*v.y+.162*(1.-high));
    vec3 velvet=mix(vec3(.061,.132,.007),vec3(.728,.763,.085),smoothstep(.26,.79,erode*.45+detail*.34+grain*.24));
    col=mix(rock*tint*vec3(.87,.963,1.11),velvet*(.53+.36*ao+.29*nl),moss);
    col+=vec3(.23,.21,.13)*rim*max(.0,rough.y)*d;
  }
  if(k==59.)col+=C*(.32+.27*back)+vec3(.51,.84,.93)*pow(max(.0,dot(n,H)),7.);
  if(k==60.){
    float veins=web(vec2(A.y*21.,P.z*19.+3.1*A.y)+A.z);
    float glint=smoothstep(.68,.95,.5+.5*sin(P.z*42.+P.y*31.+seconds));
    col=mix(vec3(.431,.768,.994),vec3(1.,.911,.861),glint)+.16*back;
    opacity=.39+.41*(1.-smoothstep(.019,.137,veins))+.24*glint;
  }
  if(k==61.||k==62.){
    float mid=1.-smoothstep(.013,.064,abs(A.y));
    float fold=.7+.16*sin(27.*A.x+8.3*abs(A.y)+fine.g)+.28*fine.g+.13*mid;
    vec3 light=vec3(.486,.51,.381)+vec3(.78,.672,.484)*(.46*nl+.383*d+.44*back);
    col=light*C*(fold+.165);
    if(k==62.)col+=vec3(.29,.169,.299)*(.26+.74*back)+.111*C;
  }
`
