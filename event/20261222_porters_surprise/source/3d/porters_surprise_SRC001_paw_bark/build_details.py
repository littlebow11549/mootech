import json,wave, numpy as np
from pathlib import Path
p=Path('porter-lips');base=p/'runtime/event/20261222_porters_surprise';wav=base/'assets/sounds/porters_surprise_SFX001_bark.wav'
with wave.open(str(wav)) as w:
 fr=w.getframerate();n=w.getnframes();ch=w.getnchannels();x=np.frombuffer(w.readframes(n),dtype='<i2').reshape(-1,ch).mean(1)
 e=[]
 for t in np.arange(0,len(x)/fr,.02):
  sl=x[int(t*fr):int(min(t+.02,len(x)/fr)*fr)];e.append(float(np.sqrt(np.mean(sl**2)))if sl.size else 0)
 e=np.sqrt(np.array(e)/max(e));e[e<.07]=0;e=np.convolve(e,[.18,.64,.18],mode='same');e=np.round(e,3).tolist()
spec=json.loads((p/'paw-spec.json').read_text())
js="""// SRC • Porter's approved GLB is untouched. Fit soft pink pads to actual
// sampled sole triangles and weight them to the same 65-joint palette.
export const PORTER_PADS = __PADS__;
export const BARK_ENVELOPE = __ENV__;
const STEP=.02;
export function barkOpening(seconds){
 if(!Number.isFinite(seconds)||seconds<0||seconds>=(BARK_ENVELOPE.length-1)*STEP)return 0;
 const x=seconds/STEP,i=Math.floor(x),f=x-i,a=BARK_ENVELOPE[i],b=BARK_ENVELOPE[i+1];
 return a+(b-a)*f;
}
export function isPawPadSurface(point){
 return PORTER_PADS.some(p=>{
  const dx=point.x-p.at[0],dy=point.y-p.at[1],dz=point.z-p.at[2];
  // Keep the hairs away from the actual underside pads. All other coat stays untouched.
  return Math.abs(dy)<.026 && (dx*dx/(p.r[0]*p.r[0])+dz*dz/(p.r[1]*p.r[1]))<1.5;
 })
}
export function addPorterPawPads(T,coat){
 const pos=[],norm=[],idx=[],joints=[],weights=[],colors=[];
 const axis=new T.Vector3(0,0,1);
 for(const p of PORTER_PADS){
  const g=new T.SphereGeometry(1,12,8),q=new T.Quaternion().setFromUnitVectors(axis,new T.Vector3(...p.normal).normalize());
  g.scale(...p.r);g.applyQuaternion(q);g.translate(...p.at);
  const off=pos.length/3,a=g.attributes.position,b=g.attributes.normal,source=g.index.array;
  const c=new T.Color(p.name.endsWith('_0')?0xc27c84:0xd38c91);
  for(let i=0;i<a.count;i++){
   pos.push(a.getX(i),a.getY(i),a.getZ(i));norm.push(b.getX(i),b.getY(i),b.getZ(i));colors.push(c.r,c.g,c.b);
   joints.push(...p.j);weights.push(...p.w)
  }
  for(const i of source)idx.push(i+off);
  g.dispose()
 }
 const geo=new T.BufferGeometry();geo.setIndex(idx);
 for(const [key,data,n]of [['position',pos,3],['normal',norm,3],['color',colors,3],['skinWeight',weights,4]])geo.setAttribute(key,new T.Float32BufferAttribute(data,n));
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));
 const mat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.62,metalness:0});
 // Existing HDR compositor reserves alpha for depth-of-field radius.
 mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\\n gl_FragColor.a=-1.0;')};
 const layer=new T.SkinnedMesh(geo,mat);layer.name='Porter_20_paw_pads';layer.frustumCulled=false;layer.bind(coat.skeleton,coat.bindMatrix);coat.add(layer);
 return layer
}
"""
js=js.replace('__PADS__',json.dumps(spec,separators=(',',':'))).replace('__ENV__',json.dumps(e,separators=(',',':')))
(base/'assets/js/porter-details.js').write_text(js)
(p/'porter-details.js').write_text(js)
original=p/'index-original.html';s=original.read_text() if original.exists() else (base/'index.html').read_text();original.write_text(s)
def replace(old,new,n=1):
 global s
 assert s.count(old)>=n,old[:70]
 s=s.replace(old,new,n)
