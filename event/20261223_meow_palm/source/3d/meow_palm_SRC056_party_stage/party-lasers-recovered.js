// Recovered from the previously authored R5 implementation after interrupted archive.
// NOT the original byte-identical file; it needs re-testing with the recovered/rebuilt stage GLB.
// Visual-only, no independent clock, ledger or game logic.
export function createPartyLasers(THREE, root, camera, {bpm=139}={}) {
  const fixtures=[];
  root.updateMatrixWorld(true);
  root.traverse(o=>{
    const m=/^LASER_(\d+)$/.exec(o.name);if(!m)return;
    const p=new THREE.Vector3();o.getWorldPosition(p);root.worldToLocal(p);
    fixtures.push({index:+m[1],p,upper:p.y>3,a:Math.atan2(p.z,p.x)});
  });
  fixtures.sort((a,b)=>a.index-b.index);
  const bands=7,count=fixtures.length*bands;
  const shape=new THREE.BoxGeometry(1,1,1),Attr=shape.attributes.position.constructor;
  shape.setIndex(null);
  const posAttr=new Attr(new Float32Array(count*6*3),3),uvAttr=new Attr(new Float32Array(count*6*2),2),colorAttr=new Attr(new Float32Array(count*6*3),3);
  const position=posAttr.array,uv=uvAttr.array,color=colorAttr.array;
  shape.setAttribute('position',posAttr);shape.setAttribute('uv',uvAttr);shape.setAttribute('color',colorAttr);shape.deleteAttribute('normal');shape.clearGroups();
  const strength={value:.70},clock={value:0},wash={value:.55},changed=[];
  root.traverse(o=>{
    if(!o.isMesh||!/^Party_(floor|paw|led|rearled|gold|brass|steel|boothface|speakerface|railface)$/.test(o.name))return;
    const old=o.material,m=o.material=old.clone();changed.push([o,old,m]);
    if(/^Party_(gold|brass|steel|boothface|speakerface|railface)$/.test(o.name)){
      const tinted=o.name==='Party_gold'||o.name==='Party_brass';
      m.onBeforeCompile=s=>{
        s.uniforms.partyClock=clock;s.uniforms.partyWash=wash;
        s.fragmentShader='uniform float partyClock;uniform float partyWash;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
          vec3 V=normalize(vViewPosition);float rim=pow(1.-clamp(abs(dot(normal,V)),0.,1.),2.);
          vec3 H=normalize(V+normalize(vec3(.42,.72,.6)));float shine=pow(max(dot(normal,H),0.),14.);
          vec3 reflected=reflect(-V,normal);float stripe=exp(-12.*pow(reflected.y-.52,2.));
          float cool=pow(max(0.,dot(reflected,normalize(vec3(-.7,.1,.65)))),5.);
          vec3 metalTint=${tinted?'vec3(.95,.48,.13)':'vec3(.28,.45,.7)'};
          outgoingLight+=metalTint*(.15*rim+.13*shine+.08*stripe)+vec3(.015,.22,.38)*cool*partyWash*.17;
          #include <opaque_fragment>`);
      };m.customProgramCacheKey=()=>'party-metal-v1-'+o.name;return;
    }
    if(o.name==='Party_led'||o.name==='Party_rearled'){
      m.onBeforeCompile=s=>{
        s.uniforms.partyClock=clock;s.uniforms.partyWash=wash;
        s.fragmentShader='uniform float partyClock;uniform float partyWash;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
          #include <emissivemap_fragment>
          float sideMask=smoothstep(.16,.34,abs(vEmissiveMapUv.x-.5));
          float wave=.5+.5*sin(vEmissiveMapUv.x*31.+vEmissiveMapUv.y*8.-partyClock*3.2);
          totalEmissiveRadiance *= .85+.12*partyWash+sideMask*(.10+.23*wave);`);
      };m.customProgramCacheKey=()=>'party-led-v1-'+o.name;return;
    }
    m.onBeforeCompile=s=>{
      s.uniforms.partyClock=clock;s.uniforms.partyWash=wash;
      s.vertexShader='varying vec3 vPartyWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPartyWorld=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader='varying vec3 vPartyWorld;uniform float partyClock;uniform float partyWash;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        vec2 p=vPartyWorld.xz;float a=.45*sin(partyClock*.6);vec2 n=vec2(cos(a),sin(a));
        float g=exp(-2.9*pow(dot(n,p)-2.9*sin(partyClock*.71),2.));
        float b=exp(-2.4*pow(dot(vec2(-n.y,n.x),p)-3.6*cos(partyClock*.58),2.));
        float around=smoothstep(2.,9.,length(p));float ringGlow=exp(-18.*pow(length(p)-8.62,2.));
        float spill=smoothstep(2.0,10.3,-p.y)*(1.-smoothstep(4.0,7.0,abs(p.x)));
        float rip=.5+.5*sin(p.x*.77+partyClock*1.1);float longStreak=pow(max(0.,cos(p.x*.62+partyClock*.17)),14.);
        outgoingLight+=spill*partyWash*(.11+.11*longStreak)*mix(vec3(.008,.28,.84),vec3(.01,.68,.22),rip);
        float glint=pow(max(0.,cos(atan(p.y,p.x)*3.-partyClock*.72)),5.);
        outgoingLight+=partyWash*(.23*g*vec3(.008,.48,.15)+.28*b*vec3(.012,.13,.68))*(.62+.38*around);
        outgoingLight+=ringGlow*(.10+.09*glint)*vec3(.012,.52,.85);
        #include <opaque_fragment>`);
    };m.customProgramCacheKey=()=>'party-floor-v1';
  });
  const material=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,depthWrite:false,depthTest:true,side:THREE.DoubleSide,blending:2,toneMapped:false});
  material.onBeforeCompile=s=>{
    s.uniforms.laserPower=strength;
    s.vertexShader='varying vec2 vLaser;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLaser=uv;');
    s.fragmentShader='varying vec2 vLaser;uniform float laserPower;\n'+s.fragmentShader.replace('#include <alphatest_fragment>',`
      float edge=abs(vLaser.x*2.0-1.+0.);float core=exp(-edge*edge*34.);float haze=exp(-edge*edge*5.);
      float along=smoothstep(0.,.035,vLaser.y)*(1.-smoothstep(.88,1.,vLaser.y));
      diffuseColor.a=laserPower*along*(.87*core+.33*haze);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.94,1.),.07*core);
      #include <alphatest_fragment>`);
  };
  material.customProgramCacheKey=()=>'meow-party-laser-v1';
  const mesh=new THREE.Mesh(shape,material);mesh.name='PartyLaserLiveBatch';mesh.frustumCulled=false;mesh.renderOrder=18;root.add(mesh);
  const cam=new THREE.Vector3(),end=new THREE.Vector3(),dir=new THREE.Vector3(),side=new THREE.Vector3(),look=new THREE.Vector3(),mid=new THREE.Vector3();
  const colors=[0x168cff,0x05dafa,0x23ff65,0x00dbb5,0x3764ff].map(x=>new THREE.Color(x));
  const verts=[[0,-1],[0,1],[1,1],[0,-1],[1,1],[1,-1]];
  function update(seconds,{active=true,paused=false,reducedMotion=false,intensity=null}={}){
    mesh.visible=active;if(!active||paused)return;
    const t=reducedMotion?0:Math.max(0,seconds||0),beat=t*bpm/60,phase=beat*2*Math.PI;
    const section=intensity==null?(t<15?.46:t<37.5?.61:t<67.5?.88:.96):Math.min(1,Math.max(.15,intensity));
    clock.value=t;wash.value=section;strength.value=section*(reducedMotion?.69:.86+.14*(.5+.5*Math.cos(phase)));
    camera.getWorldPosition(cam);root.worldToLocal(cam);let offset=0,uvi=0;
    for(const f of fixtures){
      const sweep=Math.sin(beat*.48+f.index*.77)*.39+Math.sin(beat*.19+f.index*.35)*.22;
      for(let b=0;b<bands;b++){
        const fan=(b-(bands-1)/2)*(.12+.035*Math.cos(beat*.33+f.index)),az=f.a+Math.PI+sweep+fan,rr=f.upper?10.4:9.8;
        end.set(Math.cos(az)*rr,f.upper?3.65+1.6*Math.sin(beat*.29+f.index*.79+b*.42):7.85+.30*Math.cos(beat*.39+b*.35),Math.sin(az)*rr);
        dir.copy(end).sub(f.p).normalize();mid.copy(f.p).add(end).multiplyScalar(.5);look.copy(cam).sub(mid).normalize();side.copy(dir).cross(look).normalize();
        if(side.lengthSq()<.0001)side.set(0,1,0).cross(dir).normalize();
        const c=colors[(f.index+b)%colors.length],coreWidth=f.upper?.034:.043,endWidth=f.upper?.102:.137;
        for(const [along,sgn] of verts){
          const p=along?end:f.p,w=(along?endWidth:coreWidth)*sgn;
          position[offset]=p.x+side.x*w;position[offset+1]=p.y+side.y*w;position[offset+2]=p.z+side.z*w;
          color[offset]=c.r;color[offset+1]=c.g;color[offset+2]=c.b;offset+=3;uv[uvi++]=(sgn+1)*.5;uv[uvi++]=along;
        }
      }
    }
    posAttr.needsUpdate=true;uvAttr.needsUpdate=true;colorAttr.needsUpdate=true;
  }
  function dispose(){root.remove(mesh);shape.dispose();material.dispose();for(const [o,old,m] of changed){o.material=old;m.dispose();}}
  return {update,dispose,mesh,fixtureCount:fixtures.length,beamCount:count};
}
