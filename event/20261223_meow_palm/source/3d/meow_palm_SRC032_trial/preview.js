// Local, opt-in trial. Keep variants out of normal builds and out of the CMS ledger.
import { depthLayers } from './depth.js';
import * as materials from './materials.js';
import { palmLight } from './palm-light.js';
import { loadFlurry, recoilAt } from './flurry.js';
import { hitSheets } from './contact.js';
import { loadMeteor } from './meteor.js';

const url = path => new URL(path,import.meta.url).href;
async function program(file) {
  const res = await fetch(url('../meow_palm_SRC029_light/'+file+'.glsl'));
  if(!res.ok) throw new Error(file+' shader unavailable');
  const code=await res.text();
  if(file!=='gold')return code;
  // The original shader ends in a material-specific JS template expression.
  const body=code.slice(0,code.indexOf('${dark?'));
  return dark=>body+(dark?'outgoingLight=vec3(.181,.034,.0013)*(.65+key);':'');
}
export async function prepare(cfg) {
  const packed='../../effects/meow_palm_SRC030_contact/packed/meow_palm_';
  const files={};
  for(const [i,key] of ['cross','angle','flare','orb','clash'].entries())
    files[key]=url(packed+'VFX00'+(i+3)+'_'+key+'.webp');
  cfg.sounds.duelHit={files:[url(packed+'SFX017_duel-green-orb.mp3')],gain:.55};
  for(const stage of cfg.stages)
    stage.glb=url('../meow_palm_SRC031_courts/'+stage.id+'.glb');
  cfg.props.gold=url('../meow_palm_SRC029_light/Crate_Gold.glb');
  for(const href of ['../../../assets/css/cabinet29.css','./cabinet.css']){
    const link=document.createElement('link');
    link.rel='stylesheet';link.href=url(href);document.head.append(link);
  }
  const [noise,gold,flurry,meteor]=await Promise.all([program('noise'),program('gold'),loadFlurry(files),loadMeteor()]);
  return {...materials,depthLayers,noise,gold,palmLight,hitSheets,flurry,recoilAt,meteor,
    beats:[.095,.182,.278,.365,.455,.536,.618,.697,.776,.862,1.04,1.36,1.6,1.74]};
}