replace('<script type="module">const $=s=>document.querySelector(s);','<script type="module">import { addPorterPawPads, isPawPadSurface, barkOpening } from "./assets/js/porter-details.js";\nconst $=s=>document.querySelector(s);')
# actual WebAudio clock; reset immediately when stopping/muting or source ended
replace('function stopSounds(){\n soundEpoch++;','let barkVoice=null;\nfunction stopSounds(){\n barkVoice=null;soundEpoch++;')
replace('src.onended=()=>{tones.delete(voice);src.disconnect();g.disconnect()};\n src.start()','src.onended=()=>{if(barkVoice?.src===src)barkVoice=null;tones.delete(voice);src.disconnect();g.disconnect()};\n src.start();if(id===\'porter-bark\')barkVoice={src,start:ac.currentTime,rate:speed}')
# close/open on exact waveform, default mute still gives visible response if click feedback is enabled.
replace('const u={value:new T.Vector4()}, bones=new Map()','const u={value:new T.Vector4()}, jaw={value:0}, bones=new Map()')
replace('u.value.set(0,0,0,0)','u.value.set(0,0,0,0);jaw.value=0')
replace('u.value.set(1,Math.max(blink,act.blink),6*a+2.18+.64*sin(2*a-.55)+.31*sin(3*a),.84+.13*interest+.06*sin(2*a))','u.value.set(1,Math.max(blink,act.blink),6*a+2.18+.64*sin(2*a-.55)+.31*sin(3*a),.84+.13*interest+.06*sin(2*a));jaw.value=act.jaw||0')
replace('shader.uniforms.porterMotion=u;','shader.uniforms.porterMotion=u;shader.uniforms.porterJaw=jaw;')
replace("const shared='uniform vec4 porterMotion;\\nvarying vec3 porterRest; varying vec3 softCoat;\\n';","const shared='uniform vec4 porterMotion; uniform float porterJaw;\\nvarying vec3 porterRest; varying vec3 softCoat;\\n';")
replace('transformed.y+=ear*porterMotion.x*.0045*sin(position.x*17.+porterMotion.w*15.);','''transformed.y+=ear*porterMotion.x*.0045*sin(position.x*17.+porterMotion.w*15.);
    // Real lower muzzle and tongue vertices move with the existing head skin.
    // Leave nose, eyes, upper lip and cheek silhouette stationary.
    float mouthPart=smoothstep(.657,.682,position.y)*(1.-smoothstep(.716,.743,position.y))
      *smoothstep(.136,.178,position.z)*(1.-smoothstep(.041,.077,abs(position.x)));
    transformed.y-=porterJaw*.036*mouthPart;
    transformed.z+=porterJaw*.005*mouthPart;''')
replace('for(const mesh of sources){markTail(T,mesh.geometry);addGuardHairs(T,mesh)}','for(const mesh of sources){markTail(T,mesh.geometry);addGuardHairs(T,mesh);addPorterPawPads(T,mesh)}')
replace('if(y<.028|| (y>.674&&z>.072&&ax<.112&&y<.894))continue;','if(y<.028||isPawPadSurface(A)|| (y>.674&&z>.072&&ax<.112&&y<.894))continue;')
replace('const out={pitch:0,yaw:0,roll:0,nod:0,blink:0,left:0,right:0,wave:0,bend:0,front:0};','''const out={pitch:0,yaw:0,roll:0,nod:0,blink:0,left:0,right:0,wave:0,bend:0,front:0,jaw:0};
  // Follow the original recording, not a guessed animation delay.
  if(barkVoice&&ac)out.jaw=barkOpening((ac.currentTime-barkVoice.start)*barkVoice.rate);
  else if(!live&&answer>0)out.jaw=barkOpening(answer-.38);''')
replace(' return {pose,clear}\n}',' return {pose,clear,setJaw:value=>{jaw.value=value||0}}\n}')
replace('    mixer.update(dt);place()\n   }\n  }\n };','    mixer.update(dt);place()\n   }\n   idle.setJaw(journey.expressions.gesture().jaw)\n  }\n };')
replace("rotate(side+'ForeArm',(-22-3*follow-10*interest-3*spring)*(1-high)+12*high,0,","rotate(side+'ForeArm',(-22-3*follow-10*interest-3*spring)*(1-high)-33*high,0,")
replace("rotate(side+'Hand',4+2*follow,0,-s*4)","rotate(side+'Hand',4+2*follow-105*high,0,-s*4)")
(base/'index.html').write_text(s)
(p/'index-candidate.html').write_text(s)
print('Patched original',len(s),'bytes, pad',len(spec),'envelope',len(e))
