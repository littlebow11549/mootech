// Each board keeps one continuous fibre coordinate system on both sides of the split.
function finish25(mat,kind,matrices=null){
  const metal=/Steel|Burnished/.test(mat.name),gold=kind==='gold',dark=/Walnut|Bronze/.test(mat.name);
  mat.customProgramCacheKey=()=>mat.name+'25'+!!matrices;
  mat.onBeforeCompile=s=>{
    if(matrices)s.uniforms.split25={value:matrices};
    const split=matrices?'uniform mat4 split25[12]; attribute float _piece;':'';
    s.vertexShader=split+'attribute vec4 _grain;varying vec4 fibre25;varying vec3 pt25;\n'+s.vertexShader
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n'+(matrices?'mat4 fracture=split25[int(_piece+.5)];objectNormal=mat3(fracture)*objectNormal;':''))
      .replace('#include <begin_vertex>','#include <begin_vertex>\nfibre25=_grain;pt25=position;'+(matrices?'transformed=(fracture*vec4(position,1.)).xyz;':''));
    s.fragmentShader='varying vec4 fibre25;varying vec3 pt25;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eye25=normalize(vViewPosition);
      vec3 refl25=reflect(-eye25,normal);
      float glancing=pow(1.-clamp(abs(dot(normal,eye25)),0.,1.),3.);
      float key=clamp(dot(normal,normalize(vec3(.58,.75,.41))),0.,1.);
      vec2 uv=fibre25.xy;
      float seed=fibre25.z;
      float scuff=fract(52.982*fract(dot(floor(uv*623.),vec2(.06711,.00584))));
      float bevel=smoothstep(.07,.52,1.-max(max(abs(normal.y),abs(normal.x)),abs(normal.z)));
      ${gold||metal?`
      vec3 bullion=${gold?'vec3(1.,.46,.023)':'vec3(.83,.77,.71)'};
      float streak=refl25.y-.58*refl25.x+.78*pt25.y+.22*pt25.x;
      float soft=pow(abs(sin(3.8*streak+.74)),7.);
      float spec=pow(abs(cos(6.15*streak+.17)),56.);
      float grille=smoothstep(.36,.42,fract(.5+streak*8.));
      float shine=pow(max(0.,dot(refl25,normalize(vec3(.71,.25,.68)))),7.);
      outgoingLight=bullion*(.053+.32*key+.36*glancing+.51*soft+.53*shine*grille)
        +vec3(1.,.91,.72)*spec*(.12+.46*key)+outgoingLight*.38;
      outgoingLight*=.91+.11*scuff;
      `:`
      float knot=length(vec2(uv.x-.145*sin(17.*seed),uv.y*2.7+.043*cos(seed*7.)));
      float line=uv.y+.0026*sin(uv.x*24.+seed)+.0014*cos(uv.x*61.-seed)+.007*exp(-knot*12.)*sin(knot*157.);
      float vein=.57*sin(687.*line+seed)+.26*sin(1452.*line+uv.x*31.)+.17*sin(1950.*line);
      float pores=smoothstep(.33,.96,vein)*(.55+.45*sin(uv.x*61.+vein+seed));
      vec3 ash=pow(max(outgoingLight,vec3(.00001)),vec3(1.08,1.04,1.09))*vec3(1.26,1.28,1.21);
      float stain=1.02+.21*sin(seed*13.)+.105*vein-.29*pores-.28*exp(-knot*32.);
      ash*=stain*(.91+.18*scuff);
      float wear=bevel*smoothstep(.16,.94,.4*scuff+.66*vein+.3);
      outgoingLight=ash+vec3(.88,.49,.18)*(.47*wear+.084*key+.16*glancing);
      `}
      ${dark?'outgoingLight*=.22;':''}
      if(fibre25.a>.5)outgoingLight=${gold?'vec3(1.,.51,.06)':'vec3(.92,.47,.148)'}*(.19+key*.38+scuff*.12)*(1.+.26*sin(uv.y*147.+sin(uv.x*28.)*1.5));
      #include <opaque_fragment>`);
  };
}

function fractureSystem25(scene,camera,props){
  const active=[],V=THREE.Vector3,Q=THREE.Quaternion;
  function drop(i){
    const {root}=active.splice(i,1)[0];
    scene.remove(root);root.traverse(m=>{if(m.isMesh)m.material.dispose()});
  }
  function start(x){
    if(active.length>=5)drop(0);
    const root=props[x.target.kind].hitModel.clone(true);
    const matrices=Array.from({length:12},()=>root.matrix.clone().identity());
    const start=x.g.position.clone(),spin=x.g.quaternion.clone(),size=x.g.scale.x;
    root.position.copy(start);root.scale.setScalar(size);root.quaternion.copy(spin);
    root.traverse(m=>{
      if(!m.isMesh)return;
      m.frustumCulled=false;m.castShadow=false;
      m.material=m.material.clone();finish25(m.material,x.target.kind,matrices);
    });
    const blocks=matrices.map((matrix,i)=>{
      const pivot=new V(i%6<3?-.24:.24,(i%3-1)*.30,i<6?-.25:.25);
      const axis=new V(Math.sin(i*1.33),Math.cos(i*.59),Math.sin(i*4.2+.82)).normalize();
      const vel=pivot.clone().normalize().multiplyScalar(1.78+.65*Math.sin(i*5.2)).applyQuaternion(spin);
      vel.y+=1.64;vel.addScaledVector(camera.getWorldDirection(new V()),.72);
      return {matrix,pivot,axis,vel,centre:pivot.clone().multiplyScalar(size).applyQuaternion(spin).add(start),
        speed:4.7+2.3*Math.sin(i*7.9),angle:0};
    });
    scene.add(root);active.push({root,start,size,blocks,inv:spin.invert(),age:0});
  }
  const identity=new V(1,1,1),q=new Q(),pos=new V(),scale=new V();
  function step(dt){
    for(let i=active.length-1;i>=0;i--){
      const a=active[i];a.age+=dt;
      if(a.age>=.61){drop(i);continue}
      for(const b of a.blocks){
        let d=dt;
        while(d>1e-6){
          const h=Math.min(.016,d);d-=h;
          b.vel.y-=13.8*h;b.centre.addScaledVector(b.vel,h);b.angle+=b.speed*h;
          const level=.022+.19*a.size;
          if(b.centre.y<level&&b.vel.y<0){
            b.centre.y=level;b.vel.multiplyScalar(.63);b.vel.y*=-.59;b.speed*=.62;
          }
        }
        q.setFromAxisAngle(b.axis,b.angle);
        const fade=Math.min(1,(.61-a.age)/.41);
        pos.copy(b.centre).sub(a.start).applyQuaternion(a.inv).divideScalar(a.size);
        pos.sub(scale.copy(b.pivot).applyQuaternion(q).multiplyScalar(fade));
        b.matrix.compose(pos,q,scale.copy(identity).multiplyScalar(fade));
      }
    }
  }
  return {start,step,clear(){while(active.length)drop(0)}};
}
