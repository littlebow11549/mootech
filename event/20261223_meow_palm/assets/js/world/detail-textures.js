// Fine real bitmap substrates for previously flat vertex-colour surfaces.
// Keep existing geometry, lighting, collision, animation and artwork unchanged.
// Surface set uses one extra sampler only on the meshes that need one.
const warmWood='smoothstep(.025,.16,diffuseColor.r-diffuseColor.b)*smoothstep(.06,.23,diffuseColor.r)';
const named=(n,root)=>n===root||n.startsWith(root+'_');
const family=(n,roots)=>roots.some(root=>named(n,root));
const atlas=(maps,tile,scale,mean,contrast,label,mask='1.',shine=0)=>{
  // The atlas is vertically flipped by Three's texture upload. Each cell
  // samples its interior with a mirrored repeat to avoid visible wrap seams.
  const [u,v]=[[0,.5],[.5,.5],[0,0],[.5,0]][tile];
  return {map:maps.prop_material_atlas,label,tint:`
    vec3 normalD=normalize(cross(dFdx(pos14),dFdy(pos14)));
    vec3 wD=pow(abs(normalD),vec3(5.)); wD/=max(.001,wD.x+wD.y+wD.z);
    vec2 aD=abs(fract(pos14.zy*${scale.toFixed(2)}*.5)*2.-1.);
    vec2 bD=abs(fract(pos14.xz*${scale.toFixed(2)}*.5)*2.-1.);
    vec2 cD=abs(fract(pos14.xy*${scale.toFixed(2)}*.5)*2.-1.);
    vec2 cellD=vec2(${u.toFixed(2)},${v.toFixed(2)})+.016;
    vec3 texD=texture2D(surface34,cellD+aD*.468).rgb*wD.x
        +texture2D(surface34,cellD+bD*.468).rgb*wD.y
        +texture2D(surface34,cellD+cD*.468).rgb*wD.z;
    float microD=clamp(1.+(dot(texD,vec3(.27,.55,.18))-${mean.toFixed(2)})*${contrast.toFixed(2)},.55,1.52);
    float useD=${mask};
    diffuseColor.rgb*=mix(1.,microD,useD);
    ${tile===0?`float glintD=pow(abs(dot(normalD,normalize(vec3(-.3,.8,.5)+normalize(cameraPosition-pos14)))),12.);
    float grainD=dot(texD,vec3(.27,.55,.18))-.45;
    diffuseColor.rgb=max(vec3(0.),diffuseColor.rgb+vec3(.16,.19,.25)*grainD*useD+vec3(.045,.055,.07)*glintD*useD);`:''}
    ${shine? `float reflectionD=pow(abs(dot(normalD,normalize(normalize(cameraPosition-pos14)+vec3(.35,.74,.45)))),17.);
    vec3 envD=reflect(-normalize(cameraPosition-pos14),normalD);
    float sweepD=.42+.58*pow(abs(envD.x*.58+envD.y*.81),2.0);
    diffuseColor.rgb*=mix(1.,sweepD+microD*.25,useD*.42);
    diffuseColor.rgb+=mix(vec3(.32,.36,.41),vec3(.42,.26,.079),smoothstep(.01,.18,diffuseColor.g-diffuseColor.b))*(reflectionD+.22*pow(abs(envD.y),6.))*${shine.toFixed(2)}*useD*microD;`:''}
  `};
};
const organic=(map,label,scale,mean,contrast,mask='1.')=>({map,label,tint:`
    vec3 nd=abs(normalize(cross(dFdx(pos14),dFdy(pos14))));
    vec3 wd=pow(nd,vec3(5.)); wd/=max(.001,wd.x+wd.y+wd.z);
    vec3 tx=texture2D(surface34,pos14.zy*${scale.toFixed(2)}).rgb*wd.x
     +texture2D(surface34,pos14.xz*${scale.toFixed(2)}).rgb*wd.y
     +texture2D(surface34,pos14.xy*${scale.toFixed(2)}).rgb*wd.z;
    float reliefD=clamp(1.+(dot(tx,vec3(.27,.55,.18))-${mean.toFixed(2)})*${contrast.toFixed(2)},.62,1.42);
    diffuseColor.rgb*=mix(1.,reliefD,${mask});
  `});
function mixedWood(maps){
  const q=atlas(maps,2,1.15,.30,3.6,'varnished timber and metal supports','1.-('+warmWood+')');
  q.baseMap=maps.weathered_planks;
  q.tint+=`
    vec3 timberD=texture2D(surface33,vec2(pos14.x+pos14.z*.85,pos14.y+pos14.z*.28)*vec2(.62,1.45)).rgb;
    float woodD=clamp(.72+1.65*timberD.b+.88*(timberD.r-.5),.42,1.60);
    diffuseColor.rgb*=mix(1.,woodD,${warmWood});
  `;
  return q;
}
export function detailCoat(id,n,m,maps){
 if(m.transparent||m.map||/^COLLIDER/.test(n))return null;
 const mat=m.name||'';
 if(id==='gym'){
  if(family(n,['Champions','Vault31']))return atlas(maps,1,1.4,.59,2.2,'brushed gold and silver trophies','max(smoothstep(.04,.18,diffuseColor.g-diffuseColor.b)*smoothstep(.12,.30,diffuseColor.r),smoothstep(.20,.40,min(diffuseColor.r,diffuseColor.g))*smoothstep(-.03,.13,diffuseColor.b-diffuseColor.r))',.85);
  if(mat==='Brass')return atlas(maps,1,1.75,.59,2.0,'brushed brass', '1.',.55);
  if(['Royal','Scarlet leather','Red piping'].includes(mat)||
      (mat==='Midnight'&&family(n,['Grandstand','Equipment','Ring'])))return atlas(maps,0,.86,.45,4.3,'vinyl cushion');
  if(mat==='Ash')return organic(maps.weathered_planks,'varnished timber',.98,.42,2.2);
  if(mat==='Canvas'||named(n,'Gallery'))return atlas(maps,3,1.45,.49,2.5,'woven fabric');
  if(named(n,'Ringside'))return mixedWood(maps);
  if(mat==='Rubber'||(named(n,'Court')&&mat==='Midnight'))return atlas(maps,0,1.3,.45,2.3,'mat and rubber grain');
  if(['Iron','Chrome','Slate','Midnight'].includes(mat))return atlas(maps,2,1.15,.30,3.6,'powder-coated metal');
 }else if(id==='street'){
  if(named(n,'Stereo_plain'))return mixedWood(maps);
  if(named(n,'NightLeague'))return atlas(maps,0,1.0,.45,4.6,'pebbled basketball rubber','smoothstep(.07,.22,diffuseColor.r-diffuseColor.b)*(1.-smoothstep(1.05,1.30,pos14.y))');
  if(family(n,['Ladders','RoofLights','CopperCity29']))return atlas(maps,2,1.1,.30,3.4,'weathered painted metal');
  if(named(n,'District_plain'))return organic(maps.concrete_floor_02,'building facade',.5,.43,1.0);
 }else if(id==='forest'){
  if(family(n,['Undergrowth','Orchids','LeafLitter','Canopy29','Bell31']))return organic(maps.forest_ground_04,'botanical detail',2.5,.43,2.8);
  if(named(n,'Garden_plain'))return organic(maps.mossy_rock,'garden stone and soil',1.1,.45,1.4,'1.-smoothstep(.07,.26,diffuseColor.g-diffuseColor.r)');
 }
 return null;
}
