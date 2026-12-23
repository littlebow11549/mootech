import {textures31} from '../../../assets/js/ambience.js';
import {world} from '../meow_palm_SRC033_world/world.js';
import {director34,url} from '../meow_palm_SRC035_stride/motion.js';

// Only the visible body follows the turn limiter. Aim, hit tests and walk remain on the game clock.
function director36(file,f,root) {
  const body=director34(file,f,root);
  let heading=body.heading;
  const {place,update}=body;
  body.place=(...args)=>{place(...args);heading=body.heading};
  body.update=(dt,...args)=>{
    update(dt,...args);
    const delta=body.heading-heading;
    const limit=dt*(body.current.startsWith('Palm_')?11:8);
    heading+=Math.max(-limit,Math.min(limit,Math.atan2(Math.sin(delta),Math.cos(delta))));
    root.rotation.y=Math.PI-heading;
  };
  return body;
}

export function install(cfg){
  const decoded=new WeakMap();
  const art=world({surfaces31:async root=>textures31(root,decoded.get(root))});
  let beds;
  cfg.field36={...art,poster(panel,id){
    const fallback=panel.firstChild,image=new Image();
    image.alt="";image.style.cssText="width:100%;height:100%;object-fit:cover";
    image.src=new URL("../meow_palm_SRC033_world/"+id+".webp",import.meta.url).href;
    image.decode().then(()=>{if(panel.firstChild===fallback)panel.replaceChildren(image);}).catch(()=>{});
  },plant(root,id,time,maps){
    art.plant(root,id,time,maps);
    if(id==="forest")beds(root,time);
  },async surfaces31(root,id,images){
    if(id==="forest")({beds}=await import("./trees.js"));
    decoded.set(root,images);
    try{return await art.surfaces31(root,id);}finally{decoded.delete(root);}
  }};
  Object.assign(cfg.views.third,{back:2.65,height:1.44,side:.4});
  Object.assign(cfg.fighter,{glb:url,director36});
  if(matchMedia('(pointer:coarse)').matches)cfg.quality.max=1.25;
}
