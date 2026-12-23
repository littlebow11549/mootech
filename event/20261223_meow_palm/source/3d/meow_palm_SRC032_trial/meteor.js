// 14 original 512² frames, 40 ms each. Frame 3 lands at (130,468).
export async function loadMeteor(){
  const atlas=new Image();
  atlas.src=new URL('./meteor.webp',import.meta.url).href;
  await atlas.decode();
  function streak(c,age,x,y,width,angle,alpha){
    const frame=Math.floor(age/.04);
    if(frame<0||frame>=14)return;
    c.save();
    c.translate(x,y);c.rotate(angle);c.scale(width/512,width/512);
    c.globalAlpha=alpha;
    c.globalCompositeOperation='screen';
    c.drawImage(atlas,512*(frame%4),512*Math.floor(frame/4),512,512,-130,-468,512,512);
    c.restore();
  }
  const sat=v=>Math.min(1,Math.max(0,v));
  const smooth=v=>sat(v)**2*(3-2*sat(v));
  function bloom(c,x,y,r,alpha){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'#eaffff');g.addColorStop(.14,'#1efaff');
    g.addColorStop(.42,'#0069ff9c');g.addColorStop(1,'#001cfe00');
    c.save();c.globalAlpha*=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
  }
  return function meteor(c,t,w,h,cy,tx,ty,sw,slash,hits,screen){
    c.save();c.globalCompositeOperation='screen';
    const charge=smooth(t/.28)*(1-smooth((t-.4)/.18));
    if(charge>0){
      bloom(c,tx,ty,w*.2,charge*.92);
      // A ribbon grows from the heel rather than a line through the centre.
      for(let i=0;i<5;i++){
        const line=new Path2D();
        line.moveTo(-.08*w,ty+.155*h+.013*w*i);
        line.quadraticCurveTo(.21*w,ty+(.13+.02*i)*w,tx,ty);
        c.lineWidth=w*(i===0?.016:.003);
        c.strokeStyle=i?'#53eeff':'#1677ff';c.globalAlpha=charge*(i?.6:.94);c.stroke(line);
      }
    }
    const {radius,fade,travel}=waveProfile(t);
    if(fade>0){
      const x=tx*(1-slash)+w*.5*slash;
      const y=ty*(1-slash)+cy*slash-h*.108*smooth((travel-.37)/.63);
      const r=w*radius;
      c.save();c.translate(x,y);c.rotate((sw-.6)*.23);
      const curve=u=>.39*r*(u*u*1.14-.48);
      // The trailing edge is thick at the centre and thins to nothing at the tips.
      for(const [inset,depth,col,opacity] of [[-.031,.43,'#062bff',.47],[0,.28,'#036aff',.83],[0,.172,'#00beff',.91],[.003,.066,'#7fffff',1],[0,.028,'#ffffff',1]]){
        const path=new Path2D();
        for(let i=-40;i<=40;i++){const u=i/40;path.lineTo(u*r,curve(u)+r*inset*(1-u*u))}
        for(let i=40;i>=-40;i--){const u=i/40;path.lineTo(u*r,curve(u)+r*(inset+depth)*(1-u*u))}
        c.globalAlpha=fade*opacity;c.fillStyle=col;c.fill(path);
      }
      // Project each luminous head onto the moving edge. Follow its tangent as it crosses the frame.
      for(let i=0;i<3;i++){
        const age=t-.239-i*.11;
        const u=[-.53,.12,.74][i], angle=Math.atan(.89*u);
        streak(c,age,r*u,curve(u),r*1.39,angle-2.17,fade*.94);
        if(age>.07&&age<.28){
          c.globalAlpha=fade;
          bloom(c,r*u,curve(u),r*.36,Math.sin(Math.PI*(age-.07)/.21)*.95);
        }
      }
      for(let i=0;i<22;i++){
        const a=(t*3.6+i*.618)%1,u=2*a-1,src=curve(u);
        const len=.08+.12*Math.cos(i*2)**2;
        c.globalAlpha=fade*(1-u*u)*.76;c.strokeStyle=i%2?'#65ffff':'#268dff';
        c.lineWidth=r*(.003+.003*(i%3));
        c.beginPath();c.moveTo(r*u,src+r*(i%6)*.04);
        c.lineTo(r*(u-len),curve(u-len)+r*(i%6)*.047);c.stroke();
      }
      c.restore();
    }
    // The unrotated fall touches the crate at the exact split time.
    for(const hit of hits){
      const age=t-hit.at+.12;
      if(age<0||age>=.56)continue;
      const [x,y,visible]=screen(hit.point);
      if(visible&&x>-.18*w&&x<1.18*w)
        streak(c,age,x,y,w*(hit.target.kind==='gold'?.59:.48),-.09,.98);
    }
    c.restore();
  };
}

// Height and span grow together. Only luminance fades at the far end.
export function waveProfile(t){
  const travel=Math.max(0,Math.min(1,(t-.24)/.88));
  const radius=.075+.875*travel*(1.32-.32*travel);
  const alpha=Math.min(1,travel*8,(1-travel)*2.85);
  return {travel,radius,fade:alpha*alpha*(3-2*alpha)};
}
