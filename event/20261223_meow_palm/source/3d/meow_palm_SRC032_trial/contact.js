const ease = x => 1 - Math.pow(1 - x, 3);
// Keep the keyed frames and original alpha. Compute the warm palette once,
// outside the render loop. The unmodified blue sheets are reserved for cuts.
function amber(original){
  const surface=document.createElement('canvas');
  surface.width=original.width; surface.height=original.height;
  const paint=surface.getContext('2d');
  paint.drawImage(original,0,0);
  const frame=paint.getImageData(0,0,surface.width,surface.height), data=frame.data;
  for(let i=0;i<data.length;i+=4){
    if(!data[i+3])continue;
    const hot=data[i]/255, mid=data[i+1], peak=data[i+2];
    data[i]=Math.min(255,peak*1.22);
    data[i+1]=mid*(.57+.37*hot);
    data[i+2]=peak*(.018+.68*hot**3);
  }
  paint.putImageData(frame,0,0);
  return surface;
}
const cut = new Path2D('M0 73 L23 48 4 50 49 29 36 33 88 9 72 25 100 8 86 47 64 65 79 62 39 90Z');
function recoil(c, span, age, gold, beam) {
  const wave = age / .64;
  const edge = beam ? '#35cfff' : gold ? '#ffba32' : '#ff752e';
  c.save();
  c.rotate(-.07);
  const radius = span * (.28 + 1.02 * ease(wave)) * .48;
  c.globalAlpha = .7 * Math.min(1, wave/.2) * (1-wave);
  c.lineWidth = Math.max(1, .013*span*(1-wave));
  c.strokeStyle = edge;
  c.shadowColor = edge;
  c.shadowBlur = 9;
  c.beginPath();
  c.ellipse(0, 0, radius, radius/2.9, 0, 0, Math.PI*2);
  c.stroke();
  c.restore();
  if (age >= .48) return;
  const u = age / .48, k = ease(u);
  c.save();
  c.globalAlpha = .92 * Math.min(u/.29, (1-u)/.71);
  c.rotate(-Math.PI/10);
  c.scale(span*(.32+.76*k)/100, span*.00165);
  c.translate(-75+31*k, -40-21*k);
  const streak = c.createLinearGradient(4,0,92,0);
  streak.addColorStop(0,'#ff752e00');
  streak.addColorStop(.30, edge);
  streak.addColorStop(.61,beam?'#e2ffff':'#fff1aa');
  streak.addColorStop(.76,'#ffffff55');
  streak.addColorStop(1,'#ffffff00');
  c.fillStyle = streak;
  c.fill(cut);
  c.restore();
}

export function hitSheets(star15, arc15){
  const palmStar=amber(star15),palmArc=amber(arc15);
  return function paint(c,sheet,W,r,t,gold,beam){
    const diameter = Math.min(W*(gold ? .51 : .42), Math.max(.23*W, r*1.72));
    if(t<.36){
      const span=diameter;
      sheet(beam?star15:palmStar,Math.min(8,Math.floor(t/.04)),span,span,1);
      if(gold)sheet(beam?arc15:palmArc,Math.min(8,Math.floor(t/.04)),span*1.3,span*1.3*290/384,.94);
      c.globalAlpha=1;
      const glow=c.createRadialGradient(0,0,0,0,0,r*(.6+t*2));
      glow.addColorStop(0,beam?'#c7f9ff':gold?'#fffada':'#ffe5b1');glow.addColorStop(.39,beam?'#06aeffbb':gold?'#ffb119aa':'#ff672776');glow.addColorStop(1,'#ff662000');
      c.fillStyle=glow;c.globalAlpha=.52*Math.max(0,1-t*5.5);c.fillRect(-r*2,-r*2,r*4,r*4);
    }
    recoil(c, diameter*1.33, t, gold, beam);
  };
}
