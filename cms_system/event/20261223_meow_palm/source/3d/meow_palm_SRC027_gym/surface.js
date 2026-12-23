// Compare in the same board coordinates before and after fracture. Scratches
// stick to each plank. The window reflection moves with the camera.
function finish25(mat,kind,matrices=null,heat=null){
  const gold=kind==='gold',steel=mat.name==='Steel rivets',base=mat.name==='Recessed oak';
  const dark=/Walnut|Bronze/.test(mat.name),trim=mat.name==='Burnished edge';
  mat.customProgramCacheKey=()=>mat.name+'27'+!!matrices;
  mat.onBeforeCompile=s=>{
    if(matrices)s.uniforms.split27={value:matrices};
    s.uniforms.sun27=heat||{value:0};
    const split=matrices?'uniform mat4 split27[12]; attribute float _piece;':'';
    s.vertexShader=split+'attribute vec4 _grain;varying vec4 board; varying vec3 pt;\n'+s.vertexShader
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n'+(matrices?'mat4 fracture=split27[int(_piece+.5)];objectNormal=mat3(fracture)*objectNormal;':''))
      .replace('#include <begin_vertex>','#include <begin_vertex>\nboard=_grain;pt=position;'+(matrices?'transformed=(fracture*vec4(position,1.)).xyz;':''));
    s.fragmentShader=`varying vec4 board;varying vec3 pt; uniform float sun27;
      float salt27(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
      float oak27(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(salt27(i),salt27(i+vec2(1,0)),f.x),mix(salt27(i+vec2(0,1)),salt27(i+vec2(1,1)),f.x),f.y);}
      `+s.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 eye=normalize(vViewPosition),R=reflect(-eye,normal);
        float edge=pow(1.-min(1.,abs(dot(normal,eye))),3.);
        float key=max(0.,dot(normal,normalize(vec3(.47,.77,.46))));
        float lift=clamp(.55+.47*normal.y+.24*normal.x,0.,1.);
        float seed=board.z;
        vec2 uv=board.xy;
        float chip=salt27(floor(uv*347.)+seed);
        float border=max(abs(pt.x),max(abs(pt.y),abs(pt.z)));
        float patina=oak27(uv*83.+seed)+chip*.45;
        ${gold||steel?`
          vec3 tint=${steel?'vec3(.49,.4,.356)':'vec3(1.,.41,.015)'};
          float sky=R.y-.54*R.x+.74*pt.y+.38*pt.x+.013*(patina-.7);
          float line=pow(abs(cos(5.3*sky+.9)),43.);
          float window=pow(max(0.,cos(5.3*sky+.4)),6.);
          float rim=pow(abs(sin(9.*sky)),14.);
          float bars=smoothstep(.09,.21,fract(9.7*sky));
          float gleam=pow(max(0.,dot(R,normalize(vec3(.59,.5,.57)))),9.);
          vec3 env=tint*(.025+.21*key+.54*window+.62*gleam*bars+.75*edge+.22*lift*lift);
          outgoingLight=env+outgoingLight*.41+vec3(1.,.85,.51)*(line*.68+rim*.093+gleam*.36);
          outgoingLight*=.86+.16*patina;
          ${trim?'outgoingLight*=1.52;':''}
          ${steel?'outgoingLight+=vec3(.77,.85,.98)*(line*.53+pow(lift,9.));':''}
        `:`
          vec2 knot=vec2((uv.x-.29*sin(17.*seed))*1.7,(uv.y+.028*cos(14.*seed))*3.3);
          float d=length(knot);
          float drift=.006*oak27(uv*vec2(8.,30.)+seed)+.003*sin(uv.x*13.+seed);
          float y=uv.y+drift+.019*exp(-10.*d)*sin(d*74.)+.0005*patina;
          float late=oak27(vec2(uv.x*12.,y*119.)+seed);
          float split=oak27(vec2(uv.x*23.,y*324.)-seed);
          float flecks=oak27(vec2(uv.x*58.,y*136.)+seed);
          float rings=.54+.46*sin(y*418.+2.1*late);
          float shade=1.01+.115*cos(seed*19.)+.2*late-.266*rings+.245*split-.46*exp(-18.*d);
          shade*=.8+.16*chip+.20*flecks;
          vec3 honey=vec3(.77,.225,.052)*shade;
          vec3 raw=pow(max(outgoingLight,vec3(.0001)),vec3(1.2,1.09,1.06));
          float bevel=1.-max(abs(normal.x),max(abs(normal.y),abs(normal.z)));
          float torn=smoothstep(.49,1.1,patina)*smoothstep(.05,.235,bevel);
          float worn=pow(max(0.,(flecks-.40)*1.69),3.)*smoothstep(.45,.51,border);
          outgoingLight=(raw*.73+honey*(.13+.32*key))*(.29+.62*shade);
          outgoingLight+=vec3(.79,.417,.133)*(.36*torn+.55*worn+.13*edge);
          outgoingLight*=.68+.52*lift;
          // End grain on exposed boards and highlights along the arris.
          float arris=1.-smoothstep(.043,.072,abs(uv.y));
          float bright=smoothstep(.047,.064,abs(uv.y))*smoothstep(.39,.50,border);
          outgoingLight+=vec3(.63,.33,.107)*(bright*patina*.64+.113*max(0.,sin(uv.x*27.))*arris);
          ${base?'outgoingLight*=.53;':''}
        `}
        ${dark?'outgoingLight*=.17;':''}
        if(board.w>.5){
          float saw=sin(uv.y*260.+sin(uv.x*60.)*2.);
          outgoingLight=${gold?'vec3(1.,.48,.03)':'vec3(.42,.144,.037)'}*(.21+.51*key+.25*chip)*(.85+.21*saw);
        }
        ${matrices?`
          // Short hot fissures radiate on the actual panels. The cut faces
          // share their coordinates and remain visible at oblique angles.
          ${dark?'if(sun27<.45)discard;':''}
          float radius=length(pt.xy);
          float a=atan(pt.y,pt.x);
          float theta=a*4.14+.038*patina;
          float track=salt27(vec2(floor(theta),13.8));
          float tear=abs(fract(theta)-.5);
          float fracture=1.-smoothstep(.017,.049,tear*radius);
          float core=1.-smoothstep(.11,.29+.18*track,radius+tear*.28);
          float face=smoothstep(.14,.35,pt.z);
          float life=min(1.,sun27*3.);
          float groove=(1.-smoothstep(.21,.48,radius+.084*tear))*fracture;
          outgoingLight*=1.-.87*life*face*max(core,groove);
          float corona=1.-smoothstep(.17,.41,radius);
          float jet=pow(1.-tear*2.,6.)*(1.-smoothstep(.24,.39+track*.21,radius));
          outgoingLight+=face*sun27*(vec3(1.68,.31,.006)*corona*(1.+.75*chip)+vec3(6.9,1.63,.092)*jet);
        `:''}
        #include <opaque_fragment>`);
  };
}
