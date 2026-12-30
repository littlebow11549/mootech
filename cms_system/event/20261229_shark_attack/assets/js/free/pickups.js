import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {PI,tau,sin,cos,clamp,smooth} from './sea.js?v=sr16'

// Collectibles and encounters sit in the same world as the hull. A single
// pooled group is visible at a time. The simulation decides all contacts.
export function makePickups(scene){
  const entries=new Map(),materials=new Map()
  const red=0xff3852,gold=0xffb314,yellow=0xffef75,white=0xedffff,blue=0x1261e6,navy=0x082468
  const pink=0xf338bc,teal=0x1ee8d5,purple=0x7b38f2,orange=0xff6300
  const group=()=>new T.Group()
  const add=(parent,geo,color,x,y,z,glow=false)=>{
    const k=color+(glow?'hot':'lit')
    if(!materials.has(k))materials.set(k,glow?new T.MeshBasicMaterial({color}):
      new T.MeshStandardMaterial({color,roughness:.29,metalness:.14}))
    const m=new T.Mesh(geo,materials.get(k));m.position.set(x,y,z);parent.add(m);return m
  }
  const ball=(p,c,x,y,z,a,b,d)=>{const mesh=add(p,new T.SphereGeometry(1,18,12),c,x,y,z);mesh.scale.set(a,b,d);return mesh}
  const box=(p,c,x,y,z,a,b,d)=>add(p,new T.BoxGeometry(a,b,d),c,x,y,z)
  const ring=(p,c,r,l,z=0,glow=false)=>add(p,new T.TorusGeometry(r,l,9,36),c,0,0,z,glow)
  const disk=(p,c,r,h,z)=>add(p,new T.CylinderGeometry(r,r,h,32).rotateX(PI/2),c,0,0,z)
  function badge(p,c,outline,x=0,y=0,z=.18){
    const path=new T.Shape()
    for(let i=0;i<outline.length;i+=2)path[i?'lineTo':'moveTo'](outline[i],outline[i+1])
    path.closePath()
    return add(p,new T.ExtrudeGeometry(path,{depth:.075,bevelSize:.022,bevelThickness:.024,bevelSegments:2}),c,x,y,z)
  }
  function icon(p,id){
    switch(id){
      case 'turbo':
        badge(p,yellow,[-.07,.49,-.34,-.07,-.08,-.07,-.19,-.49,.36,.115,.083,.115,.19,.49]);break
      case 'fuel':
        box(p,red,0,-.05,.18,.61,.66,.28);box(p,navy,-.18,.35,.17,.22,.135,.15)
        box(p,gold,.18,.31,.22,.22,.17,.14)
        box(p,white,0,-.06,.34,.44,.11,.04);box(p,white,0,-.06,.34,.11,.43,.04);break
      case 'shield':
        badge(p,teal,[0,.45,.39,.31,.31,-.15,0,-.46,-.31,-.15,-.39,.31])
        badge(p,white,[-.18,-.01,-.07,-.15,.2,.16,.15,.22,-.07,.01,-.14,.08],0,0,.29);break
      case 'magnet':
        add(p,new T.TorusGeometry(.29,.112,10,20,PI).rotateZ(PI),red,0,0,.25)
        for(const s of [-1,1]){
          box(p,red,s*.29,.134,.25,.218,.32,.23)
          box(p,white,s*.29,.36,.25,.218,.14,.23)
        }break
      case 'clock':
        disk(p,white,.385,.13,.224);ring(p,gold,.388,.048,.28)
        box(p,navy,0,.12,.334,.055,.3,.05);box(p,navy,.086,0,.335,.216,.061,.053);break
      case 'treasure':
        box(p,orange,0,-.076,.23,.79,.52,.34)
        add(p,new T.CylinderGeometry(.206,.206,.79,16).rotateZ(PI/2),gold,0,.16,.23)
        for(const s of [-1,1])box(p,yellow,s*.255,-.02,.413,.083,.57,.043)
        box(p,navy,0,.02,.421,.83,.078,.046);box(p,yellow,0,.01,.453,.176,.21,.073);break
      case 'bait':
        ball(p,orange,.071,.015,.25,.31,.24,.14)
        badge(p,red,[-.49,-.19,-.14,0,-.49,.19]);ball(p,navy,.21,.085,.391,.059,.06,.036);break
      case 'reverse':
        for(const d of [-1,1]){
          const arrow=badge(p,d<0?white:yellow,[-.37,.12,.15,.12,.15,.03,.39,.2,.15,.39,.15,.29,-.37,.29])
          if(d<0)arrow.rotation.z=PI
        }break
    }
  }
  function build(e){
    const id=e.kind,node=group()
    node.name=id
    const pieces=[]
    if(!e.isEvent){
      disk(node,e.bad?0x5e1251:navy,.59,.22,0)
      ring(node,e.bad?pink:gold,.588,.061,.088)
      ring(node,white,.543,.012,.14,true)
      ring(node,e.bad?pink:teal,.712,.022,0,true)
      icon(node,id)
    }else if(id==='maelstrom'){
      for(let i=0;i<6;i++){
        const wave=add(node,new T.TorusGeometry(.24+i*.19,.08,7,30,PI*1.7).rotateX(PI/2),i%2?purple:teal,0,i*.05,0)
        wave.rotation.y=i*1.14
      }
    }else if(id==='wreck'){
      for(let j=0;j<3;j++){
        const log=add(node,new T.CylinderGeometry(.23,.22,2.16,9).rotateZ(PI/2),0x934627,0,.06,j*.41-.4)
        log.rotation.y=.13*j
        for(const sign of [-1,1])add(node,new T.CylinderGeometry(.191,.191,.027,9).rotateZ(PI/2),0xffc16d,sign*1.085,.065,j*.41-.4)
      }
      for(const s of [-1,1])box(node,red,.69*s,.222,0,.136,.185,1.37)
    }else if(id==='jet'){
      box(node,blue,0,.17,0,1.8,.25,2.38).rotation.x=.31
      for(const s of [-1,1]){
        box(node,gold,s*.84,.33,0,.12,.16,2.31).rotation.x=.31
        box(node,white,.24*s,.44,-.25,.68,.12,.138).rotation.y=-s*.63
      }
    }else if(id==='meteor'){
      for(let i=0;i<5;i++){
        const star=group(),outline=[]
        for(let j=0;j<10;j++){
          const r=j%2?.16:.35;outline.push(r*sin(PI*j/5),r*cos(PI*j/5))
        }
        badge(star,gold,outline);node.add(star);pieces.push(star)
      }
    }else{
      const whale=id==='pod'
      for(let i=0;i<(whale?1:7);i++){
        const fish=group()
        ball(fish,whale?0x284888:i%2?gold:teal,0,0,0,.54,.29,.27)
        ball(fish,white,.12,-.115,.11,.37,.18,.176)
        ball(fish,navy,.29,.1,.23,.055,.055,.05)
        badge(fish,whale?blue:orange,[-.79,-.24,-.32,0,-.79,.24],0,0,-.06)
        if(whale){fish.scale.setScalar(1.54);badge(fish,blue,[-.32,.14,-.19,.52,.18,.21],0,0,-.05)}
        else fish.scale.setScalar(.57)
        pieces.push(fish);node.add(fish)
      }
    }
    node.visible=false;scene.add(node)
    return {node,pieces}
  }

  const shield=add(scene,new T.SphereGeometry(1,22,14),teal,0,0,0)
  shield.material=new T.MeshBasicMaterial({color:0x61ffff,transparent:true,opacity:.17,depthWrite:false,wireframe:true})
  shield.scale.set(1.64,1.63,2.69)
  const spark=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:yellow}),21)
  const tmp=new T.Object3D();spark.frustumCulled=false;scene.add(spark)
  let current
  return (g,time,boat,wide)=>{
    shield.position.copy(boat.position);shield.rotation.copy(boat.rotation);shield.visible=!!g.shield&&!g.ended
    if(current)current.visible=false
    const last=g.lastPickup,age=last?g.time-last.at:Infinity
    spark.visible=!!(last&&(last.contact||last.cleared)&&!last.bad&&age<.57&&!g.ended)
    if(spark.visible){
      for(let i=0;i<spark.count;i++){
        const a=i*2.4,t=age/.57,r=(.3+1.7*t)*(.7+.1*(i%5))
        tmp.position.set(boat.position.x+r*cos(a),.44+4*t*(1-t)*(1.14+(i%6)*.41),boat.position.z+1.2+r*sin(a))
        tmp.rotation.set(t*a,2*t,a);tmp.scale.setScalar(.14*(1-t))
        tmp.updateMatrix();spark.setMatrixAt(i,tmp.matrix)
      }
      spark.instanceMatrix.needsUpdate=true
    }
    const e=g.supply
    if(!e)return
    if(!entries.has(e.kind))entries.set(e.kind,build(e))
    const {node,pieces}=entries.get(e.kind),id=e.kind
    const u=clamp((g.time-e.from)/(e.at-e.from))
    const magnet=g.magnet&&!e.isEvent&&!e.bad?smooth(.52,1,u):0
    const lane=wide?1.86:1.225
    const x=e.side*lane*(1-magnet)+boat.position.x*magnet
    const z=wide?8.96-3.12*u:7.16-1.68*u
    const s=smooth(0,.13,u)*(1-smooth(.92,1,u))*(wide?1.05:.81)
    node.visible=true;current=node
    node.position.set(x,e.isEvent?.16:1.13+.13*sin(6*time),z)
    node.rotation.set(-.17,.33*sin(time*3.6),.094*sin(time*5))
    node.scale.setScalar(s)
    if(!e.isEvent)return
    if(id==='maelstrom')node.rotation.set(.09,time*3.46,0)
    if(id==='wreck'||id==='jet')node.rotation.set(0,.085*sin(time*3),.089*sin(time*5))
    pieces.forEach((piece,i)=>{
      const a=(u+i*.12)%1
      if(id==='meteor'){
        piece.position.set(.89*cos(i*1.67),.17+3.46*(1-a),.34*sin(i*3));piece.rotation.z=time*2+i
      }else{
        const t=id==='pod'?u:a
        piece.position.set(e.side*(.84-1.68*t),.29+sin(t*PI)*(1.28+.64*(i%3)),.24*i-.73)
        piece.rotation.set(0,e.side>0?PI:0,.86*cos(PI*t))
      }
    })
  }
}
