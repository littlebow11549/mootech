// Test the exported GLB with the game's loader and mixer, independently of rendering.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
  const b = await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
  try {
    const p=await b.newPage();
    await p.route('**/motion-check',r=>r.fulfill({contentType:'text/html',body:'<body></body>'}));
    await p.goto(process.argv[2]+'/event/20261223_meow_palm/motion-check');
    const report=await p.evaluate(async field=>{
      const {CONFIG}=await import('./assets/js/config.js');
      const {director34,url}=await import('./source/3d/meow_palm_SRC035_stride/motion.js');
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
      if(field)(await import('./source/3d/meow_palm_SRC036_field/field.js')).install(CONFIG);
      const rig=(CONFIG.fighter.director36||director34)({root:scene,clips:animations},CONFIG.fighter,new T.Group());
      result.missing=rig.missing;
      // Track floor contact through real mixer cross-fades, including firing in stride.
      const skin=scene.getObjectByName('Miao_MobileMesh'),attr=skin.geometry.attributes.position;
      const pads=[[],[]],point=new T.Vector3(),support=[];
      for(let i=0;i<attr.count;i++){
        if(attr.getY(i)<.025)pads[Number(attr.getX(i)<0)].push(i);
      }
      pads[1].sort((a,b)=>attr.getY(a)-attr.getY(b));
      const floors={};
      let z=0;
      rig.place(0,0,0);
      for(let i=0;i<300;i++){
        if(i===45||i===82)rig.strike(i===45?'L':'R',.05);
        if(i===125)rig.kick();
        z-=i<30||i>108?0:(i<68?.85:3.1)/60;
        rig.update(1/60,0,z,0,false);
        rig.root.updateMatrixWorld(true);
        const y=pads.map((ids,k)=>{
          let min=1;
          for(const j of ids){
            skin.getVertexPosition(j,point).applyMatrix4(skin.matrixWorld);
            min=Math.min(min,point.y);
            if(k===1&&j===ids[0]&&i>=131&&i<=187)support.push(point.clone());
          }
          return min*1000;
        });
        const fp=floors[rig.current]??={lowMM:1e5,flightMM:-1e5};
        const height=Math.min(...y);
        fp.lowMM=Math.min(fp.lowMM,height);
        fp.flightMM=Math.max(fp.flightMM,height);
        if(!result.poses.includes(rig.current))result.poses.push(rig.current);
        if(i===47||i===84){
          result.casts.push([rig.side,rig.axis().length(),rig.palm().toArray(),rig.current]);
        }
        const face=scene.getObjectByName('Miao_MobileMesh');
        const w=face.morphTargetInfluences[face.morphTargetDictionary.blinkL];
        if(w>.95)result.expressions.push(i);
        if(!rig.foot().toArray().every(Number.isFinite))throw Error('Invalid foot transform');
      }
      result.floorByAction=floors;
      result.pivotDriftMM=Math.max(...support.map(pt=>pt.distanceTo(support[0])))*1000;
      result.frames=300;
      if(field){
        const deg=180/Math.PI,heading=()=>Math.PI-rig.root.rotation.y;
        rig.place(0,0,179/deg);
        rig.update(1/60,0,0,-179/deg,false);
        const wrap=Math.abs(heading()*deg-179);
        let peak=0;
        for(let i=0;i<180;i++){
          const old=heading();
          if(i===30||i===89)rig.strike(i===30?'L':'R',.05);
          rig.update(1/60,Math.sin(i*.04),-i*.02,i*2*Math.PI/135,false);
          peak=Math.max(peak,Math.abs(heading()-old)*deg);
        }
        result.steering={wrap,peak};
      }
      return result;
    },process.argv[3]==='field36');
    if(report.steering)assert.ok(report.steering.wrap<2&&report.steering.peak<=11/60*180/Math.PI+.0001);
    console.log(JSON.stringify(report,null,2));
    assert.deepEqual(report.missing,[]);
    assert.equal(report.clips,11);
    assert.ok(report.pivotDriftMM<.25,'support toe shifted during the sweep');
    for (const pose of Object.values(report.floorByAction)) assert.ok(pose.lowMM>-.01,"a paw went below ground");
    assert.ok(report.floorByAction.Run.flightMM>1,'run must have a flight phase');
    for(const n of ['Walk','Run','Sweep'])assert.ok(report.loops[n]<1e-5,n);
    for(const n of ['Idle','Walk','Run','Sweep','Palm_L','Palm_R'])assert.ok(report.poses.includes(n),n);
    assert.ok(report.expressions.length>0);
    for(const [side,len,position,pose] of report.casts){
      assert.ok(Math.abs(len-1)<1e-5&&position.every(Number.isFinite));
      assert.equal(pose,'Palm_'+side);
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
