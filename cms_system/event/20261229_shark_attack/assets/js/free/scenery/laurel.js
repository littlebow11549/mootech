// The rim of the finish crest catches the sky, the lower half the jetty.
// The pennants and bunting use the coastal sail lighting.
export const foilMotion=`
  if(k==111.){
    float phase=fract(local.x+t*.151*local.z);
    float wind=phase*6.28318+local.x*31.071;
    p.y+=local.y*(.5-phase)+.229*cos(wind*4.);
    p.x+=1.081*sin(wind)+.27*cos(.71*wind+seconds*.57);
    p.z+=.663*cos(2.*wind);
    A.z=phase;
  }`
export const festival=`
    if(k==108.){
      vec3 R=reflect(-E,n);
      float edge=smoothstep(-.21,.027,R.y);
      vec3 env=mix(vec3(.53,.252,.084),vec3(.96,.68,.27),edge);
      env+=vec3(.37,.29,.187)*pow(abs(R.y),3.17);
      env+=vec3(.49,.43,.31)*(1.-smoothstep(.0,.127,abs(R.y-.151)));
      float polish=pow(max(.0,dot(n,H)),47.);
      col=(mix(C,env,.59)*(.74+.28*d+.34*nl)+.16*C+.217*back
        +d*vec3(1.,.93,.79)*(2.26*polish+.77*spec))*tint;
    }
    if(k==109.){
      col=(C*(.883+.087*nl+.113*d)+vec3(.021,.035,.055)*back)*tint;
    }
    if(k==110.){
      float pores=.923+.055*tex.g+.077*fine.g;
      float vertical=fract(P.y*1.73);
      float edge=.84+.16*smoothstep(.0,.041,min(vertical,1.-vertical));
      col=pores*edge*C*(vec3(.466,.478,.54)+.316*ao+.18*d+vec3(.264,.168,.079)*nl)*tint;
    }
    if(k==111.){
      float a=abs(cos(seconds*5.78+53.1*A.x));
      col=(C*(.84+.28*a)+.447*pow(a,17.))*tint;
      opacity=smoothstep(.0,.16,A.z)*(1.-smoothstep(.84,1.,A.z));
    }`
