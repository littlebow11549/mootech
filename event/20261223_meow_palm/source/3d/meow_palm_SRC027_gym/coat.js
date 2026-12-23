// Source paw UVs belong to the pads. Use cylindrical coordinates for the coat,
// with colour fixed at each hair root. This keeps the cuffs from swimming.
function contour24(own){
  const heat=own.impactLight={value:0};
  own.traverse(o=>{
    if(!o.isMesh)return;
    if(!o.geometry.attributes.color){o.visible=false;return}
    const g=o.geometry.clone(),p=g.attributes.position,n=g.attributes.normal;
    const hair=p.count>10000,attr=new Float32Array(p.count*4);
    let state=817;
    const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
    for(let i=0;i<p.count;i+=hair?3:1){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(y,x);
      const roll=random(),shade=.77+.38*random(),root=z+.005*(random()-.5);
      const group=Math.sin(31*a+51*z)+.47*Math.sin(23*a-94*z);
      if(hair){
        const j=i+2;
        const lift=.0004+.0023*roll*roll+.0007*group;
        const curl=.0017*group+.0019*(random()-.5);
        p.setXYZ(j,p.getX(j)+n.getX(j)*lift-Math.sin(a)*curl,
          p.getY(j)+n.getY(j)*lift+Math.cos(a)*curl,p.getZ(j)+.0003+roll*.003);
      }
      for(let k=0;k<(hair?3:1);k++)attr.set([root,shade+.067*group,k===2?1:0,a],4*(i+k));
    }
    g.setAttribute('filament',new p.constructor(attr,4));o.geometry=g;
    o.material=o.material.clone();
    o.material.customProgramCacheKey=()=>'coat27'+hair;
    o.material.onBeforeCompile=s=>{
      s.uniforms.heat27=heat;
      s.vertexShader='attribute vec4 filament;varying vec4 guard27;varying vec3 coat27,axis27;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        guard27=filament;coat27=position;axis27=normal;
        float z=position.z;
        float curl=smoothstep(.021,.128,-z),palm=1.-smoothstep(-.01,.084,z);
        float side=smoothstep(.025,.102,abs(position.x));
        transformed.y+=palm*(.29*position.y+.021-.046*side)-.060*curl;
        transformed.z+=palm*(.021*side+.026*curl);
        transformed.x*=1.+.045*palm-.091*curl;
        transformed.y+=.009*exp(-168.*z*z);
        transformed.xy*=1.+.105*smoothstep(.064,.39,z);
      `);
      // The player can stand close enough to overlap a board. Reserve the
      // front depth interval for the viewmodel, keeping its own z ordering.
      // No change to screen XY, aiming, the ray test or world-space sockets.
      s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        gl_Position.z=mix(-gl_Position.w,gl_Position.z,.095);
      `);
      s.fragmentShader='uniform float heat27; varying vec4 guard27;varying vec3 coat27,axis27;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        float a=atan(coat27.y,coat27.x),z=coat27.z;
        float root=${hair?'guard27.x':'z'};
        float flow=a+.015*sin(a*7.+z*31.)+.013*sin(21.*a-18.*z);
        float grain=.041*sin(101.*flow+44.*z)+.036*sin(165.*flow-29.*z)+.021*sin(283.*flow+11.*z);
        float white=1.-smoothstep(.032,.062,root+.004*cos(a*3.)+.002*sin(5.*a)+grain*.017);
        float band=cos((root-.088)*105.+.43*cos(a*2.+z*7.)+.24*sin(a*4.-z*12.)+1.31*grain);
        float umber=smoothstep(-.36,.8,band);
        vec3 orange=mix(vec3(1.,.245,.014),vec3(.324,.048,.003),umber);
        vec3 fur=mix(orange,vec3(1.,.832,.713),white);
        vec3 ball=normalize(vec3(coat27.xy,(z+.034)*.84));
        vec3 N=normalize(mix(axis27,ball,.59*white));
        float rim=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
        float tip=guard27.z;
        float wrap=.5+.5*dot(N,normalize(vec3(.56,.92,-.53)));
        float shade=.13+.94*wrap*wrap+.075*smoothstep(-.04,.08,N.y);
        float silk=${hair?'guard27.y*(.88+.28*tip)':'1.'};
        float seam=pow(abs(cos(coat27.x*65.)),8.)*smoothstep(.022,.093,-z);
        vec3 ambient=vec3(.083,.031,.012)*white+.03;
        outgoingLight=fur*silk*(1.+grain)*(shade+ambient)*(1.-.32*seam);
        outgoingLight+=vec3(1.,.74,.49)*rim*rim*(.054+.19*tip);
        outgoingLight+=vec3(.91,.57,.26)*tip*(.09+.09*white)*wrap;
        float heat=heat27*exp(-12.*max(0.,z));
        outgoingLight+=vec3(1.24,.365,.038)*heat*silk*(.076+.62*rim+.31*max(0.,N.y));
        #include <opaque_fragment>`);
    };
  });
}
