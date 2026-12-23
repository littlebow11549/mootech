// The badge trade shown on a canvas: CREDIT tickets flying to the counter, or badges merging into a reward.
// Painting is the archived art code (meow_palm_SRC016_vault, show13.js) unchanged. The wallet has answered before frame zero.
export function runShow({canvas,images,key,cost,value,audio,calm,font,register,update}){
 const g=canvas.getContext('2d'),TAU=2*Math.PI,clamp=x=>Math.min(1,Math.max(0,x)),out=x=>1-(1-clamp(x))**3,
 smooth=x=>clamp(x)**2*(3-2*clamp(x)),seed=i=>(Math.sin(i*54.12+89)*4884.356%1+1)%1;
 const colors={gold:'#ffb71e',silver:'#5bd9ff',bronze:'#ff7332'},col=colors[key]||'#ffca32';
 const tiers=cost?Object.keys(colors):[key],end=cost?2.84:2.40+.14*value;
 let w,h,x,y,u;
 function resize(){
   const d=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;u=Math.min(w,h*.88);x=w/2;y=h*.425;
   canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);g.setTransform(d,0,0,d,0,0);
 }
 function glow(cx,cy,r,color,p=1){
   if(r<.1||p<=0)return;
   const a=g.createRadialGradient(cx,cy,0,cx,cy,r);
   a.addColorStop(0,color);a.addColorStop(.24,color+'99');a.addColorStop(1,color+'00');
   g.save();g.globalAlpha=clamp(p);g.fillStyle=a;g.fillRect(cx-r,cy-r,2*r,2*r);g.restore()
 }
 function spark(a,b,r,color){
   g.save();g.translate(a,b);glow(0,0,r*1.28,color,.68);g.fillStyle='#fffceb';
   g.beginPath();for(let i=0;i<4;i++){g.rotate(TAU/4);g.moveTo(-r*.13,0);g.lineTo(0,r);g.lineTo(r*.13,0)}g.fill();g.restore()
 }
 function arc(r,phase,p,color,tilt){
   g.save();g.translate(x,y);g.rotate(tilt);g.lineCap='round';
   for(let i=0;i<36;i++){
     const z=1-i/36,a=phase-i*.062;
     g.strokeStyle=i<5?'#fffad0':color;g.lineWidth=(i===0?3:1.8)*z+.2;g.globalAlpha=p*z*z;
     g.beginPath();g.ellipse(0,0,r,r*.71,0,a-.07,a);g.stroke();
   }
   g.globalAlpha=p;spark(r*Math.cos(phase),r*.71*Math.sin(phase),u*.03*p,color);g.restore();
 }
 function blast(age,n){
   if(age<0)return;
   g.save();g.globalCompositeOperation='lighter';
   const z=clamp(age/.61);glow(x,y,u*.74,col,.8*(1-z));
   for(let j=0;j<2;j++){
     const b=clamp((age-j*.13)/.64);g.globalAlpha=(1-b)**2;
     g.strokeStyle=j?col:'#fff3c6';g.lineWidth=3*(1-b)+.2;g.beginPath();g.arc(x,y,u*.76*out(b),0,TAU);g.stroke()
   }
   for(let i=0;i<n;i++){
     const r=age/(.74+seed(i+18)*1.14);if(r>1)continue;
     const a=seed(i)*TAU,v=u*(.2+seed(i+86)*.68),dx=Math.cos(a)*v,dy=Math.sin(a)*v-.35*u;
     const px=x+r*dx,py=y+r*dy+.52*u*r*r;
     g.globalAlpha=clamp(2*(1-r));g.lineWidth=.5+seed(i+26)*2;g.strokeStyle=i%4?col:'#fffde2';
     g.beginPath();g.moveTo(px,py);g.lineTo(px-dx*.059*(1-r),py-(dy+1.04*u*r)*.059*(1-r));g.stroke();
     if(i%6===0)spark(px,py,u*.027*(1-r),col);
   }
   g.restore()
 }
 function token(px,py,size,angle,num){
   g.save();g.translate(px,py);g.rotate(angle);g.scale(size/148,size/148);
   const c=g.createLinearGradient(0,-43,0,43);
   ['#fff5bf','#ffba31','#96430c','#ffe696','#9f4812'].forEach((v,i)=>c.addColorStop(i/4,v));
   g.beginPath();g.roundRect(-74,-40,148,80,13);g.fillStyle=c;g.fill();
   const enamel=g.createLinearGradient(0,-35,0,35);enamel.addColorStop(0,'#fc5942');enamel.addColorStop(.4,'#b9051e');enamel.addColorStop(1,'#54041c');
   g.fillStyle=enamel;g.beginPath();g.roundRect(-68,-34,136,68,8);g.fill();
   g.strokeStyle='#ffce77';g.lineWidth=1.4;g.setLineDash([3,3]);
   for(const k of [-1,1]){g.beginPath();g.moveTo(k*49,-32);g.lineTo(k*49,32);g.stroke()}
   for(const side of [-1,1]){
     g.fillStyle='#ffdf8e';g.beginPath();g.ellipse(58*side,2,4.2,3.2,0,0,TAU);g.fill();
     for(let j=0;j<4;j++){g.beginPath();g.arc(58*side+2.7*(j-1.5),-3+Math.abs(j-1.5),1.15,0,TAU);g.fill()}
   }
   g.fillStyle='#fff3cb';g.textAlign='center';g.shadowColor='#500819';g.shadowOffsetY=2;
   g.font='italic 900 33px '+font;g.fillText('+'+num,0,3);
   g.font='italic 900 17px '+font;g.fillText('CREDIT',0,24);g.restore()
 }
 const sheen=document.createElement('canvas');sheen.width=sheen.height=420;
 function jewel(item,px,py,size,shine){
   const im=images[item];g.save();g.shadowBlur=15;g.shadowColor='#050619bf';g.shadowOffsetY=6;
   g.drawImage(im,px-size/2,py-size/2,size,size);g.restore();
   if(shine>0&&shine<1){
     const f=sheen.getContext('2d');f.clearRect(0,0,420,420);f.drawImage(im,0,0,420,420);
     const a=shine*790-240,b=f.createLinearGradient(a,0,a+115,32);
     for(const [offset,color]of [[0,'#ffffff00'],[.35,'#fff8c888'],[.51,'#ffffffed'],[.9,'#ffffff00']])b.addColorStop(offset,color);
     f.globalCompositeOperation='source-in';f.fillStyle=b;f.fillRect(0,0,420,420);f.globalCompositeOperation='source-over';
     g.drawImage(sheen,px-size/2,py-size/2,size,size);
   }
 }
 function draw(t){
   g.clearRect(0,0,w,h);const age=t-1.03;
   const z=clamp(t/1.03),a=smooth((z-.54)/.46);
   g.save();g.globalCompositeOperation='lighter';
   glow(x,y,u*.55,col,.26+.35*a);glow(x,h*.644,u*.28,col,.35);
   for(let i=0;i<36;i++){
     const q=(seed(i+7)+t*(.11+seed(71+i)*.14))%1;
     spark(seed(i)*w,h*(.69-.56*q),Math.sin(q*Math.PI)*u*seed(i+51)*.012,col)
   }
   const p=age<0?out(z*3):1-.77*smooth(age/1.4);
   for(let i=0;i<3;i++)arc(u*(.36+.035*i)*(1-.82*a+.94*out(age/.5)),t*5+i*2.18,p,cost?colors[tiers[i]]:col,(i-1)*.82)
   g.restore();
   if(age<0)tiers.forEach((k,i)=>{
     const angle=-Math.PI/2+i*TAU/3+TAU*smooth(z)*.96;
     const r=cost?u*.285*(1-a):0,px=x+Math.cos(angle)*r,py=y+Math.sin(angle)*r;
     glow(px,py,.26*u,colors[k],.69);
     jewel(k,px,py,u*(cost?.277:.45)*out(z*4)*(1-a*.9),(t-i*.07)*1.55)
   });
   blast(age,cost?133:89);
   if(age>=0){
     const rise=clamp(age/.55),scale=out(rise)+Math.sin(rise*Math.PI)*.16;
     if(cost){
       const size=u*(key==='belt'?.69:.57)*scale;
       jewel(key,x,y,size,(age-.39)*1.33);
       g.save();g.globalCompositeOperation='lighter';
       for(let i=0;i<4;i++){
         const a=[-.62,1.62,3.59,5.28][i],q=clamp((age-.36-i*.24)/.52);
         spark(x+Math.cos(a)*size*.39,y+Math.sin(a)*size*.31,size*.126*Math.sin(q*Math.PI),'#ffcb32')
       }g.restore()
     }else{
       let hits=0;
       for(let i=0;i<value;i++){
         const j=i-(value-1)/2,q=smooth((age-.52-i*.155)/.52),start=x+j*u*.232,high=y+Math.abs(j)*u*.072;
         const px=start+(w*.85-start)*q-Math.sin(q*Math.PI)*u*.2,py=high-(high+12)*q;
         if(q>=1){hits++;continue}
         g.save();g.globalCompositeOperation='lighter';glow(px,py,.24*u,col,.67);
         if(q>0){
           // Sample the token's actual path so no ribbons lead the token on a turn.
           for(let j=0;j<20;j++){
             const at=age-.52-i*.155;
             const point=k=>{const s=smooth((at-k*.008)/.52);
               return [start+(w*.85-start)*s-Math.sin(s*Math.PI)*u*.2,high-(high+12)*s]};
             const m=point(j),b=point(j+1),v=1-j/20;
             g.lineCap='round';g.beginPath();g.moveTo(...m);g.lineTo(...b);
             g.strokeStyle=col;g.globalAlpha=v*.29;g.lineWidth=u*v*.087;g.stroke();
             g.strokeStyle='#ffeaa0';g.globalAlpha=v*.85;g.lineWidth=u*v*.016;g.stroke();
             if(j%4===0){glow(m[0],m[1],u*.056*v,col,.23);spark(m[0]+u*.055*Math.sin(j+q*12),m[1],v*u*.014,'#fff599')}
           }
         }
         g.restore();token(px,py,u*(value===1?.56:.383)*scale*(1-.6*q),j*.23+q*.34,1)
       }
       update(hits);
       if(hits){const q=clamp((age-1.04-(hits-1)*.155)/.38);glow(w*.85,0,.23*u,'#ffb514',1-q)}
       if(hits===value)token(x,y,u*.55*out((age-1.04-(hits-1)*.155)/.21),0,value)
     }
   }
   g.save();g.globalCompositeOperation='lighter';
   glow(x,y,u*.57,'#ffdf96',clamp(1-Math.abs(age)*5));glow(x,y,u*.4,'#fffde8',clamp(1-Math.abs(age)*8));g.restore();
 }
 resize();
 const cues=[[.05,'tap',.78,.6],[.26,'coin',.84,.55],[.66,'whoosh',.83,1],[1.02,'badge',cost?.94:1.12,.94],[1.2,'gold',1.24,.56]];
 if(cost)cues.push([1.72,'gold',1.61,.42]);
 else for(let i=0;i<value;i++)cues.push([2.04+i*.155,'coin',1.15+i*.2,.65]);
 return new Promise(resolve=>{
   let time=0,last=null,idx=0,raf,done=false;
   function paint(now,finish=false){
     if(done)return;
     if(document.hidden&&!finish){last=null;return}
     time=finish?end:Math.min(end,time+(last===null?0:Math.min(.12,(now-last)/1000)));last=now;
     while(idx<cues.length&&time>=cues[idx][0]){
       const [,name,rate,gain]=cues[idx++];if(!finish)audio.play(name,{rate,gain})
     }
     draw(time);
     if(time===end){done=true;document.removeEventListener('visibilitychange',resume);resolve();return}
     raf=requestAnimationFrame(paint);
   }
   function resume(){cancelAnimationFrame(raf);last=null;if(!document.hidden)raf=requestAnimationFrame(paint)}
   document.addEventListener('visibilitychange',resume);
   register(()=>{cancelAnimationFrame(raf);paint(0,true)});
   paint(performance.now(),calm);
 })
}
