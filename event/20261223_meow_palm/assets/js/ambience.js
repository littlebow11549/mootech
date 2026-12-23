// Moving light, water and dust of the authored stages, from source/3d/meow_palm_SRC017_arenas/ambience.js; the shaders are unchanged.
// They look up nodes and materials by name, so use it only with those models. Call once per stage; the caller advances the
// returned clock while that stage is shown, running and allowed to move.
export function ambience(root,id){
  const time={value:0};
  const gymFloor=`
    float t=pos14.z+.38*pos14.x;
    float bars=smoothstep(.022,.052,abs(fract(t*.68)-.5));
    float shaft=exp(-.18*pow(abs(t-3.8),2.))*smoothstep(-5.,9.,pos14.x);
    diffuseColor.rgb+=shaft*(.11+.89*bars)*vec3(.21,.114,.063);
    diffuseColor.rgb*=1.-.55*smoothstep(4.7,7.4,pos14.z);
  `;
  const streetFloor=`
    vec2 q=pos14.xz;
    float d=11.32-q.x;
    float reach=1.-smoothstep(8.,10.,d);
    float z=q.y-.48*d;
    float stripe=1.-smoothstep(.05,.13,abs(mod(z+1.4125,2.825)-1.4125));
    float diagonal=1.-smoothstep(.025,.066,abs(d-8.95));
    float shade=smoothstep(2.55,2.83,abs(z))*reach;
    float sun=exp(-.11*z*z)*reach;
    diffuseColor.rgb*=1.-.48*max(shade,max(reach*stripe,diagonal));
    diffuseColor.rgb+=sun*vec3(.24,.078,.023)*(.35+.65*diffuseColor.r);
    float court=1.-smoothstep(8.,11.,abs(q.y));
    diffuseColor.rgb*=.63+.37*court;
  `;
  const canopy=`
    vec2 p=pos14.xz+.53*pos14.y;
    float u=sin(p.y*3.4+p.x+time14*.56)+cos(2.2*p.x-1.9*p.y+sin(time14*.61))+
      .52*sin(8.4*p.y-3.2*p.x)+.32*sin(16.*p.x+9.*p.y+time14*.6);
    float shaft=smoothstep(.34,1.89,u);
    diffuseColor.rgb*=mix(vec3(.48,.69,.83),vec3(1.62,1.34,.88),shaft);
    diffuseColor.rgb+=vec3(.071,.064,.012)*shaft;
    diffuseColor.rgb*=1.-.41*smoothstep(8.8,11.,max(abs(p.x),abs(p.y)));
  `;
  const water=`
    if(vMapUv.y>.3333 && vMapUv.y<.6667 && vMapUv.x>.6667){
      vec2 uv14=vMapUv;
      float x=pos14.x;
      float t=time14*.52+.018*sin(x*12.+time14*2.);
      uv14.y=.339+.32*fract((vMapUv.y-.336)*3.-t);
      vec4 f1=texture2D(map,uv14);
      uv14.y=.339+.32*fract((vMapUv.y-.336)*3.-t+.5);
      vec4 f2=texture2D(map,uv14);
      float w=abs(fract((vMapUv.y-.336)*3.-t)-.5)*2.;
      diffuseColor*=mix(f1,f2,smoothstep(.24,.76,w))*vec4(.82,.96,1.,1.);
      diffuseColor.rgb+=vec3(.06,.15,.22)*pow(.5+.5*sin(39.*x+pos14.y*4.+time14*16.),4.);
    }else{
      #include <map_fragment>
    }`;
  root.traverse(o=>{
    if(!o.isMesh || /^COLLIDER/.test(o.name))return;
    const name=o.name,mat=o.material;
    if(mat.isMeshBasicMaterial)o.castShadow=o.receiveShadow=false;
    if(mat.map)mat.map.anisotropy=4;
    let vertex='',frag='',falls=false;
    if(id==='forest'){
      if(/^(Circle|Terrain|Undergrowth|Spring|Garden|Roots)/.test(name))frag=canopy;
      if(name==='Circle_plain')frag+=`
        if(length(vec2(pos14.x, min(abs(pos14.z+4.),abs(pos14.z-6.))))<2.04)
          diffuseColor.rgb*=vec3(1.86,1.55,1.14)*(.96+.04*sin(43.*p.x+sin(89.*p.y))); `;
      if(name==='Falls_tiles')falls=true;
      if(name==='Falls_plain')frag=`
        float t=pos14.z*31.+sin(pos14.x*14.+time14*4.)+time14*6.;
        diffuseColor.rgb+=vec3(.12,.22,.23)*pow(.5+.5*sin(t),7.);`;
      if(name==='Radiance')vertex='transformed.y+=.16*sin(time14*3.4+position.x*3.+position.y);';
      if(name==='Light_plain'){
        vertex='transformed.x+=.38*sin(position.z*3.+time14*.73); transformed.y+=.29*cos(time14+position.x*2.);';
        frag='diffuseColor.rgb*=.57+.43*sin(time14*2.+pos14.z);';
      }
      if(name==='Garden_leaves')vertex='transformed.x+=position.y*.036*sin(position.z*.63+time14*1.4);';
    }else if(id==='street'){
      if(/^(Court|Terrain)/.test(name))frag=streetFloor;
      if(name==='Court_plain')frag+=`
        float distress=fract(sin(dot(floor(q*132.),vec2(17.1,78.13)))*993.5);
        diffuseColor.rgb*=.81+.19*distress;
        diffuseColor.rgb*=.82+.18*smoothstep(-1.,2.,sin(q.x*.6+q.y*.49)+.86);
      `;
      if(name==='Radiance')frag='diffuseColor.a*=.96+.04*sin(time14*2.+pos14.x);';
      if(/^Railworks/.test(name))frag='diffuseColor.rgb*=.69+.31*smoothstep(.1,3.,pos14.y);';
    }else{
      if(/^Indigo mat/.test(mat.name)||name==='ReturnMat')frag=gymFloor;
      if(name==='Champions')frag=`
        vec3 p=pos14;
        float light=exp(-.9*pow(abs(p.x),2.)-.57*pow(abs(p.y-2.62),2.));
        diffuseColor.rgb*=.51+light+.44*smoothstep(.1,2.,p.y);
        diffuseColor.rgb+=vec3(.21,.14,.07)*pow(.5+.5*sin(4.*p.x-p.y+time14*1.54),12.)*smoothstep(.38,.86,diffuseColor.r);
      `;
    }
    if(!vertex&&!frag&&!falls)return;
    o.material=mat.clone();
    o.material.customProgramCacheKey=()=>id+name+mat.name;
    o.material.onBeforeCompile=s=>{
      s.uniforms.time14=time;
      const head='uniform float time14; varying vec3 pos14;\n';
      s.vertexShader=head+s.vertexShader.replace('#include <project_vertex>',vertex+'\npos14=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');
      s.fragmentShader=head+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+frag);
      if(falls)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',water);
    };
  });
  return time;
}
