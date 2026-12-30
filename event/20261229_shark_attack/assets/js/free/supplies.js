import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {workshop,paints} from './workshop.js?v=sr23'
const {PI,cos,sin}=Math,tau=2*PI,flat=[PI/2,0,0]
const {ink,white,ivory,steel,chrome,gold,pale,red,shade,blue,teal,aqua,tangerine,plum,pink,grape,oak}=paints

export function supplyModel(root,material,id){
  const make=(name=id)=>workshop(root,material,name)
  const m=make(),{part,bar,gem,pin,box,can,wheel,plate,ring,tube,stamp,ball,star}=m
  const both=[-1,1],many=(n,f)=>{for(let j=0;j<n;j++)f(j,j*tau/n)}
  let move=()=>{},yaw=0,roll=0
  const drop=(x,y,z,r)=>{
    ball(x,y-.18*r,z,.57*r,.61*r,.29*r,gold,.47)
    can(x,y+.35*r,z,.008,.56*r,1.02*r,gold,.47)
    ball(x-.22*r,y-.04*r,z+.227*r,.092*r,.26*r,.062*r,pale,.29,.34,8)
  }
  if(id==='turbo'){
    // Broadside bolt, ventilated tail, turning intake and a hot core.
    yaw=-.828
    can(0,0,0,.551,.44,1.09,blue,.31,flat,0,35)
    wheel(0,0,.09,.52,.173,ivory,.32)
    wheel(0,0,-.53,.487,.13,gold,.91)
    can(0,0,-.719,.444,.323,.282,ink,.54,flat)
    wheel(0,0,-.882,.282,.061,teal,.2,.76)
    can(0,0,-1.06,.224,.02,.36,teal,.03,[-PI/2,0,0],.74)
    wheel(0,0,.49,.571,.235,chrome,.97)
    wheel(0,0,.61,.496,.062,ink,.48)
    ring(0,0,.641,.493,.024,teal,.04,null,.81)
    ring(0,0,.614,.548,.023,white,.91)
    many(8,(_,a)=>pin(.545*cos(a),.545*sin(a),.625,.025,ink,.81,0,6))
    for(let s of both){
      stamp([[-.064,.31],[-.211,-.029],[-.02,-.029],[-.099,-.319],[.237,.034],[.021,.034],[.105,.31]],
        s*.511,0,-.057,.048,gold,.76,.016,[0,s*PI*.5,0])
      for(let u of both){
        const r=.37,loc=[u*r,.96*s*r,-.4]
        const fin=new T.BoxGeometry(.61,.099,.404)
        fin.rotateZ(u*s*PI*.25);fin.rotateY(u*.49)
        part(fin,tangerine,...loc,.3)
      }
    }
    const rotor=make('intake')
    many(12,(_,a)=>{
      const g=new T.Shape()
      g.moveTo(.082,0);g.bezierCurveTo(.24,-.018,.32,-.117,.456,-.097)
      g.lineTo(.465,.016);g.bezierCurveTo(.335,-.032,.28,.113,.072,.061)
      const blade=new T.ExtrudeGeometry(g,{depth:.028,curveSegments:4,bevelThickness:.01,bevelSize:.009,bevelSegments:1})
      blade.rotateX(-.47);blade.rotateZ(a)
      rotor.part(blade,chrome,0,0,.663,.92)
    })
    rotor.can(0,0,.754,.025,.153,.254,teal,.78,flat)
    rotor.ring(0,0,.689,.147,.023,steel)
    const fan=rotor.mesh()
    move=t=>{fan.rotation.z=-t*10.88}
  }
  if(id==='fuel'){
    yaw=.35
    plate(0,-.075,0,1.04,1.01,.45,.127,red,.32)
    plate(0,-.539,0,1.074,.138,.494,.053,ink,.71)
    for(let s of both){
      bar([-.407,-.443,s*.215],[.4,.291,s*.215],.061,0xeb1914,.39)
      bar([.407,-.443,s*.215],[-.4,.291,s*.215],.061,0xeb1914,.39)
      plate(.411*s,.323,0,.173,.167,.532,.04,gold,.8)
      plate(.411*s,-.434,0,.173,.163,.532,.04,gold,.8)
      for(let y of [.316,-.43])for(let z of [-.291,.291])pin(.413*s,y,z,.032,pale)
      plate(s*.55,-.09,0,.183,.518,.032,.075,ink,.49,[0,PI/2,0])
      plate(s*.58,-.133,0,.116,.354,.023,.04,gold,.57,[0,PI/2,0])
      for(let j=0;j<4;j++)box(.598*s,.005-j*.083,0,.016,.014,.068,pale)
    }
    tube([[-.13,.391,0],[-.073,.61,0],[.031,.684,0],[.28,.686,0],[.38,.604,0],[.416,.39,0]],.076,red,.41,0,23)
    bar([-.287,.331,0],[-.418,.534,0],.156,gold,.86)
    bar([-.393,.481,0],[-.49,.636,0],.171,ink,.52)
    bar([-.49,.636,0],[-.503,.657,0],.159,gold,.85)
    many(17,(_,a)=>{
      const dx=.144*cos(a),dy=.089*cos(a),z=.169*sin(a)
      bar([-.401+dx,.495+dy,z],[-.488+dx,.631+dy,z],.012,steel,.75)
    })
    wheel(0,-.074,.26,.268,.146,ink,.42)
    ring(0,-.074,.339,.244,.025,gold)
    drop(0,-.1,.383,.196)
  }
  if(id==='shield'){
    yaw=-.26
    const rim=[[0,.639],[.55,.466],[.538,.054],[.426,-.301],[.21,-.521],[0,-.66],[-.21,-.521],[-.426,-.301],[-.538,.054],[-.55,.466]]
    for(let [j,r] of [1,.926,.828].entries())
      stamp(rim.map(([x,y])=>[x*r,y*r]),0,0,.093*j,j?.07:.178,[chrome,gold,teal][j],j===2?.38:.9,.019)
    for(let s of both){
      tube([[0,-.34,.293],[.21*s,-.232,.293],[.295*s,-.094,.293]],.038,white,.6,0,10)
      stamp([[.225*s,-.132],[.311*s,.014],[.39*s,-.158]],0,0,.291,.046,gold)
      for(let [x,y] of [[.463,.405],[.269,-.343]]){
        pin(s*x,y,.203,.073,gold,.83);pin(s*x,y,.257,.031,pale,.25,.29)
      }
      tube([[.25*s,.287,-.079],[.252*s,.148,-.312],[.248*s,-.15,-.283],[.25*s,-.301,-.05]],.062,ink,.21)
    }
    bar([0,.218,.29],[0,-.354,.29],.042,white,.7)
    bar([-.21,.117,.29],[.21,.117,.29],.034,gold,.78)
    ring(0,.303,.293,.089,.026,gold)
    for(let s of both)pin(.21*s,.117,.29,.044,white)
  }
  if(id==='magnet'){
    roll=-.23
    ring(0,-.062,0,.418,.192,red,.41,[0,0,PI],0,PI,31)
    for(let s of both){
      const x=s*.418
      can(x,.172,0,.19,.19,.474,red,.41)
      can(x,.206,0,.193,.193,.109,white,.47)
      can(x,.398,0,.204,.2,.106,ink,.59)
      can(x,.541,0,.189,.198,.179,chrome,.97)
      ring(x,.614,0,.167,.021,white,.62,flat)
      many(7,(_,a)=>pin(x+.197*cos(a),.39,.198*sin(a),.028,gold))
    }
    star(0,-.46,.208,.142,pale,.63,4)
    const field=make('field')
    field.tube([[-.426,.621,0],[-.31,.743,.01],[-.111,.598,.025],[-.052,.72,.03],[.164,.55,.02],[.37,.673,.02],[.42,.61,0]],.023,teal,.1,.95,20)
    const pulse=field.mesh()
    move=t=>{pulse.visible=sin(t*12)+cos(29*t)>.04;pulse.scale.y=1+.027*sin(42*t)}
  }
  if(id==='clock'){
    yaw=-.33
    const hour=[new T.Vector2(.082,-.02),new T.Vector2(.096,.052),new T.Vector2(.24,.19),
      new T.Vector2(.286,.31),new T.Vector2(.287,.478)]
    many(2,j=>{
      const s=j?1:-1
      const g=new T.LatheGeometry(hour,24)
      g.scale(1,s,1)
      const glass=new T.Mesh(g,new T.MeshPhongMaterial({
        color:0xbbf6ff,transparent:true,opacity:.28,depthWrite:false,shininess:96,side:T.DoubleSide
      }))
      glass.name='glass';root.add(glass)
      can(0,s*.555,0,.458,.458,.17,plum,.61)
      for(let u of both)ring(0,s*.555+.072*u,0,.436,.035,gold,.92,flat)
      many(6,(_,a)=>gem(.459*cos(a),s*.555,.459*sin(a),.072,0xe641ff))
    })
    for(let s of both){
      for(const z of [-.18,.18]){
        const x=.374*s
        can(x,0,z,.037,.037,.97,oak,.53)
        const pts=Array.from({length:41},(_,j)=>[x+.029*sin(.91*j),.44-.022*j,z+.029*cos(.91*j)])
        tube(pts,.036,gold,.76,0,72)
        for(let u of both)pin(x,.423*u,z,.078,gold,.84)
      }
    }
    gem(0,.68,0,.138,0xbf19ff)
    can(0,.262,0,.235,.017,.312,gold,.24,null,.41)
    can(0,-.363,0,.016,.248,.216,gold,.37,null,.27)
    tube([[0,-.282,0],[0,.19,0]],.014,gold,.31,.44)
    const sand=make('falling-sand')
    many(12,(j,a)=>sand.pin(.044*cos(a),.137-j*.028,.027*sin(a),.019,pale,.43,.51,5))
    const grains=sand.mesh()
    move=t=>{grains.position.y=-(t*1.52%.05)}
  }
  if(id==='treasure'){
    yaw=-.41
    plate(0,-.163,0,1.13,.604,.73,.071,oak,.39)
    for(let s of both){
      for(let j=0;j<4;j++)box(0,-.387+.13*j,.378*s,1.13,.118,.04,j%2?0x98451a:0x77360d)
      plate(0,s*.27-.165,0,1.19,.084,.809,.071,gold,.89)
      for(let x of [-.493,.493]){
        box(x,-.181,s*.413,.09,.597,.056,gold,.92)
        for(let y of [-.416,.082])pin(x,y,.437*s,.048,pale,.71)
      }
      ring(.624*s,-.16,0,.131,.032,gold,.92,[0,PI/2,0])
      bar([.48*s,-.046,0],[.64*s,-.046,0],.063,gold,.74)
    }
    star(0,-.147,.482,.218,gold,.91)
    wheel(0,-.128,.53,.048,.024,ink)
    box(0,-.165,.539,.042,.084,.019,ink)
    many(18,(j,a)=>{
      const x=.423*cos(a),z=.24*sin(a)
      can(x,.139+.015*(j%4),z,.134,.133,.034,j%3?gold:pale,.87,[.24*sin(a),0,.14*cos(a)],0,14)
    })
    gem(-.246,.243,.077,.146,teal);gem(.264,.213,.168,.126,pink);gem(.077,.238,-.08,.135,pale)
    const top=make('lid')
    const lidSkin=new T.CylinderGeometry(.395,.395,1.129,20,1,false,0,PI)
    lidSkin.rotateZ(PI/2)
    top.part(lidSkin,oak,0,.003,.393,.24)
    for(let x of [-.493,.493]){
      top.ring(x,0,.393,.396,.054,gold,.95,[0,PI/2,0],0,PI)
      for(let j=0;j<5;j++){
        const a=j*PI/4
        top.pin(x,.45*sin(a),.393+.45*cos(a),.028,pale)
      }
    }
    top.box(0,0,.788,1.207,.065,.069,gold,.92)
    const lid=top.mesh()
    lid.position.set(0,.12,-.397)
    move=t=>{lid.rotation.x=-.21-.255*(1+.88*sin(t*3.51))}
  }
  if(id==='bait'){
    yaw=.18;roll=.09
    const path=[[-.611,.031],[-.56,.166],[-.47,.25],[-.343,.319],[-.187,.339],[0,.3],[.186,.213],[.321,.126],[.45,.066]]
    const g=new T.LatheGeometry(path.map(([x,r])=>new T.Vector2(r,x)),22)
    const pos=g.attributes.position
    g.rotateZ(-PI/2)
    const p=pos.array.slice()
    // Longitudinal stripes along the upper back and a pearly belly.
    for(let j=0;j<8;j++){
      const a=new T.BufferGeometry(),v=[],ind=[]
      for(let k=0;k<=22;k++){
        for(let l=0;l<2;l++){
          const t=(k*9+j+l)*3
          v.push(p[t],p[t+1],p[t+2]*.79)
        }
        if(k)ind.push(k*2-2,k*2-1,k*2+1,k*2-2,k*2+1,k*2)
      }
      a.setAttribute('position',new T.Float32BufferAttribute(v,3));a.setIndex(ind);a.computeVertexNormals()
      part(a,j%2?teal:blue,0,0,0,.6)
    }
    g.dispose()
    ball(-.19,-.085,0,.402,.265,.258,ivory,.52,0,24)
    for(let s of both){
      pin(-.363,.089,s*.209,.129,white,.3)
      pin(-.397,.094,s*.286,.09,ink,.46)
      pin(-.432,.129,s*.364,.027,white,.31,.7,6)
      stamp([[-.044,0],[.123,-.109],[.065,.02],[.015,.042]],-.106,-.071,s*.257,.056,aqua,.52,.011)
    }
    for(let s of both){
      tube([[-.575,-.079,.086*s],[-.505,-.16,.151*s],[-.398,-.154,.215*s]],.016,shade,.3,0,8)
      tube([[-.574,-.079,.092*s],[-.526,-.113,.169*s],[-.398,-.154,.223*s]],.027,ink,.25,0,9)
      for(let j=0;j<4;j++)pin(-.14+j*.077,.14,.22*s,.019,white,.64,.48,5)
    }
    ring(-.68,-.017,0,.081,.023,chrome)
    ring(-.064,-.37,0,.063,.023,chrome)
    const rudder=make('lure-tail')
    for(let s of both)rudder.stamp([[0,0],[.265,.228*s],[.312,.183*s],[.228,0],[.294,-.021*s]],0,0,0,.071,gold,.52,.016)
    const tail=rudder.mesh();tail.position.x=.424
    move=t=>{tail.rotation.y=.54*sin(t*9.81)}
  }
  if(id==='reverse'){
    yaw=.19;roll=.09
    wheel(0,0,0,.638,.39,plum,.39)
    wheel(0,0,.2,.519,.076,grape,.33)
    ring(0,0,.227,.551,.079,grape,.47)
    many(8,(_,a)=>{
      ring(0,0,.229,.552,.0785,gold,.39,[0,0,a+.037],.14,.369,8)
      pin(.461*cos(a+.39),.461*sin(a+.39),.247,.03,chrome)
      pin(.442*cos(a+.39),.442*sin(a+.39),-.211,.031,steel)
    })
    const badge=make('polarity')
    for(let s of both){
      const c=s===1?pink:gold
      const path=[[-.414,.051],[-.36,.137],[-.224,.218],[-.06,.257],[.137,.257],[.137,.379],[.39,.196],[.147,.03],[.147,.143],[0,.148],[-.201,.144]]
      badge.stamp(path.map(([x,y])=>[s*x,s*y]),0,0,.319,.073,c,.21,.018,null,.17)
      bar([.179*s,.493,0],[.224*s,.652,0],.122,steel,.88)
      bar([.224*s,.655,0],[.233*s,.722,0],.096,c,.18,.095,.52)
      plate(.611*s,0,0,.118,.287,.412,.052,grape,.49)
      for(let j of both)box(.652*s,.066*j,.221,.116,.051,.026,ink)
    }
    const arrows=badge.mesh()
    move=t=>{arrows.position.x=.038*sin(t*9.8);arrows.rotation.z=.081*cos(t*10)}
  }
  m.mesh()
  return (t,u)=>{
    root.rotation.set(-.095+.057*cos(t*3),yaw+.34*sin(t*2.86+u),roll+.062*sin(4*t))
    move(t,u)
  }
}
