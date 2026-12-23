// One detail sampler per affected material. RG = tangent normal, B = local albedo.
// The lightweight vendor build exports no TextureLoader. Reuse its Texture class.
const resources31 = __DETAIL_MAPS_31__;
const cache31 = new Map();
async function surfaces31(root,id){
  let Texture;
  root.traverse(o=>{if(o.material?.map?.isTexture)Texture=o.material.map.constructor});
  const names={gym:['rubberized_track','red_brick_03','leather_white'],
               street:['asphalt_02','red_brick_03'],forest:['forest_leaves_03','bark_brown_01']}[id];
  await Promise.all(names.map(key=>{
    if(!cache31.has(key))cache31.set(key,(async()=>{
      const img=new Image(); img.src=resources31[key]; await img.decode();
      const map=new Texture(img);
      map.wrapS=map.wrapT=1000; // THREE.RepeatWrapping
      map.anisotropy=4;map.needsUpdate=true;
      return map;
    })());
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
