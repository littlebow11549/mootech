// Trial only. Keeps the original fracture and collision sources in props.
export function installMobile(cfg) {
  const file=key=>new URL(key+'.glb',import.meta.url).href;
  for (const name of ['kickFoot','goldFar','woodFar']) cfg.props[name]=file(name);
  if (new URLSearchParams(location.search).get('lite')==='1') {
    cfg.props.pawL=file('pawLFar');
    cfg.props.pawR=file('pawRFar');
  }
  const prepared=new WeakSet();
  cfg.mobile38={foot,box(props,kind,band) {
    if (band!=='far') return null;
    const model=props[kind+'Far'];
    if (!model) return null;
    if (!prepared.has(model)) {
      const materials=new Map();
      props[kind].traverse(o=>{if(o.isMesh)materials.set(o.material.name,o.material)});
      model.traverse(o=>{if(o.isMesh&&materials.has(o.material.name))o.material=materials.get(o.material.name)});
      prepared.add(model);
    }
    return model.clone(true);
  }};
}

// Same depth interval as the original first-person paws. Extend the coat from the
// ankle to the proximal end using coordinates fixed to the shank, never screen UVs.
function foot(model){
  model.traverse(o=>{
    if(!o.isMesh)return;
    const mat=o.material=o.material.clone(),fur=mat.name==='Miao_Mobile_PBR';
    if(fur&&mat.normalScale)mat.normalScale.multiplyScalar(.52);
    mat.customProgramCacheKey=()=>fur?'hind38-fur':'hind38-pads';
    mat.onBeforeCompile=s=>{
      s.vertexShader='varying vec3 leg38;\n'+s.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\nleg38=position;gl_Position.z=mix(-gl_Position.w,gl_Position.z,.095);');
      if(!fur)return;
      s.fragmentShader='varying vec3 leg38;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        float root=leg38.z;
        float a=atan(leg38.y,leg38.x);
        float stripe=cos((root-.137)*41.+.84*sin(a*2.+root*3.)+.21*sin(7.*a-5.*root));
        float wave=a+.019*cos(7.*a+root*17.)+.011*sin(9.*a+root*24.);
        float strand=sin(121.*wave+12.*root)*.064+sin(213.*wave-46.*root)*.077+.054*sin(336.*wave+.29);
        float highlight=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.3);
        vec3 tone=mix(vec3(.97,.229,.017),vec3(.34,.047,.006),smoothstep(-.34,.68,stripe+strand));
        float wrap=.66+.33*dot(normal,normalize(vec3(.45,.77,.55)));
        vec3 light=vec3(1.,.72,.42)*.17*highlight;
        outgoingLight=mix(outgoingLight,tone*(1.+strand)*wrap,smoothstep(.048,.166,root)) + light;
        #include <opaque_fragment>`);
    };
  });
}
