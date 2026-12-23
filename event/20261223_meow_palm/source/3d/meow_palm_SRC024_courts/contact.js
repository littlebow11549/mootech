// A ring of splinters leaves the actual striking paw visible through its centre.
function splinters24(c,r,t,gold){
  const u=Math.min(1,t/.26);
  const s=r*(.91+.25*Math.sin(Math.PI*u));
  c.save();
  c.globalAlpha=1-u*u;
  for(let j=0;j<38;j++){
    const a=j*2.39996,L=.37+.27*Math.cos(7.34*j),w=.009+.041*(.5+.5*Math.cos(j*13.43));
    const inner=.274+u*.16;
    c.save();c.rotate(a);
    const g=c.createLinearGradient(s*inner,0,s*(L+inner),0);
    g.addColorStop(0,'#ff4300');g.addColorStop(.31,gold?'#ffffba':'#ffbe22');g.addColorStop(1,'#ff5e0000');
    c.fillStyle=g;
    c.beginPath();c.moveTo(s*inner,0);c.lineTo(s*(inner+.06),-w*s);c.lineTo(s*(inner+L),.021*s);c.lineTo(s*(inner+.11),s*w*.51);c.fill();
    c.restore();
  }
  c.restore();
}
