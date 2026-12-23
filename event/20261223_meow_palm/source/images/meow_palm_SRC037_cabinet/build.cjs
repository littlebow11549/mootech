// Generate text-free game sprites on a 4x grid.
const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage();
 const assets=await p.evaluate(()=>{
 const out={},k=4,tau=2*Math.PI;
 let a,c,w,h,seed=37;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function init(x,y){a=document.createElement('canvas');a.width=(w=x)*k;a.height=(h=y)*k;c=a.getContext('2d');c.scale(k,k);c.lineJoin=c.lineCap='round'}
 function save(name){
  const img=c.getImageData(0,0,a.width,a.height),d=img.data;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<16)continue;
   const x=i/4%a.width,y=Math.floor(i/4/a.width),cloth=d[i+2]>d[i]+10&&d[i+2]<145;
   const grain=(random()+random()-1)*(cloth?17:7)+(cloth?4*Math.cos((x+y)*.88)*Math.sin((y-x)*.88):0);
   for(let j=0;j<3;j++)d[i+j]+=grain;
  }
  c.putImageData(img,0,0);out[name]=a.toDataURL('image/webp',.97).split(',')[1];
 }
 function stops(g,s){s.split(' ').forEach((v,i,l)=>g.addColorStop(i/(l.length-1),'#'+v));return g}
 const grad=(s,y=0,y2=h,x=0,x2=0)=>stops(c.createLinearGradient(x,y,x2,y2),s);
 const shine=(x,y,r,s)=>stops(c.createRadialGradient(x,y,0,x,y,r),s);
 const ring=()=>stops(c.createConicGradient(1.3,w/2,h/2),steel);
 const steel='504151 fff3de 71606a fffdf9 b59889 473944 fff5ec 786c78 f8ede3 ffffff 605160 d8bac1 fff9de 504151';
 const gold='fffad0 ffd559 c75b06 ffe879 983900';
 const red='ffb583 ff3b24 e9150e c00704 9c0608 79030a 65030a 440009 ac1009';
 const blue='374f75 1d3960 112747 10203c 0d1a32 081125 050b19 263956';
 function paint(p,f,s,l=1){if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke(p)}}
 function path(d,...args){paint(new Path2D(d),...args)}
 function oval(x,y,r,f,s,l,t=r){const p=new Path2D();p.ellipse(x,y,r,t,0,0,tau);paint(p,f,s,l)}
 function bolt(x,y,r){oval(x,y,r+1,'#170e1a','#ffe1b6',.35);oval(x,y,r,shine(x-.28*r,y-.5*r,r*1.62,'ffffff f4e3cf 786466 3b2d36 ffdda3'))}
 function glint(x,y,r){c.save();c.translate(x,y);c.scale(1,.24);oval(0,0,r,shine(0,0,r,'ffffff ffc959aa ffaf2700'));c.restore()}
 function badge(i,cut,dx=0){const t=i,b=h-i,L=i+dx,R=w-L;
  return new Path2D(`M${L+cut} ${t} H${R-cut} L${R} ${h/2} ${R-cut} ${b} H${L+cut} L${L} ${h/2}Z`)}
 function rim(cut,fill){
  const m=grad(steel,0,h,0,w*.55);
  for(const [i,f] of [[1,'#1a0a0a'],[1.9,m],[3,'#fff0df'],[3.65,grad(steel,h,0,w*.16,0)],[5,'#281622'],[6,fill]])
   paint(badge(i,cut-i*.32),f,f,.9);
 }
 function seam(p){c.setLineDash([3.2,2.6]);paint(p,null,'#030719',1.6);paint(p,null,'#e3c59c',.65);c.setLineDash([])}
 init(336,196);rim(19,grad(blue));
 c.save();c.clip(badge(6,17));
 for(let i=0;i<2;i++){
  if(i){c.translate(w,0);c.scale(-1,1)}
  path('M0 0H61L13 56V140L61 196H0Z',grad(red,0,55,0,24),grad(steel),2.6);
  path('M17 61L25 53V143L17 135Z','#040920',grad(steel),1.3);
  for(let n=0;n<5;n++)path(`M19 ${70+n*15}l4 -3v8l-4 3Z`,grad(gold,65,136));
  bolt(24,15,3);bolt(24,181,3);
 }
 c.restore();seam(badge(10,20));glint(66,3,23);glint(263,193,21);save('gate-panel');
 init(253,55);rim(17,grad(red,5,51));c.save();c.clip(badge(6,15));
 paint(badge(7,15),null,grad('ffefb6 c73218 580005 e53b11'),1);
 path('M0 6H253V20Q135 33 0 23Z',grad('ffffff55 ffffff00',5,25));
 for(const x of [34,193])path(`M${x} 6h22l-30 44h-22Z`,grad('fffef324 ffffff00',6,40));
 c.restore();glint(43,4,20);glint(201,51,16);save('gate-title');
 init(390,72);const rect=(x,y,u,v,f)=>{c.fillStyle=f;c.fillRect(x,y,u,v)};
 rect(0,0,w,h,grad(blue));
 for(const y of [0,67]){rect(0,y,w,5,grad('191222 fffcec a48e83 574348 e5c399 1c0f1c',y,y+5));rect(0,y+1,w,1,grad(steel,0,0,0,w))}
 for(let i=0;i<2;i++){c.save();if(i){c.translate(w,0);c.scale(-1,1)}
 path('M-2 1H26L8 22V51L26 71H-2Z',grad(red,0,5,0,17),grad(steel),1.55);bolt(6,9,2);bolt(6,63,2);c.restore()}
 seam(new Path2D('M26 8H364 M26 64H364'));glint(90,2,25);glint(303,2,24);save('nav');
 init(82,82);
 for(const [r,f] of [[41,'#110c13'],[40,ring()],[38.8,'#fff7db'],[38,ring()],[35.8,'#080911'],[34.5,grad(blue)],[27,ring()],[26,shine(41,50,33,'354b74 101e3a 04060b 000000')]])oval(41,41,r,f);
 for(let i=0;i<4;i++){c.save();c.translate(41,41);c.rotate(i*Math.PI/2);
 path('M-5 -28L0 -34L5 -28Z',grad(gold,-34,-26),'#160c24',.55);bolt(22,-22,1.55);c.restore()}
 glint(29,4,10);save('stick');
 init(38,38);oval(19,19,19,'#160a11');oval(19,19,18.3,ring());oval(19,19,16.5,shine(13,9,28,'fff3ca ff6750 f11d13 b90007 77000c 390411 ff6850'),'#641515',.7);
 oval(14,9,7,shine(14,9,7,'ffffff ffffdc8a ffffff00'));path('M7 21Q17 36 32 20Q27 32 18 32Q9 30 7 21','#ff491b28');save('stick-knob');
 init(300,112);
 path('M107 84H190Q189 92 183 92H115Q108 92 107 84Z',grad('ffc33b fff67c ffad05 a94901 562001',84,92),'#973700',.6);
 path('M111 84H186',null,grad('ff7700 fffff0 ffc300 ffffff ff8700',0,0,111,186),.8);glint(152,86,20);save('coin-lip');
 for(const key of ['home','history','collection','rules','settings'])for(const on of [0,1]){
  init(32,32);const metal=grad(on?'fffbd2 ffc035 ffffaa f7a510 b85800':'ffffff c4dafa fffaf3 a0b4d2 7388aa',3,29);
  const dark='#101428',fill=grad(on?red:blue,6,28);
  function icon(d,f=metal){path(d,f,dark,2.3);path(d,f,'#fff7da',.55)}
  function paw(x,y,s){c.save();c.translate(x,y);c.scale(s,s);for(const [i,j,r]of[[-5,0,1.65],[-2,-3,1.8],[2,-3,1.8],[5,0,1.65]])oval(i,j,r,metal);path('M-4 3Q0 -3 4 3Q7 8 0 6Q-7 8 -4 3',metal);c.restore()}
  if(key==='home'){icon('M5 28L7 17L4 5H28L25 17L27 28Z');icon('M8 8H24L22 18H10Z',fill);paw(16,12,.69);path('M10 24H17M22 23v1',null,dark,2.3)}
  if(key==='history'){oval(17,16,11,fill,dark,3);path('M6 12A11 11 0 1 1 7 22',null,metal,3.4);icon('M2 8L12 11L5 17Z');path('M17 9V16L22 19',null,metal,2.3)}
  if(key==='collection'){icon('M9 16L5 30L15 26L26 30L22 16Z',grad(red,15,30));oval(16,13,11,fill,metal,2.5);paw(16,12,.97)}
  if(key==='rules'){icon('M2 6Q9 4 16 9Q24 4 30 6V26Q22 24 16 29Q9 24 2 26Z');path('M16 10V26M5 12L12 14M5 17L12 19M20 14L27 12M20 19L27 17',null,dark,1.6)}
  if(key==='settings'){c.translate(16,16);for(let n=0;n<8;n++){c.rotate(tau/8);rect(-2.6,-14,5.2,6,metal)}oval(0,0,11,metal);oval(0,0,7,fill,dark,1);bolt(0,0,3)}
  save(key+(on?'-on':''));
 }
 const digits=['','M14 27L51 4H83L60 107H22L39 39L12 52Z','M10 37Q19 -1 65 2Q108 2 92 36Q87 52 44 78L93 74L81 105H-3L4 80Q55 43 58 38Q67 22 48 27L42 37Z','M12 33L22 8Q52 -1 81 5Q104 11 92 34Q88 44 70 50Q93 55 82 80Q69 118 -2 104L5 75Q46 87 50 69Q52 61 18 65L24 45Q58 46 60 34Q63 22 12 33Z'];
 for(let n=1;n<=3;n++){
  init(350,174);
  c.save();c.translate(175,87);c.rotate(-.145);
  for(let i=0;i<60;i++){
   const x=(random()-.5)*268,y=(random()-.5)*104;
   path(`M${x} ${y}l${random()*33} -4l-8 2Z`,i%3?'#ffbe43bc':'#ff660074');
  }
  path('M-171 37L-94 8L-110 6L83 -30L155 -33L96 -16L140 -18L48 12L-153 48L-89 26Z',grad('270003 980000 37030a',-22,36));
  path('M-167 38L-56 6L-96 9L158 -35L-20 13L-139 41L-65 18Z',grad('ff4900 8b0011 f42501 ffe884',0,0,-155,156));
  path('M-164 43Q52 13 156 -48Q102 0 -164 43', '#ffca29');path('M-154 41Q66 8 153 -46Q71 10 -154 41','#fffad9');
  c.restore();
  c.save();c.translate(129,25);c.transform(1,-.045,-.035,1,0,0);
  const d=digits[n];c.lineJoin='round';
  c.save();c.translate(-3,9);paint(new Path2D(d),'#37050a','#21000a',12);c.restore();
  for(let i=8;i>=0;i--){c.save();c.translate(-i*.32,i);path(d,'#800d00',i===0?'#27000a':grad('a61b00 f57801 6d0002 ab0b00',0,105),10);c.restore()}
  path(d,grad('fffef2 ffee84 ffc12a ff7e00 b82300',3,109),grad('ffffdb fffbb8 ffbc09 df4b00',3,108),3);
  c.clip(new Path2D(d));path('M0 8H100V26L-2 69Z','#fffacf40');path('M0 75L106 23V26L0 79Z','#fffcef35');
  c.restore();glint(194,25,32);glint(153,130,23);
  for(const [x,y] of [[194,25],[153,130]]){c.save();c.translate(x,y);path('M0 -12L1 -1L19 0L1 1L0 12L-1 1L-19 0L-1 -1Z','#ffffed');c.restore()}
  save('count-'+n);
 }
 return out;
 });
 for(const [name,data] of Object.entries(assets))fs.writeFileSync(__dirname+'/webp/'+name+'.webp',Buffer.from(data,'base64'));
 }finally{await b.close()}
})();
