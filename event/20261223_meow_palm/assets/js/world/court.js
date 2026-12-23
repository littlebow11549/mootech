// Spatially registered marks. All positions are in stage metres.
export function court(p,id,n,m,maps){
  if(id==='street')return rooftop(p,n,m,maps);
  const leather=m.name==='Hide'||m.name==='Scarlet leather'||n==='SpeedBag';
  const cloth=m.name==='Cloth'||m.name==='Medal'||n==='Felt31';
  // Multi-material GLTF meshes have generated child names. Follow the material for the
  // chrome suspension and red binding; only vertices in the hanging bays can move.
  if(m.name==='Chrome'||m.name==='Red piping'||n==='Bagskin'||n==='SpeedBag'){
    const speed=n==='SpeedBag';
    p.wind=`
      float zone=abs(position.x);
      float depth=zone<5.43?11.19:zone<7.7?9.16:zone<9.75?6.01:2.6;
      float centre=zone<5.43?4.66:zone<7.7?6.22:zone<9.75?8.81:10.25;
      if(${speed?'true':'abs(position.z+depth)<.53&&abs(zone-centre)<.52'}){
        float arm=max(0.,${speed?'8.27':'5.12'}-position.y);
        float phase=time14*${speed?'1.68':'1.51'}+centre*2.3+sign(position.x)*1.2;
        float angle=.021*sin(phase)+.006*sin(phase*1.39+.8);
        transformed.x+=arm*sin(angle);
        transformed.y+=arm*(1.-cos(angle));
        transformed.z+=arm*.009*cos(phase*.91);
      }`;
  }
  if(cloth){
    p.map=maps.wool_boucle;
    p.replaceMotion=true;
    p.wind=`
      float weight=smoothstep(.04,2.8,6.45-position.y);
      float wave=time14*2.3-position.x*3.1+position.y*.84;
      transformed.z+=weight*(.104*sin(wave)+.043*sin(2.*wave+.72));
      transformed.x+=weight*.047*cos(wave*.7);
      transformed.y+=weight*.026*sin(wave*1.4);
    `;
    p.tint=`
      vec3 textile=texture2D(surface33,pos14.xy*vec2(1.26,1.02)).rgb;
      float fold33=sin(pos14.x*8.1+pos14.y*.73-time14*1.86);
      float edge33=pow(max(0.,fold33),6.);
      float spun=clamp(.97+(textile.b-.43)*.74+dot(textile.rg-.5,vec2(.68,.36)),.32,1.49);
      diffuseColor.rgb*=spun*(.93+.18*fold33);
      diffuseColor.rgb+=vec3(.066,.028,.015)*edge33;
      float gold33=smoothstep(.045,.22,diffuseColor.g-diffuseColor.b);
      diffuseColor.rgb+=vec3(.63,.32,.046)*gold33*(.39+edge33);
    `;
  }else if(/^Indigo mat/.test(m.name)||n==='ReturnMat'){
    p.map=maps.concrete_floor_02;
    p.tint=`
      vec2 floor33=pos14.xz;
      vec3 wear33=texture2D(surface33,floor33*.225).rgb;
      float tooth33=dot(wear33.rg-.5,vec2(.68,-.71))+(wear33.b-.433);
      vec2 sky33=vec2(floor33.x*1.1,floor33.y-.65*floor33.x+6.68);
      vec2 bars33=abs(fract(sky33/vec2(1.22,1.34))-.5);
      float light33=smoothstep(.13,2.45,floor33.x)*(1.-smoothstep(3.43,6.3,abs(sky33.y)));
      float frame33=smoothstep(.012,.061,min(bars33.x,bars33.y));
      float haze=sin(time14*.69+floor33.y*.93+floor33.x*1.9);
      float pane33=light33*frame33*(.94+.06*haze);
      diffuseColor.rgb*=mix(vec3(.75,.93,1.21),vec3(1.),smoothstep(.22,.51,diffuseColor.r));
      diffuseColor.rgb*=clamp(.99+.39*tooth33,.69,1.31);
      diffuseColor.rgb+=vec3(.38,.213,.092)*pane33*(.82+tooth33);
      vec2 p33=abs(fract(floor33*.5)-.5);
      float grout=smoothstep(.494,.5,max(p33.x,p33.y));
      diffuseColor.rgb*=1.-.19*grout;
      float footprint=max(0.,1.-length((floor33-vec2(.76,-10.05))*vec2(.77,2.8)));
      diffuseColor.rgb*=1.-.41*footprint;
    `;
  }else if(leather||n==='Pads'){
    p.tint=`
      float backLit=smoothstep(.03,.44,diffuseColor.r-diffuseColor.b);
      float piping=min(abs(pos14.y-.52),abs(pos14.y-2.21));
      float seam33=1.-smoothstep(.006,.018,piping);
      float stitch=seam33*smoothstep(.13,.18,abs(fract((pos14.x+.34*pos14.z)*34.)-.5));
      diffuseColor.rgb*=vec3(1.16,.78,.76)*(.74+.32*smoothstep(.3,2.6,pos14.y));
      diffuseColor.rgb+=vec3(.18,.087,.047)*stitch*backLit;
      diffuseColor.rgb+=vec3(.043,.016,.005)*backLit*pow(.5+.5*cos(14.*pos14.x+pos14.z*3.),5.);
    `;
  }else if(m.name==='Ash'||n==='Champions'){
    p.map=maps.weathered_planks;
    p.tint=`
      vec3 timber=texture2D(surface33,vec2(pos14.x*.28,pos14.y+pos14.z)*.69).rgb;
      float varnish=clamp(.98+1.53*(timber.b-.27)+.69*(timber.r-.5),.41,1.45);
      float trophyGold=max(smoothstep(.04,.18,diffuseColor.g-diffuseColor.b)*smoothstep(.12,.30,diffuseColor.r),smoothstep(.20,.40,min(diffuseColor.r,diffuseColor.g))*smoothstep(-.03,.13,diffuseColor.b-diffuseColor.r));
      diffuseColor.rgb*=mix(varnish,1.,${n==='Champions'?'trophyGold':'0.'});
    `;
  }else if(m.name==='Concrete'||n==='Vault31'||n==='Steelwork29'){
    p.map=maps.concrete_floor_02;
    p.tint=`
      vec3 chip=texture2D(surface33,vec2(pos14.x+pos14.z*.76,pos14.y)*.52).rgb;
      diffuseColor.rgb*=.68+.73*chip.b+.58*(chip.g-.5);
    `;
  }
  if(n==='Sunroom')p.tint+=`
    float canopy=.5+.5*sin(2.56*pos14.z+.85*sin(time14*.64+pos14.y*3.));
    diffuseColor.rgb*=1.-canopy*.13*(1.-smoothstep(1.2,3.81,pos14.y));
  `;
  return p;
}

