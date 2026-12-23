// Extra light responses on top of SRC017. World metres keep the projected light fixed during a turn.
function finish23(id,name,mat){
  let vert='', pixel='';
  if(id==='gym'){
    if(/^Indigo mat/.test(mat.name)||name==='ReturnMat')pixel+=`
      vec2 floorUV=pos14.xz;
      vec2 windowUV=vec2(pos14.x*.88,pos14.z-.61*pos14.x+6.);
      vec2 pane=abs(fract(windowUV/vec2(1.56,1.14))-.5);
      float pattern=smoothstep(.023,.105,min(pane.x,pane.y));
      float light23=smoothstep(-1.9,5.1,pos14.x)*(1.-smoothstep(4.,6.,abs(windowUV.y)));
      vec3 eye23=normalize(cameraPosition-pos14);
      float sheen=pow(max(0.,dot(eye23,normalize(vec3(-.63,.26,.77)))),12.);
      float fleck=clamp(dot(diffuseColor.rgb,vec3(2.,2.,1.)),.1,1.);
      diffuseColor.rgb*=vec3(.87,.98,1.15)*(.84+.26*fleck);
      diffuseColor.rgb+=vec3(1.,.67,.38)*light23*(.065+pattern*.83)*(.53+fleck+sheen);
      diffuseColor.rgb+=vec3(.144,.122,.088)*sheen*fleck;
    `;
    if(name==='Dust'){
      vert='transformed.x+=.18*sin(time14*.58+position.z);transformed.y+=.29*sin(position.x+time14*.61);';
      pixel='diffuseColor.rgb*=.44+.56*pow(sin(time14+pos14.x)*.5+.5,2.);';
    }
    if(!mat.transparent)pixel+=`
      vec3 ray23=pos14-cameraPosition;
      float span=length(ray23);
      float shaft23=0.;
      for(int j=0;j<6;j++){
        vec3 q=cameraPosition+ray23*((float(j)+.5)/6.);
        float plane=q.z-.61*q.x+6.;
        float beam=abs(fract(plane/2.28)-.5);
        shaft23+=(.11+smoothstep(.18,.45,beam))*smoothstep(-2.,6.5,q.x-1.45*q.y+4.5)*(1.-smoothstep(3.,6.,abs(plane)));
      }
      diffuseColor.rgb+=vec3(1.,.57,.24)*shaft23*.003*min(span,16.);
    `;
  }else if(id==='street'){
    if(/^(Court|Terrain)/.test(name))pixel+=`
      vec3 eye23=normalize(cameraPosition-pos14);
      float grit=fract(52.982*fract(dot(floor(pos14.xz*123.),vec2(.06711,.00584))));
      float shine=pow(max(0.,dot(eye23,normalize(vec3(.28,.19,1.)))),21.);
      float post=abs(fract((pos14.x+.31*pos14.z)*.35398)-.5);
      float mask=mix(1.,smoothstep(.006,.044,post),smoothstep(4.,10.,-pos14.z));
      diffuseColor.rgb*=vec3(.84,.87,1.14)*(.76+.36*grit)*(.43+.57*mask);
      diffuseColor.rgb+=vec3(.63,.21,.096)*shine*mask*(.16+grit*grit)*smoothstep(.1,5.,-pos14.z);
    `;
    if(/^Sunset/.test(name))pixel+=`
      float highSky=smoothstep(9.,14.2,pos14.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.47,.227,.36),vec3(.088,.109,.29),smoothstep(12.,29.,pos14.y)),highSky);`;
    if(name==='Hoops_plain')pixel+=`
      if(pos14.y>2.86&&diffuseColor.g>.45){
        float wear=fract(52.982*fract(dot(floor(pos14.xy*156.),vec2(.06711,.00584))));
        diffuseColor.rgb*=mix(vec3(.21,.32,.61),vec3(.98,.87,.77),smoothstep(2.8,4.56,pos14.y))*(.84+.16*wear);
      }`;
    if(/^(District|Fence|Railworks|Stereo|NightLeague)/.test(name))
      pixel+='diffuseColor.rgb*=mix(vec3(.54,.52,.81),vec3(1.3,.89,.72),smoothstep(-.6,4.,pos14.y));';
  }else{
    if(name==='Mist')vert='transformed.y+=.19*sin(time14*4.+position.z*33.);transformed.x+=.21*sin(position.z*32.+time14*2.);';
    if(name==='Vines')vert='transformed.x+=.08*sin(position.z*4.+time14+position.y);';
    if(name==='Circle_plain')pixel+=`
      float radial=length(vec2(pos14.x,min(abs(pos14.z+4.),abs(pos14.z-6.))));
      vec3 view23=normalize(cameraPosition-pos14);
      float glint=pow(max(0.,dot(view23,normalize(vec3(-.26,.36,1.)))),19.);
      diffuseColor.rgb*=vec3(1.44,1.14,.8);
      diffuseColor.rgb+=vec3(1.,.62,.18)*(.054+glint*.58)*(.76+.24*cos(radial*51.));`;
    if(name==='Falls_plain')pixel+=`
      vec3 view23=normalize(cameraPosition-pos14);
      float ripple=sin(pos14.z*23.+time14*3.+sin(pos14.x*8.));
      diffuseColor.rgb+=vec3(.25,.52,.58)*pow(1.-abs(view23.y),4.)*(.5+.5*ripple);`;
    if(/^(Falls|Gorge|Vines|Boulders|Roots)/.test(name))pixel+=`
      float distance23=length(cameraPosition-pos14);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.38,.41),smoothstep(8.,26.,distance23)*.44);
      diffuseColor.rgb+=vec3(.15,.23,.14)*pow(max(0.,cos(.91*pos14.x-.52*pos14.y)),10.)*smoothstep(1.,13.,distance23);`;
  }
  return [vert,pixel];
}
