// Two independent waves. Needle-like shards reach the silhouette during hit
// stop, then the actual frame and panels tumble away using the original UVs.
function splinters24(c,r,t,gold){
  if(t>.245)return;
  const u=t/.245;
  c.save();
  c.globalAlpha=(1-u)*(1-u);
  const g=c.createRadialGradient(0,0,.16*r,0,0,.75*r);
  g.addColorStop(0,'#ff6c0000');g.addColorStop(.29,gold?'#fcff82a0':'#ff570064');
  g.addColorStop(.61,'#ff3b001a');g.addColorStop(1,'#ff550000');
  c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);
  for(let i=0;i<23;i++){
    const width=.003+.011*(.5+.5*Math.cos(i*1.38));
    const length=.17+.37*(.5+.5*Math.sin(8.41*i));
    const from=(.326+.12*u+.108*Math.cos(7.09*i))*r;
    const to=from+length*r*(1+u);
    c.rotate(2.3999);
    const lance=c.createLinearGradient(from,0,to,0);
    lance.addColorStop(0,'#fffcdc00');lance.addColorStop(.17,'#fff9c8');lance.addColorStop(.3,'#ffcb42');
    lance.addColorStop(.55,gold?'#ffbb14':'#ff5003');lance.addColorStop(1,'#f9130000');
    c.fillStyle=lance;c.beginPath();c.moveTo(from,-width*r);c.lineTo(from+.13*r,-width*r);c.lineTo(to,.011*r);c.lineTo(from+.13*r,width*r);c.lineTo(from,width*r);c.fill();
  }
  c.restore();
}
function splinters27(at,size,gold){
  const count=gold?17:26;
  const view=camera.position.distanceTo(at);
  const spacing=Math.min(1,view/(size*2.08));
  for(let i=0;i<count;i++){
    if(pieces15.length>=76)scene.remove(pieces15.shift().m);
    const a=i*2.39996+.09*Math.sin(9.*i),u=.5+.5*Math.sin(4.77*i+at.y*8);
    const dx=Math.cos(a),dy=Math.sin(a),main=i%4!==2;
    const m=new THREE.Mesh(chips15[+gold][i%3],chipMats15[+gold]);
    const reach=(main?.405+.32*u:.57+.35*u)*spacing;
    m.position.set(reach*dx,reach*dy,.70*spacing+.1*Math.cos(8.17*i)).multiplyScalar(size).applyQuaternion(camera.quaternion).add(at);
    m.quaternion.copy(camera.quaternion);
    m.rotateZ(a+.36*Math.sin(i*9));m.rotateX(.94*Math.sin(7*i));m.rotateY(.51*Math.cos(i*11));
    const width=gold?.66:main?.95:.62;
    const scale=(gold?.086+u*.109:main?.167+u*.245:.061+u*.106)*size*spacing;
    m.scale.set(scale,width*scale,width*scale);
    scene.add(m);
    const v=new V15(dx*(.9+u*2.65),1.28+dy*(1.46+u*2.53),.66*Math.cos(i*7.4)-.59).applyQuaternion(camera.quaternion);
    pieces15.push({m,v,t:0,life:.39+u*.24,spin:(i%2?-1:1)*(4+u*11),scale,width,settled:false});
  }
}
