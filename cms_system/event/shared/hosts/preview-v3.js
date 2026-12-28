/* AR-066 V3: repaired source-model surfaces and character-specific presentation; default, V1 and V2 untouched. */
(function () {
  if (new URLSearchParams(location.search).get('host') !== '3d-v3') return;
  var script = document.currentScript.src;
  var queued = { state: 'idle', win: false };
  window.addEventListener('ar066-host-state', function (event) { queued = event.detail; });
  var host = document.querySelector('.ev-host, .cs-host');
  var cfg = window.EVENT_CONFIG && window.EVENT_CONFIG.host3dV3;
  if (!host || !cfg) return;
  var old = Array.from(host.querySelectorAll('.ev-mascot, #mascotCanvas'));
  var canvas = document.createElement('canvas');
  canvas.className = 'ar066-host-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {position:'absolute', inset:'0', width:'100%', height:'100%', pointerEvents:'none', display:'none', zIndex:'2'});
  host.dataset.host3d = 'loading';
  var cleanup = function () {};
  async function mount() {
    var THREE = await import(new URL('vendor/three-host-v2.min.js',script).href);
    var meshopt = await import(new URL('../../20261223_meow_palm/assets/js/vendor/meshopt_decoder.min.js',script).href);
    await meshopt.MeshoptDecoder.ready;
    var renderer = new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true});
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=4;renderer.toneMappingExposure=host.classList.contains("ev-host")?1.10:.93;
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=1;
    var envRT=null;
    cleanup = function () { if(envRT)envRT.dispose(); renderer.dispose(); };
    var gltf = await new THREE.GLTFLoader().setMeshoptDecoder(meshopt.MeshoptDecoder).loadAsync(new URL(cfg.model,document.baseURI).href);
    var scene = new THREE.Scene(), root = new THREE.Group();
    root.add(gltf.scene);scene.add(root);
    var isRabbit=host.classList.contains('ev-host');
    gltf.scene.traverse(function(n){ if(n.isMesh){n.frustumCulled=false;n.castShadow=true;n.receiveShadow=!isRabbit;} });
    // Same four soft studio panels as the reviewed source; warm stage key + cool fill retain white fur / velvet colour.
    var environment=new THREE.Scene();environment.background=new THREE.Color(isRabbit?0x6a635c:0x765540);
    function panel(x,y,z,sx,sy,col,intensity){
      var mat=new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide});
      mat.color.multiplyScalar(intensity);
      var mesh=new THREE.Mesh(new THREE.PlaneGeometry(sx,sy),mat);
      mesh.position.set(x,y,z);mesh.lookAt(0,0,0);environment.add(mesh);
    }
    panel(-3,3,3,2.3,5,0xffe3bc,3);
    panel(3,1,3,2,4,isRabbit?0xb7d9ff:0xffe4cd,isRabbit?2.5:1.7);
    panel(0,4,-2,3.8,1.2,isRabbit?0xf8d7ac:0xffe9c5,isRabbit?3.2:3.6);
    panel(0,0,-5,3,3,isRabbit?0x7693b7:0xb17f55,isRabbit?1.4:.8);
    var pmrem=new THREE.PMREMGenerator(renderer);
    envRT=pmrem.fromScene(environment,.035,.1,100,{size:128});scene.environment=envRT.texture;
    pmrem.dispose();environment.traverse(function(o){if(o.isMesh){o.geometry.dispose();o.material.dispose();}});
    var key=new THREE.DirectionalLight(0xffead0,2.0);key.position.set(-3.2,5,4.2);key.castShadow=true;
    key.shadow.mapSize.set(512,512);key.shadow.camera.left=-1;key.shadow.camera.right=1;key.shadow.camera.top=1;key.shadow.camera.bottom=-1;key.shadow.bias=-.0001;key.shadow.normalBias=.0015;key.shadow.radius=2;
    var fill=new THREE.DirectionalLight(isRabbit?0xb7d8ff:0xffd7bc,isRabbit?1.7:1.15);fill.position.set(4.4,2.8,4.1);
    var rim=new THREE.DirectionalLight(isRabbit?0xffd1a0:0xffdfa9,isRabbit?2.4:2.2);rim.position.set(.8,4,-4);
    scene.add(key,fill,rim,new THREE.HemisphereLight(isRabbit?0xcce6ff:0xfff3e9,isRabbit?0x534739:0x654637,isRabbit?1.3:.85));
    // Transparent Three.js shadow receiver, using bundled stock shadow shaders rather than a flat image overlay.
    var shadowUniforms=THREE.cloneUniforms(THREE.ShaderLib.shadow.uniforms);
    shadowUniforms.color.value.set(0x482509);shadowUniforms.opacity.value=.36;
    var shadowMat=new THREE.ShaderMaterial({uniforms:shadowUniforms,vertexShader:THREE.ShaderLib.shadow.vertexShader,fragmentShader:THREE.ShaderLib.shadow.fragmentShader,lights:true,fog:true,transparent:true,depthWrite:false});
    var shadowPlane=new THREE.Mesh(new THREE.PlaneGeometry(1,1),shadowMat);shadowPlane.rotation.x=-Math.PI/2;shadowPlane.receiveShadow=true;shadowPlane.visible=false;scene.add(shadowPlane);
    // Small feathered contact darkening at actual ground anchor. It is drawn in 3D coordinates and moves with the camera.
    var texCanvas=document.createElement('canvas');texCanvas.width=128;texCanvas.height=128;
    var tx=texCanvas.getContext('2d'),gr=tx.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(48,22,6,.24)');gr.addColorStop(.52,'rgba(48,22,6,.13)');gr.addColorStop(1,'rgba(48,22,6,0)');tx.fillStyle=gr;tx.fillRect(0,0,128,128);
    var tex=new THREE.Texture(texCanvas);tex.needsUpdate=true;tex.colorSpace=THREE.SRGBColorSpace;
    var contact=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false}));contact.rotation.x=-Math.PI/2;contact.visible=false;scene.add(contact);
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
    // Keep two original animations; add shoulder relaxation only to idle.
    var relaxed=[];
    gltf.scene.traverse(function(n){if(isRabbit && n.isBone && /upper_arm/i.test(n.name)){var wp=n.getWorldPosition(new THREE.Vector3());relaxed.push({bone:n,sign:wp.x>0?-1:1,saved:null});}});
    function undoRelax(){relaxed.forEach(function(v){if(v.saved){v.bone.quaternion.copy(v.saved);v.saved=null;}});} function relaxIdle(){
      if(current!==acts.idle)return;
      relaxed.forEach(function(v){var bone=v.bone; v.saved=bone.quaternion.clone();
        var worldToParent=bone.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
        var axis=new THREE.Vector3(0,0,1).applyQuaternion(worldToParent);
        bone.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(axis,v.sign*.16));
      });
    }
    play('idle');mixer.update(0);root.updateMatrixWorld(true);relaxIdle();root.updateMatrixWorld(true);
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
    var camera=new THREE.OrthographicCamera(-.5,.5,.5,-.5,.01,20);camera.position.set(0,isRabbit?.30:.10,3.2);camera.lookAt(0,0,0);
    var lastBox='';
    function resize(){
      var rect=host.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      var keyBox=[Math.round(rect.width),Math.round(rect.height),innerWidth,innerHeight].join('/');
      if(lastBox===keyBox)return;lastBox=keyBox;
      // Extend the model canvas beyond its small poster box, without moving the game layout.
      var padX=140,padTop=180,padBottom=100,w=rect.width+padX*2,h=rect.height+padTop+padBottom;
      Object.assign(canvas.style,{left:-padX+'px',top:-padTop+'px',right:'auto',bottom:'auto',width:w+'px',height:h+'px'});
      renderer.setPixelRatio(isRabbit?Math.min(devicePixelRatio||1,1.5):Math.min(Math.max(devicePixelRatio||1,1.75),2));renderer.setSize(w,h,false);
      var a=w/h;camera.left=-a/2;camera.right=a/2;camera.updateProjectionMatrix();
      var desiredHeight=Math.min(innerWidth*(isRabbit?.57:.61),isRabbit?236:270);
      var desiredX=Math.min(innerWidth,document.body.getBoundingClientRect().right)-desiredHeight*.38-7;
      var skip=document.getElementById('btnSkipSpin'),consoleEl=document.querySelector('.ev-console');
      var desiredBottom=isRabbit&&skip?skip.getBoundingClientRect().top-11:Math.min(rect.bottom-7,consoleEl?consoleEl.getBoundingClientRect().top-12:rect.bottom-7);
      var targetX=desiredX-(rect.left-padX),targetB=desiredBottom-(rect.top-padTop);
      var fit=desiredHeight/h/size.y;
      root.scale.setScalar(fit);
      root.position.set((targetX/w-.5)*a-center.x*fit,.5-targetB/h-mn.y*fit,-center.z*fit);
      shadowPlane.visible=false;contact.visible=false;renderer.render(scene,camera);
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
      var scale=root.scale.x,y=root.position.y+mn.y*scale-.002,x=root.position.x+center.x*scale;
      shadowPlane.position.set(x,y,0);shadowPlane.scale.set(Math.max(.38,desiredHeight/h*1.6),Math.max(.3,desiredHeight/h*1.35),1);
      contact.position.set(x,y+.001,0.02);contact.scale.set(desiredHeight/h*.72,desiredHeight/h*.42,1);
      key.target.position.set(x,y+desiredHeight/h*.48,0);scene.add(key.target);
      shadowPlane.visible=true;contact.visible=true;renderer.render(scene,camera);
      canvas.dataset.apparentHeight=String(Math.round(desiredHeight));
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
    window.AR066Preview={getState:function(){return {version:'v3',pmrem:!!scene.environment,toneMapping:renderer.toneMapping,shadowEnabled:renderer.shadowMap.enabled,apparentHeight:canvas.dataset.apparentHeight,active:active,motion:canvas.dataset.motion,clips:gltf.animations.map(function(a){return a.name}),source:cfg.model, mouthTracks:gltf.animations.map(function(a){return a.tracks.filter(function(t){return /jaw|mouth|morphTargetInfluences/i.test(t.name)}).length})}}};
    var qaFrozen=false;if(location.hostname==='127.0.0.1'){window.AR066Preview.qaPose=function(name,t){qaFrozen=true;undoRelax();play(name);mixer.setTime(t);root.updateMatrixWorld(true);relaxIdle();renderer.render(scene,camera)};window.AR066Preview.qaResume=function(){qaFrozen=false;};}
    function frame(t){
      if(killed)return;
      requestAnimationFrame(frame);
      if(document.hidden||!visible||!active){last=0;return;}
      if(last&&t-last<30)return;
      var delta=last?Math.min((t-last)/1000,.1):0;last=t;
      if(!reduced.matches&&!qaFrozen){undoRelax();mixer.update(delta);root.updateMatrixWorld(true);relaxIdle();}
      renderer.render(scene,camera);
    }
    requestAnimationFrame(frame);
  }
  mount().catch(function(e){cleanup();canvas.remove();old.forEach(function(el){el.style.visibility=''});host.dataset.host3d='failed';console.warn('AR-066 preview fallback:',e.message)});
})();


