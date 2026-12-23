// Prize draw and result count-up, drawn on a canvas. Painting is the archived art code (meow_palm_SRC015_reveal, reveal.js) unchanged;
// this file adds only its loading and its stand-in. The wallet has answered before anything here starts, so skipping never changes a result.
export function createReveal({ draw, canvas: c, skip, score: view, audio, calm, pictures, waitMs = 6000 }) {
  const mix=(a,b,k)=>a+(b-a)*k, clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>1-(1-clamp(x))**3, pi=Math.PI, tau=2*pi;
  let images = null, asked = null, step = null, frame = 0, x, y, w, h, unit; const g = c.getContext('2d');
  // Asked for once a round ends. Until it answers the stage stays empty; without the pictures the plain prize takes over.
  const load = () => asked || (asked = pictures().then(all => { images = all; return !!all; }, () => false));
  const ready = () => Promise.race([load(), new Promise(r => setTimeout(r, waitMs, !!images))]);
  function fit(){
    const dpr=Math.min(2,devicePixelRatio||1);
    w=c.clientWidth;h=c.clientHeight;x=w/2;y=h*.604;unit=Math.min(w,h*.6);
    c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);g.setTransform(dpr,0,0,dpr,0,0);
  }
  const seed=i=>{const z=Math.sin(i*123.47+4.42)*45893.321;return z-Math.floor(z)};
  function glow(a,b,r,col,power=1){
    if(r<=0||power<=0)return;
    const grad=g.createRadialGradient(a,b,0,a,b,r);
    grad.addColorStop(0,col);grad.addColorStop(.3,col+'88');grad.addColorStop(1,col+'00');
    g.save();g.globalAlpha=clamp(power);g.fillStyle=grad;g.fillRect(a-r,b-r,r*2,r*2);g.restore();
  }
  function glint(a,b,r){
    g.save();g.translate(a,b);g.fillStyle='#fffbe0';g.beginPath();
    for(let i=0;i<4;i++){g.rotate(pi/2);g.moveTo(0,0);g.lineTo(-r*.108,0);g.lineTo(0,r);g.lineTo(r*.108,0);g.fill()}
    g.restore();
  }
  function ring(a,b,r,alpha,col,scale=1){
    if(alpha<=0)return;
    g.save();g.translate(a,b);g.scale(1,scale);g.globalAlpha=alpha;g.strokeStyle=col;
    g.lineWidth=1+3*alpha;g.beginPath();g.arc(0,0,r,0,tau);g.stroke();g.restore();
  }
  function sparks(n,age,a,b,col,force){
    if(age<0)return;
    g.save();
    for(let i=0;i<n;i++){
      const u=age/(.58+seed(i)*1.35);if(u>1)continue;
      const theta=seed(i+120)*tau,v=unit*(.19+seed(i+250)*.57)*force;
      const dx=Math.cos(theta)*v,dy=Math.sin(theta)*v-unit*.29;
      const xx=a+dx*u,yy=b+dy*u+unit*.63*u*u;
      g.globalAlpha=clamp(2.1*(1-u));g.strokeStyle=i%3?col:'#fffedd';g.lineWidth=.6+seed(i+1)*2;
      g.beginPath();g.moveTo(xx,yy);g.lineTo(xx-dx*.06*(1-u),yy-(dy+unit*1.26*u)*.06*(1-u));g.stroke();
      if(i%7===0)glint(xx,yy,unit*.025*(1-u));
    }
    g.restore();
  }
  function beams(a,b,t,col,k,level){
    g.save();g.translate(a,b);g.rotate(t*.29);
    const ray=g.createLinearGradient(0,0,unit*.62,0);ray.addColorStop(0,'#fffdd1');ray.addColorStop(.4,col+'ad');ray.addColorStop(1,col+'00');
    g.fillStyle=ray;
    for(let i=0;i<12+level*6;i++){
      g.rotate(2.4);g.globalAlpha=clamp(k*(.105+seed(i)*.38));const r=unit*(.018+seed(i+39)*.077);
      g.beginPath();g.moveTo(0,0);g.lineTo(unit*.65,-r);g.lineTo(unit*.65,r);g.fill();
    }
    g.restore();
  }
  function medal(key,a,b,size,time){
    const img=images[key];g.save();g.translate(a,b);
    g.drawImage(img,-size/2,-size/2,size,size);
    // Sweep a band of light clipped to the alpha of the actual badge.
    const pass=clamp((time-.35)/.59);
    if(pass>0&&pass<1){
      const f=shine.getContext('2d');f.clearRect(0,0,232,232);f.drawImage(img,0,0);
      f.globalCompositeOperation='source-in';const z=pass*480-140;
      const l=f.createLinearGradient(z,0,z+68,25);
      l.addColorStop(0,'#ffffff00');l.addColorStop(.5,'#ffffffe6');l.addColorStop(1,'#ffffff00');
      f.fillStyle=l;f.fillRect(0,0,232,232);f.globalCompositeOperation='source-over';
      g.drawImage(shine,-size/2,-size/2,size,size);
    }
    g.globalCompositeOperation='lighter';
    for(let i=0;i<3;i++){
      const u=Math.sin(clamp((time-.24-i*.29)*2.75)*pi);
      const px=[-.34,.36,.19][i]*size,py=[-.3,-.29,.37][i]*size;
      glow(px,py,u*size*.2,'#fffaaa');glint(px,py,u*size*.19);
    }
    g.restore();
  }
  const shine=document.createElement('canvas');shine.width=shine.height=232;
  const tiers={empty:['#99b0cc',0],bronze:['#ff672d',1],silver:['#47cdff',2],gold:['#ffb015',3]};
  function paint(key,time){
    const [col,n]=tiers[key]||tiers.gold,opening=key!=='closed';
    const burst=.61+.075*n,age=time-burst,k=opening?ease((age+.055)/.35):0;
    const power=opening?Math.sin(pi*clamp(time/burst)):0;
    const scale=unit*(.69-(n?.226:.018)*k),a=x+power*3*Math.sin(time*82);
    const ground=y-unit*.027*power,source=ground-scale*.335;
    const fly=clamp(age/.49),my=mix(source,h*.296,ease(fly))-unit*.052*Math.sin(pi*fly);
    g.clearRect(0,0,w,h);
    g.save();g.globalCompositeOperation='lighter';
    glow(x,y-unit*.17,unit*.53,'#316dee',.43);
    if(n&&k>0){
      const amp=k*(1-.64*clamp((age-.28)/1.2));
      glow(x,my,unit*.54,col,amp);beams(x,my,time,col,amp,n);
      for(let j=0;j<n;j++){const u=clamp((age-.15-j*.105)/.66);if(u>0)ring(x,my,unit*(.08+.5*ease(u)),(1-u)**2,col)}
    }
    for(let i=0;i<34;i++){
      const p=(seed(i)+time*(.12+seed(45+i)*.3))%1;
      const xx=seed(214+i)*w,yy=y-p*h*.52;
      g.globalAlpha=.67*Math.sin(p*pi);glint(xx,yy,1+seed(i+114)*3);
    }
    g.restore();
    g.save();g.translate(x,ground);g.scale(1,.16);glow(0,0,scale*.57,'#00000a');g.restore();
    const index=Math.round(16*ease((time-burst+.06)/.39));
    g.drawImage(images['lid'+index],a-scale*.5,ground-scale*.891,scale,scale);
    g.save();g.globalCompositeOperation='lighter';
    if(opening){
      const flash=Math.max(0,1-Math.abs(age-.075)*4.1);
      glow(x,source,scale*(.22+.42*flash),n?col:'#8ca5cb',.74*power+flash+(n?.28*k:0));
      g.save();g.translate(x,source);g.scale(1,.09);
      glow(0,0,scale*.56,'#ffe8a7',power+flash);g.restore();
      if(n&&age>=0){
        const grad=g.createLinearGradient(0,source,0,my);grad.addColorStop(0,col+'bf');grad.addColorStop(1,col+'00');
        g.fillStyle=grad;g.globalAlpha=k;g.beginPath();g.moveTo(x-scale*.23,source);g.lineTo(x-unit*.33,my);g.lineTo(x+unit*.33,my);g.lineTo(x+scale*.23,source);g.fill();g.globalAlpha=1;
        ring(x,ground,unit*ease(age/.58)*.68,1-clamp(age/.58),col,.22);
      }
      sparks(n?40+n*25:12,age,x,source,col,n?1:.37);
      if(n&&age>.19)sparks(n*22,age-.19,x,my,col,.95);
      if(n===3&&age>.43)sparks(42,age-.43,x,my,'#ffe49b',1.1);
      // Staggered orbital trails and secondary glints around the badge.
      if(n&&age>.12){
        for(let j=0;j<n;j++){
          const q=clamp((age-.12-.075*j)/1.18);
          if(q<=0||q>=1)continue;
          const radius=unit*(.22+.12*q+.035*j),angle=q*5.4+j*tau/n;
          g.save();g.translate(x,my);g.rotate((j-1)*.75-.3);
          for(let i=0;i<28;i++){
            const m=angle-i*.047;
            g.strokeStyle=i<4?'#fffacc':col;g.globalAlpha=Math.sin(pi*q)*(1-i/28)**2;
            g.lineWidth=(1-i/28)*3;g.beginPath();g.ellipse(0,0,radius,radius*.73,0,m-.052,m);g.stroke();
          }
          const u=radius*Math.cos(angle),v=radius*.73*Math.sin(angle);
          glow(u,v,unit*.078,col,Math.sin(pi*q));g.globalAlpha=Math.sin(pi*q);glint(u,v,unit*.061);g.restore();
        }
      }
      glow(x,source,unit*.5,'#fff8d6',flash*(n?.85:.23));
    }else glint(a-.23*scale,source-.22*scale,scale*.048);
    g.restore();
    if(n&&age>0&&opening){
      const size=unit*(.379+n*.027)*(ease(fly)+.12*Math.sin(pi*fly));
      medal(key,x,my,size,age);
    }
  }
  function timeline(duration,draw,cues){
    return new Promise(resolve=>{
      let time=0,last=0,idx=0,done=false;
      function tick(now,instant=false){
        if(done)return;
        if(!instant&&document.hidden){last=0;return}
        time=instant?duration:Math.min(duration,time+(last?Math.min(.1,(now-last)/1000):0));last=now;
        while(idx<cues.length&&time>=cues[idx][0]){
          const [,name,rate=1,gain=1]=cues[idx++];if(!instant)audio.play(name,{rate,gain});
        }
        draw(time);
        if(time>=duration){done=true;step=null;resolve();return}
        frame=requestAnimationFrame(tick);
      }
      step=tick;tick(performance.now(),calm());
    });
  }
  document.addEventListener('visibilitychange',()=>{if(step){cancelAnimationFrame(frame);if(!document.hidden)frame=requestAnimationFrame(step)}});
  skip.addEventListener('click',()=>{if(step){cancelAnimationFrame(frame);step(0,true)}});
  let still='closed';
  new ResizeObserver(()=>{if(!c.clientWidth)return;fit();if(!step&&images)paint(still,still==='closed'?0:3)}).observe(c);
  // film: the canvas shows the chest; plain: the page's own prize picture does; wait: neither yet.
  const mode=name=>{draw.dataset.show=name};
  async function reset(){
    still='closed';mode(images?'film':'wait');const film=await ready();
    if(step||draw.dataset.show!=='wait'&&!images)return;mode(film?'film':'plain');if(film&&c.clientWidth){fit();paint(still,still==='closed'?0:3)}
  }
  async function play(key){
    if(!await ready()){mode('plain');audio.play(key==='empty'?'empty':'badge');return}
    mode('film');still=key;fit();const n=tiers[key][1],b=.61+.075*n;
    const cues=[[0,'tap',.73],[.21,'coin',.75,.55],[b-.16,'whoosh',1.25],[b,n?'badge':'empty',n?.78+.1*n:1]];
    if(n>=2)cues.push([b+.26,'gold',n===3?1.13:1.37,.55]);
    if(n===3)cues.push([b+.53,'gold',1.57,.43]);
    draw.classList.add('is-rolling');skip.hidden=false;
    await timeline(n?b+1.63:b+.81,z=>paint(key,z),cues);
    skip.hidden=true;draw.classList.remove('is-rolling');
  }
  function score(points,draws,carry){
    const f=view.points,r=view.draws,p=view.carry;
    const cues=Array.from({length:7},(_,i)=>[i*.085,'tap',.86+i*.13,.42]);
    cues.push([.7,'coin',1,.65]);if(draws)cues.push([1,'gold',1.2,.66]);
    return timeline(1.23,z=>{
      f.textContent=Math.round(points*ease(z/.73));f.style.transform='scale('+(1+.13*Math.sin(pi*clamp((z-.66)/.27)))+')';
      r.textContent=Math.round(draws*ease((z-.71)/.38));p.textContent=z>.97?carry:'–';
    },cues);
  }
  return {load,reset,play,score};
}
