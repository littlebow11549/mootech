// SRC029 lighting.js with SRC031 finish.js and maps.js. URL loading for this preview.
// World-space finish. Keep the tint on three-dimensional surfaces, never on the HUD.
function light29(id,name,mat){
 let v='',f='';
 if(id==='gym'){
   if(name==='Tailored'||mat.name==='Medal' || mat.name==='Brass'){
      v+='transformed.z+=smoothstep(0.,3.,6.45-position.y)*.068*sin(time14*1.65+position.x*3.9+.74*position.y);';
   }

   if(/^Indigo mat/.test(mat.name)||name==='ReturnMat'){
     f=`
       vec2 p=pos14.xz;
       float grain=fract(52.982*fract(dot(floor(p*337.),vec2(.06711,.00584))));
       // Painted regulation strip and a worn five-pad print on the indigo rubber.
       vec2 d=p+vec2(0.,7.12);
       float feather=max(.007,fwidth(length(d))*.48);
       vec2 j=vec2(abs(d.x),d.y);
       float palm=min(length((j-vec2(.132,.229))*vec2(.82,1.03))-.232,
                      length((j-vec2(.0,.079))*vec2(.87,1.23))-.217);
       palm=min(palm,min(length((j-vec2(.187,-.362))*vec2(1.,.84))-.137,
                          length((j-vec2(.49,-.174))*vec2(1.07,.86))-.136));
       float paint=1.-smoothstep(-feather,feather,min(palm,min(abs(length(d)-1.91)-.042,
               min(abs(j.x-3.01)-.041,abs(abs(d.y)-5.33)-.036))));
       vec2 uv=abs(fract(p*.5)-.5);
       float seam=smoothstep(.493,.5,max(uv.x,uv.y));
       float wear=.66+.36*grain+.074*sin(p.y*4.+sin(p.x*3.));
       wear*=.89+.19*noise29(p*12.7)+.06*noise29(p*71.);
       vec3 ink=mix(vec3(.019,.045,.144),vec3(.76,.716,.664),paint);
       vec2 pane=vec2(p.x*1.08,p.y-.65*p.x+6.67);
       vec2 div=abs(fract(pane/vec2(1.22,1.34))-.5);
       vec2 bar=smoothstep(vec2(.015),vec2(.064),div);
       vec2 rail=abs(fract(pane/vec2(3.66,2.68))-.5);
       float patch29=bar.x*bar.y*smoothstep(.002,.043,min(rail.x,rail.y));
       float reach=smoothstep(.38,3.06,p.x)*(1.-smoothstep(3.5,6.,abs(pane.y)));
       vec3 eye=normalize(cameraPosition-pos14);
       float sheen=pow(max(0.,dot(eye,normalize(vec3(-.66,.32,.69)))),11.);
       float falloff=1.-.53*smoothstep(7.4,13.5,length(vec2(p.x,p.y*.86+3.)));
       float light29=reach*(.023+patch29*.98);
       diffuseColor.rgb=(ink*(1.01+.19*sin(p.y*1.94)*cos(p.x*2.1))+
           vec3(.14,.144,.19)*sheen + vec3(1.48,.91,.48)*light29*(.62+.44*sheen+.18*grain))
           *wear*(1.-.32*seam)*falloff;
       diffuseColor.rgb+=vec3(.036,.026,.035)*pow(1.-abs(eye.y),6.);
     `;
   } else if(mat.name==='Cloth'||mat.name==='Medal'){
     f=`
      float fold=.86+.19*sin(pos14.x*18.+.86*sin(pos14.y*1.33));
      diffuseColor.rgb=pow(max(diffuseColor.rgb,vec3(.0)),vec3(1.22))*vec3(1.29,1.21,1.06)*fold;
      if(abs(pos14.x)<1.3)diffuseColor.rgb*=vec3(1.22,.78,.69);
     `;
   } else if(mat.name==='Hide'||name==='SpeedBag'){
     f=`
       float rib=pow(max(0.,cos(pos14.x*7.6-2.7)),17.);
       float pore=fract(52.982*fract(dot(floor(pos14.xy*178.),vec2(.06711,.00584))));
       diffuseColor.rgb*=vec3(1.25,.69,.61)*(.72+.46*pore);
       diffuseColor.rgb+=vec3(.34,.075,.024)*rib*(.7+.3*pore);
     `;
   } else if(name==='Sunroom'){
     f=`
       float high=smoothstep(.01,3.5,pos14.y);
       diffuseColor.rgb=mix(diffuseColor.rgb*.76,vec3(1.34,1.05,.76),high);
     `;
   } else if(name==='Gallery'||name==='Steelwork29'){
     f='diffuseColor.rgb*=mix(vec3(.69,.75,.88),vec3(1.42,1.04,.78),smoothstep(2.,6.,pos14.x));';
   } else if(!mat.transparent){
     f='diffuseColor.rgb*=.85+.27*smoothstep(0.,3.5,pos14.y);';
   }
   if(!mat.transparent && !/^Indigo mat/.test(mat.name)&&name!=='ReturnMat'){
     f+=`
       vec3 l29=pos14-cameraPosition;
       vec3 u29=normalize(l29);
       float angle29=length(u29-normalize(vec3(.348,.067,-1.)));
       float flair29=(.23*exp(-11.*angle29)+.56*exp(-44.*angle29))*smoothstep(.8,8.,length(l29));
       float shafts29=smoothstep(-.4,4.,pos14.x)*exp(-.31*abs(pos14.y-.42*pos14.x-1.));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.074,.074,.15),.17*smoothstep(17.,30.,length(l29)));
       diffuseColor.rgb+=vec3(1.,.527,.183)*(flair29+.051*shafts29);
     `;
   }
 } else return outdoors29(id,name,mat);
 return [v,f];
}
function outdoors29(id,name,mat){
 let v='',f='';
 if(id==='street'){
   if(name==='CopperCity29'||/^District/.test(name)){
    f+=`
       vec3 wall=pos14;float side=abs(dFdx(wall.x))+abs(dFdy(wall.x));
       vec2 face=vec2(side<.004?wall.z:wall.x,wall.y);
       vec2 pane=face*vec2(6.1,4.58);
       vec2 wd=abs(fract(pane)-.5);
       float seed=fract(52.982*fract(dot(floor(pane),vec2(.06711,.00584))));
       float band=step(.89,fract(pane.x*.17));
       float lit=(1.-smoothstep(.303,.43,wd.x))*(1.-smoothstep(.245,.315,wd.y))*(1.-band);
       float air=smoothstep(14.,22.,length(pos14.xz));
       vec3 glass=mix(vec3(.057,.082,.141),vec3(1.,.58,.225),pow(seed,3.1));
       diffuseColor.rgb=mix(diffuseColor.rgb,glass,lit*.79)+.046*step(.92,fract(pane.y));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.354,.49),air*.51);
       diffuseColor.rgb+=vec3(.51,.177,.064)*pow(max(0.,dot(normalize(wall),normalize(vec3(.38,.195,-1.)))),38.);
    `;
   }
   if(name==='Sunset_horizon'){
    f+=`
      vec3 skyDir=normalize(pos14-cameraPosition);
      float rim=exp(-3.5*length(skyDir-normalize(vec3(.34,.161,-1.))));
      float alt=smoothstep(.01,.34,skyDir.y);
      vec3 dusk=mix(vec3(1.,.43,.185),vec3(.036,.18,.53),alt);
      diffuseColor.rgb=mix(dusk,diffuseColor.rgb,.37)+vec3(1.35,.8,.47)*rim;
    `;
   }
   if(name==='NightLeague'){
     v+=`if(position.y>4.42 && position.y<5.8 && abs(position.z+11.42)<.11){
         float h=clamp((5.13+.023*position.x*position.x-position.y)*2.3,0.,1.);
         transformed.z+=h*.22*sin(position.x*2.14+time14*3.3);
         transformed.y+=h*.081*sin(position.x*2.14+time14*3.3+.77);
       }`;
   }
   if(name==='Railworks_plain'||name==='NightLeague'){
    f+=`
      if(abs(pos14.z)>11.94 && abs(pos14.x)>3.6){
       float pipe=.5+.5*cos(pos14.x*31.+pos14.z*18.);
       diffuseColor.rgb*=mix(vec3(.48,.51,.67),vec3(.97,.95,1.),.56+.35*pipe);
       diffuseColor.rgb+=vec3(.47,.266,.096)*pow(pipe,7.)*.42;
      }
    `;
   }
   if(name==='Court_plain'||name==='Terrain_tiles'){
     f+=`
       vec2 a29=pos14.xz;
       float rain=fract(52.982*fract(dot(floor(a29*219.),vec2(.06711,.00584))));
       vec2 fence=vec2(a29.x-.44*a29.y,a29.y+.51*a29.x);
       vec2 mesh=abs(fract(vec2(fence.x+fence.y,fence.x-fence.y)*1.21)-.5);
       float frame=smoothstep(.018,.064,min(mesh.x,mesh.y));
       float shadow=smoothstep(-1.,6.,a29.x-.15*a29.y);
       float grid=smoothstep(.019,.051,abs(fract(fence.x*.33)-.5));
       float sunGlint29=pow(max(0.,dot(normalize(cameraPosition-pos14),normalize(vec3(-.469,.23,1.)))),22.);
       diffuseColor.rgb*=vec3(.94,.93,.96)*(.69+.48*rain);
       diffuseColor.rgb+=vec3(1.,.54,.23)*sunGlint29*(.15+rain*.42);
       diffuseColor.rgb*=mix(1.,(.84+.16*frame)*(.39+.61*grid),shadow);
     `;
     if(name==='Court_plain')f+=`
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.89,.236,.035)*(.74+.28*rain),smoothstep(.21,.49,diffuseColor.r));
       if(diffuseColor.b>diffuseColor.r*1.84)diffuseColor.rgb+=vec3(.042,.028,.022)*rain;
     `;
   }
 }else{
   // Adjacent species sample the same two wind waves. Near the roots the displacement tends to zero.
   if(/^(Canopy29|Garden_leaves|Orchids|Undergrowth|Roots_leaves|Falls_leaves|Vines)/.test(name)){
    v+=`
      float pulse=sin(time14*1.56+position.z*.49+position.x*.89)+.43*sin(position.x*2.43+position.z*.84-time14*2.77);
      float bend=smoothstep(.015,.84,position.y);
      float canopy29=smoothstep(1.4,9.,position.y);
      transformed.x+=bend*(.106+.077*canopy29)*pulse;
      transformed.y+=bend*.034*(cos(time14*1.56+position.z*.49+position.x*.89)-pulse*.76);
      transformed.z+=bend*.068*sin(1.84*time14+position.x*.68+position.y*.41);
    `;
   }
   if(name==='Falls29'){
     v+=`
       float phase=fract(position.x*4.3+time14*1.26);
       transformed.y=position.y-.56*phase;
       transformed.x+=.036*sin(position.y+time14*4.);
     `;
     f+=`diffuseColor.a*=.36*smoothstep(0.,.58,pos14.y);`;
   }
   if(name==='Tree29'){
     f+=`
       float a=pos14.x+.62*pos14.z+.12*sin(1.9*pos14.y+pos14.z);
       vec2 bark=vec2(a*15.,pos14.y*1.72);
       float groove=.18+.54*noise29(bark)+.5*noise29(bark*vec2(3.7,1.62));
       groove*=.78+.37*noise29(bark*.53);
       float wood=fract(52.982*fract(dot(floor(vec2(a*174.,pos14.y*29.)),vec2(.06711,.00584))));
       diffuseColor.rgb*=.33+.67*groove+.27*wood;
       diffuseColor.rgb+=vec3(.156,.061,.009)*pow(groove,4.)*smoothstep(0.,4.,pos14.y);
     `;
   }
   if(/^(Roots|Tree29|Undergrowth|Canopy29|Garden|Orchids|Gorge|Elders|Vines|Falls|Boulders|Mist|Banks29)/.test(name)){
     f+=`
       float patchF=.5+.5*sin(4.78*pos14.x-2.61*pos14.y+.39*pos14.z+sin(2.*pos14.z)+.34*sin(.67*time14));
       float keyF=smoothstep(.1,2.1,pos14.y)+.33;
       float hush=length(normalize(pos14-cameraPosition)-normalize(vec3(.32,.24,-1.)));
       diffuseColor.rgb=diffuseColor.rgb*vec3(1.12,1.06,.83)*(.71+.52*patchF)+vec3(1.,.75,.32)*(.036*keyF*patchF+.78*exp(-7.2*hush));
     `;
   }
   if(name==='Terrain_tiles'||name==='Circle_tiles'||name==='Circle_plain'||name==='Spring'){
     f+=`
       vec2 p29=pos14.xz;
       float ring29=length(vec2(p29.x,min(abs(p29.y+6.1),abs(p29.y-6.3))));
       float speck=fract(52.982*fract(dot(floor(p29*211.),vec2(.06711,.00584))));
       float grain=.33*noise29(31.*p29)+.48*noise29(p29*102.)+.41*speck;
       float dirt=.67*noise29(p29*1.8)+.43*noise29(p29*3.7)+.49*(grain-.62);
       float spot=smoothstep(-.9,3.,pos14.x+1.3*cos(p29.y*1.52+time14*.38));
       float grass=smoothstep(.22,.76,dirt+smoothstep(1.72,2.1,ring29)*.24);
       vec3 turf=mix(vec3(.27,.108,.046),vec3(.154,.234,.021),grass);
       vec3 moss=vec3(1.42,1.28,.71)*turf*(.29+.74*grain)*(.53+.42*spot);
       diffuseColor.rgb=mix(diffuseColor.rgb*(.62+.47*speck),moss,.62*smoothstep(1.21,2.02,ring29));
       diffuseColor.rgb+=vec3(.23,.129,.025)*spot*grain*.52;
       diffuseColor.rgb*=1.-.53*smoothstep(8.,12.,length(p29));
     `;
     if(name==='Circle_plain'||name==='Spring')f+=`diffuseColor.rgb=mix(vec3(.024,.013,.008),vec3(.133,.069,.026),speck*.56+grain*.31);`;
   }
 }
 return [v,f];
}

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

