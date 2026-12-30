// The bind-space visibility field was baked with SRC014's 160 sample rays.
// Vertex order, bone names and metre scale match 3D001, including the lids.
// Lighting and lid lines are evaluated in each pose. The eye pigment follows
// the moving surface of this particular rig; lidL and lidR can close separately.
export function portrait(T,mesh){
  const eyes={value:new T.Vector4()}, affect={value:new T.Vector4()}
  mesh.material.normalScale.set(.55,.55)
  mesh.material.onBeforeCompile=s=>{
    s.uniforms.eyes=eyes;s.uniforms.affect=affect
    const common=`
      uniform vec4 eyes;
      uniform vec4 affect; // raised brow, convergence, focus, amber iris
      float scowl(float dx){
        return -.024+.86*dx+.48*dx*dx;
      }
      varying vec3 rest;
      varying float visibleSky;
    `
    s.vertexShader=common+'attribute float skyVisibility;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      visibleSky=skyVisibility;
      rest=position;
      // Lift the eyebrow on the side of the approaching bubble.
      float eyeHeight=(position.x<0.?eyes.z:eyes.w);
      float m=smoothstep(2.4,2.93,position.z)*exp(-6.0*pow(abs(abs(position.x)-1.16),2.0));
      transformed.y+=m*(.11*affect.x-.048*eyeHeight)*smoothstep(.36,1.1,position.y);
      float dx=abs(position.x)-1.201;
      float fold=position.y-.811+1.34*dx*dx-scowl(dx)-.11;
      transformed+=normal*(.101*m*affect.z*exp(-35.*fold*fold));
      float snout=length((vec2(abs(position.x),position.y)-vec2(.74,.68))*vec2(3.7,4.));
      transformed.y+=.055*affect.z*exp(-snout*snout)*smoothstep(3.,3.4,position.z);
    `)
    s.fragmentShader=common+s.fragmentShader.replace('#include <opaque_fragment>',`
      float ao=clamp(visibleSky,0.,1.);
      vec3 paint=diffuseColor.rgb;
      float wet=smoothstep(.02,.32,paint.b-paint.r);
      vec3 v=normalize(vViewPosition);
      float edge=1.-max(0.,dot(v,normal));
      vec3 reflected=reflect(-v,normal);
      float flash=pow(max(0.,dot(reflected,normalize(vec3(-.23,1.,-.04)))),95.);
      vec3 q=(reflected-vec3(-.55,.69,-.5))*vec3(3.,10.,5.);
      float band=exp(-dot(q,q));
      float top=smoothstep(-.3,1.,normal.y);
      float rim=pow(edge,2.5)*(.54+.75*top);
      vec3 shade=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
      vec3 spec=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
      shade*=mix(vec3(1.,.91,1.),vec3(.81,.97,1.19),wet);
      shade*=vec3(.69,.764,.79)+vec3(.44,.49,.42)*top;
      shade+=wet*vec3(0.,.185,.34)*pow(top,3.3);
      vec3 skyTint=mix(vec3(.1,.36,.75),vec3(.77,.99,1.17),smoothstep(.0,.86,normal.x));
      shade+=rim*skyTint*(.17+.77*wet);
      shade+=vec3(.0,.125,.23)*smoothstep(.4,.98,-normal.y)*wet*.5;
      vec3 sparkle=spec/(vec3(1.)+.66*spec)*.73;
      sparkle+=wet*vec3(.29,.65,.95)*(band+flash);
      // Local warm bounce light on the tongue, leaving the throat dark.
      float inside=(1.-smoothstep(.01,.32,rest.y))*(1.-smoothstep(1.19,1.68,abs(rest.x)))*smoothstep(2.0,2.77,rest.z);
      float enamel=smoothstep(.27,.75,paint.g)*inside*smoothstep(.01,.38,1.-ao+.206*smoothstep(-2.76,-2.04,rest.y));
      shade+=mix(vec3(.004,.002,.002),vec3(.294,.271,.238),enamel);
      float pink=smoothstep(.035,.28,paint.r-paint.g);
      float tongue=inside*pink;
      shade=mix(shade,vec3(1.1,.74,.87)*paint*(.43+.64*top),tongue);
      float light=pow(ao,1.12);
      vec3 occlusion=mix(vec3(.16,.13,.175)+.84*light,vec3(.22,.095,.133)+.82*light,inside);
      outgoingLight=occlusion*(shade+.95*sparkle)+tongue*vec3(.024,.001,.003);
      float x=abs(rest.x),y=rest.y,z=rest.z;
      if(x>.67 && x<1.83 && y>.25 && y<1.42 && z>2.28){
        float side=sign(rest.x), lid=side<0.?eyes.z:eyes.w;
        float dx=x-1.201, dy=y-.799;
        float region=smoothstep(2.36,2.68,z)*smoothstep(.69,.94,x)*(1.-smoothstep(1.51,1.72,x));
        region*=smoothstep(.31,.48,y)*(1.-smoothstep(1.14,1.28,y));
        float socket=region;
        float taper=1.+.42*dy;
        float oval=length(vec2((dx+.074*dy+.094*(3.-z))*taper/.325,(dy+.17*dx)/.367));
        float arch=1.-smoothstep(.953,1.038,oval);
        float fill=max(arch,max(smoothstep(.045,.31,paint.r),1.-smoothstep(.032,.166,paint.b)));
        float ridge=dy+1.34*dx*dx-.012;
        float focus=affect.z, fury=affect.w;
        float upper=mix(mix(.625-.75*dx*dx,scowl(dx),focus),.012,lid);
        float lower=mix(-.53+1.24*dx*dx,-.01,lid);
        float open=smoothstep(lower-.012,lower+.006,ridge)*(1.-smoothstep(upper-.008,upper+.014,ridge));
        vec2 iris=vec2((dx+.071-.09*(3.05-z)-side*eyes.x+.047*affect.y)*1.03,dy-eyes.y);
        iris.x-=.028*focus;
        float distance=length(iris)*(1.+affect.x*.12);
        float bottom=smoothstep(-.1,.205,-iris.y);
        vec3 pupil=mix(vec3(.002,.003,.014),vec3(.009,.029,.055),smoothstep(.03,.21,iris.y));
        vec3 ring=mix(vec3(.006,.027,.082),vec3(.015,.28,.61),bottom);
        pupil=mix(pupil,ring,smoothstep(.153,.187,distance));
        pupil=mix(pupil,vec3(.004,.009,.036),smoothstep(.203,.229,distance));
        vec3 gold=mix(vec3(.99,.061,.002),vec3(1.5,.89,.046),smoothstep(-.15,.15,-iris.y));
        gold+=vec3(.76,.49,.05)*exp(-58.*abs(distance-.183));
        vec3 ember=mix(vec3(.009,.001,.014),gold,smoothstep(.087,.105,distance));
        ember=mix(ember,vec3(.043,.005,.007),smoothstep(.18,.212,distance));
        pupil=mix(pupil,ember,fury);
        float glint=1.-smoothstep(.044,.058,length(iris-vec2(-side*.078,.078-.038*focus)));
        glint+=.88*(1.-smoothstep(.013,.025,length(iris-vec2(side*.057,.018))));
        pupil+=vec3(1.42,1.65,1.86)*glint;
        vec3 white=mix(vec3(.43,.59,.8),vec3(1.,.99,.98),smoothstep(.33,.78,ao)*(1.-.73*smoothstep(.61,1.05,oval)));
        white*=.72+.34*smoothstep(.0,.125,upper-ridge);
        vec3 eye=mix(pupil,white,smoothstep(.222,.24,distance));
        vec3 eyelid=mix(vec3(.004,.082,.31),vec3(.001,.305,.81),smoothstep(-.37,.35,dy));
        float weight=.029*smoothstep(.12,.8,lid);
        vec3 brow=mix(vec3(.001,.033,.205),vec3(.002,.2,.68),smoothstep(0.,.26,ridge-upper));
        eyelid=mix(eyelid,brow,focus);
        float line=(1.-smoothstep(weight,weight+.013,abs(ridge-upper)))*smoothstep(.1,.55,lid);
        eyelid=mix(eyelid,vec3(.0,.009,.057),line);
        eyelid+=vec3(.01,.12,.25)*exp(-900.*pow(abs(ridge-upper-.082),2.));
        eye=mix(eyelid,eye,open*(1.-smoothstep(.94,1.,lid)));
        vec3 trim=mix(vec3(.001,.025,.132),vec3(.0,.12,.49),smoothstep(-.14,.38,-dy));
        vec3 clean=mix(trim,eye,arch);
        outgoingLight=mix(outgoingLight,clean,socket*max(1.-smoothstep(1.018,1.12,oval),fill));
        // Follow the skin through the wind-up and lunge. The crease tapers
        // into the cheek rather than floating above the moving eye.
        float span=smoothstep(.74,.988,x)*(1.-smoothstep(1.395,1.67,x))*region;
        float h=ridge-upper;
        float width=.082*span*focus;
        float stroke=1.-smoothstep(width,width+.016,abs(h-.032));
        float archLight=exp(-112.*(h-.20)*(h-.20));
        outgoingLight+=vec3(.014,.17,.28)*archLight*span*focus;
        outgoingLight=mix(outgoingLight,vec3(.002,.013,.073),span*stroke*focus);
        outgoingLight+=fury*vec3(.17,.031,.003)*exp(-27.*dot(iris,iris))*smoothstep(.15,.25,distance);
      }
      #include <opaque_fragment>
    `)
  }
  return (x,y,left,right,up,cross,focus,fury)=>{
    eyes.value.set(x,y,left,right)
    affect.value.set(up,cross,focus,fury)
  }
}

export function actor(T,scene,fish,directOcclusion){
  const mesh=fish.getObjectByName('FatShark_Body')
  if(directOcclusion.length!==mesh.geometry.attributes.position.count)throw Error('Mismatched menu vertex order')
  mesh.geometry.setAttribute('skyVisibility',new T.BufferAttribute(directOcclusion,1,true))
  const {sin,cos,PI}=Math,deg=PI/180
  scene.add(fish)
  const look=portrait(T,mesh)
  const neutral={}
  fish.traverse(o=>{if(o.isBone)neutral[o.name]=o.quaternion.clone()})
  const pose=(name,x,y,z)=>{
    const bone=fish.getObjectByName(name)
    bone.quaternion.copy(neutral[name]).multiply(
      new T.Quaternion().setFromEuler(new T.Euler(x*deg,y*deg,z*deg)))
  }
  const light=(x,y,z,col,intensity)=>{
    const source=new T.DirectionalLight(col,intensity)
    source.position.set(x,y,z)
    scene.add(source)
  }
  light(-4,6,5,0xeeffff,1.77)
  light(6,4,1,0xffe5d6,1.2)
  light(2,4,-3,0xfffae5,3.01)
  light(-3,2,-5,0x96faff,3.12)
  scene.add(new T.HemisphereLight(0xfff9ff,0xb6e8ff,1.35))
  return a=>{
    const {x,y,z,phase,nod,yaw,roll}=a
    fish.position.set(x,y,z)
    fish.rotation.set(nod*deg,yaw*deg,roll*deg,'YXZ')
    pose('fin_L',a.left,2*a.tap,12+9*a.tap+8*a.focus)
    pose('fin_R',a.right,-2*a.tilt,-14-5*a.tilt-8*a.focus)
    pose('fin_tip_L',3*sin(phase*3-.45)-10*a.tap-8*a.strike,0,1.5)
    pose('fin_tip_R',3*sin(phase*3-.66)-4*a.laugh-8*a.strike,0,-1.5)
    pose('jaw',a.jaw,0,0)
    pose('tongue',2.6*cos(phase*3)+a.water*6.7+6*a.strike,0,0)
    pose('dorsal',13+sin(phase*3)*2.6-4*a.strike,0,-26-5*a.strike+sin(phase*2)*4.1-2*a.laugh)
    pose('tail_base',0,0,12*sin(phase*4))
    pose('tail_mid',0,0,14*sin(phase*4-.89))
    look(...a.eyes)
  }
}
