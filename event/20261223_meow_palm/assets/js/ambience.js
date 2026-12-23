// Moving light, water and dust of the authored stages, from source/3d/meow_palm_SRC017_arenas/ambience.js; the shaders are unchanged.
// They look up nodes and materials by name, so use it only with those models. Call once per stage; the caller advances the
// returned clock while that stage is shown, running and allowed to move.
export function ambience(root,id,art=null,maps=null){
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
    const [v24,f24]=id==='gym'?light24(name,mat):finish23(id,name,mat);
    if(id==='gym'&&frag===gymFloor)frag='';
    vertex+=v24;
    let surface, surface33;
    if(art){
      const pass = art.coat?.(id,name,mat,maps);
      const [v29,f29]=art.light29(id,name,mat);
      const [v31,f31]=art.finish31(id,name,mat);
      const [detail,relief]=art.relief31(id,name,mat,maps);
      surface=detail;
      vertex+=v29+v31;
      frag+=(id==='gym' && (f29 || name==='Sunroom') ? '' : f24)+f29+f31+relief;
      if(pass&&(pass.wind||pass.tint)){
        vertex = (pass.replaceMotion ? "" : vertex) + pass.wind;
        frag += "\n{\n" + pass.tint + "\n}\n";
        if(pass.map) surface33 = pass.map;
      }
    }else frag+=f24;
    if(!vertex&&!frag&&!falls)return;
    o.material=mat.clone();
    o.material.customProgramCacheKey=()=>id+name+mat.name;
    o.material.onBeforeCompile=s=>{
      s.uniforms.time14=time;
      const head='uniform float time14; varying vec3 pos14;\n';
      s.vertexShader=head+(art?.breeze||'')+s.vertexShader.replace('#include <project_vertex>',vertex+'\npos14=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');
      if(surface) s.uniforms.surface31={value:surface};
      if(surface33) s.uniforms.surface33={value:surface33};
      const detailHead=(surface33?"uniform sampler2D surface33;\n":"")+(surface?'uniform sampler2D surface31;\n':'')+(art?.noise || '');
      s.fragmentShader=head+detailHead+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+frag);
      if(falls)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',water);
    };
  });
  art?.plant?.(root,id,time,maps);
  return time;
}
// Extra light responses on top of SRC017. World metres keep the projected light fixed during a turn.
function finish23(id,name,mat){
  let vert='', pixel='';
  if(id==='gym'){
    if(/^Indigo mat/.test(mat.name)||name==='ReturnMat')pixel+=`
      vec2 floorUV=pos14.xz;
      vec2 windowUV=vec2(pos14.x*.88,pos14.z-.61*pos14.x+6.);
      vec2 pane=abs(fract(windowUV/vec2(1.56,1.14))-.5);
      float pattern=smoothstep(.023,.105,min(pane.x,pane.y));
      float light23=smoothstep(-1.9,5.1,pos14.x)*(1.-smoothstep(4.,6.,abs(windowUV.y)));
      vec3 eye23=normalize(cameraPosition-pos14);
      float sheen=pow(max(0.,dot(eye23,normalize(vec3(-.63,.26,.77)))),12.);
      float fleck=clamp(dot(diffuseColor.rgb,vec3(2.,2.,1.)),.1,1.);
      diffuseColor.rgb*=vec3(.87,.98,1.15)*(.84+.26*fleck);
      diffuseColor.rgb+=vec3(1.,.67,.38)*light23*(.065+pattern*.83)*(.53+fleck+sheen);
      diffuseColor.rgb+=vec3(.144,.122,.088)*sheen*fleck;
    `;
    if(name==='Dust'){
      vert='transformed.x+=.18*sin(time14*.58+position.z);transformed.y+=.29*sin(position.x+time14*.61);';
      pixel='diffuseColor.rgb*=.44+.56*pow(sin(time14+pos14.x)*.5+.5,2.);';
    }
    if(!mat.transparent)pixel+=`
      vec3 ray23=pos14-cameraPosition;
      float span=length(ray23);
      float shaft23=0.;
      for(int j=0;j<6;j++){
        vec3 q=cameraPosition+ray23*((float(j)+.5)/6.);
        float plane=q.z-.61*q.x+6.;
        float beam=abs(fract(plane/2.28)-.5);
        shaft23+=(.11+smoothstep(.18,.45,beam))*smoothstep(-2.,6.5,q.x-1.45*q.y+4.5)*(1.-smoothstep(3.,6.,abs(plane)));
      }
      diffuseColor.rgb+=vec3(1.,.57,.24)*shaft23*.003*min(span,16.);
    `;
  }else if(id==='street'){
    if(/^(Court|Terrain)/.test(name))pixel+=`
      vec3 eye23=normalize(cameraPosition-pos14);
      float grit=fract(52.982*fract(dot(floor(pos14.xz*123.),vec2(.06711,.00584))));
      float shine=pow(max(0.,dot(eye23,normalize(vec3(.28,.19,1.)))),21.);
      float post=abs(fract((pos14.x+.31*pos14.z)*.35398)-.5);
      float mask=mix(1.,smoothstep(.006,.044,post),smoothstep(4.,10.,-pos14.z));
      diffuseColor.rgb*=vec3(.84,.87,1.14)*(.76+.36*grit)*(.43+.57*mask);
      diffuseColor.rgb+=vec3(.63,.21,.096)*shine*mask*(.16+grit*grit)*smoothstep(.1,5.,-pos14.z);
    `;
    if(/^Sunset/.test(name))pixel+=`
      float highSky=smoothstep(9.,14.2,pos14.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.47,.227,.36),vec3(.088,.109,.29),smoothstep(12.,29.,pos14.y)),highSky);`;
    if(name==='Hoops_plain')pixel+=`
      if(pos14.y>2.86&&diffuseColor.g>.45){
        float wear=fract(52.982*fract(dot(floor(pos14.xy*156.),vec2(.06711,.00584))));
        diffuseColor.rgb*=mix(vec3(.21,.32,.61),vec3(.98,.87,.77),smoothstep(2.8,4.56,pos14.y))*(.84+.16*wear);
      }`;
    if(/^(District|Fence|Railworks|Stereo|NightLeague)/.test(name))
      pixel+='diffuseColor.rgb*=mix(vec3(.54,.52,.81),vec3(1.3,.89,.72),smoothstep(-.6,4.,pos14.y));';
  }else{
    if(name==='Mist')vert='transformed.y+=.19*sin(time14*4.+position.z*33.);transformed.x+=.21*sin(position.z*32.+time14*2.);';
    if(name==='Vines')vert='transformed.x+=.08*sin(position.z*4.+time14+position.y);';
    if(name==='Circle_plain')pixel+=`
      float radial=length(vec2(pos14.x,min(abs(pos14.z+4.),abs(pos14.z-6.))));
      vec3 view23=normalize(cameraPosition-pos14);
      float glint=pow(max(0.,dot(view23,normalize(vec3(-.26,.36,1.)))),19.);
      diffuseColor.rgb*=vec3(1.44,1.14,.8);
      diffuseColor.rgb+=vec3(1.,.62,.18)*(.054+glint*.58)*(.76+.24*cos(radial*51.));`;
    if(name==='Falls_plain')pixel+=`
      vec3 view23=normalize(cameraPosition-pos14);
      float ripple=sin(pos14.z*23.+time14*3.+sin(pos14.x*8.));
      diffuseColor.rgb+=vec3(.25,.52,.58)*pow(1.-abs(view23.y),4.)*(.5+.5*ripple);`;
    if(/^(Falls|Gorge|Vines|Boulders|Roots)/.test(name))pixel+=`
      float distance23=length(cameraPosition-pos14);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.38,.41),smoothstep(8.,26.,distance23)*.44);
      diffuseColor.rgb+=vec3(.15,.23,.14)*pow(max(0.,cos(.91*pos14.x-.52*pos14.y)),10.)*smoothstep(1.,13.,distance23);`;
  }
  return [vert,pixel];
}
 // The world-space window pattern is shared by the mat and the painted lines.
