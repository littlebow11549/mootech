// The original 26,700 triangular tufts per arm follow the same curl as the skin.
// Keep the colour coordinates in object space so stripes follow the forearm.
function contour24(own){
  const hot=own.impactLight={value:0};
  own.traverse(o=>{
    if(!o.isMesh)return;
    if(!o.geometry.attributes.color){o.visible=false;return;}
    const fibre=o.geometry.attributes.position.count>10000;
    const g=o.geometry.clone(),pos=g.attributes.position,n=g.attributes.normal;
    const vals=new Float32Array(pos.count*3);
    let seed=521;
    const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    for(let j=0;j<pos.count;j++){
      if(fibre&&j%3!==0)continue;
      const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j),a=Math.atan2(y,x);
      const comb=.92+.13*Math.sin(24*a+z*19)+.075*Math.sin(35*a-z*42);
      const shade=(.72+.46*rand())*comb,delta=.007*(rand()-.5);
      for(let k=0;k<(fibre?3:1);k++){
        const tip=k===2;
        vals.set([shade,tip?1:0,delta],3*(j+k));
        if(tip){
          const i=j+k,len=.003+.006*rand();
          pos.setXYZ(i,pos.getX(i)+n.getX(i)*.0011+Math.sin(a*9+z*22)*len*.19,
            pos.getY(i)+n.getY(i)*.0018,pos.getZ(i)+len);
        }
      }
    }
    g.setAttribute('wisp',new pos.constructor(vals,3));o.geometry=g;
    o.material=o.material.clone();
    o.material.onBeforeCompile=s=>{
      s.uniforms.hot25=hot;
      s.vertexShader='attribute vec3 wisp;varying vec3 strand,coat,axis25;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        strand=wisp; coat=position;axis25=normal;
        float bend=smoothstep(.012,.124,-position.z);
        float fist=1.-smoothstep(.004,.093,position.z);
        float flank=smoothstep(.029,.109,abs(position.x));
        transformed.y-=.049*bend;
        transformed.y+=fist*(position.y*.29+.016-.042*flank);
        transformed.x*=1.+fist*(.048-3.9*abs(position.y)*abs(position.y));
        transformed.z+=fist*flank*.027;
        transformed.z+=.023*bend;
        transformed.x*=1.-.063*bend;
        transformed.y+=.008*exp(-155.*position.z*position.z);
        transformed.xy*=1.+.095*smoothstep(.085,.37,position.z);
      `);
      s.fragmentShader='uniform float hot25;varying vec3 strand,coat,axis25;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        float a=atan(coat.y,coat.x),z=coat.z;
        float flow=a+.07*sin(5.*a+z*11.)+.08*sin(z*6.-a*4.);
        float fibre=.052*sin(117.*flow+z*19.)+.056*sin(259.*flow-z*23.)+.042*cos(441.*flow+z*53.);
        float wrist=z+.011*sin(a*3.+.4)+.013*cos(4.*a+1.6)+.016*fibre+strand.z;
        float band=cos(z*57.+.96*sin(2.*a-z*11.)+.49*sin(5.*a+z*8.));
        vec3 tabby=mix(vec3(1.,.302,.046),vec3(.318,.049,.004),smoothstep(.04,.87,band+fibre));
        float cap=1.-smoothstep(.069,.095,wrist);
        vec3 velvet=mix(tabby,vec3(1.,.855,.698),cap);
        vec3 convex=normalize(vec3(coat.x,coat.y,(coat.z+.035)*.82));
        vec3 N=normalize(mix(axis25,convex,cap*.69));
        float light=.26+.68*max(0.,dot(N,normalize(vec3(.68,.79,-.37))));
        float edge=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
        float roll=.79+.29*smoothstep(-.085,.063,coat.x);
        float cleft=1.-.24*smoothstep(.04,.09,-z)*pow(abs(cos(coat.x*67.)),8.);
        float hair=${fibre?'(.76*strand.x+.10+.22*strand.y)':'(.93+.28*fibre)'};
        outgoingLight=velvet*roll*cleft*(light+.18)*hair*(1.+fibre);
        outgoingLight+=vec3(1.,.81,.55)*(.044+.196*strand.y)*edge+.19*cap*pow(max(0.,N.y),4.)+vec3(.021,.008,.004);
        float bounce=hot25*exp(-13.*max(0.,coat.z))*(.16+.74*edge+.36*max(0.,N.y));
        outgoingLight+=vec3(1.32,.44,.072)*bounce*hair;
        #include <opaque_fragment>`);
    };
  });
}
