function contour24(own){
  own.traverse(o=>{
    if(!o.isMesh)return;
    if(!o.geometry.attributes.color){o.visible=false;return;}
    o.material=o.material.clone();
    o.material.onBeforeCompile=s=>{
      s.vertexShader='varying vec3 fur24;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      fur24=position;
      float curl=smoothstep(.0,.135,-position.z);
      transformed.y-=.056*curl;
      transformed.z+=.023*curl;
      transformed.x*=1.-.13*curl;
      transformed.y+=.012*exp(-140.*position.z*position.z);`);
      s.fragmentShader='varying vec3 fur24;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      float v=fur24.z,u=fur24.x;
      float hairs=fract(52.982*fract(dot(floor(vec2(u*1950.,v*301.)),vec2(.06711,.00584))));
      float line=v+.047*sin(u*19.+1.)+.008*sin(u*520.)+.009*sin(u*892.+v*17.);
      float stripe=smoothstep(.15,.9,cos(43.*line));
      float rim=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),2.);
      float furLight=clamp(dot(outgoingLight,vec3(.5,.34,.16)),0.,1.);
      vec3 amber=mix(vec3(.99,.314,.061),vec3(.27,.037,.008),stripe)*(.58+.82*furLight);
      float roll=smoothstep(-.1,.095,u)*.46+.47+.22*furLight;
      vec3 cream=vec3(1.,.83,.69)*roll+vec3(.16,.118,.105)*exp(-170.*v*v);
      float cap=1.-smoothstep(.088,.133,line+.013*hairs);
      outgoingLight=mix(amber,cream,cap)*(.78+.34*hairs)+rim*vec3(.23,.15,.1);
      #include <opaque_fragment>`);
    };
  });
}
