// Run with Node, Playwright and Chromium. Original 2D GPU-independent canvas artwork.
// Nominal coordinates match the source rail dimensions. HUD text stays in the game.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const page=await browser.newPage();
 const files=await page.evaluate(async uri=>{
 const gold=new Image();gold.src=uri;await gold.decode();
 let canvas,c,W,H,seed=317,out={};
 const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const tau=2*Math.PI;
 const begin=(w,h)=>{
   canvas=document.createElement('canvas');W=canvas.width=w;H=canvas.height=h;
   c=canvas.getContext('2d',{willReadFrequently:true});c.lineJoin='round';c.lineCap='round';
 };
 const finish=(name,grain)=>{
   const im=c.getImageData(0,0,W,H),a=im.data;
   for(let i=0;i<a.length;i+=4){
     const d=(rng()+rng()-1)*grain;
     for(let j=0;j<3;j++)a[i+j]+=d;
   }
   c.putImageData(im,0,0);out[name]=canvas.toDataURL('image/webp',.9).split(',')[1];
 };
 const colors=(g,p)=>{p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g};
 const vertical=(a,b,...colorset)=>colors(c.createLinearGradient(0,a,0,b),colorset);
 const rad=(x,y,r,...colorset)=>colors(c.createRadialGradient(x,y,0,x,y,r),colorset);
 const fill=(p,col)=>{c.fillStyle=col;c.fill(p)};
 const stroke=(p,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(p)};
 const fx=(color,blur,x,y,f)=>{c.save();c.shadowColor=color;c.shadowBlur=blur;c.shadowOffsetX=x;c.shadowOffsetY=y;f();c.restore()};
 const path=d=>new Path2D(d);
 const poly=(...points)=>{let p=new Path2D();for(let i=0;i<points.length;i+=2)p.lineTo(points[i],points[i+1]);p.closePath();return p};
 const circ=(x,y,r)=>{let p=new Path2D();p.arc(x,y,r,0,tau);return p};
 const hex=(x,y,w,h,s)=>poly(x,y+h/2,x+s,y,x+w-s,y,x+w,y+h/2,x+w-s,y+h,x+s,y+h);
 const silver=['#54475c','#f8ebd9','#ffffff','#a195a0','#675768','#daccc9','#fff8e8','#b8b0bb','#665763','#efe9e5','#796368'];
 const brass=['#4a2816','#f6ac45','#fff7a2','#b35f18','#985019','#ffe197','#fff2a1','#d79435','#7d3704','#f5bb5c','#ac6935'];
 let skin,forest,street;
 function metal(w,h,br=forest){
   return colors(c.createLinearGradient(0,-w*.18,w*.38,h*1.16),br?brass:silver);
 }
 function bevel(p,y,h,face,w=14) {
   fx('#000d',9,0,5,()=>stroke(p,w+5,'#100817'));
   stroke(p,w+1,vertical(y,y+h,'#fff6df','#786576','#231621','#dba37b'));
   stroke(p,w-2,metal(W,h));
   stroke(p,w*.52,vertical(y,y+h,'#fffc','#b3a9a455','#22182c55','#fff8'));
   stroke(p,w*.36,vertical(y,y+h,'#240f0e','#fff7','#3f2e33','#fff'));
   fill(p,face);stroke(p,1.6,'#160a0f');
 }
 function star(x,y,r,angle=0){
   c.save();c.translate(x,y);c.rotate(angle);
   fill(circ(0,0,2*r),rad(0,0,r*2,'#fff','#ffb03044','#ffef9700'));
   fill(poly(-r,0,-1,-1,0,-r*.52,1,-1,r,0,1,1,0,r*.52,-1,1),'#fff9db');
   c.restore();
 }
 function material(p){
   c.save();c.clip(p);
   c.fillStyle=vertical(0,H,...(forest?['#331907','#734125','#3b1e10','#532b15','#251005']:street?['#424142','#1b1b22','#232427','#101013']:['#2c426e','#182853','#0d1b39','#0b1225']));
   c.fillRect(0,0,W,H);
   for(let i=0;i<(forest?H*15:H*10);i++){
     const x=rng()*W,y=rng()*H;
     c.strokeStyle=rng()>.43?'#ffe5ac19':'#0000094a';c.lineWidth=rng()*1.6;
     c.beginPath();c.moveTo(x,y);
     if(forest) c.bezierCurveTo(x+50,y+4,x+128,y-6,x+170,y+1);
     else c.lineTo(x+3,y-3);
     c.stroke();
   }
   if(!forest&&!street){
     for(let y=0;y<H+10;y+=4)for(let x=(y%8);x<W;x+=8){
       c.fillStyle='#afc8f21b';c.fillRect(x,y,3,1.4);c.fillStyle='#02041070';c.fillRect(x,y+1.5,4,1.4);
     }
   }
   c.restore();
 }
 function stitch(p){
    c.save();c.setLineDash([9,6]);fx('#000',2,0,2,()=>stroke(p,2.2,'#f9ede3dd'));c.restore();
 }
 function leaf(x,y,angle,k){
   c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);
   const p=path('M0 0 Q-30 -24 -5 -58 Q25 -28 0 0Z');
   fx('#1f0d00',5,2,4,()=>fill(p,vertical(-55,0,'#fff597','#a3c34e','#4b8123','#102913')));
   stroke(p,1.4,'#c5d956');
   for(let i=0;i<6;i++)stroke(path('M-2 '+(-6-6*i)+' l'+(10-0.6*i)+' -8'),1.3,'#f0ee8277');
   stroke(path('M0 0 Q2 -24 -5 -55'),1.8,'#eafc9c');c.restore();
 }
 function sides(fn){for(let k of [1,-1]){c.save();if(k<0){c.translate(W,0);c.scale(-1,1)}fn();c.restore()}}
 function leather(p,y,h){
   fill(p,vertical(y,y+h,'#ff5242','#b60910','#8a0210','#dd1015','#6e0107'));
   stroke(p,4,'#200d13');stroke(p,1.7,'#ff8a6b');
 }
 function splatter(x,y,k){
   c.save();c.translate(x,y);c.scale(1,k);
   for(let i=0;i<630;i++){
     const a=rng()*128,b=rng()*145;
     if(a+b>143)continue;
     c.fillStyle=rng()<(1-(a+b)/132)?'#fa7517':'#221a1b';
     c.fillRect(a,b,rng()*6,rng()*6);
   }
   c.restore();
 }
 function top(){
   begin(941,168);
   const slab=path('M-10 23 H886 L955 38 V100 L854 130 H-10Z');
   bevel(slab,23,105,'#131212',10);material(slab);
   sides(()=>{
     if(forest){
       stroke(path('M-7 88 Q11 53 97 43 T144 20'),6,metal(120,128));
       leaf(101,39,.87,.64);leaf(99,40,-.56,.66);
     }else{
       const cap=poly(-8,-10,132,91,94,130,-10,96);
       if(street){fill(cap,'#da5a05');splatter(6,21,1)}
       else{leather(cap,0,133);stitch(path('M0 8 L114 96 M-5 88 L89 122'))}
     }
   });
   if(skin==='gym')stitch(path('M131 32H829L862 61L821 121H133'));
   if(street){stroke(path('M142 27H820 M143 126H832'),5,'#f47918');}
   // Red mechanical stopwatch and counter accent.
   const watch=hex(340,30,262,93,33);
   bevel(watch,30,93,vertical(30,123,'#fc3e31','#ca120d','#a40808','#8e0207','#640105','#aa1008'),17);
   stroke(hex(347,36,248,81,30),3,'#510505');
   stroke(path('M355 71L378 40H562L582 67'),1.5,'#ff9971');
   fill(poly(356,74,380,42,561,42,572,58),'#ffec9e20');
   star(383,24,18);star(569,128,9);
   const slash=poly(649,113,830,90,811,110);
   fx('#000',4,0,3,()=>fill(slash,vertical(89,113,'#ff3919','#c70000')));
   stroke(slash,1.2,'#7b1207');
   c.save();c.translate(890,79);c.transform(1,0,-.19,1,0,0);
   const pause=new Path2D();pause.roundRect(-35,-32,70,64,12);
   bevel(pause,-32,64,vertical(-32,32,'#404766',forest?'#213314':'#121a2c','#090611'),11);
   for(let x of [-15,4])fx('#000',4,0,3,()=>fill(poly(x,-16,x+11,-16,x+11,16,x,16),vertical(-16,16,'#fff','#e3d7c9')));
   c.restore();finish('top-'+skin,street?27:14);
 }
 function bottom(){
   begin(941,358);
   const p=path('M-15 97L72 22 Q90 9 119 9 H822 Q851 9 869 22 L956 97 V368 H-15Z');
   bevel(p,9,349,'#17121a',12);material(p);
   sides(()=>{
     if(forest){
       const vine=path('M-8 150Q63 93 39 67 Q19 46 -5 93 M-10 309Q77 272 41 235 Q17 207 8 247');
       stroke(vine,11,'#20110b');stroke(vine,6,metal(52,260));stroke(vine,1.4,'#fff5bf');
       leaf(38,76,-.70,.83);leaf(37,76,.47,.75);leaf(42,261,-.2,.99);leaf(44,260,.97,.73);leaf(42,262,-1.13,.74);
     }else if(street){
       fill(poly(-5,94,70,31,0,151),'#fe841f');fill(poly(-5,251,100,358,-6,358),'#ee6512');splatter(0,39,1);splatter(0,354,-1);
     }else{
       leather(poly(-3,96,93,18,-3,166),19,156);leather(poly(-5,238,97,363,-8,362),217,141);
       stitch(path('M-5 114 L68 47 M0 226 L92 340 M0 175 L109 18 H442 M0 273L68 354'));
     }
   });
   // Recessed price plates align to the real skill hit targets at 20, 50 and 80%.
   for(const x of [188.2,470.5,752.8]){
     bevel(hex(x-73,209,146,47,15),209,47,vertical(209,256,'#030512','#1c1e2a','#080812'),10);
     const bolt=poly(x-42,214,x-23,214,x-35,229,x-23,229,x-52,251,x-42,234,x-52,234);
     fx('#109fff',8,0,0,()=>fill(bolt,vertical(214,251,'#e1ffff','#00d1ff','#044aff')));
     stroke(bolt,2,'#e2ffff');
   }
   const tank=hex(60,278,821,59,23);
   bevel(tank,278,59,vertical(278,337,'#0a0712',forest?'#122d18':'#111726','#080a13'),14);
   stroke(hex(68,284,805,47,20),2,'#ada7bf42');
   star(221,271,12);star(817,342,11);
   finish('bottom-'+skin,street?27:15);
 }
 for(skin of ['gym','street','forest']){forest=skin==='forest';street=skin==='street';top();bottom()}

 function ring(r,w,colorset,turn){
   const edge=colors(c.createConicGradient(turn,0,0),colorset.concat(colorset.slice(0,1)));
   stroke(circ(0,0,r),w,edge);
 }
 function burst(on){
   const n=18;
   const p=new Path2D();
   for(let i=0;i<2*n;i++){
      const angle=tau*i/(2*n)+.05;
      const r=i%2?77+rng()*35:46+rng()*23;
      p.lineTo(r*Math.cos(angle),r*Math.sin(angle));
   }
   fx('#ff6300',24,0,0,()=>fill(p,rad(0,0,117,'#fff','#fffbbd','#ff9903','#ef3502')));
   stroke(p,2,'#ffbf28');
   for(let i=0;i<12;i++){
     const theta=rng()*tau,k=76+rng()*39;
     star(Math.sin(theta)*k,Math.cos(theta)*k,1+rng()*4);
   }
   c.save();c.translate(-3,-2);c.rotate(.31);
   const pad=path('M-42 36 C-45 23 -31 15 -23 4 C-11 -13 12 -12 25 6 C39 23 49 31 42 47 C35 62 20 51 4 50 C-14 48 -36 67 -42 46 Z');
   for(const [x,y,a,rx,ry] of [[-50,-18,-.34,12,17],[-19,-42,-.03,13,19],[16,-42,.05,13,19],[48,-18,.33,12,17]]){
      pad.moveTo(x+rx*Math.cos(a),y+rx*Math.sin(a));pad.ellipse(x,y,rx,ry,a,0,tau);
   }
   fx('#fff',19,0,0,()=>stroke(pad,13,'#fff'));
   stroke(pad,8,'#fffeec');fill(pad,vertical(-61,56,'#ff4c82','#e50c52','#fa1454','#d20035','#ff184a'));
   stroke(pad,4,'#ff819f');
   stroke(path('M-31 22 Q-4 -19 19 6'),2.5,'#ffb6bc88');
   c.restore();
 }
 function wave(){
   c.save(); c.translate(0,0);
   for(let i=0;i<58;i++) {
     const x=rng()*200-100,y=(rng()-.5)*168;
     fill(poly(x,y,x+rng()*23,y-1,x+3,y+1),'#61d7ffff');
   }
   const body=path('M-110 0 Q-24 -7 25 -12 L-62 -25 Q8 -27 49 -22 Q15 -48 -85 -51 C-10 -69 82 -54 99 -7 Q103 0 99 7 C76 53 -12 69 -85 51 Q15 48 49 22 Q8 27 -62 25 L25 12 Z');
   fx('#00ddff',24,0,0,()=>stroke(body,14,'#1bbcff'));
   fill(body,rad(64,0,152,'#fff','#baffff','#1ad7ff','#0072ec'));
   const blaze=path('M-110 1 L81 -6L11 -17L75 -14Q40 -51 -75 -52 C83 -70 99 -8 97 0 Q82 58 -70 55 Q35 46 69 15 L-77 42 L53 6Z');
   fx('#7ffbff',14,0,0,()=>fill(blaze,'#fff'));
   stroke(path('M-106 0 Q-6 -5 68 0 M-54 -32 Q28 -28 73 -12 M-76 41 Q3 27 75 12'),3,'#fff');
   c.restore();
 }
 function dial(key,down){
   begin(288,288);
   const hot=key==='wave',blue=key==='beam',tone=hot?'#ff2310':blue?'#00dbff':'#ffc227';
   c.translate(144,144);
   const steel=['#b1a2a5','#65535a','#f2d4bb','#fffbe7','#aa9791','#553c4a','#b1a2ac','#ffe4de','#fff','#957e7a','#796169','#ead0be','#fff4df','#b19aa0','#483944','#958389'];
   fx('#000a',5,0,3,()=>fill(circ(0,0,138),'#211319'));
   ring(129,15,steel,-.15);ring(135,3,silver,.45);ring(122,5,silver,1.42);
   ring(118,3,['#0c0f1d','#605169','#120616','#87726d'],.4);
   if(down){ring(112,5,['#fff2ae',tone,'#ffd38a',tone],.66);c.scale(.91,.91)}
   fill(circ(0,0,115),hot?rad(0,0,116,'#fff5bf','#ffd63b','#fd5010','#db0503','#710000'):blue?rad(5,0,115,'#54f7ff','#00beff','#085cc3','#031c5b','#01082a'):'#0d0500');
   c.save();c.clip(circ(0,0,115));
   if(hot)burst();else if(blue)wave();else c.drawImage(gold,-114,-114,228,228);
   fx(tone,12,0,0,()=>stroke(circ(0,0,112),4,tone));
   fill(circ(0,0,116),vertical(-115,115,'#ffffff18','#ffffff00','#ffffff00','#fffeff00','#0003'));
   if(down){fill(circ(0,0,116),'#fff7bb26');stroke(circ(0,0,108),2,'#fff3bc')}
   c.restore();
   star(-61,-89,down?18:8,.13);if(down)star(89,51,17,.14);
   finish('skill-'+key+(down?'-pressed':''),4);
 }
 for(const key of ['wave','beam','flurry'])for(const d of [false,true]){seed=291;dial(key,d)}
 return out;
 },'data:image/webp;base64,'+fs.readFileSync(path.resolve(__dirname,'../../../assets/images/ui/meow_palm_IMG075_skill-flurry-gold.webp')).toString('base64'));
 for(const [name,bytes] of Object.entries(files))fs.writeFileSync(path.resolve(__dirname,'webp/'+name+'.webp'),Buffer.from(bytes,'base64'));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

