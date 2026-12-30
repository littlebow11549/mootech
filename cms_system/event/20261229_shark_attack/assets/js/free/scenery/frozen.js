// The firn is an opaque scattering layer over fractures cut through
// blue ice. Thin sections, marked in the mesh, admit cyan light.
export const frozen=`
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
