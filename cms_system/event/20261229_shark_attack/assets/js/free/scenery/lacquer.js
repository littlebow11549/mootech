// Light from window grilles, relief in split timber and stone revetments.
export const watersideMotion=`
  if(k==81.){
    float tension=sin(5.31*t-1.87*local.x)*.137+.061*sin(1.13*t+local.y*4.17);
    p.z+=local.z*tension;
    p.y+=local.z*.049*cos(3.74*t+local.y*3.763);
  }
  if(k==73.||k==78.){
    float swing=.13*sin(local.x+1.437*t)+.071*sin(local.x*2.47+.81*t);
    p.x+=swing*local.y;
    p.y+=.5*swing*swing*local.y;
    p.z+=.071*sin(.561*t+local.x*1.31)*local.y;
  }
`
export const waterside=`
  if(k==84.||k==85.){
    vec2 vein=vec2(P.x*.201+P.z*.251,.156*P.y+.027*P.x);
    float pore=grainAt(13.*vein+fine.rg*.11);
    float marble=rockVeins(vein*3.31+.26*tex.gr+.073*fine.rg);
    float striation=.71+.079*sin(91.*vein.y+tex.g*6.81)+.221*pore+.194*marble;
    float rim=.63*max(.0,dot(n,normalize(vec3(-P.x*.07,.73,.164))))+.37*ao;
    float reflection=pow(max(.0,dot(n,normalize(vec3(-.36,.46,.824)))),27.);
    float window=pow(max(.0,dot(n,normalize(vec3(.53,.481,.684)))),53.);
    if(k==84.){
      col=C*striation*(.391+.64*nl+.583*rim+.296*ao)*tint;
      col+=vec3(.053,.107,.121)*(.17+.67*back)+vec3(.153,.17,.11)*(reflection+.83*window);
      col+=vec3(.069,.061,.027)*(.21+.76*marble);
      col+=vec3(.31,.291,.066)*pow(max(.0,back),2.)*rim;
    }else{
      vec3 glint=vec3(1.,.87,.49)*(reflection+window+.31*spec);
      col=C*striation*(.34+.6*nl+.53*rim+.34*max(.0,n.y));
      col+=glint+vec3(.56,.294,.051)*back*(.61+.53*rim);
    }
  }
  if(k==86.){
    col=C*(1.29+.69*n.y)+vec3(.91,1.,.697)*pow(max(.0,dot(n,E)),3.);
  }
  if(k==81.){
    // Sun attenuates through coarse hemp. The concave panels stay attached at the battens.
    vec2 q=A.xy*.41;
    float fray=grainAt(q*2.1+.05*fine.rg);
    float fibre=(.5+.5*sin(q.x*183.))*(.5+.5*cos(q.y*162.));
    float dirt=rockVeins(q*1.33+tex.gr*.31);
    float sunlit=.61+.35*nl+.17*ao+.24*back;
    col=C*(.62+.37*fray+.31*dirt+.151*fibre)*tint*sunlit;
    col+=vec3(.071,.083,.073)*(.46+.67*A.z);
    col+=vec3(.113,.068,.025)*pow(max(.0,dot(H,n)),25.);
  }
  if(k==82.){
    vec2 plank=A.xy*vec2(.26,2.31);
    float grain=texture2D(noiseTex,plank*.084+.027*tex.gr).r;
    float caulk=1.-.63*smoothstep(.87,1.,abs(fract(A.y)*2.-1.));
    float line=cos(66.*(grain+.2*fine.r)+19.*A.y);
    col=C*(.72+.17*line+.43*grain+.14*tex.g)*caulk*(lit+dome+bounced+.19)*tint;
    float wet=1.-smoothstep(.031,1.121,P.y+.43*grain);
    col*=1.-.36*wet;
    col+=vec3(.13,.16,.17)*(.21+.461*wet)*back;
    col+=vec3(.56,.73,.94)*(.23+.71*wet)*pow(max(.0,dot(H,n)),25.);
  }
  if(k==83.){
    float cane=.7+.194*cos(21.*P.y+9.3*tex.r)+.31*tex.g;
    col=C*(.83+.19*cane)*tint*(lit+dome+bounced+.173);
    col+=vec3(.31,.39,.14)*max(.0,dot(-sun,n))+.31*spec;
  }
  if(k==73.){
    float light=.894+.041*sin(seconds*4.21+A.x)+.039*sin(seconds*7.31-A.x);
    float shade=.861+.346*pow(max(.0,dot(n,E)),.7)+.11*tex.r;
    float ribs=1.-.34*smoothstep(.833,.99,.5+.5*cos(A.z*100.531));
    float fold=.937+.099*sin(A.y*136.);
    col=C*vec3(1.296,1.131,.863)*light*shade*fold*ribs+vec3(.101,.021,.0);
  }
  if(k==74.||k==77.){
    vec2 knot=vec2(P.x-.71*P.z,P.y);
    float tree=texture2D(noiseTex,knot*vec2(.31,.053)+.037*tex.rg).g;
    float f=cos(183.*tree+36.*knot.x);
    float f2=grainAt(vec2(P.y*2.171,P.x-P.z*.147)+tex.r*.031);
    vec3 dark=C*(.72+.12*f+.33*tree+.16*f2);
    vec3 warm=vec3(1.,.473,.136)*(.42+.26*d+.367*f2);
    col=dark*(.7*lit+.47*dome+bounced+.33)*tint;
    col+=dark*warm*(.17+.231*harborLight.w)+.091*warm*back;
    col+=.123*warm*pow(max(.0,dot(H,n)),27.);
    if(k==77.)col+=warm*.083*(.47+.51*ao);
  }
  if(k==75.){
    float saw=.69+.23*tex.r+.227*fine.g;
    col=C*vec3(1.249,1.093,.814)*saw+.063*tint;
    col+=vec3(.133,.067,.013)*(.89+.246*cos(5.31*P.x+4.31*P.z));
  }
  if(k==76.){
    vec2 st=vec2(P.x-P.z*.831,P.y+.19*P.x);
    float pit=grainAt(st*25.11+.26*fine.rr);
    float edge=rockVeins(st*.99+.069*tex.rg);
    float strike=(.47+.52*pit+.42*edge+.13*tex.b);
    vec3 slab=C*strike*(lit*.89+dome+bounced+.31);
    float wet=smoothstep(.031,1.21,P.y+.27*(pit-.5));
    col=slab*tint*(.51+.43*wet);
    col+=vec3(.09,.12,.26)*pit*(.69+.37*back);
    col+=vec3(.24,.123,.052)*(.37+.57*n.y)*(.41+.51*pit)*harborLight.w;
    col+=vec3(.2,.29,.39)*pow(max(.0,dot(H,n)),17.)*(1.-.47*wet);
  }
  if(k==78.)col=C*vec3(1.341,.994,.91)*(.71+.53*nl)+.081*back;
  if(k==79.){
    float i=.55+.31*cos(131.*A.x+.71*tex.g)+.14*cos(A.y*27.);
    col=C*(.56+.44*i+.37*fine.x)*(lit+dome*.78+bounced+.287)*tint;
    col+=harborLight.w*vec3(.119,.05,.022)*(.51+.437*tex.r);
  }
  if(k==80.){
    vec2 ledge=vec2(P.x+.38*P.z,P.y+.291*P.z);
    vec2 v=texture2D(noiseTex,ledge*vec2(.042,.011)).rg;
    float g=grainAt(ledge*vec2(.517,.103)+.346*v);
    float groove=rockVeins(ledge*vec2(2.46,.31)+.64*v+.13*fine.r);
    float broken=.36*grainAt(ledge*.369+vec2(.46,.136))+.47*grainAt(ledge*1.91+.147*tex.rg);
    float crag=.177+.473*g+.57*groove+.21*tex.x+.27*broken;
    float cover=smoothstep(.571,.704,.18*tex.r+.17*fine.r+.37*g+.261*n.y+.17*A.y+.183*broken);
    vec3 stone=C*crag*(.71+.51*nl+.33*n.y);
    vec3 shrub=mix(vec3(.031,.163,.119),vec3(.26,.396,.124),g);
    col=mix(stone,shrub,cover)*tint;
    float backlight=.34+.21*max(.0,n.y)+.41*back;
    col+=mix(vec3(.051,.121,.174),vec3(.041,.054,.117),harborLight.w)*backlight;
    col+=vec3(.107,.12,.19)*(1.-smoothstep(0.,.37,A.y));
  }
  if(k==87.){
    vec2 cleft=vec2(P.x-P.z*.391,P.y+.19*P.z);
    float fault=rockVeins(cleft*vec2(1.341,.481)+.396*tex.rg);
    float geode=grainAt(cleft*vec2(.614,.273)+.231*tex.rg);
    float exposure=exp(-.127*length(P.xz-vec2(5.11,-33.616)));
    float hole=smoothstep(.08,.931,exposure);
    float ledge=grainAt(cleft*vec2(.371,.133)+.211*tex.rg);
    float glass=.211+.51*geode+.371*fault+.39*fine.x+.26*ledge;
    glass*=.83+.17*sin(1.37*cleft.y+1.671*ledge+2.31*tex.g);
    vec3 mineral=mix(vec3(.077,.091,.12),vec3(.173,.237,.197),smoothstep(.18,.66,geode+.073*n.y));
    col=(mineral*glass*(.596+.366*nl+.246*ao)+vec3(.027,.031,.023))*tint;
    col+=vec3(.531,.613,.223)*exposure*(.164+.603*fault+.53*nl);
    col+=vec3(.271,.331,.151)*max(0.,n.y)*exposure;
  }
  if(estuary.y>.001){
    float depth=smoothstep(72.,206.,dist);
    float height=1.-smoothstep(1.,41.,P.y);
    float mist=depth*(.29+.39*height+.096*tex.r);
    if(k==58.)col=col*vec3(.976,.814,.697)+vec3(.076,.079,.049);
    if(k==80.)col=col*vec3(.997,.973,.931)+vec3(.036,.121,.083);
    col=mix(col,vec3(.639,.864,1.),mist*estuary.y);
  }
  if(estuary.x>.001){
    float cloud=smoothstep(47.,157.,dist)*(.517+.48*(1.-smoothstep(1.,31.,P.y)));
    float fineMist=.133+.513*cloud+.043*(.53+.57*tex.r);
    vec3 mist=vec3(.671,.813,.93)+vec3(.156,.143,.071)*max(.0,n.y);
    if(k==58.)col=col*vec3(.967,.871,.691)+vec3(.069,.061,.073);
    if(k==80.)col=col*vec3(1.164,1.077,.957)+vec3(.051,.061,.073);
    col=mix(col,mist,fineMist*cloud*estuary.x);
  }
  if(harborLight.w>.001&&k!=73.&&k!=75.&&k!=68.){
    vec3 dusk=mix(vec3(.063,.132,.298),vec3(.27,.39,.681),smoothstep(77.,336.,dist));
    float air=smoothstep(41.,251.,dist)*.814;
    if(k==74.||k==77.)col=col*vec3(.693,.79,.96)+vec3(.014,.027,.049)*ao;
    if(k==76.)col*=vec3(.819,.904,.986);
    if(k==72.)col*=vec3(.913,.746,.849);
    if(k==65.)col=col*vec3(.73,.784,1.07)+vec3(.027,.041,.087)*max(.0,n.y);
    col=mix(col,dusk,air*harborLight.w);
  }
`
