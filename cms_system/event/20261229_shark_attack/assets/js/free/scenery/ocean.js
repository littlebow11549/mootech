// Wave normals and a refracting surface for the open channel. The large
// waves displace the mesh. The capillary scale is evaluated per fragment.
export const waves=`
vec2 train(vec2 p,vec2 d,float amplitude,float w,float phase){
  float a=dot(p,d)*w+phase;
  float k=cos(a)+.32*cos(2.*a+.74)+.084*cos(3.*a-.53);
  return d*(amplitude*k);
}
vec2 normalWaves(vec2 p,float time,float d){
  vec2 slow=texture2D(noiseTex,p*.039+vec2(.076*time,.003*time)).rg-.5;
  vec2 drift=texture2D(noiseTex,p*vec2(.28,.19)+slow*.16+vec2(.037*time,-.146*time)).rg-.5;
  vec2 q=p+slow*.27+drift*.061;
  vec2 n=train(q,vec2(.38,.925),.103,3.6,-time*3.126);
  n+=train(q,vec2(-.266,.964),.086,6.6,time*4.11+.16);
  n+=train(q,vec2(.85,.537),.045,9.1,-time*5.4+1.87);
  vec2 r=q+drift*.121+slow*.27;
  n+=train(r,vec2(-.561,.83),.057,12.2,-time*5.43+.56);
  n+=train(r,vec2(.478,.873),.052,18.1,time*6.03+.58);
  n+=train(r,vec2(-.7,.714),.033,26.,time*7.05+.35);
  vec2 chop=texture2D(noiseTex,p*vec2(.66,1.21)+slow*.37+drift*.131+.151*time).rg-.5;
  n+=.39*chop+.33*slow+.24*drift;
  return n*mix(1.,.56,smoothstep(27.,128.,d));
}
// Warped, broken cells of focused light below the surface. Derivatives keep
// thin ridges stable as they sweep below the camera.
float causticLine(vec2 x){
  vec2 g=floor(x),p=fract(x);
  float a=5.,b=5.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 q=vec2(i,j);
    vec2 h=(g+q);
    h=fract(vec2(dot(h,vec2(.361,.713)),dot(h,vec2(.257,.447))));
    h+=dot(h,h+41.21);
    h=.12+.76*fract((h+19.173)*h.yx);
    vec2 v=q+h-p;
    float r=dot(v,v);
    b=max(a,min(r,b));a=min(r,a);
  }
  float delta=(sqrt(b)-sqrt(a));
  return pow(max(0.,1.-delta*8.),2.)+.14*(1.-smoothstep(.013,.34,delta));
}
vec3 offshore(vec2 p,float time,vec3 E,vec3 N,float dist,float height,vec2 swell,vec2 ripple){
  float shallow=1.-smoothstep(3.75,14.3,dist);
  vec3 reflectRay=reflect(-E,N);
  float steep=.76+.29*climate.z+.066*air.w;
  float facing=clamp(dot(N,E),.0,1.);
  float fresnel=.018+.982*pow(1.-facing,4.47);
  vec2 drift=texture2D(noiseTex,p*vec2(.14,.24)-.05*time).rg;
  vec2 wind=texture2D(noiseTex,p*vec2(.91,1.93)+.17*time+drift*.27).rg;
  float slope=.56*height+1.1*(drift.x-.49)+.58*(swell.y-.52)+.47*N.z;
  vec3 water=mix(vec3(.014,.206,.413),vec3(.0,.66,.78),clamp(.45+slope,0.,1.));
  water=mix(water,vec3(.007,.386,.639)+vec3(.04,.11,.24)*slope,.61*smoothstep(16.,143.,dist));
  water=mix(water,vec3(.0,.664,.755)+vec3(0.,.39,.26)*slope,shallow*.96);
  if(shallow>.009){
    vec2 q=p+vec2(.26,-.18)*time+vec2(.39,.25)*N.xz+.31*(drift-.5);
    float light=causticLine(q*vec2(1.11,1.37)+.46*swell);
    vec3 prism=vec3(.51,1.,.94)*light*(.49+.93*drift.g);
    water+=prism*shallow*.86;
  }
  float r=clamp(reflectRay.y*.81+.17,0.,1.);
  vec3 sky=mix(vec3(.218,.713,.976),vec3(.049,.324,.74),r);
  sky=mix(sky,vec3(.87,.94,1.),smoothstep(.49,.67,swell.y+.16*N.x+.058*N.z));
  sky=mix(sky,vec3(.28,.58,.86),smoothstep(14.,133.,dist));
  water=mix(water,sky,clamp(.035+fresnel*.507-.21*shallow,.0,.67));
  // Thin capillary crests, small glints and foam carried in troughs.
  float q=ripple.x*.41+wind.y*.31+drift.x*.28+.09*steep*N.x+.51*clamp(height,-.166,.149);
  float brine=texture2D(noiseTex,p*vec2(.091,.279)+.391*wind).g;
  float spray=1.-smoothstep(.015,.125,abs(N.z-.079-.62*height));
  float breaker=smoothstep(.515,.701,q+.13*(brine-.5)+.07*N.x);
  water+=vec3(.89,.95,1.)*spray*breaker*mix(1.31,2.,steep);
  float fold=1.-smoothstep(.007,.063,abs(facing-.132));
  float rippleEdge=1.-smoothstep(.027,.101,abs(N.z+.066));
  float tail=smoothstep(.50,.663,q+.163*N.z);
  float caps=smoothstep(.52,.712,q)*(.78+fold*.49)*smoothstep(.098,.35,facing+.32);
  water+=vec3(.39,.57,.73)*fold*(.23+.77*tail);
  water+=vec3(.25,.51,.69)*rippleEdge*tail*.69;
  float lace=texture2D(noiseTex,p*vec2(.83,1.37)+.21*swell+.003*time).b;
  water+=vec3(.89,.97,1.)*caps*caps*(.98+.83*lace);
  vec3 light=normalize(vec3(sourceLight.x,max(.165,sourceLight.y),-1.));
  float spec=clamp(dot(reflectRay,light),.0,1.);
  water+=cloudTop.rgb*sourceLight.w*(2.*pow(spec,629.)+.31*pow(spec,89.));
  water+=vec3(.97,.978,1.)*smoothstep(.594,.794,wind.y+.53*(wind.x-.48)+.23*N.x)*(.33+fold);
  return water*vec3(1.,1.041,1.108);
}
`
