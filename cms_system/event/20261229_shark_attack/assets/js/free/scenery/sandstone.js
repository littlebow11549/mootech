// Separate polish on the gilding, the coarse joints of the causeway and
// the fine cross-beds of the dry limestone. The relief is in world metres.
export const alluvial=`
  if(k==96.||k==98.||k==100.){
    vec2 u=vec2(P.x-.651*P.z,P.y+.159*P.z);
    float bedding=grainAt(u*vec2(.311,1.71)+.083*tex.rg);
    float dust=grainAt(u*.59+vec2(.193,.614)*tex.r);
    float pocket=smoothstep(.06,.17,fine.r+.271*bedding);
    float stone=.747+.164*tex.r+.17*bedding+.161*fine.g+.163*dust-.14*(1.-pocket);
    vec3 direct=normalize(vec3(-.731,.617,.294));
    float carved=max(0.,dot(n,direct));
    float shade=.481+.461*carved+.071*nl+.137*ao;
    if(k==98.) {
      float split=rockVeins(.811*u+.143*tex.rg);
      stone*=.911+.161*split;
    }
    vec3 honey=C*stone*shade*vec3(1.11,.949,.861);
    honey+=vec3(.326,.203,.083)*(.33*nl+.31*max(0.,n.y)+.73*back);
    honey*=.741+.259*d;
    if(k==98.){
      honey*=.84+.31*smoothstep(-.17,.57,-n.x+.16*n.z);
      honey+=.027*cos(P.y*7.131+tex.r*3.731);
    }
    honey+=vec3(.037,.069,.157)*(1.-carved)*(.691+.309*ao);
    if(k==100.){
      float tide=smoothstep(.14,1.391,P.y+.411*dust);
      honey=mix(honey*vec3(.449,.491,.416)+vec3(.004,.072,.026),honey,tide);
    }
    col=honey;
  }
  if(k==97.){
    float r=grainAt(P.xz*vec2(.23,.68)+.135*tex.gr);
    float edge=clamp(-.58*n.x+.76*n.y+.34*n.z,.0,1.);
    float sand=.783+.221*r+.095*tex.r;
    col=C*vec3(1.211,.993,.786)*sand*(.681+.36*edge)+vec3(.176,.137,.227)*(1.-edge);
    col+=.079*smoothstep(.47,.97,n.y);
  }
  if(k==99.){
    vec3 f=normalize(vec3(-.531,.51,.731));
    float shine=pow(max(0.,dot(f,n)),27.)+.861*pow(max(0.,dot(H,n)),33.);
    float enamel=grainAt(P.xy*1.96+tex.rr*.069);
    col=C*(.741+.43*nl+.16*enamel+.14*ao);
    col+=vec3(.941,.621,.173)*(.48*back+.611*shine);
    col+=vec3(.973,.861,.533)*.31*max(0.,n.y)*C.r;
  }
  if(terrainLight.x>.0&&(k==15.||k==8.)){
    col*=mix(vec3(1.),vec3(.477,.761,.771),terrainLight.x);
    col+=vec3(.017,.034,.079)*terrainLight.x;
  }
  if(terrainLight.x>.0){
    float depth=smoothstep(54.,358.,dist);
    col=mix(col,mix(vec3(1.,.71,.391),vec3(.77,.644,.619),smoothstep(61.,256.,dist)),.53*depth*terrainLight.x);
  }
`