function rooftop(p,n,m,maps){
  if(n==='Terrain_tiles'||n==='Court_plain'){
    p.map=maps.concrete_floor_02;
    p.tint=`
      vec2 p33=pos14.xz;
      vec3 aggregate=texture2D(surface33,mat2(.88,.475,-.475,.88)*p33*.385).rgb;
      float surface=clamp(.95+(aggregate.b-.43)*1.56+.72*(aggregate.r-.5),.49,1.56);
      vec2 wind=vec2(.043*time14,.013*time14);
      float patches=noise29(p33*.65)+.22*noise29(p33*4.)+.31*(aggregate.b-.43);
      float wet=smoothstep(.73,.84,patches)*smoothstep(1.91,5.66,length(p33));
      wet*=1.-.72*smoothstep(.21,.42,diffuseColor.r);
      vec2 micro=texture2D(surface33,p33*vec2(.85,2.)+wind).rg-.5;
      vec3 eyeDir=normalize(pos14-cameraPosition);
      vec3 refl=reflect(eyeDir,normalize(vec3(micro.x*.27,1.,micro.y*.21)));
      vec2 cityUV=vec2(atan(refl.x,refl.z)*5.,refl.y*9.);
      float roof=.72+1.86*cell29(vec2(floor(cityUV.x*1.8),6.93));
      float city=smoothstep(roof-.13,roof+.12,cityUV.y);
      float lamp=pow(max(0.,dot(refl,normalize(vec3(.33,.22,-1.)))),49.);
      float light=pow(max(0.,1.-abs(refl.x+.37)),31.)*smoothstep(.1,.33,refl.y);
      vec3 reflection=mix(vec3(.036,.031,.087),vec3(.51,.22,.23),city)
        +vec3(1.,.452,.15)*(1.53*lamp+.56*light);
      // Trace toward the fence plane, so reflected uprights follow camera motion.
      vec3 image33=pos14+refl*((11.43+pos14.z)/max(.04,-refl.z));
      float bar33=abs(fract(image33.x*.354+.5)-.5);
      float edge33=1.-smoothstep(.008,.024,bar33);
      float top33=1.-smoothstep(.027,.11,abs(image33.y-2.64));
      vec2 chain=abs(fract(vec2(image33.x+image33.y*.63,image33.x-image33.y*.63)*4.)-.5);
      float grid33=1.-smoothstep(.018,.123,min(chain.x,chain.y));
      reflection*=1.-(.81*max(edge33,top33)+.13*grid33)*(1.-smoothstep(2.6,2.77,image33.y));
      diffuseColor.rgb=mix(diffuseColor.rgb*surface,reflection,.44*wet);
      diffuseColor.rgb+=vec3(.16,.078,.009)*lamp*pow(aggregate.r,3.);
      diffuseColor.rgb*=1.-.56*smoothstep(9.22,11.95,max(abs(p33.x),abs(p33.y)));
    `;
  }else if(/^(RoofTrim29|Roofs31|Aerial|MuralFrame|Hoops_plain|Railworks_plain|NightLeague|SoundDeck|Fence_plain)$/.test(n)){
    p.map=maps.rusty_metal_03;
    p.tint=`
      vec3 face33=abs(normalize(cross(dFdx(pos14),dFdy(pos14))));
      vec2 plane33=vec2(face33.x>face33.z?pos14.z:pos14.x,face33.y>.66?pos14.z:pos14.y);
      vec3 steel=texture2D(surface33,plane33*.71).rgb;
      float edge33=clamp(1.+.85*(steel.b-.35)+.94*(steel.r-.5),.54,1.52);
      float crust33=(1.-smoothstep(.13,.32,steel.b))*(1.-smoothstep(.15,3.,pos14.y));
      diffuseColor.rgb=mix(diffuseColor.rgb*edge33,vec3(.15,.029,.009),.46*crust33);
      diffuseColor.rgb+=vec3(.106,.041,.016)*smoothstep(.53,.74,steel.b)*smoothstep(1.36,5.,pos14.y);
    `;
    if(n==='Hoops_plain'){
      p.wind=`if(position.y>2.48&&position.y<3.13&&abs(position.x)<3.98){
        transformed.x+=.087*(1.-smoothstep(2.52,3.13,position.y))*sin(time14*3.35+position.z);
      }`;
    }
    if(n==='NightLeague'){
      p.replaceMotion=true;
      p.wind=`
        if(position.y>4.42 && position.y<5.8 && abs(position.z+11.42)<.11){
          float drop=clamp((5.13+.023*position.x*position.x-position.y)*2.7,0.,1.);
          float gust=time14*3.3-position.x*1.75;
          transformed.z+=drop*.36*sin(gust);
          transformed.x+=drop*.074*cos(gust*.69);
          transformed.y+=drop*(.134*pow(sin(gust),2.)+.04*sin(gust*1.77));
        }`;
    }
  }else if(n==='Mural'){
    p.map=maps.concrete_floor_02;
    p.tint=`
      vec3 paint=texture2D(surface33,pos14.xy*vec2(.73,.49)).rgb;
      diffuseColor.rgb*=.7+.76*paint.b;
      diffuseColor.rgb*=.46+.54*smoothstep(.01,1.2,pos14.y);
    `;
  }else if(n==='Sunset_horizon'){
    p.tint=`
      vec3 view33=normalize(pos14-cameraPosition);
      float sun33=length(view33-normalize(vec3(.305,.188,-1.)));
      vec2 p33=vec2(atan(view33.x,view33.z)*8.+time14*.053,view33.y*17.);
      float billow=.65*noise29(p33)+.24*noise29(p33*2.7)+.11*noise29(p33*5.8);
      float cloud=smoothstep(.44,.85,billow)*smoothstep(.19,.45,view33.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.46,.38),.48*cloud);
      diffuseColor.rgb+=vec3(1.,.59,.19)*(.92*exp(-16.*sun33)+.14*exp(-3.*sun33));
    `;
  }else if(n==='Foundry31'||n==='District_tiles'||n==='CopperCity29'){
    p.tint=`
      vec3 N33=abs(normalize(cross(dFdx(pos14),dFdy(pos14))));
      vec2 block=vec2(N33.x>N33.z?pos14.z:pos14.x,pos14.y);
      vec2 room33=block*vec2(.946,.58);
      float seed33=cell29(floor(room33));
      vec2 pane33=abs(fract(room33)-.5);
      float glass33=1.-smoothstep(.19,.25,max(pane33.x,pane33.y));
      float lit33=smoothstep(.79,.95,seed33)*(.86+.14*sin(seed33*121.+time14*1.24));
      diffuseColor.rgb*=mix(vec3(.72,.77,.92),vec3(1.1,.95,.91),smoothstep(-4.,8.,pos14.y));
      diffuseColor.rgb+=lit33*glass33*vec3(.87,.363,.059);
    `;
  }
  return p;
}
