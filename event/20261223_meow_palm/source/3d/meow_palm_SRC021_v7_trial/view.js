import * as T from './vendor/three-gltf.min.js';
export function preview(rig,locale,audio){
  const $=id=>document.getElementById(id), panel=$('v7'),canvas=$('model7');
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
  const scene=new T.Scene(),lens=new T.PerspectiveCamera(31,1,.025,9);
  scene.add(rig.root,new T.HemisphereLight(0xfffaff,0xc8d7ff,1.46));
  function light(col,x,y,z,intensity){const l=new T.DirectionalLight(col,intensity);l.position.set(x,y,z);scene.add(l);}
  light(0xffebd1,-3,4,4,2.05);light(0x8acfff,2,2,-2,3.3);light(0xffab5c,-2,1,-2,2);
  const rings=[0,1,2].map(i=>{
    const o=new T.Mesh(new T.TorusGeometry(1,.024+i*.008,8,64),new T.MeshBasicMaterial({color:[0xfffcda,0xffaf21,0xff6725][i],transparent:true}));
    scene.add(o);return o;
  });
  let angle=0,zoom=0,open=true,cut=false,last=performance.now(),manual=false;
  const labels={zh:['蓄力','左掌','右掌','喊招','近景','試玩','左趾','右趾','全身'],en:['Charge','Left','Right','Voice','Zoom','Play','Toes L','Toes R','Full'],ko:['충전','왼손','오른손','음성','확대','시작','왼발가락','오른발가락','전체'],th:['ชาร์จ','ซ้าย','ขวา','เสียง','ขยาย','เล่น','นิ้วซ้าย','นิ้วขวา','เต็มตัว']};
  const words=labels[locale]||labels.en,buttons=[...panel.querySelectorAll('button')];
  function show(){
    panel.hidden=!open&&!cut;panel.classList.toggle('cut',cut);
    buttons.forEach((b,i)=>b.textContent=words[i===4&&zoom?8:i]);
  }
  function draw(dt,speechTime){
    rig.update(dt,speechTime);
    const {time,pulse,name}=rig.pose;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const px=Math.min(2,devicePixelRatio);
    if(canvas.width!==Math.round(w*px)||canvas.height!==Math.round(h*px))renderer.setSize(Math.round(w*px),Math.round(h*px),false);
    lens.aspect=w/h;lens.updateProjectionMatrix();
    const d=cut?1.48:zoom?1.15:Math.max(2.1,1.54/lens.aspect);
    const y=cut||zoom?.756:.51;
    const hand=zoom&&/^(Palm|Paw_Test)/.test(name)?rig.palm(name.slice(-1)).p:null;
    const look=hand||new T.Vector3(0,y,0);
    lens.position.set(look.x+Math.sin(angle)*d,look.y+.055,look.z+Math.cos(angle)*d);lens.lookAt(look);
    rings.forEach((o,i)=>{
      const t=pulse?(time-pulse.at)*3.8-i*.11:-1;
      o.visible=t>=0&&t<1;
      if(!o.visible)return;
      o.position.copy(pulse.p).addScaledVector(pulse.d,.036+t*.32);
      o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),pulse.d);
      o.scale.setScalar(.086+t*.23);o.material.opacity=1-t;
    });
    $('pose7').textContent='MP-01    /    V7     •     '+name.replaceAll('_',' ').toUpperCase();
    renderer.render(scene,lens);
  }
  function close(){open=false;cut=false;rig.silence();rig.play('Idle');show();}
  function reveal(){open=true;cut=false;angle=zoom=0;show();draw(0);}
  buttons.forEach((b,i)=>b.onclick=()=>{
    if(i===5)return close();
    if(i===4){zoom=1-zoom;show();return;}
    if(i===3){rig.voice.paused?rig.say():rig.silence();return;}
    rig.play(['Charge','Palm_L','Palm_R',null,null,null,'Paw_Test_L','Paw_Test_R'][i]);
    if(i===1||i===2){audio.unlock();audio.play('wave',{delay:17/30});}
  });
  let start;
  canvas.onpointerdown=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId);};
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle-=(e.clientX-start)*.012;start=e.clientX;}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)rig.silence()});
  function frame(now){
    const dt=Math.min(.1,(now-last)/1000);last=now;
    if(open&&!manual&&!document.hidden)draw(dt);
    requestAnimationFrame(frame);
  }
  show();requestAnimationFrame(frame);
  return {draw,reveal,close,manual(v){manual=v;},setView(a,z){angle=a;zoom=z;show();},
    wave(){angle=0;cut=true;rig.wave();show();draw(0);},
    step(dt){if(cut){draw(dt);if(rig.pose.name==='Idle'){cut=false;show();}}}};
}
