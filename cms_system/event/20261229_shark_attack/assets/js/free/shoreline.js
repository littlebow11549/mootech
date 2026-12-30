import {route,lapLength} from './course.mjs?v=sr36'
// Continuous paired shores. Heights/colours are sampled in route metres, so
// consecutive pieces have the same cross-section at their common boundary.
// Markers name the vegetation and the architectural use of each landing.
import {smooth,mix,tau} from './sea.js?v=sr36'

const {sin,cos,floor,abs,max,min,pow,PI}=Math
// channel half-width, lateral relief, crest altitude, cliff, top, foliage, port
const shores=[
  [49,10,21,0xb57944,0x70ac28,'palm','riviera'],
  [46,11,14,0x865947,0x4f9b32,'coral','thatch'],
  [52,11,33,0x472b3c,0x355422,'lava','station'],
  [49, 8,26,0x263348,0x536548,'wind','coastguard'],
  [47,10,30,0x3c386a,0x154c52,'spires','study'],
  [48,12,36,0x2985bc,0xc9f3ff,'ice','outpost'],
  [61,11,26,0x376994,0xbceaff,'berg','observatory'],
  [44, 9,44,0x374d68,0x94b8c2,'snow','nordic'],
  [43,10,53,0x394b50,0x377752,'forest','ravine'],
  [45, 9,19,0x65514d,0x657236,'maple','shrine'],
  [43, 9,24,0x675655,0x729943,'petal','pagoda'],
  [42, 8,16,0x543745,0x151f40,'plum','lantern'],
  [46, 8,38,0x435c5e,0x28674b,'karst','fishing'],
  [45,10,45,0x37534f,0x438458,'jade','dragon'],
  [45, 8,13,0x95735c,0x6faa30,'tulip','polder'],
  [47,11,23,0xc69b76,0xe8ddc2,'cypress','cyclades'],
  [53,10,17,0xc77e39,0xffcc76,'oasis','pharaoh'],
  [44, 9,37,0xb04425,0xe98649,'mesa','mine'],
  [46, 9,39,0x9c3f35,0xd97443,'cactus','depot'],
  [45, 8,29,0x988373,0x7b9838,'olive','aqueduct'],
  [45,10,34,0x455442,0x468038,'jungle','temple'],
  [51,10,30,0x544d53,0x417433,'palms','citadel'],
  [47, 9,31,0x5a4a42,0x506334,'bones','fort'],
  [44, 8,20,0x544345,0x573d36,'chimney','works'],
  [51,10,12,0x465461,0x525566,'dock','wharf'],
  [53,10,14,0x21274d,0x172551,'neon','metro'],
  [48, 9,14,0x645061,0x64384d,'fair','arcade'],
  [49,11,31,0x74544d,0x455c3a,'fir','lodge'],
  [46,11,38,0x333354,0x527341,'geode','grotto'],
  [48, 9,19,0xb67242,0x4e9739,'bunting','regatta']
]
export const profiles=route.map(port=>shores[port.preset])
const tint=(a,b,t)=>[16,8,0].reduce((c,n)=>c<<8|Math.round(mix(a>>n&255,b>>n&255,t)),0)
const rockProfile=[
  // ridge depth, height, rock exposure
  [-3,-.19,.33],[-1,.06,.63],[1,.14,.89],[5,.21,1.1],[7,.24,.76],[7.8,.43,.82],
  [10,.58,1],[14,.62,.78],[13.4,.69,.95],[16,.87,1],[20,.95,1.04],
  [24,1,1.12],[42,.87,.71],[61,1.35,.97],[92,1.68,.9],[131,.74,.74],[153,-.35,.63]
]
const rows=32
// One cell is 125 m. Curvature is applied to all vertices at bake time.
export function buildReach(index,part,b){
  const {surface,times,sides,rng,range,shade,pick,stone,ice,snow,sand,basalt,leaf,foam}=b
  const record=profiles[index],next=profiles[(index+1)%profiles.length]
  const [, , ,cliff,cap,flora,port]=record
  const polar=index>=5&&index<=7,dry=index>=16&&index<=18
  const city=index>=23&&index<=26
  const shelf=(polar&&index!==7)?ice:(dry||index===15||index===0)?sand:(index===2||index===28)?basalt:stone
  // The channel divides around the principal harbour, opens for passing
  // vessels, and contracts around the embankments between two coves.
  function sample(u,sign){
    const local=125*(part+u),d=local+750*index,t=smooth(565,750,local)
    const v=i=>mix(record[i],next[i],t)
    const a=d/lapLength*tau,phase=1.85*sign
    const inlet=sin(a*74+phase)+.46*cos(a*137+phase*2)+.17*sin(a*356)
    const shelter=1-smooth(80,175,abs(local-188))
    const peak=.52+.27*cos(99*a+phase)+.13*sin(a*213)+.19*cos(45*a)+.075*sin(a*586+phase)
    const height=v(2)*(.36+max(.06,peak))*(1-.44*shelter)*mix(city?.43:1,index>=22&&index<26?.43:1,t)
    const edge=v(0)+v(1)*inlet+7*shelter+71*(1-smooth(94,291,min(d,lapLength-d)))
    return {edge,height,a,t,cliff:tint(cliff,next[3],t),cap:tint(cap,next[4],t)}
  }
  for(const side of sides){
    const column=Array.from({length:rows+1},(_,i)=>sample(i/rows,side))
    const zAt=u=>125.64*(u-.5)
    surface(rows,rockProfile.length-1,(u,v,j,i)=>{
      const {edge,height,a,t,cliff,cap}=column[i]
      const [dx,dy,lum]=rockProfile[j],L=side*2.74
      const split=.56*sin(579*a+L+j*.21)+.31*sin(1427*a+L*1.28+j*.74)
      const crease=sin(1297*a+L*.5+j*.48)
      const x=edge+dx+(split*2.2+1.16*crease)*min(1,j*.4)
      let y=dy*height+min(1,j*.5)*(.83*split+.42*crease)
      if(j===0)y=-3.6
      if(dy>.46)y+=mix(index===17||index===18?1:0,index===16||index===17?1:0,t)*1.28*sin(y*.34)
      const density=(.52+.28*sin(321*a+L)+.24*crease)
      const coverage=j>=10?1:j===9?.24+.72*density:j===6||j===3?.13+.44*density:0
      const c=tint(cliff,cap,min(1,coverage))
      const layer=coverage>.52?(polar?snow:dry?sand:city?stone:leaf):shelf
      return [[side*x,y,zAt(u)],c,layer,lum*(.92+.136*split+.093*crease)]
    })
    // Wavelets follow the same waterline as the rock, including the bends.
    surface(rows,3,(u,v,j,i)=>{
      const {edge,a}=column[i]
      return [[side*(edge-6.4+8.45*v+1.12*cos(a*1336)),.035+.51*v+.11*sin(528*a),zAt(u)],
        0xefFFFF,foam,.57+.43*v]
    })
    times(15,j=>{
      const u=(j+.44+rng()*.12)/15,{edge,height}=sample(u,side),r=range(1.5,5.2)
      const h=range(.19,.73)*min(13,height)
      const x=side*(edge+range(-1.87,3.8)),z=zAt(u)
      b.crag(x,-1.4,z,r,1.38+h,r*range(.79,1.63),[shade(cliff,range(.73,1.32))],shelf,range(.29,.81),-side*r*.29,6)
      if(polar&&j%2===0)b.crag(x,h-.6,z,r*.87,1.1,r*.86,[0xe1f6ff],snow,.63,-side*r*.26,6)
    })
    populate(route[index].preset,part,side,flora,port,b,u=>sample(u,side))
  }
}

