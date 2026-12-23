import * as T from './vendor/three-gltf.min.js';
import {loadModel} from './stages.js';
export const contact=17/30;
const cue=[[0,0,0,0],[.16,0,0,0],[.24,.22,.6,0],[.36,.79,.13,0],[.48,.16,0,.72],[.57,.08,.1,.05],[.69,.55,.39,0],[.82,.15,.45,0],[.9,.04,.04,.35],[1.03,.42,.33,.1],[1.18,.25,.14,.13],[1.31,.04,0,.32],[1.49,.86,.12,0],[1.59,.34,.16,0],[1.67,0,0,0]];
export async function createCharacter(cfg){
  const {root,clips}=await loadModel(cfg.character.glb,cfg.load);
  const mix=new T.AnimationMixer(root), actions={},sockets={},mouth={},meshes=[];
  root.traverse(o=>{
    if(o.morphTargetDictionary)meshes.push(o);
    for(const k of ['L','R'])if(o.userData.name==='palm_socket.'+k||o.name==='palm_socket'+k)sockets[k]=o;
  });
  // Blender starts these tracks at frame 1. Map that sample to local t=0.
  const shifted=new Set();
  for(const c of clips){
    const offset=Math.min(...c.tracks.map(t=>t.times[0]));
    for(const t of c.tracks)if(!shifted.has(t.times)){shifted.add(t.times);t.shift(-offset);}
    c.resetDuration();actions[c.name]=mix.clipAction(c);
  }
  const keys=['jawOpen','mouthWide','mouthRound'];
  if(!meshes.length||!sockets.L||!sockets.R||!keys.every(k=>meshes.some(o=>k in o.morphTargetDictionary)))throw Error('V7 rig mismatch');
  function lips(t){
    const i=cue.findIndex(a=>a[0]>t),a=cue[Math.max(0,i-1)],b=cue[Math.max(0,i)];
    keys.forEach((k,j)=>{
      const w=mouth[k]=i>0?a[j+1]+(b[j+1]-a[j+1])*(t-a[0])/(b[0]-a[0]):0;
      for(const o of meshes){const n=o.morphTargetDictionary[k];if(n!=null)o.morphTargetInfluences[n]=w;}
    });
  }
  const voice=new Audio(cfg.character.voice);
  function silence(){voice.pause();lips(0);}
  for(const event of ['pause','ended','error','emptied'])voice.addEventListener(event,()=>lips(0));
  function say(){voice.currentTime=0;voice.play().catch(silence);}
  function palm(side){
    const b=sockets[side];root.updateWorldMatrix(true,true);
    return {p:b.getWorldPosition(new T.Vector3()),d:new T.Vector3(0,1,0).transformDirection(b.matrixWorld)};
  }
  let name,act,time=0,side='R',pulse=null;
  function play(key){
    if(key==='strike')key='Palm_R';
    const next=actions['Miao_'+key];if(!next)throw Error('Missing '+key);
    mix.stopAllAction();name=key;time=0;act=next.reset().play();mix.update(0);
    pulse=null;
  }
  function update(dt,speechTime){
    const end=act.getClip().duration,prev=time;
    time+=dt;
    const hit=name.startsWith('Palm_')&&prev<contact&&time>=contact-1e-9&&!pulse;
    if(hit){
      mix.update(contact-prev);
      const hand=name.slice(-1);
      pulse={...palm(hand),side:hand,at:contact};
      mix.update(Math.max(0,time-contact));
    }else mix.update(dt);
    if(name!=='Idle'&&time>=end-1e-8)play('Idle');
    lips(speechTime??(voice.paused||voice.ended?0:voice.currentTime));
  }
  play('Idle');lips(0);
  return {root,missing:[],play,say,silence,voice,mouth,update,palm,
    wave(){side=side==='L'?'R':'L';play('Palm_'+side);},
    get pose(){return {name,time,pulse}}};
}
