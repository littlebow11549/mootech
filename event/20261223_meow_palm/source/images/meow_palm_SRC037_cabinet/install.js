import {installMobile} from '../../3d/meow_palm_SRC038_mobile/mobile.js';
export function install(cfg){
  const url=name=>new URL(name,import.meta.url).href;
  installMobile(cfg);
  for(const src of ['./cabinet.css','../meow_palm_SRC039_hud/hud39.css']){
    const el=document.createElement('link');el.rel='stylesheet';el.href=url(src);document.head.append(el);
  }
  for(const [key,file] of [['count37','tick'],['start','go']])
    cfg.sounds[key]={files:[url('../../sounds/meow_palm_SRC041_bell/'+file+'.wav')],gain:.75};
  for(const k of ['single','ten','value','vip'])cfg.mall.mallProducts[k]=url('./mall/'+k+'.webp');
  cfg.mall.cover=url('./mall/cover.webp');
}
