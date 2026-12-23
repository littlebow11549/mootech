const copy={
 score:['分數','SCORE','점수','คะแนน'],combo:['連擊','COMBO','콤보','คอมโบ'],
 pause:['暫停中','PAUSED','일시 정지','หยุดชั่วคราว'],
 resume:['繼續練習','RESUME','계속하기','เล่นต่อ'],
 retry:['再試一次','RETRY','다시 시도','ลองอีกครั้ง'],
 start:['準備出掌','GET READY','준비','เตรียมพร้อม'],
 loading:['準備練武場','LOADING','불러오는 중','กำลังโหลด'],
 over:['時間到','TIME UP','시간 종료','หมดเวลา'],
 next:['查看成績','RESULTS','결과 보기','ดูผลคะแนน'],
 failed:['載入失敗','LOAD FAILED','로딩 실패','โหลดไม่สำเร็จ'],
 back:['回到練武場','BACK TO GYM','훈련장으로','กลับสนามฝึก']
}
function interfaceLayer(canvas,img){
 const c=canvas.getContext('2d'),pi=Math.PI
 c.scale(canvas.width/390,canvas.height/844)
 function gradient(y,h,colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((z,i)=>g.addColorStop(i/(colors.length-1),z));return g}
 const metal=(y,h)=>gradient(y,h,['#fff9e9','#bcc2d8','#6f7585','#fafafa','#97949f','#37374a','#e8d6c0'])
 const red=(y,h)=>gradient(y,h,['#fa3824','#9f0c13','#5d0513'])
 function shape(ps,fill,stroke,l=1){
  c.beginPath();ps.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
  if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}
 }
 function capsule(x,y,w,h,k=8){return [[x+k,y],[x+w-k,y],[x+w,y+h*.5],[x+w-k,y+h],[x+k,y+h],[x,y+h*.5]]}
 function label(str,x,y,size,color='#fff8ed',width=1,edge=2){
  c.save();c.translate(x,y);c.transform(width,0,-.21,1,0,0);c.font='1000 '+size+'px "DejaVu Sans", sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle='#08091b';c.lineWidth=edge;c.shadowColor='#000';c.shadowBlur=4;c.shadowOffsetY=2;c.strokeText(str,0,0);c.shadowColor='transparent';c.fillStyle=color;c.fillText(str,0,0);c.restore()
 }
 let grain=document.createElement('canvas');grain.width=grain.height=180
 let ctx=grain.getContext('2d'),d=ctx.createImageData(180,180),seed=945
 for(let k=0;k<d.data.length;k+=4){let a=(seed=seed*16807%2147483647)/2147483647*255;d.data.set([a,a,a,110],k)}
 ctx.putImageData(d,0,0);let tex=c.createPattern(grain,'repeat')
 function leather(ps,y,h){
  c.save();c.shadowColor='#02051a';c.shadowBlur=12;c.lineJoin='round';shape(ps,gradient(y,h,['#253e60','#142749','#07152e']),metal(y,h),5);c.shadowBlur=0;c.clip()
  for(let flip of [0,1]){
   c.save();if(flip){c.translate(390,0);c.scale(-1,1)}
   shape([[-4,y],[55,y],[-4,y+64]],red(y,h),'#580416',2)
   shape([[-4,y+15],[36,y],[-4,y+46]],'#ba1b27')
   c.setLineDash([3,2]);shape([[3,y+49],[45,y+5],[198,y+5]],null,'#efd2ae',1);c.restore()
  }
  c.globalCompositeOperation='overlay';shape(ps,tex);c.globalCompositeOperation='source-over'
  c.setLineDash([3,2]);c.strokeStyle='#d7b999';c.lineWidth=.95;c.beginPath();c.moveTo(1,y+h-5);c.lineTo(389,y+h-5);c.stroke();c.restore()
 }
 function dial(n,x,y,r,off=false){
  c.save();c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle='#100e21';c.shadowColor='#000';c.shadowBlur=9;c.fill();c.clip()
  if(off)c.filter='brightness(.54) saturate(.5)'
  c.drawImage(img,(n%2)*627+10,Math.floor(n/2)*627+8,604,604,x-r,y-r,2*r,2*r);c.restore()
 }
 return (score,combo,mp,time,lang=1)=>{
  c.clearRect(0,0,390,844)
  leather([[-6,-6],[396,-6],[396,42],[368,63],[23,63],[-6,43]],0,63)
  dial(0,34,36,33)
  label(copy.score[lang],98,18,11,'#fff6e3',.92)
  label(score,96,42,27,'#ffffff',.88,3)
  let clock=capsule(134,12,112,43,13)
  shape(clock,'#170a15','#040816',7);shape(clock,red(12,43),metal(12,43),3)
  shape(capsule(139,16,102,35,11),null,'#ff5949',.65)
  label(time,190,35,26,'#fffbe8',.814,2.4)
  shape([[264,54],[339,42],[334,50]],'#ff3121','#730b19')
  label(combo,268,34,32,'#ffcf28',.82,3);label(copy.combo[lang],310,32,lang===3?14:16,'#ffffff',.87)
  c.beginPath();c.roundRect(348,15,33,34,8);c.fillStyle='#091328';c.fill();c.lineWidth=2.6;c.strokeStyle=metal(15,34);c.stroke()
  for(let x of [358,367])c.fillStyle='#fff8e9',c.fillRect(x,24,5,16)
  leather([[-4,726],[24,692],[366,692],[394,726],[395,855],[-4,855]],692,152)
  for(let i=0;i<3;i++){
   let x=67+i*128,cost=[20,50,100][i],off=cost>mp
   dial(i+1,x,736,43,off)
   shape(capsule(x-34,772,68,24,8),'#081121',metal(772,24),2.2)
   c.save();c.shadowBlur=10;c.shadowColor='#00adff'
   shape([[x-16,775],[x-23,785],[x-18,785],[x-22,793],[x-10,782],[x-16,782],[x-11,775]],off?'#999bb0':'#3eeaff','#fff',.75);c.restore()
   label(cost,x+8,785,17,off?'#958da6':'white',.85)
  }
  shape(capsule(15,806,360,28,8),'#061022',metal(806,28),2.5)
  label('MP '+mp+'/100',75,821,15,'white',.895)
  shape(capsule(134,811,233,18,6),'#1d2a45','#071026',2)
  c.save();c.beginPath();c.roundRect(135,812,230*mp/100,16,5);c.shadowBlur=12;c.shadowColor='#0eefff';c.fillStyle=gradient(812,16,['#c8ffff','#31edff','#009ddc','#3cffff']);c.fill();c.clip()
  for(let i=132;i<370;i+=12)shape([[i,812],[i+6,812],[i-4,828],[i-10,828]],'#1279c342');c.restore()
  for(let i=1;i<10;i++)c.fillStyle='#00244980',c.fillRect(134+i*23,812,1,16)
  for(let side of [-1,1]){c.save();c.translate(195+side*181,416);c.scale(side,1);shape([[-5,-10],[6,0],[-5,10],[-2,0]],"#fff8ddde","#291921aa",1.5);c.restore()}
  c.save();c.translate(195,363);c.shadowBlur=4;c.shadowColor='#030725'
  for(let [w,color] of [[4,'#142033'],[2,'#fffdf0']]){
   c.lineWidth=w;c.strokeStyle=color;c.beginPath();c.arc(0,0,10,0,pi*2);c.stroke()
   for(let j=0;j<4;j++){c.rotate(pi/2);c.beginPath();c.moveTo(7,0);c.lineTo(15,0);c.stroke()}
  }c.fillStyle='white';c.fillRect(-1,-1,2,2);c.restore()
 }
}