// Shore-scale growth uses full silhouettes and small, shared blade clusters.
// The nearer feature buildings are modelled separately in their own districts.
function populate(index,part,side,flora,port,b,sample){
  const {box,dome,line,pipe,surface,range,pick,rng,shade,times,sides,stone,leaf,metal,wood,
    boards,slate,cloth,plaster,ice,snow,glass,iron,sand,lit,foam,white,navy,red,gold,oak,
    lamp,milk}=b
  const greens=[0x347a32,0x246132,0x527f25,0x91b938,0x59a326]
  const firs=[0x0c4943,0x16473b,0x0a3833,0x184c37,0x387244]
  const flowers=[0xffc3df,0xff72b1,0xffeff4,0xeb4b9e]
  const fall=[0xc22f19,0xef7616,0xad3018,0xffbd37]
  const facades=[0xf0ad40,0xe8784b,0x038993,0x167ac5,0xffdc84,0xecd8a4]
  const seed=u=>sample(u)
  const ridge=(u,near=.76)=>{
    const {edge,height}=seed(u)
    return [side*(edge+(near>.9?23:12)),height*near,125*(u-.5)]
  }
  const hip=(x,y,z,w,h,c,k)=>{
    surface(4,2,(u,v,j)=>{
      let r=j===0?.73:j===1?1:.021,a=PI*(.25+u*2)
      return [[x+cos(a)*w*r,y+h*([.04,0,1][j]),z+sin(a)*w*r],c,k,.74+.43*v]
    })
  }
  const bloom=(x,y,z,w,h,d,c,l=0)=>{
    const s=range(0,9)
    surface(6,4,(u,v)=>{
      const a=tau*u,fr=pow(sin(PI*v),.58)*(1+.13*sin(s+a*2+v*7))
      return [[x+w*fr*cos(a),y+h*(v*2-1+.09*sin(a*3+s)),z+d*fr*sin(a)],
        c,l||leaf,.46+.72*v+.09*cos(a)]
    })
  }
  function pine(x,y,z,h,iced=false){
    const c=pick(firs)
    line([x,y-.24*h,z],[x,y+.73*h,z],.03*h,0x54322a,wood,.008*h,4)
    for(let j=0;j<4;j++){
      const r=(.221-.044*j)*h
      surface(8,3,(u,v,k,i)=>{
        const a=u*tau+j,w=r*(i%2?.83:1)*[.07,1,.73,0][k]
        return [[x+w*cos(a),y+h*(.125+j*.191+[.04,i%2?.07:0,.111,.385][k]),z+w*sin(a)],
          iced&&k>=2?0xe3f1ff:c,iced&&k>1?snow:leaf,.65+.46*v]
      })
    }
  }
  function palm(x,y,z,h){
    const lean=range(-.36,.29),c=pick(greens)
    const trunk=t=>[x+h*(lean*t+.11*sin(PI*t)),y+h*t,z+.069*h*cos(PI*t)]
    for(let j=-1;j<4;j++)line(trunk(j/4),trunk((j+1)/4),h*(.042-.006*j),j%2?0xb97440:0x87512b,wood,.028*h,5)
    const [X,Y,Z]=trunk(1)
    times(10,j=>{
      const a=j*2.399+z,L=range(.36,.6)*h,col=shade(c,range(.74,1.51))
      surface(2,6,(u,v,i)=>{
        const w=L*.32*(u-.5)*sin(v*PI)*(i%2?.77:1.21),r=L*v
        return [[X+cos(a)*r-sin(a)*w,Y+(.72-.066*j)*r-.58*v*r-.61*abs(w),Z+sin(a)*r+cos(a)*w],col,[4,v,a,h],.84+.2*v-.43*abs(u-.5)]
      })
    })
  }
  function block(x,y,z,w,h,c,cap,windows=true){
    const xx=x-side*w*.506,floors=1+(h>8)
    box(x,y+h*.46,z,w,h*1.11,w*1.32,c,boards)
    box(x,y+h,z,w*1.09,.27,w*1.43,white,plaster)
    if(cap)hip(x,y+h,z,w*1.18,w*.32,cap,slate)
    for(const level of floors===2?[.28,.77]:[.52]){
      for(const o of [-.32,0,.32]){
        const win=(windows&&rng()<.64)
        box(xx,y+h*level,z+w*o,.13,min(h*.28,2.1),w*.18,win?lamp:navy,win?lit:glass)
        box(x+.79*w*o,y+h*level,z+w*.664,w*.142,min(h*.29,2),.14,win?lamp:navy,win?lit:glass)
      }
    }
  }
  function masts(x,y,z,h,blades){
    pipe(x,y,z,h,.063*h,white,metal,.026*h,6)
    for(let j=0;j<blades;j++){
      const a=tau*j/blades
      surface(4,4,(u,v)=>{
        const d=h*(.023+.39*v),w=h*cos(tau*u)*(.033-.027*v)
        return [[x+d*sin(a)+w*cos(a),y+h+d*cos(a)-w*sin(a),z+1.4+h*.014*sin(tau*u)],v>.86?red:milk,[10,x,y+h,1.1]]
      })
    }
    dome(x,y+h,z+1.4,.91,.91,1.11,white,metal,6)
  }
  function spike(x,y,z,h,colors,tilt,k){
    const c=pick(colors),w=range(.18,.35)*h
    surface(6,3,(u,v,j)=>{
      const a=u*tau,w1=w*[.67,1,.61,.03][j],l=[-.23,.08,.77,1][j]
      return [[x+cos(a)*w1+tilt*h*l,y+h*l,z+sin(a)*w1],c,k,.49+.55*v+.091*cos(a*3)]
    })
  }
  const frozen=index===5||index===6
  const built=index>=23&&index<=26
  const steep=index===8||index===12||index===13||index===20
  const fir=flora==='snow'||flora==='fir'||flora==='forest'
  const arid=flora==='mesa'||flora==='cactus'||flora==='oasis'
  const blossom=flora==='plum'||flora==='petal'||flora==='maple'
  // Break up the sediment layers with locally characteristic outcrops.
  if(!built)times(9,j=>{
    const u=(j+.44)/9
    const [x,y,z]=ridge(u,.96)
    const h=range(4.7,11.3)
    if(frozen){
      spike(x,y*.7,z,h*1.87,[0x58c7f3,0x82cdeb,0x99d6f9],range(-.28,.28),ice)
      if(j%2)b.crag(x,y*.86,z,5,2.4,8,[0xe4faff],snow,.8,0,6)
    }else if(fir){
      pine(x,y*.81,z,h*1.39,flora==='snow')
      pine(x-side*8,y*.54,z-2,h*.81,flora==='snow'&&j%2)
    }else if(arid){
      if(index===16){
        if(j%3===0)palm(x,y*.82,z,h*1.35)
        else bloom(x,y*.55,z,16,7,16,0xf5b15e,sand)
      }else{
        const colors=[0xbd4720,0xa64624,0xe86d39,0xef9a58]
        b.crag(x,y*.42,z,6.4,h*1.63,6.14,colors,sand,.76,side*2,7)
        if(j%2)b.crag(x,y*.42+h*1.25,z,5.83,h*.22,5.28,[0xf39158],sand,.87,side*1.77,7)
      }
    }else if(flora==='lava'){
      spike(x,y*.74,z,h*1.19,[0x532130,0x432638,0x392137],-.18,stone)
      if(j%2)b.crag(x,y*.58,z,6,h*.49,5.8,[0x5b3228],b.basalt,.91,0,6)
    }else if(flora==='spires'||flora==='geode'){
      for(const k of sides)spike(x+2*k,y*.72,z,h*1.23,[0x04cfe8,0x4373ff,0xac75ff,0x9658ff],k*.27,[9,0,0,0])
      bloom(x-3*side,y*.98,z,4,2.7,6,pick(greens))
    }else{
      const c=pick(blossom?(index===9?fall:flowers):greens)
      if(steep){
        const height=range(7,23)
        b.crag(x+side*8,y-6,z,7,height,7.1,[0x335159,0x50715b,0x4f6763],stone,.41,side*3,8)
        bloom(x+side*10,y+height-6,z,4.91,3.83,5.96,pick(greens))
      }
      if(j%3===0&&['palm','coral','jungle','palms','bones','bunting'].includes(flora))palm(x,y*.88,z,h*1.76)
      if(j%2===1&&['olive','cypress'].includes(flora))b.dome(x,y+.22*h,z,h*.167,h*.8,h*.162,0x12533c,leaf,6)
      bloom(x,y*.9,z,6.11,h*.59,7.8,c)
      bloom(x-side*5,y*.81,z+4,5.26,h*.42,5.3,shade(c,.89))
      bloom(x-side*10,y*.62,z+3,3.4,2.54,5.23,pick(greens))
    }
  })
  // A public-facing stretch of each port follows the quay. Leave a break for
  // the port's centrepiece and the large-scale approach to open water.
  const centre=part===1||part===3
  const u=range(.32,.7),[x,y,z]=ridge(u,.53)
  const q=seed(u),X=side*(q.edge-3)
  const waterline=(i,dx=0)=>[side*Math.max(22,seed(i).edge-4+dx),125*(i-.5)]
  function quay(length,mat=wood){
    box(X,1.34,z,9,1.14,length,0x8f563c,mat)
    for(let j=0;j<=8;j++){
      const Z=z+(j/8-.5)*length
      pipe(X-4.22*side,-.81,Z,3.8,.25,oak,wood,.23,5)
      pipe(X-4.22*side,2.59,Z,.25,.26,white,cloth,.26,5)
      if(j<8)line([X-4.22*side,2.4,Z],[X-4.22*side,2.4,Z+length/8],.091,white,wood)
    }
  }
  if(port==='metro'||port==='wharf'||port==='works'||port==='arcade'){
    const neon=port==='metro',festive=port==='arcade',steam=port==='works'
    const lights=[0x7eefff,0xf330bb,0x478cff,0xa26bff]
    times(neon?9:5,j=>{
      const u=(j+.31)/(neon?9:5),[cx,cy,cz]=ridge(u,.49)
      const h=neon?range(16,65):range(8,21),w=range(7.6,13.7)
      const c=pick(neon?[0x103566,0x2d1645,0x342a5a]:steam?[0x884324,0x663024,0x643d41]:[0x465071,0x473540,0x32374e])
      const hue=neon?pick(lights):pick([0xe9d5a3,0xff9a36,0xffbe64])
      box(cx,cy+h*.46,cz,w,h*1.11,12,c,iron)
      if(neon){
        box(cx,cy+h,cz,w*.61,h*.16,8,c,metal)
        pipe(cx,cy+h,cz,h*.21,.11,hue,lit)
      }
      const n=Math.floor(h/(neon?2.6:3.6))
      times(n,l=>{
        const a=cy+h*(l+.5)/n
        if(rng()<.79)box(cx-side*(w*.5+.08),a,cz,.21,.42,10,hue,lit)
        if(rng()<.71)box(cx,a,cz+6.01,w*.77,.31,.17,hue,lit)
      })
      if(steam){
        pipe(cx,cy+h,cz,h*.95,1.82,0xb14d21,metal,1.24,7)
        for(let k=0;k<3;k++)pipe(cx,cy+h*(1.42+.18*k),cz,.92,1.62,0xeead61,metal)
        for(let k=0;k<5;k++)bloom(cx+k,cy+h*1.99+k*2.15,cz,2.1+k*.67,2.36,2+k*.83,0x795659,[7,k,0,0])
      }
      if(festive)hip(cx,cy+h,cz,w,5,j%2?red:0xc22f83,cloth)
    })
    quay(70,iron)
    times(5,j=>{
      const Z=z+(j-2)*12
      if(festive)b.parasol(X,2,Z,3,j%2?red:0xf39532)
      else box(X,3.71,Z,5.7,3.5,11,pick(neon?[0x253862,0x0e4969]:[0xad3b16,0x2a6677,0xc87b16]),iron)
      pipe(X-side*3.95,1.9,Z,5.2,.14,navy,iron)
      dome(X-side*3.95,7.06,Z,.47,.76,.48,neon?pick(lights):lamp,lit,5)
    })
    return
  }
  if(port==='coastguard'||port==='polder'){
    masts(x+7*side,y,z,range(14,24),port==='polder'?4:3)
    if(port==='polder')for(let k=0;k<4;k++)for(let j=0;j<3;j++){
      const [x1,y1,z1]=ridge(.31+j*.097,.68)
      bloom(x1-k*side,y1-k*.44,z1,2,.7,8,[0xfe2340,0xffbb24,0xff633e,0xc333ce][k],leaf)
    }
  }
  if(steep&&part%2===0){
    const p=sample(.53)
    const top=p.height*1.11
    // Folded downhill cascade and a pool of spray at its foot.
    const w=range(4,10)
    surface(14,12,(u,v)=>{
      const U=.53+(u-.5)*w/125,edge=sample(U).edge
      return [[side*(edge+25-32*v+.72*sin(12*u+v*5)),top*(1-v*v)+.37*sin(8*v),125*(U-.5)],
        0x9debff,[12,0,0,0]]
    })
    times(9,j=>bloom(side*(p.edge-6),.37,4.8+range(-w,w)*.56,2.83,range(.37,1.67),1.74,white,foam))
  }
  if(frozen){
    for(let j=0;j<6;j++){
      const [a,c]=waterline((j+.43)/6,-range(0,9)),w=range(2.11,6.4)
      b.crag(a,-1.34,c,w,range(1.77,3.05),w*1.1,[0xa2e8ff],ice,.85,0,6)
      b.crag(a,.52,c,w*.89,.94,w,[0xe5faff],snow,.79,0,6)
    }
    if(part%3===2)block(x,y,z,7,6,red,navy)
    return
  }
  if(port==='study'||port==='aqueduct'||port==='pharaoh'){
    const wall=port==='study'?0xb99177:port==='pharaoh'?0xd39c57:0xe6d4b4
    const rows=port==='aqueduct'?7:4
    for(let j=0;j<rows;j++){
      const a=z+(j-rows/2)*6.7,r=range(8,16)
      pipe(X,0,a,r,.78,wall,stone,.61,7)
      pipe(X,r,a,.71,1.05,wall,stone)
      if(port==='pharaoh')pipe(X,r+.69,a,3,1,gold,metal,.08,4)
      if(j<rows-1&&port==='aqueduct'){
        surface(11,4,(u,v,l)=>{
          const t=PI*u,D=(l===1||l===2)?3.63:2.87
          return [[X+(l<2?1:-1),5.64+D*sin(t),a+3.35+D*cos(t)],wall,stone]
        })
      }
    }
    if(port==='aqueduct')box(X,9.95,z-3.35,2,1.42,rows*6.58,wall,stone)
    return
  }
  if(port==='mine'||port==='depot'){
    let [x1,z1]=waterline(.32)
    for(let s of sides){
      let xx=x1+s*5
      pipe(xx,0,z1,8,1.04,0x26654d,leaf,.74,7)
      for(let dir of sides){
        line([xx,3-dir*.8,z1],[xx+dir*2.3,3.3-dir*.8,z1],.56,0x3b7c46,leaf)
        pipe(xx+dir*2.3,3.3-dir*.8,z1,2.5,.56,0x337548,leaf,.39)
      }
    }
    if(part%2===0){
      quay(28)
      block(X,2,z,6.5,5.2,0x91472f,0x5c3230)
    }
    return
  }
  if(port==='citadel'||port==='fort'||port==='temple'){
    const color=index===20?0x627048:0x655753
    box(x,6,z,9,13,43,color,stone)
    for(const s of sides){
      pipe(x,-1,z+s*19,19,5,color,stone,4,9)
      pipe(x,17,z+s*19,.81,4.36,0x997150,stone,4.65,9)
      for(let j=0;j<8;j++)box(x+cos(j*PI/4)*3.88,18.8,z+s*19+sin(j*PI/4)*3.88,1.24,2.16,1.27,color,stone)
      if(index===20)b.vine(x,18,z+s*19+4,7,8,false,7)
      else b.flag(x,24,z+s*19,5,2.48,0x172246)
    }
    if(index===22)for(let j=0;j<6;j++){
      const [r,Z]=waterline(.3+j*.063,-3)
      const size=6.8-.44*j
      surface(8,4,(u,v)=>{
        const a=u*PI*.55,radius=size+.5*sin(v*tau)*(1-u)
        return [[r+side*(size-radius*cos(a)),radius*sin(a),Z+.51*cos(v*tau)*(1-u)],0xffdea2,plaster]
      })
    }
    return
  }
  if(centre||port==='ravine'||port==='dragon'||port==='grotto')return
  if((part+index+(side>0?1:0))%3===0&&port!=='lantern'&&port!=='cyclades')return
  quay(37)
  const eastern=['lantern','shrine','fishing','pagoda'].includes(port)
  for(let j=0;j<3;j++){
    const X1=X+side*(3.7+j*1.42),Z=z+(j-1)*10.52
    const c=eastern?(j%2?0xad2618:0x793126):port==='nordic'?0x93331e:port==='cyclades'?milk:port==='thatch'?0x92654a:pick(facades)
    const roof=eastern?0x13384d:port==='nordic'?0xcff4ff:port==='cyclades'?0x005ec1:port==='thatch'?0xe9ad67:0xcc4222
    const h=range(5.9,10.39)
    block(X1,2,Z,7.7,h,c,roof,eastern||port==='nordic')
    if(eastern){
      box(X1,2+h*.61,Z,9.2,.52,12,roof,slate)
      for(let s of sides)dome(X1-4*side,2+h*.88,Z+s*3.76,.66,.86,.66,red,[17,j,0,0],6)
    }
    if(port==='cyclades')dome(X1,h+1.8,Z,3.7,4.2,3.7,0x0b6bd5,metal,10)
  }
}
