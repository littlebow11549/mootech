// Aeolian sandstone, softer cross-strata and the dark varnish that remains
// in the eroded joints. Shifts to lilac during the run through the trestle.
export const washes=`
  if(k==101.||k==102.){
    vec2 plane=vec2(P.x+.719*P.z,P.y);
    float gully=grainAt(plane*vec2(.143,.044)+.097*tex.rg);
    float voids=rockVeins(plane*vec2(.883,.249)+.326*tex.rg);
    float bed=P.y+.087*P.x+.131*P.z+.37*tex.r+.661*gully+.19*sin(.661*P.x);
    float crossbed=grainAt(plane*vec2(.237,1.73)+vec2(.213*gully,bed*.22));
    float ledge=.5+.5*sin(bed*2.57+.39*gully);
    float seam=1.-smoothstep(.087,.244,fract(bed*.723+.41*crossbed));
    float seam2=smoothstep(.83,.97,fract(bed*2.73+.09*tex.r+.133*tex.g));
    float dry=smoothstep(.63,.95,.41*n.y+.19*gully+.411*ledge+.171*crossbed);
    float rise=smoothstep(.09,.717,n.y);
    float relief=clamp(.291+.161*n.x+.371*n.y+.43*n.z+.13*voids,.0,1.);
    vec3 sienna=C*(.739+.417*gully+.197*crossbed+.139*fine.r-.113*seam-.061*seam2);
    sienna=mix(sienna,sienna*vec3(1.41,1.441,1.661)+vec3(.031,.043,.037),dry*.51+rise*.23);
    vec3 orange=sienna*mix(vec3(.64,.471,.511),vec3(1.321,1.079,.949),relief);
    orange*=.627+.217*ao+.173*d;
    orange+=vec3(.041,.043,.087)*(1.-relief)+vec3(.183,.11,.047)*max(0.,n.y);
    orange+=.083*back;
    vec2 fissure=vec2(plane.x*.43,P.y*.24+.13*plane.x)+.231*tex.rg;
    float fold=1.-smoothstep(.011,.057,web(fissure+.119*vec2(voids,gully)));
    float pits=grainAt(plane*vec2(9.31,8.37)+.731*tex.rg);
    orange*=.71+.36*pits+.34*voids-.33*fold;
    orange*=.841+.137*smoothstep(.19,.869,crossbed);
    orange+=vec3(.261,.133,.081)*crossbed*max(.0,n.y);
    float shore=smoothstep(.0,1.611,P.y+.317*tex.r);
    orange=mix(orange*vec3(.491,.661,.717)+vec3(.0,.039,.033)+.187*spec,orange,shore);
    if(k==102.){
      float jag=smoothstep(.43,.86,.53*gully+.417*tex.r+.261*sin(.371*P.x+.113*P.z));
      orange*=.917+.123*jag;
    }
    float sunset=terrainLight.z;
    vec3 shade=mix(vec3(.417,.43,.687),vec3(.967,.911,.829),.29+.71*relief);
    orange=mix(orange,orange*shade+vec3(.136,.073,.129)*(1.-relief)+vec3(.143,.093,.081)*rise,sunset*.916);
    vec3 desert=mix(vec3(.617,.571,.842),vec3(.791,.423,.559),sunset);
    float distant=smoothstep(72.,341.,dist);
    float low=1.-smoothstep(.0,94.,P.y+11.*tex.r);
    col=mix(orange,desert,distant*(.421+.236*low));
    col+=vec3(.27,.19,.137)*distant*low;
  }
  if(k==103.){
    float oxide=grainAt(P.xy*1.071+.13*tex.rg);
    float m=smoothstep(.31,.63,oxide+.247*tex.g);
    vec3 rust=mix(C,C*vec3(1.163,1.196,1.117),m);
    col=rust*(lit+.861*dome+bounced+.11)*tint;
    col+=vec3(.421,.196,.086)*spec*(1.-m)+C*.26*back;
    col+=.059*fine.g;
  }
  if(k==104.){
    float chip=grainAt(.871*P.xy+.151*tex.rg);
    float scale=.71+.27*chip+.17*tex.r;
    col=C*scale+vec3(.28,.14,.051)*.141;
  }
  if(terrainLight.y+terrainLight.z>.001&&k==13.)col*=vec3(1.)-(terrainLight.y+terrainLight.z)*vec3(.611,.643,.671);
  if(terrainLight.y+terrainLight.z>.0&&(k==0.||k==2.||k==74.||k==1.)){
    float sun=max(0.,n.y*.73+n.z*.187-n.x*.324);
    vec3 hot=col*vec3(.811,.769,.667)+vec3(.083,.071,.056)*sun;
    vec3 canyon=col*vec3(.791,.741,.841)+vec3(.311,.137,.091)*sun+.021;
    col=mix(col,hot,terrainLight.y);
    col=mix(col,canyon,terrainLight.z);
  }
`
