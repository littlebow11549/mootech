// The firn is an opaque scattering layer over fractures cut through
// blue ice. Thin sections, marked in the mesh, admit cyan light.
export const frozen=`
  if(k==57.){
    vec2 uv=vec2(P.y*.623-.184*P.z,P.x*.331);
    float r=sin(uv.x+tex.g)+cos(uv.y+fine.x);
    col=vec3(1.,.651,.159)+vec3(.117,.274,.336)*(.24*r+.28*back-.21*tex.g);
  }
  if(k==56.){
    vec2 facet=texture2D(noiseTex,(P.xy+P.zz*vec2(.47,.12))*vec2(.089,.062)).rg;
    col=C*(.71+.402*facet.x+.441*facet.y+.21*n.y);
    float high=1.-smoothstep(2.11,28.,P.y);
    vec3 hazeTint=mix(vec3(.477,.643,.789),vec3(.633,.747,.841),climate.x);
    float drift=.31+.11*sin(P.x*.037-.071*seconds)+.17*facet.x;
    col=mix(col,hazeTint,.21*(1.-A.z)+high*drift);
  }
  if(k==55.){
    vec2 offset=vec2(P.x-.211*P.z+.22*P.y,P.y+.39*P.z);
    vec2 f=vec2(.317*P.x-.069*P.y,.118*P.y-.079*P.z);
    float u=rockVeins(f+vec2(.021*P.y,-.037*P.x));
    float v=rockVeins(f*1.7+.71*u+91.);
    float fold=.54*u+.46*v;
    float vein=abs(2.*fold-1.);
    float fleck=grainAt(vec2(.951*P.x+.71*P.y,.746*P.y+.57*P.z));
    vec2 planes=vec2(u,v);
    float ridge=clamp(.226*n.y-.334*n.x+.39+1.27*(u-v)+.67*vein+.18*(fleck-.5),0.,1.);
    float drift=clamp(.33*A.z+.29-.14*abs(n.x)+.22*n.y+1.93*(u-.511)+.68*(v-.5)+.146*(fleck-.5),0.,1.);
    float snowline=smoothstep(.416,.581,drift);
    vec3 granite=vec3(.163,.316,.583)*(.639+.28*planes.g+.286*fleck+.61*ridge);
    vec3 glacial=mix(vec3(.313,.548,.857),vec3(.966,.996,1.),ridge);
    vec3 stone=mix(granite,glacial,snowline);
    float alpenglow=smoothstep(49.,114.,P.y+8.*fleck)*smoothstep(.114,.921,ridge);
    stone=mix(stone,vec3(1.,.768,.73),.746*alpenglow);
    stone+=vec3(.311,.143,.103)*alpenglow;
    vec3 col0=mix(stone,stone*vec3(.393,.537,1.)+.124*ridge,climate.w);
    float low=.73*(1.-smoothstep(.0,31.,P.y-4.31*u));
    col=mix(col0,haze*.646+.311*tint,low);
    col+=vec3(.113,.147,.179)*ridge*ridge+.044;
    col*=.91+.15*smoothstep(26.,66.,P.y);
  }
  if(k==54.){
    vec2 g=vec2(P.x-.33*P.z,P.y+.24*P.x+.14*P.z);
    float joint=web(g*vec2(.58,.381)+.34*tex.xy+.14*fine.rg);
    float line=1.-smoothstep(.011,.091,joint);
    float ridge=smoothstep(.013,.036,joint)*(1.-smoothstep(.036,.117,joint));
    float weather=.78+.24*tex.x+.5*(fine.g-.5)+.29*(tex.r-.4);
    float vein=pow(.5+.5*sin(24.*g.x+7.1*g.y+6.33*tex.r+4.*fine.x),11.);
    float damp=1.-smoothstep(.01,3.61,P.y+.57*fine.g);
    col=col*weather*(.87-.56*line+.29*ridge+.17*vein)*(.97-.31*damp);
    col+=vec3(.181,.139,.113)*(spec+.77*back+.37*ridge);
    col+=vec3(.19,.227,.24)*pow(max(.0,n.y),4.)*smoothstep(.323,.69,tex.g);
  }
  if(k==39.){
    vec2 uv=vec2(P.x+.27*P.z,P.y-.54*P.z);
    vec2 drift=texture2D(noiseTex,vec2(uv.x*.069,uv.y*.024)+.17*tex.xy).rg;
    float fracture=web(uv*vec2(.283,.211)+.41*drift+.21*tex.rg+.072*fine.gr);
    float thin=1.-smoothstep(.001,.043,fracture);
    float edge=smoothstep(.007,.031,fracture)*(1.-smoothstep(.031,.14,fracture));
    float swell=.37*drift.r+.43*tex.g+.2*fine.r;
    float cloud=smoothstep(.407,.694,swell+.084*tex.r);
    float sheen=smoothstep(.49,.77,drift.g+.13*tex.g+.29*abs(n.x));
    vec3 core=C*(.737+.149*ao+.14*n.y+.24*nl);
    vec3 vein=mix(core*.87,core*1.177+vec3(.063,.051,.05),cloud);
    float light=clamp(.66*A.z+.117*back+.123*sheen,.0,1.);
    vec3 ice=mix(vein,vec3(.034,.814,1.027)*(.86+.22*swell),light);
    ice+=vec3(.49,.61,.67)*thin*smoothstep(.34,.58,swell)*.43;
    ice+=vec3(.041,.081,.119)*edge+(.56+.44*tex.r)*vec3(.18,.141,.11)*pow(sheen,7.);
    ice+=vec3(.73,.89,.94)*spec*1.31+vec3(.31,.42,.57)*back;
    ice+=vec3(.035,.061,.084)*pow(.5+.5*sin(uv.y*8.7+17.1*drift.g+4.11*tex.r),14.)*cloud;
    ice=ice*(.71+.167*fine.g)+vec3(.043,.062,.103);
    col=ice*mix(vec3(1.),vec3(.44,.657,1.),climate.w);
  }
  if(k==40.){
    float angle=smoothstep(-.7,.85,dot(n,sun)+.036*fine.g);
    float reflection=.05+.51*angle+.18*ao+.26*d+.067*n.y;
    vec3 snow=mix(vec3(.271,.51,.784),vec3(.98,1.,1.036),clamp(reflection,.01,1.));
    snow+=vec3(.121,.085,.035)*d*nl+vec3(.21,.237,.31)*back;
    float grains=smoothstep(.706,.848,fine.r+.23*(fine.g-.34)+.15*(tex.r-.47));
    float dust=.963+.083*(tex.r-.16)+.057*(fine.g-.5);
    snow=snow*dust+grains*.39+spec*.11;
    col=snow*C*mix(vec3(.953,.97,1.01),vec3(.577,.674,.967),climate.w);
  }
`
