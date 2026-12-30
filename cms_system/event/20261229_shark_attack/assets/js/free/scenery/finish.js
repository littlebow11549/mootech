// Object-space grain and painted finishes for the detailed harbour sets.
// All coordinates below are in model metres. No screen-space decals.
export const finish=`
// Lattice noise from the small, tileable blue channel. This deliberate
// mip bias lets distant crags retain material detail on a narrow screen.
float grainAt(vec2 p){
  vec2 f=fract(p);
  vec2 uv=(floor(p)+f*f*(3.-2.*f)+.5)/512.;
  return texture2D(noiseTex,uv,-5.).b;
}
float rockVeins(vec2 p){
  const mat2 turn=mat2(1.81,-.91,.91,1.81);
  float h=.52*grainAt(p);
  p=turn*p+13.71;
  h+=.249*grainAt(p);
  p=turn*p-131.43;
  h+=.149*grainAt(p);
  return h+.082*grainAt(turn*p);
}
float web(vec2 p){
  vec2 a=floor(p),q=fract(p);
  float low=10.,high=10.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 t=vec2(i,j);
    vec2 rand=fract((a+t)*vec2(.1031,.1137));
    rand+=dot(rand,rand.yx+33.33);
    vec2 v=t+.16+.68*fract((rand+rand.y)*rand.yx)-q;
    float r=dot(v,v);
    high=max(low,min(r,high));low=min(low,r);
  }
  return sqrt(high)-sqrt(low);
}
vec3 mineral(vec3 base,vec2 uv,vec3 n,float k,float access,vec3 tex,vec3 fine){
  float stratum=uv.y+.54*tex.g+.33*sin(.77*uv.x+tex.x*4.1)+.073*fine.y;
  float ledge=.51+.49*sin(6.7*stratum+2.7*tex.x);
  float chip=pow(ledge,9.)*smoothstep(.26,.78,fine.x);
  float grain=.234*(fine.y-.51)+.45*(fine.r-.47);
  float cut=web(vec2(.34*uv.x,.55*stratum)+.225*tex.xy+.134*fine.xy);
  float crack=1.-smoothstep(.008,.115,cut);
  float lip=smoothstep(.013,.026,cut)*(1.-smoothstep(.035,.1,cut));
  float sediment=clamp(.76*tex.x+.27*tex.g+.19*(fine.y-.5),0.,1.);
  float open=smoothstep(.26,.66,sediment);
  float ridge=.937+.17*tex.y+grain+.53*(tex.x-.41)-.186*chip;
  ridge+=.09*lip-.28*crack*(.51+.48*open);
  ridge+=.083*sin(18.*stratum+tex.x*6.91+2.21*fine.g)*smoothstep(.14,.73,open);
  vec3 rock=base*ridge;
  if(k==1.){
    float terrace=fract((uv.y-.031*uv.x)*1.38+.26*tex.y+.11*tex.r+.054*fine.r);
    float layer=smoothstep(.06,.23,terrace)*(1.-smoothstep(.38,.79,terrace));
    rock=mix(rock,rock*vec3(1.26,1.11,.91),.36+.27*ledge);
    rock*=.81+.28*layer+.08*terrace+.043*sin(12.*terrace+4.3*tex.r);
  }
  else rock=mix(rock,vec3(.23,.32,.19)*(.61+.71*fine.g),
    smoothstep(.79,1.,tex.x+.32*fine.y)*smoothstep(.09,.72,n.y)*.87);
  rock+=vec3(.18,.14,.105)*smoothstep(.56,.74,fine.z)*access;
  return rock;
}
vec3 surfacing(vec3 p,vec3 N,vec3 E,vec3 base,float k,vec3 tex,vec3 fine,float sun,inout float gloss){
  vec3 a=abs(N);
  vec2 uv=a.y>max(a.x,a.z)?p.xz:(a.z>a.x?p.xy:p.zy);
  if(k<1.5)return mineral(base,uv,N,k,sun,tex,fine);
  if(k==2.||k==5.||k==13.){
    vec2 q=uv*vec2(1.8,.27);
    float fiber=texture2D(noiseTex,q*vec2(.86,.31)+tex.xy*.027).g;
    float knot=sin(49.*q.x+3.*fiber+tex.g*4.5);
    float score=pow(.5+.5*knot,6.)*smoothstep(.21,.57,fiber);
    float flake=smoothstep(.57,.66,fine.g*.52+tex.r*.48);
    base*=.82+.41*fiber-.22*score+.12*(fine.x-.48);
    if(k==5.)base=mix(base,vec3(.89,.78,.61),.47*flake);
    if(k==13.)base*=.91+.18*cos((uv.x-.46*uv.y)*114.);
    gloss=.052;
  }else if(k==3.){
    base*=.87+.21*tex.y+.14*fine.g;
    base*=1.-.17*smoothstep(.67,.77,tex.r+.22*(fine.r-.5));
    gloss=.083;
  }else if(k==4.){
    base*=.89+.21*tex.g+.11*fine.x;
    base*=1.-.19*smoothstep(.39,.48,abs(fract(1.7*(uv.y+.16*uv.x))-.5));
    gloss=.25;
  }else if(k==6.||k==11.||k==10.){
    base*=.83+.34*tex.r;
    gloss=k==10.?.31:.94;
    base+=vec3(.16,.19,.23)*smoothstep(.42,.74,dot(reflect(-E,N),vec3(.16,.73,.41)));
  }else if(k==7.){
    vec3 sky=mix(vec3(.024,.105,.179),vec3(.53,.83,.97),smoothstep(.1,.87,reflect(-E,N).y));
    base=mix(base,sky,.48);
    gloss=.71;
  }else if(k==8.||k==15.||k==9.){
    float light=.55+.59*tex.g+.36*fine.y;
    float edge=pow(1.-abs(dot(E,N)),3.);
    float cell=smoothstep(.34,.68,.4*tex.r+.6*fine.g);
    base*=light*(.61+.63*cell);
    base+=vec3(.16,.14,.008)*(.4*edge+cell*.64)*(.3+.86*sun);
    if(k==9.)base*=vec3(1.11,.89,1.18);
    gloss=k==15.?.24:.13;
  }else if(k==12.||k==16.){
    base*=.89+.23*fine.r;
    gloss=.12;
  }
  return base;
}
`
