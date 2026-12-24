import {grove} from './flora.js';
import {plant,breeze} from './living.js';
import {court} from './court.js';
import {refineCoat} from './refine-materials.js';
import {detailCoat} from './detail-textures.js';
import {beds} from './trees.js';
const keys={
  gym:['material_detail_r3','prop_material_atlas','wool_boucle','weathered_planks','concrete_floor_02'],
  street:['material_detail_r3','prop_material_atlas','weathered_planks','concrete_floor_02','rusty_metal_03'],
  forest:['material_detail_r3','forest_ground_04','mossy_rock']
};
// The moving world of the three stages, from source/3d/meow_palm_SRC033_world and the distance levels of meow_palm_SRC036_field.
// Shaders and planting are unchanged; only the file lookup differs.
export function world(files) {
  const cache=new Map();
  async function dress(base,id) {
    const maps={...base}, Texture=Object.values(base)[0].constructor;
    await Promise.all([...keys[id].map(async key=>{
      if(!cache.has(key))cache.set(key,(async()=>{
        const image=new Image();
        image.src=files.maps[key];
        await image.decode();
        const map=new Texture(image);
        map.wrapS=map.wrapT=1000;
        map.anisotropy=4;
        map.needsUpdate=true;
        return map;
      })().catch(e=>{cache.delete(key);throw e}));
      maps[key]=await cache.get(key);
    }),id==='forest'?grove(maps,Texture,files):null]);
    return maps;
  }
  return {dress,coat,breeze,plant(root,id,time,maps){plant(root,id,time,maps);if(id==='forest')beds(root,time);}};
}

