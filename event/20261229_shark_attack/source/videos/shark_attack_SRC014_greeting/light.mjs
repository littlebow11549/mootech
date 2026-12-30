// The character is small on a phone. Integrate visibility in bind space for
// soft contact shadows under the brow, inside the grin and between the fins.
export function visibility(T,g,n=160){
  const a=g.attributes, p=a.position.array, norm=a.normal.array, idx=g.index.array
  const count=a.position.count, step=2.3999632297, size=352, scale=size/10
  const u=new Float32Array(count),v=new Float32Array(count),z=new Float32Array(count)
  const hits=new Float32Array(count),sum=new Float32Array(count), depth=new Float32Array(size*size)
  for(let j=0;j<n;j++){
    const y=(j+.5)*2/n-1, r=Math.sqrt(1-y*y),x=Math.cos(step*j),s=Math.sin(step*j)
    depth.fill(-10000)
    for(let i=0;i<count;i++){
      const A=p[i*3],B=p[i*3+1],C=p[i*3+2], m=x*A+s*C
      u[i]=(-s*A+x*C)*scale+size/2
      v[i]=(B*r-y*m)*scale+size/2
      z[i]=(r*m+B*y)*scale
    }
    for(let k=0;k<idx.length;k+=3){
      const a=idx[k], b=idx[k+1], c=idx[k+2]
      const u0=u[a], v0=v[a], z0=z[a]
      const l=Math.ceil(Math.min(u0,u[b],u[c])), h=Math.floor(Math.max(u0,u[b],u[c]))
      const t=Math.ceil(Math.min(v0,v[b],v[c])), d=Math.floor(Math.max(v0,v[b],v[c]))
      const ux=u[b]-u0,uy=v[b]-v0,vx=u[c]-u0,vy=v[c]-v0
      const area=ux*vy-uy*vx
      if(Math.abs(area)<1e-7)continue
      for(let q=t;q<=d;q++)for(let m=l;m<=h;m++){
        const f=((m-u0)*vy-(q-v0)*vx)/area
        if(f<0||f>1)continue
        const g=((q-v0)*ux-(m-u0)*uy)/area
        if(g<0||g+f>1)continue
        const offset=q*size+m
        depth[offset]=Math.max(depth[offset],z0+f*(z[b]-z0)+g*(z[c]-z0))
      }
    }
    for(let i=0;i<count;i++){
      const w=(norm[3*i]*r*x+norm[3*i+1]*y+norm[3*i+2]*r*s)
      if(w<=0)continue
      sum[i]+=w
      const dz=depth[Math.round(v[i])*size+Math.round(u[i])]-z[i]
      if(dz*w<.82) hits[i]+=w
    }
  }
  const values=new Float32Array(count)
  for(let i=0;i<count;i++)values[i]=hits[i]/(sum[i]||1)
  g.setAttribute('skyVisibility',new T.BufferAttribute(values,1))
}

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