function light24(name,mat) {
  let vertex='',frag='';
  if (name==='Motes') {
    vertex='transformed.x+=.26*sin(time14*.57+position.z);transformed.y+=.21*cos(time14*.37+position.x);';
    frag='diffuseColor.rgb*=.62+.36*sin(time14+pos14.z);';
  }
  if(/^Indigo mat/.test(mat.name)||name==='ReturnMat')frag+=`
    vec2 p24=pos14.xz;
    vec2 pane=vec2(p24.x*1.03,p24.y-.61*p24.x+6.5);
    vec2 f=abs(fract(pane/vec2(1.2,1.37))-.5);
    vec2 bar=smoothstep(vec2(.012),vec2(.079),f);
    vec2 edge=abs(fract(pane/vec2(3.6,2.74))-.5);
    float sun=smoothstep(-.95,3.35,p24.x)*(1.-smoothstep(3.3,6.,abs(pane.y)));
    float grate=bar.x*bar.y*smoothstep(.0,.055,min(edge.x,edge.y));
    float texture24=clamp(diffuseColor.b*4.,.16,1.);
    vec3 e=normalize(cameraPosition-pos14);
    float shine=pow(max(0.,dot(e,normalize(vec3(-.69,.31,.69)))),9.);
    float fleck=fract(52.982*fract(dot(floor(pos14.xz*246.),vec2(.06711,.00584))));
    diffuseColor.rgb=diffuseColor.rgb*vec3(.59,.82,1.11)*(.81+.24*fleck);
    diffuseColor.rgb+=vec3(1.,.67,.34)*sun*(.013+grate*.99)*(.21+texture24*.72+shine*.8)*(.78+.36*fleck);
    diffuseColor.rgb+=vec3(.062,.068,.085)*shine*texture24;
    diffuseColor.rgb*=1.-.47*smoothstep(4.8,7.8,pos14.z);
  `;
  if(name==='SpeedBag')frag+=`
    float h=pos14.x+2.87;
    diffuseColor.rgb+=vec3(.86,.26,.14)*exp(-900.*(h-.155)*(h-.155));
  `;
  if(name==='Sunroom')frag+=`
    diffuseColor.rgb*=.93+.07*sin(pos14.y*101.+sin(pos14.z*59.));
    diffuseColor.rgb+=vec3(.17,.14,.08)*smoothstep(2.6,4.8,pos14.y);
  `;
  if (mat.name==='Hide'||mat.name==='Cloth')frag+=`
    diffuseColor.rgb=pow(diffuseColor.rgb,vec3(1.13))*1.23;
  `;
  if(!mat.transparent && !/^Indigo mat/.test(mat.name))frag+=`
    vec3 ray24=pos14-cameraPosition;
    vec3 mid=cameraPosition+.7*ray24;
    float shaft24=mid.z-.61*mid.x+6.5;
    float side24=smoothstep(.1,4.8,mid.x+mid.y*.49);
    float bloom24=exp(-.023*shaft24*shaft24)*side24;
    float lines24=.62+.38*pow(.5+.5*sin(shaft24*4.58),4.);
    diffuseColor.rgb+=vec3(.135,.072,.022)*bloom24*lines24*smoothstep(0.,14.,length(ray24));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.066,.071,.129),smoothstep(14.,29.,length(ray24))*.41);
  `;
  return [vertex,frag];
}

