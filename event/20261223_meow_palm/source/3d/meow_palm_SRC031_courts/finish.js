// World coordinates. The game clock stops during pause, including the breeze.
function finish31(id,name,mat){
  let vertex='',pixel='';
  if(name==='Foundry31'||name==='Kiln'){
    pixel+=`
      vec3 n31=abs(cross(dFdx(pos14),dFdy(pos14)));
      vec2 facade=vec2(n31.x>n31.z?pos14.z:pos14.x,pos14.y);
      diffuseColor.rgb*=.89+.18*noise29(facade*2.);`;
  }
  if(id==='gym'){
    if(name==='Kiln')pixel+=`
      float spots=exp(-1.33*length(vec2(mod(facade.x+1.41,2.82)-1.41,facade.y-2.54)));
      diffuseColor.rgb=diffuseColor.rgb*(.29+2.6*spots)+vec3(.72,.26,.057)*spots;
      diffuseColor.rgb*=.6+.4*smoothstep(0.,.9,pos14.y);`;
    if(name==='Skylight31')pixel+=`
      float tree31=smoothstep(.16,.72,noise29(pos14.xy*.73)+.28*noise29(pos14.xy*9.));
      float daylight=smoothstep(4.88,6.59,pos14.y+tree31*.71);
      diffuseColor.rgb=mix(vec3(.29,.11,.02),vec3(1.29,.73,.38),daylight);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.63,.86),smoothstep(6.3,8.,pos14.y)*.89);`;
    if(name==='Felt31')pixel+='diffuseColor.rgb*=.83+.27*cos(12.4*pos14.x);';
    if(name==='Vault31'||name==='Champions'||name==='Felt31')pixel+=`
      float back31=noise29(pos14.xy*49.);
      float glint31=pow(max(0.,sin(7.1*pos14.x+.53*pos14.y)),8.);
      diffuseColor.rgb*=(.78+.29*back31)*(.78+.53*smoothstep(0.,4.6,pos14.y));
      diffuseColor.rgb+=vec3(.056,.035,.01)*glint31;`;
    if(mat.name.startsWith('Indigo mat')||name==='ReturnMat')pixel+=`
      vec2 floor31=pos14.xz;
      float r31=length(vec2(floor31.x*1.11,floor31.y-4.8));
      float rake=pow(max(0.,sin(floor31.x*2.22+.32)),6.)*smoothstep(1.,6.46,floor31.y);
      float foot=length(vec2(max(0.,abs(floor31.x)-7.2),floor31.y-6.83));
      float abrasion=noise29(floor31*vec2(37.,211.));
      float stamp31=noise29(floor31*vec2(81.,49.));
      diffuseColor.rgb*=.78+.26*stamp31+.14*abrasion;
      diffuseColor.rgb*=.51+.49*smoothstep(.35,1.55,foot);
      diffuseColor.rgb+=vec3(.092,.046,.022)*rake*(.47+.63*abrasion);
      diffuseColor.rgb+=vec3(.026,.035,.053)*exp(-.33*r31);
      diffuseColor.rgb*=1.-.17*smoothstep(7.42,10.01,abs(pos14.x));`;
  }else if(id==='street'){
    if(name==='Foundry31')pixel+=`
      vec2 room=facade*vec2(.946,.58);
      vec2 w=abs(fract(room)-.5);
      float seed31=cell29(floor(room));
      float lamp31=pow(seed31,3.);
      float glass31=1.-smoothstep(.27,.29,max(w.x,w.y*.92));
      vec3 window31=mix(vec3(.043,.058,.125),vec3(1.,.47,.149),lamp31);
      window31*=.27+.73*smoothstep(.012,.04,min(w.x,w.y));
      window31+=vec3(.067,.051,.078)*step(.19,w.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,window31,glass31);
      diffuseColor.rgb+=vec3(.28,.119,.058)*smoothstep(1.3,6.,pos14.y)*(.69+.35*seed31);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.324,.222,.356),.28);`;
    if(name==='Terrain_tiles'||name==='Court_plain')pixel+=`
      vec2 mac=pos14.xz;
      float grit31=noise29(mac*111.);
      float film31=noise29(mac*.85)+.19*noise29(mac*7.8)+.064*grit31;
      float damp31=smoothstep(.71,.81,film31)*smoothstep(1.57,6.,length(mac));
      vec3 reflected=reflect(normalize(pos14-cameraPosition),vec3(0.,1.,0.));
      float shine31=pow(max(0.,dot(reflected,normalize(vec3(.31,.21,-1.)))),28.);
      vec3 filmColor=vec3(.054,.051,.105)+vec3(.83,.31,.064)*shine31;
      diffuseColor.rgb=mix(diffuseColor.rgb,filmColor,.47*damp31);
      diffuseColor.rgb*=.76+.44*grit31;
      diffuseColor.rgb+=vec3(.205,.073,.025)*shine31*(.28+damp31)*grit31;`;
  }else if(id==='forest'){
    if(name==='Bell31'){
      vertex+=`float breeze31=sin(time14*2.25+position.x*.83+position.z*.89);
       transformed.x+=position.y*(.14*breeze31+.047*sin(time14*4.68+position.z));
       transformed.z+=position.y*.084*cos(.7*position.z+time14*2.42);`;
      pixel+='diffuseColor.rgb*=.66+.54*smoothstep(.01,.26,pos14.y);';
    }
    if(name==='Water31')pixel+=`
      vec2 river=pos14.xz-vec2(1.07,-11.64);
      float ripple=noise29(river*vec2(4.,21.)-vec2(0.,time14*3.1));
      float run31=noise29(river*vec2(7.,8.)-vec2(0.,time14*4.4));
      float foam=pow(.5+.5*cos(length(river)*31.-time14*5.+run31*3.),6.);
      float splash=1.-smoothstep(.67,1.64,length(river*vec2(.78,1.))+.16*run31);
      diffuseColor.rgb=mix(vec3(.007,.086,.082),vec3(.18,.63,.72),ripple);
      diffuseColor.rgb+=vec3(.73,1.,1.)*(splash*(.36+.41*foam)+pow(run31,9.)+.11*foam);`;
    if(name==='Terrain_tiles'||name==='Rim31'||name==='Bell31'||name==='Bark31')pixel+=`
      vec2 breezeUV=pos14.xz+vec2(.083*sin(time14*.8+pos14.z),.06*cos(time14+pos14.x));
      float dapples=smoothstep(.46,.78,.63*noise29(breezeUV*1.12)+.37*noise29(breezeUV*3.21));
      diffuseColor.rgb=diffuseColor.rgb*(.71+.92*dapples)+vec3(.164,.122,.031)*dapples;`;
  }
  return [vertex,pixel];
}