function coat(id,n,m,maps){
  const p=baseCoat(id,n,m,maps);
  const q=detailCoat(id,n,m,maps);
  if(q?.map){if(q.baseMap&&!p.map)p.map=q.baseMap;p.detailMap=q.map;p.detailLabel=q.label;p.tint+='\n{\n'+q.tint+'\n}\n';}
  const r=refineCoat(id,n,m,maps);if(r){p.refine=r;p.tint+='\n{\n'+r.tint+'\n}\n';}
  return p;
}
function baseCoat(id,n,m,maps){
  const p={wind:'',tint:'',replaceMotion:false,map:null};
  if(id!=='forest')return court(p,id,n,m,maps);
  if(/^(Garden_leaves|Bell31|Orchids|Undergrowth|Roots_leaves|Falls_leaves|Vines|Canopy29)$/.test(n)){
    p.replaceMotion=true;
    const high=/^(Roots_leaves|Falls_leaves|Canopy29)/.test(n);
    p.wind=`
      float tip=${n==='Vines'?'1.-smoothstep(.6,6.5,position.y)':high?'smoothstep(.6,4.,position.y)':'smoothstep(.001,.65,position.y)'};
      vec2 movement=gust33(position.xz,time14-tip*.082)*tip*${high?'.25':'.16'};
      transformed.xz+=movement;
      transformed.y-=.62*dot(movement,movement);
    `;
    p.tint=`diffuseColor.rgb*=mix(vec3(.52,.63,.78),vec3(1.09,1.12,.88),smoothstep(.09,.67,pos14.y));`;
  }
  if(n==='Terrain_tiles'){
    p.map=maps.forest_ground_04;
    p.tint=`
      vec2 uv33=pos14.xz;
      vec3 litter=texture2D(surface33,mat2(.88,.475,-.475,.88)*uv33*.33).rgb;
      float boundary=smoothstep(4.,9.4,length(uv33)+1.9*(noise29(uv33*.88)-.5));
      float contour=dot(litter.rg-.5,vec2(-.82,.95))+(litter.b-.355)*1.7;
      diffuseColor.rgb*=max(.32,1.+contour*mix(.38,.88,boundary));
      diffuseColor.rgb*=mix(vec3(1.),vec3(.6,.8,.83),boundary);
      diffuseColor.rgb+=vec3(.15,.062,.009)*smoothstep(.50,.78,litter.b)*boundary;
      diffuseColor.rgb*=1.-.42*smoothstep(8.,10.,length(uv33));
    `;
  }
  if(/^(Gorge|Boulders_tiles|Rim31|Banks29)$/.test(n)){
    p.map=maps.mossy_rock;
    p.tint=`
      vec3 norm33=abs(normalize(cross(dFdx(pos14),dFdy(pos14))));
      vec2 uv33=vec2(norm33.x>norm33.z?pos14.z:pos14.x,norm33.y>.65?pos14.z:pos14.y);
      vec3 grain33=texture2D(surface33,uv33*.65).rgb;
      float moss33=smoothstep(.44,.82,grain33.b*.68+norm33.y*.43+.26*noise29(uv33*3.));
      diffuseColor.rgb*=clamp(.91+1.62*(grain33.b-.41)+dot(grain33.rg-.5,vec2(.7,-1.)),.38,1.77);
      diffuseColor.rgb+=vec3(.064,.122,.009)*moss33;
      diffuseColor.rgb+=vec3(.037,.106,.114)*pow(max(0.,grain33.r),4.)*(1.-smoothstep(.0,.36,pos14.y));
    `;
  }
  if(n==='Falls_tiles')p.tint=`
    if(vMapUv.y>.3333 && vMapUv.y<.6667 && vMapUv.x>.6667){
      float stream=noise29(vec2(pos14.x*21.,pos14.y*1.5+time14*6.2));
      diffuseColor.rgb*=vec3(.67,.88,.96)*(.67+.47*stream);
      diffuseColor.rgb+=vec3(.52,.78,.81)*smoothstep(.48,.84,stream);
    }`;
  if(n==='Mist')p.tint='diffuseColor.a*=.38;';
  if(n==='Circle_plain'||n==='Spring'||n==='Circle_tiles'){
    p.map=maps.mossy_rock;
    p.tint=`
      vec2 st=pos14.xz-vec2(0.,pos14.z>0.?6.3:-6.1);
      float r=length(st);
      float a=atan(st.y,st.x);
      float theta=a*5.09296;
      float tile=fract(theta);
      float mark=smoothstep(.073,.085,abs(tile-.5)*.35+abs(r-1.51));
      float bead=1.-smoothstep(.033,.043,length(vec2((tile-.5)*.3,r-1.51)));
      float band=min(min(abs(r-1.33),abs(r-1.68)),min(abs(r-1.39),abs(r-1.62)));
      vec3 chisel=texture2D(surface33,st*.63).rgb;
      float rough=clamp((chisel.b-.41)*1.13+dot(chisel.rg-.5,vec2(.7,.41))+.81,.13,1.63);
      float shine=pow(max(0.,dot(normalize(cameraPosition-pos14),normalize(vec3(-.19,.32,.94)+vec3(chisel.r-.5,0.,chisel.g-.5)*.52))),16.);
      vec3 inlay=vec3(.51,.221,.046)*rough+vec3(.65,.51,.22)*shine;
      float patina=.5+.5*sin(floor(theta)*53.);
      vec3 slate=mix(vec3(.015,.069,.074),vec3(.008,.123,.128),patina)*rough;
      float mossLight=.64+.54*smoothstep(-.4,1.1,sin(4.*st.y+st.x+.32*sin(time14))+cos(3.9*st.x-st.y));
      if(r>1.33&&r<1.68)diffuseColor.rgb=mix(mix(inlay,slate,mark),vec3(.032,.163,.16),bead);
      if(band<.018)diffuseColor.rgb=inlay;
      if(r<1.31)diffuseColor.rgb=${n==='Circle_plain'?'inlay*1.13':'mix(diffuseColor.rgb,vec3(.027,.103,.083)*rough,.65)'};
      diffuseColor.rgb*=mossLight;
    `;
  }
  return p;
}
