/* AR-066: isolated, opt-in two-clip GLB preview. Original host remains authoritative on unsupported states. */
(function () {
  if (new URLSearchParams(location.search).get('host') !== '3d') return;
  var script = document.currentScript.src;
  var queued = { state: 'idle', win: false };
  window.addEventListener('ar066-host-state', function (event) { queued = event.detail; });
  var host = document.querySelector('.ev-host, .cs-host');
  var cfg = window.EVENT_CONFIG && window.EVENT_CONFIG.host3d;
  if (!host || !cfg) return;
  var old = Array.from(host.querySelectorAll('.ev-mascot, #mascotCanvas'));
  var canvas = document.createElement('canvas');
  canvas.className = 'ar066-host-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {position:'absolute', inset:'0', width:'100%', height:'100%', pointerEvents:'none', display:'none', zIndex:'2'});
  host.dataset.host3d = 'loading';
  var cleanup = function () {};
  async function mount() {
    var THREE = await import(new URL('../../20261223_meow_palm/assets/js/vendor/three-gltf.min.js',script).href);
    var meshopt = await import(new URL('../../20261223_meow_palm/assets/js/vendor/meshopt_decoder.min.js',script).href);
    await meshopt.MeshoptDecoder.ready;
    var renderer = new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true});
    cleanup = function () { renderer.dispose(); };
    var gltf = await new THREE.GLTFLoader().setMeshoptDecoder(meshopt.MeshoptDecoder).loadAsync(new URL(cfg.model,document.baseURI).href);
    var scene = new THREE.Scene(), root = new THREE.Group();
    root.add(gltf.scene);scene.add(root);
    gltf.scene.traverse(function(n){ if(n.isMesh)n.frustumCulled=false; });
    var key=new THREE.DirectionalLight('#fff2e7',2.6); key.position.set(-2,3,4);
    var fill=new THREE.DirectionalLight('#fff7f1',1.0);fill.position.set(3,2,1);
    scene.add(key,fill,new THREE.HemisphereLight('#ffffff','#866572',1.5));
    var mixer=new THREE.AnimationMixer(gltf.scene), acts={};
    gltf.animations.forEach(function(c){acts[c.name]=mixer.clipAction(c)});
    if(!acts.idle || !acts.joy_big)throw Error('Required AR-066 clips missing');
    acts.joy_big.setLoop(2200,1);acts.joy_big.clampWhenFinished=true;
    var current=null, killed=false, visible=true, last=0, active=false, lastState=null;
    function play(name){
      var next=acts[name]; if(!next)return;
      if(current===next && name==='idle')return;
      next.reset().play();if(current && current!==next)next.crossFadeFrom(current,.15,false);
      current=next;canvas.dataset.motion=name;
    }
    play('idle');mixer.update(0);root.updateMatrixWorld(true);
    var mn=new THREE.Vector3(Infinity,Infinity,Infinity), mx=new THREE.Vector3(-Infinity,-Infinity,-Infinity);
    root.traverse(function(n){
      if(!n.isMesh || !n.geometry)return;
      var b=n.boundingBox || n.geometry.boundingBox;
      if(!b){n.geometry.computeBoundingBox();b=n.geometry.boundingBox}
      if(!b)return;
      for(var a=0;a<2;a++)for(var i=0;i<2;i++)for(var j=0;j<2;j++){
        var v=new THREE.Vector3(a?b.max.x:b.min.x,i?b.max.y:b.min.y,j?b.max.z:b.min.z).applyMatrix4(n.matrixWorld);
        mn.min(v);mx.max(v);
      }
    });
    var size=mx.clone().sub(mn), center=mn.clone().add(mx).multiplyScalar(.5);
    if(!Number.isFinite(size.y)||size.y<=0)throw Error('Invalid AR-066 bounds');
    var camera=new THREE.PerspectiveCamera(22,1,.01,20);camera.position.set(0,0,.5/Math.tan(11*Math.PI/180));camera.lookAt(0,0,0);
    var target={left:.18,right:.82,top:.10,bottom:.90};
    var poster=new Image();poster.src=window.EVENT_CONFIG.mascot.poster;
    try{
      await poster.decode();var sample=document.createElement('canvas');sample.width=poster.naturalWidth;sample.height=poster.naturalHeight;
      var c=sample.getContext('2d',{willReadFrequently:true});c.drawImage(poster,0,0);
      var d=c.getImageData(0,0,sample.width,sample.height).data,x0=sample.width,y0=sample.height,x1=0,y1=0;
      for(var y=0;y<sample.height;y++)for(var x=0;x<sample.width;x++)if(d[(y*sample.width+x)*4+3]>24){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1);}
      if(x1>x0&&y1>y0)target={left:x0/sample.width,right:x1/sample.width,top:y0/sample.height,bottom:y1/sample.height};
    }catch(e){}
    var lastBox='';
    function resize(){
      var rect=host.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      var keyBox=[Math.round(rect.width),Math.round(rect.height),innerWidth,innerHeight].join('/');
      if(lastBox===keyBox)return;lastBox=keyBox;
      // Extend the model canvas beyond its small poster box, without moving the game layout.
      var padX=140,padTop=180,padBottom=100,w=rect.width+padX*2,h=rect.height+padTop+padBottom;
      Object.assign(canvas.style,{left:-padX+'px',top:-padTop+'px',right:'auto',bottom:'auto',width:w+'px',height:h+'px'});
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(w,h,false);
      var a=w/h;camera.aspect=a;camera.updateProjectionMatrix();
      var isRabbit=host.classList.contains('ev-host');
      var desiredHeight=Math.min(innerWidth*(isRabbit?.46:.42),isRabbit?205:195);
      var desiredX=Math.min(innerWidth,document.body.getBoundingClientRect().right)-desiredHeight*.32-6;
      var skip=document.getElementById('btnSkipSpin'),consoleEl=document.querySelector('.ev-console');
      var desiredBottom=isRabbit&&skip?skip.getBoundingClientRect().top-11:Math.min(rect.bottom-7,consoleEl?consoleEl.getBoundingClientRect().top-14:rect.bottom-7);
      var targetX=desiredX-(rect.left-padX),targetB=desiredBottom-(rect.top-padTop);
      var fit=desiredHeight/h/size.y;
      root.scale.setScalar(fit);
      root.position.set((targetX/w-.5)*a-center.x*fit,.5-targetB/h-mn.y*fit,-center.z*fit);
      renderer.render(scene,camera);
      function projected(){
        var gl=renderer.getContext(),pw=gl.drawingBufferWidth,ph=gl.drawingBufferHeight,pixels=new Uint8Array(pw*ph*4);
        gl.readPixels(0,0,pw,ph,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
        var x0=pw,y0=ph,x1=0,y1=0;
        for(var yy=0;yy<ph;yy++)for(var xx=0;xx<pw;xx++)if(pixels[(yy*pw+xx)*4+3]>48){x0=Math.min(x0,xx);x1=Math.max(x1,xx+1);y0=Math.min(y0,yy);y1=Math.max(y1,yy+1)}
        return x1>x0&&y1>y0?{cx:(x0+x1)/2/pw*w,bottom:(1-y0/ph)*h,height:(y1-y0)/ph*h}:null;
      }
      // Fit the real rendered alpha, not the T-pose bounds that exaggerate width.
      for(var attempt=0;attempt<3;attempt++){
        var b=projected();if(!b||b.height<2)break;
        var ratio=Math.min(1.4,Math.max(.7,desiredHeight/b.height));
        if(attempt<2)root.scale.multiplyScalar(ratio);
        root.position.x+=(targetX-b.cx)/h;
        root.position.y+=(b.bottom-targetB)/h;
        renderer.render(scene,camera);
      }
    }
    function show(value){
      active=value;canvas.style.display=value?'block':'none';
      old.forEach(function(el){el.style.visibility=value?'hidden':''});
      host.dataset.host3d=value?'active':'2d-fallback';
    }
    function react(detail){
      if(killed)return;
      if(detail.state==='idle'){show(true);play('idle');}
      else if(detail.state==='result' && detail.win){show(true);play('joy_big');}
      else{show(false);play('idle');}
      lastState=detail;
      last=0;resize();
    }
    mixer.addEventListener('finished',function(e){if(e.action===current)play('idle')});
    function failure(){killed=true;show(false);host.dataset.host3d='failed';canvas.remove();cleanup();}
    canvas.addEventListener('webglcontextlost',function(e){e.preventDefault();failure()});
    host.appendChild(canvas);
    var observer=new ResizeObserver(resize);observer.observe(host);
    new IntersectionObserver(function(e){visible=e[0].isIntersecting}).observe(host);
    var reduced=matchMedia('(prefers-reduced-motion: reduce)');
    window.addEventListener('ar066-host-state',function(e){react(e.detail)});
    react(queued);
    window.AR066Preview={getState:function(){return {active:active,motion:canvas.dataset.motion,clips:gltf.animations.map(function(a){return a.name}),source:cfg.model, mouthTracks:gltf.animations.map(function(a){return a.tracks.filter(function(t){return /jaw|mouth|morphTargetInfluences/i.test(t.name)}).length})}}};
    function frame(t){
      if(killed)return;
      requestAnimationFrame(frame);
      if(document.hidden||!visible||!active){last=0;return;}
      if(last&&t-last<30)return;
      var delta=last?Math.min((t-last)/1000,.1):0;last=t;
      if(!reduced.matches)mixer.update(delta);
      renderer.render(scene,camera);
    }
    requestAnimationFrame(frame);
  }
  mount().catch(function(e){cleanup();canvas.remove();old.forEach(function(el){el.style.visibility=''});host.dataset.host3d='failed';console.warn('AR-066 preview fallback:',e.message)});
})();
