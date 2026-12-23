// Import with ?trial=36&dev=1 on localhost, then run sample(MeowPalm, 300) during play.
// Measure presented scheduling intervals, never the offline recording clock.
export async function sample(m,n=30){
  const v=m.view,gl=v.renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
  const device=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
  const rows=[],raf=()=>new Promise(requestAnimationFrame);
  for(let i=0;i<4;i++)await raf();
  let last=await raf(),frame=v.stats.frame;
  for(let i=0;i<n;i++){
    const t=await raf(),s=v.stats;
    if(m.screen!=='play'||s.frame<=frame||document.hidden||gl.isContextLost())throw Error('interrupted sample');
    rows.push({ms:+(t-last).toFixed(2),tris:s.triangles,calls:s.calls,pose:v.body.current,x:m.walker.x,z:m.walker.z});
    last=t;frame=s.frame;
  }
  const times=rows.map(x=>x.ms).sort((a,b)=>a-b);
  return {stage:m.stage,device,viewport:[innerWidth,innerHeight,devicePixelRatio],buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],
    fps:+(1000*n/times.reduce((a,b)=>a+b)).toFixed(2),p95:times[Math.ceil(.95*n)-1],maxCalls:Math.max(...rows.map(x=>x.calls)),
    maxTriangles:Math.max(...rows.map(x=>x.tris)),rows};
}
