export const copy={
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
export function status(canvas,state,lang,mode,t){
 let c=canvas.getContext('2d')
 c.save()
 if(mode>=1&&mode<=3&&t>-.39&&t<.23){
  c.shadowColor=['','#ff5417','#29eaff','#ec75ff'][mode];c.shadowBlur=19;c.lineWidth=3;c.strokeStyle='#fffccd'
  c.beginPath();c.arc(67+(mode-1)*128,736,42,0,Math.PI*2);c.stroke()
  c.shadowBlur=0
 }
 if(!state){c.restore();return}
 function type(str,y,size,w,color='#fff4dd'){
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.shadowBlur=5;c.shadowColor='#0d0919';c.shadowOffsetY=2
  c.font='900 '+size+'px system-ui,"Noto Sans CJK TC","Noto Sans Thai",sans-serif'
  c.fillText(str,195,y,w);c.shadowBlur=0;c.shadowOffsetY=0
 }
 function panel(y,w,h,colors,trim=2){
  let g=c.createLinearGradient(0,y-h/2,0,y+h/2)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  c.beginPath()
  for(let [x,z] of [[-w/2+16,-h/2],[w/2-16,-h/2],[w/2,0],[w/2-16,h/2],[-w/2+16,h/2],[-w/2,0]])c.lineTo(195+x,y+z)
  c.closePath();c.fillStyle=g;c.fill()
  if(trim){c.lineWidth=trim;c.strokeStyle='#ffe6b1';c.stroke()}
 }
 c.fillStyle='rgba(3,10,28,.66)';c.fillRect(0,0,390,844)
 panel(390,336,196,['#8b8ca0','#fffced','#727386','#d3bfa2'],0)
 panel(390,327,187,['#1b3458','#121e38','#070e21'],0)
 panel(298,253,55,['#fc462c','#aa0b18','#6d0616'])
 type(copy[state==='retry'?'failed':state][lang],298,22,205)
 if(state==='loading'){
  panel(392,238,22,['#020817','#0b1628'],1)
  c.save();c.beginPath();c.rect(78,377,154,29);c.clip();panel(392,233,17,['#c7ffff','#10ecff','#008fd6'],0);c.restore()
  type('65%',437,20,100)
 }else if(state==='start'||state==='resume'){
  type(String(Math.max(1,Math.min(3,Math.ceil(3-t)))),401,82,160,'#ffca23')
 }else{
  type(state==='retry'?'!':copy.score[lang]+'   127',371,25,240)
  panel(438,228,47,['#f84123','#bf1117','#810714'])
  type(copy[state==='over'?'next':state==='retry'?'retry':'resume'][lang],438,19,183)
 }
 c.restore()
}