// One detail sampler per affected material. RG = tangent normal, B = local albedo.
// The lightweight vendor build exports no TextureLoader. Reuse its Texture class.
const resource31 = key => new URL('../meow_palm_SRC031_courts/maps/'+key+'.jpg', import.meta.url).href;
const cache31 = new Map();
async function surfaces31(root,id){
  let Texture;
  root.traverse(o=>{if(o.material?.map?.isTexture)Texture=o.material.map.constructor});
  const names={gym:['rubberized_track','red_brick_03','leather_white'],
               street:['asphalt_02','red_brick_03'],forest:['forest_leaves_03','bark_brown_01']}[id];
  await Promise.all(names.map(key=>{
    if(!cache31.has(key))cache31.set(key,(async()=>{
      const img=new Image(); img.src=resource31(key); await img.decode();
      const map=new Texture(img);
      map.wrapS=map.wrapT=1000; // THREE.RepeatWrapping
      map.anisotropy=4;map.needsUpdate=true;
      return map;
    })().catch(error => {cache31.delete(key); throw error;}));
    return cache31.get(key);
  }));
  return Object.fromEntries(await Promise.all(names.map(async key=>[key,await cache31.get(key)])));
}
function relief31(id,name,mat,maps){
  let key,coord,center,contrast;
  const side='vec2(dot(pos14.xz,vec2(.81,.59)),pos14.y)';
  if(id==='gym' && (/^Indigo mat/.test(mat.name)||name==='ReturnMat')){
    key='rubberized_track'; coord='pos14.xz*.63';center=.574;contrast=.89;
  }else if(name==='Kiln'||name==='Foundry31'||name==='Walls'){
    key='red_brick_03';coord='vec2(axis31.x>axis31.z?pos14.z:pos14.x,pos14.y)*.47';center=.462;contrast=1.77;
  }else if(id==='gym' && (mat.name==='Hide'||name==='SpeedBag'||name==='Pads')){
    key='leather_white';coord=side+'*1.61';center=.603;contrast=1.29;
  }else if(id==='street' && (name==='Terrain_tiles'||name==='Court_plain')){
    key='asphalt_02';coord='pos14.xz*.23';center=.404;contrast=.97;
  }else if(id==='forest' && name==='Terrain_tiles'){
    key='forest_leaves_03';coord='pos14.xz*.39';center=.414;contrast=1.35;
  }else if(id==='forest' && /^(Bark31|Tree29|Elders|Roots_tiles)$/.test(name)){
    key='bark_brown_01';coord=name==='Bark31'?'vec2(pos14.z+pos14.y,pos14.x)*.62':side+'*vec2(.66,.32)';center=.479;contrast=1.51;
  }else return [null,''];
  const floor=key==='forest_leaves_03';
  return [maps[key],`
    vec3 axis31=abs(cross(dFdx(pos14),dFdy(pos14)));
    vec2 st31=${coord};
    vec3 detail=texture2D(surface31,st31).rgb;
    vec2 slope31=detail.rg*2.-1.;
    float edge31=dot(slope31,vec2(.68,.49));
    vec3 view31=normalize(cameraPosition-pos14);
    float texture31=clamp(1.+(detail.b-${center})*${contrast}+edge31*.94,.21,2.);
    ${floor?`
      float mulch31=smoothstep(.28,.7,noise29(pos14.xz*.73)+.22*smoothstep(3.,10.,length(pos14.xz)));
      diffuseColor.rgb*=mix(1.,texture31,.31+.68*mulch31);
      diffuseColor.rgb+=vec3(.143,.068,.009)*mulch31*smoothstep(.54,.9,detail.b);`:`
      diffuseColor.rgb*=texture31;
      float gleam31=pow(max(0.,dot(view31,normalize(vec3(-.66,.34,.67)+vec3(slope31.x,0.,slope31.y)*.48))),21.);
      diffuseColor.rgb+=vec3(.036,.029,.021)*gleam31*detail.b;`}
  `];
}

export {surfaces31, light29, finish31, relief31};
