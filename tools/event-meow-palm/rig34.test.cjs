// Test the exported GLB with the game's loader and mixer, independently of rendering.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
  const b = await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
  try {
    const p=await b.newPage();
    await p.route('**/motion-check',r=>r.fulfill({contentType:'text/html',body:'<body></body>'}));
    await p.goto(process.argv[2]+'/event/20261223_meow_palm/motion-check');
    const report=await p.evaluate(async()=>{
      const {CONFIG}=await import('./assets/js/config.js');
      const {director34,url}=await import('./source/3d/meow_palm_SRC034_miao/motion.js');
      const T=await import('./assets/js/vendor/three-gltf.min.js');
      const {scene,animations}=await new T.GLTFLoader().loadAsync(url);
      const result={loops:{},clips:animations.length,missing:[],casts:[],poses:[],expressions:[]};
      for(const name of ['Walk','Run','Sweep']){
        let delta=0;
        for(const t of animations.find(c=>c.name==='Miao_'+name).tracks){
          const n=t.getValueSize(),a=t.values;
          for(let i=0;i<n;i++)delta=Math.max(delta,Math.abs(a[i]-a[a.length-n+i]));
        }
        result.loops[name]=delta;
      }
      const rig=director34({root:scene,clips:animations},CONFIG.fighter,new T.Group());
      result.missing=rig.missing;
      let z=0;
      rig.place(0,0,0);
      for(let i=0;i<300;i++){
        if(i===45||i===82)rig.strike(i===45?'L':'R',.05);
        if(i===125)rig.kick();
        z-=i<30||i>108?0:(i<68?.85:3.1)/60;
        rig.update(1/60,0,z,0,false);
        if(!result.poses.includes(rig.current))result.poses.push(rig.current);
        if(i===47||i===84){
          result.casts.push([rig.side,rig.axis().length(),rig.palm().toArray(),rig.current]);
        }
        const face=scene.getObjectByName('Miao_MobileMesh');
        const w=face.morphTargetInfluences[face.morphTargetDictionary.blinkL];
        if(w>.95)result.expressions.push(i);
        if(!rig.foot().toArray().every(Number.isFinite))throw Error('Invalid foot transform');
      }
      return result;
    });
    console.log(JSON.stringify(report,null,2));
    assert.deepEqual(report.missing,[]);
    assert.equal(report.clips,11);
    for(const n of ['Walk','Run','Sweep'])assert.ok(report.loops[n]<1e-5,n);
    for(const n of ['Idle','Walk','Run','Sweep','Palm_L','Palm_R'])assert.ok(report.poses.includes(n),n);
    assert.ok(report.expressions.length>0);
    for(const [side,len,position,pose] of report.casts){
      assert.ok(Math.abs(len-1)<1e-5&&position.every(Number.isFinite));
      assert.equal(pose,'Palm_'+side);
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
