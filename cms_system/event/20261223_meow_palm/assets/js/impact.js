// Crates, mice and hits as authored, from source/3d/meow_palm_SRC018_impacts/impact.js: material sheen, ground shade, faces,
// shards and the two light sheets. Only wiring differs from the source. It draws what the round reports and decides nothing.
import * as THREE from './vendor/three-gltf.min.js';
import { GEO } from './stages.js';
const { box } = GEO, ease = x => 1 - Math.pow(1 - x, 3), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
// env: { files: { star, arc }, canvas, scene, camera, props, live, project, drop, size() -> { W, H, scale }, calm }. Null when a sheet cannot be read.
// A ring of splinters leaves the actual striking paw visible through its centre.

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
        ${gold?`        // The same profile is used for the hull and each moving shard.
        vec3 s29=abs(pt);
        float mx29=max(s29.x,max(s29.y,s29.z));
        float mn29=min(s29.x,min(s29.y,s29.z));
        float md29=s29.x+s29.y+s29.z-mn29-mx29;
        float rim29=smoothstep(.341,.359,md29);
        float pad29=(1.-smoothstep(.269,.304,md29))*smoothstep(.427,.435,mx29);
        float pin29=smoothstep(.478,.504,mx29)*smoothstep(.31,.35,mn29);
        float bevel29=smoothstep(.075,.36,abs(normal.y)+abs(normal.x)*.31);
        float phase29=R.y-.44*R.x+.95*pt.y+.47*pt.x+.016*(patina-.6);
        float sky29=.5+.5*cos(6.24*phase29-.12);
        float flare29=pow(max(0.,cos(9.67*phase29+1.2)),18.);
        float grain29=.68+.31*patina+.17*chip;
        float edge29=1.-smoothstep(.012,.042,abs(md29-.335));
        float side29=smoothstep(.5,.89,abs(normal.x));
        float band29=pow(max(0.,cos(phase29*10.48+.51)),8.);
        float face29=(.32+.24*sky29+.26*key+.13*pt.y)*grain29;
        float br29=mix(face29,(.129+.48*sky29+.32*key)*grain29,rim29);
        br29+=.21*pad29-.28*pin29+.16*bevel29+.21*edge;
        br29*=1.-.59*side29;
        br29*=1.-.78*edge29;
        vec3 alloy29=mix(vec3(.36,.069,.001),vec3(1.44,.54,.005),smoothstep(.09,.88,br29));
        vec3 highlight29=vec3(1.46,1.13,.46)*(band29*.22+flare29*.92+pow(key,9.)*.74);
        outgoingLight=alloy29*br29+highlight29*(.052+.57*pad29+.56*rim29+.86*pin29+bevel29*.24);
        outgoingLight+=vec3(1.16,.56,.063)*(.22*rim29*key+.24*edge);
        ${dark?'outgoingLight=vec3(.181,.034,.0013)*(.65+key);':''}
`:''}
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

function fractureSystem25(scene,camera,props){
  const active=[],V=THREE.Vector3,Q=THREE.Quaternion;
  function drop(i){
    const {root}=active.splice(i,1)[0];
    scene.remove(root);root.traverse(m=>{if(m.isMesh)m.material.dispose()});
  }
  function start(x){
    if(active.length>=5)drop(0);
    const root=props[x.target.kind].hitModel.clone(true);
    const heat={value:1};
    const matrices=Array.from({length:12},()=>root.matrix.clone().identity());
    const start=x.g.position.clone(),spin=x.g.quaternion.clone(),size=x.g.scale.x;
    const near=Math.min(1,start.distanceTo(camera.position)/(size*2.44));
    const kick=x.target.kind==='gold'?.12:.278;
    spin.multiply(new Q().setFromAxisAngle(new V(0,0,1),x.target.kind==='gold'?-.22:.286));
    root.position.copy(start);root.scale.setScalar(size*(1+kick*near));root.quaternion.copy(spin);
    root.traverse(m=>{
      if(!m.isMesh)return;
      m.frustumCulled=false;m.castShadow=false;
      m.material=m.material.clone();finish25(m.material,x.target.kind,matrices,heat);
    });
    const blocks=matrices.map((matrix,i)=>{
      const pivot=new V(i%6<3?-.24:.24,(i%3-1)*.30,i<6?-.25:.25);
      const axis=new V(Math.sin(i*1.33),Math.cos(i*.59),Math.sin(i*4.2+.82)).normalize();
      const vel=pivot.clone().normalize().multiplyScalar(1.78+.65*Math.sin(i*5.2)).applyQuaternion(spin);
      vel.y+=1.64;vel.addScaledVector(camera.getWorldDirection(new V()),.72);
      return {matrix,pivot,axis,vel,centre:pivot.clone().multiplyScalar(size).applyQuaternion(spin).add(start),
        speed:4.7+2.3*Math.sin(i*7.9),angle:0};
    });
    scene.add(root);active.push({root,start,heat,kick:kick*near,size,blocks,inv:spin.invert(),age:0});
  }
  const identity=new V(1,1,1),q=new Q(),pos=new V(),scale=new V();
  function step(dt){
    for(let i=active.length-1;i>=0;i--){
      const a=active[i];a.age+=dt;
      a.heat.value=Math.exp(-13*a.age);
      a.root.scale.setScalar(a.size*(1+a.kick*Math.exp(-6*a.age)));
      if(a.age>=.55){drop(i);continue}
      for(const b of a.blocks){
        let d=dt*(a.age<.077?.63:1);
        while(d>1e-6){
          const h=Math.min(.016,d);d-=h;
          b.vel.y-=13.8*h;b.centre.addScaledVector(b.vel,h);b.angle+=b.speed*h;
          const level=.022+.19*a.size;
          if(b.centre.y<level&&b.vel.y<0){
            b.centre.y=level;b.vel.multiplyScalar(.63);b.vel.y*=-.59;b.speed*=.62;
          }
        }
        q.setFromAxisAngle(b.axis,b.angle);
        const fade=Math.min(1,(.55-a.age)/.456);
        pos.copy(b.centre).sub(a.start).applyQuaternion(a.inv).divideScalar(a.size);
        pos.sub(scale.copy(b.pivot).applyQuaternion(q).multiplyScalar(fade));
        b.matrix.compose(pos,q,scale.copy(identity).multiplyScalar(fade));
      }
    }
  }
  return {start,step,clear(){while(active.length)drop(0)}};
}

export async function createImpact({ files, canvas, scene, camera, props, live, project, drop, size, calm }) {
const star15=new Image(), arc15=new Image();
star15.src=files.star;arc15.src=files.arc;
try { await Promise.all([star15.decode(),arc15.decode()]); } catch (e) { console.warn('Meow Palm: hit pictures failed, crates vanish without shards', e); return null; }
// Keep the keyed frames and original alpha. Compute the warm palette once,
// outside the render loop. The unmodified blue sheets are reserved for cuts.
function amber(original){
  const surface=document.createElement('canvas');
  surface.width=original.width; surface.height=original.height;
  const paint=surface.getContext('2d');
  paint.drawImage(original,0,0);
  const frame=paint.getImageData(0,0,surface.width,surface.height), data=frame.data;
  for(let i=0;i<data.length;i+=4){
    if(!data[i+3])continue;
    const hot=data[i]/255, mid=data[i+1], peak=data[i+2];
    data[i]=Math.min(255,peak*1.22);
    data[i+1]=mid*(.57+.37*hot);
    data[i+2]=peak*(.018+.68*hot**3);
  }
  paint.putImageData(frame,0,0);
  return surface;
}
const palmStar=amber(star15),palmArc=amber(arc15);
let W=0,H=0,pxPerMetreAt1=0,drawn=false;
const layer15=document.createElement('canvas'), ctx15=layer15.getContext('2d');
layer15.className='mp-hits';layer15.style.mixBlendMode='normal';layer15.hidden=true;
layer15.setAttribute('aria-hidden','true');canvas.after(layer15);
const V15=THREE.Vector3, flashes15=[], pieces15=[], mice15=[];
const mats15={};
for(const name of ['wood','gold','rat'])props[name]?.traverse(o=>{
  if(!o.isMesh)return;
  const m=o.material;
  mats15[m.name]=m;
  if(m.map)m.map.anisotropy=4;
  if(name==='rat')return;
  finish25(m,name);
});
const shadeGeo15=new THREE.CircleGeometry(1,28);
const shadeMat15=new THREE.MeshBasicMaterial({color:0x100c20,transparent:true,depthWrite:false,opacity:.77});
shadeMat15.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 radial15;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nradial15=position.xy;');
  s.fragmentShader='varying vec2 radial15;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=1.-smoothstep(.24,.74,mix(length(radial15),max(abs(radial15.x),abs(radial15.y)),.74));\n#include <opaque_fragment>');
};
function shade15(p){
  const m=new THREE.Mesh(shadeGeo15,shadeMat15);
  m.rotation.x=-Math.PI/2;m.position.set(p.x,.035,p.z);scene.add(m);return m;
}
// Splinter cross sections include a torn point. Metal breaks into shorter, chamfered plates.
function chip15(gold,variant){
  const a=variant*.064;
  const rim=gold?[[-.52,-.22],[-.4,-.4+a],[.39,-.29+a],[.52,.11],[.25-a,.42],[-.37,.35-a]]:
    [[-.59,-.09],[-.19,-.14],[.62,-.09],[.22-a,-.04],[.51,-.02],[.32-a,.014],[.55,.07],[.27,.054],[.41-a,.12],[-.35,.09],[-.57,.145],[-.43,.019]];
  const pos=[],tex=[],colors=[],n=rim.length,th=gold?.094:.067;
  function pt(i,s){const [x,y]=rim[i%n];return [x,y,s*th];}
  function tri(A,B,C,c){for(const p of [A,B,C]){pos.push(...p);tex.push(.5+.8*p[0],.5+.96*p[1]+p[2]);colors.push(c,c,c);}}
  for(let i=0;i<n;i++){
    const u=pt(i,1),v=pt(i+1,1),l=pt(i,-1),r=pt(i+1,-1);
    if(gold){
      const inset=p=>[p[0]*.84,p[1]*.81,p[2]*1.38];
      const A=inset(u),B=inset(v),C=inset(l),D=inset(r);
      tri(u,v,A,1);tri(A,v,B,1);tri(l,C,r,1);tri(C,D,r,1);
      tri([.08,.04,th*1.48],A,B,.82);tri([-.12,.04,-th*1.57],D,C,.76);
    }else{
      tri([0,0,th*1.1],u,v,1);tri([0,0,-th],r,l,.85);
    }
    tri(u,l,v,.39);tri(v,l,r,.55);
  }
  const geo=box.clone(),Attr=box.attributes.position.constructor;
  geo.clearGroups();geo.setIndex(null);geo.deleteAttribute('normal');
  for(const [key,arr,size] of [['position',pos,3],['uv',tex,2],['color',colors,3]])geo.setAttribute(key,new Attr(new Float32Array(arr),size));
  geo.computeVertexNormals();geo.computeBoundingSphere();return geo;
}
const chips15=[false,true].map(g=>[0,1,2].map(i=>chip15(g,i)));
const chipMats15=[new THREE.MeshStandardMaterial({map:mats15['Amber ash']?.map||null,color:0xffdfad,emissive:0x481402,roughness:.68,vertexColors:true}),
  new THREE.MeshStandardMaterial({color:0xffbc2e,metalness:.44,roughness:.24,emissive:0x813300,vertexColors:true})];
chipMats15[0].onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 q=vMapUv;
    float fibre=sin(152.*q.y+sin(q.x*11.)+sin(q.y*49.));
    float endgrain=pow(abs(2.*q.x-1.),3.);
    float torn=clamp(.52+fibre*.27+endgrain,0.,1.);
    float key=max(0.,dot(normal,normalize(vec3(.53,.83,.7))));
    outgoingLight=outgoingLight*vec3(1.68,1.37,1.08)*(.76+.52*torn)+vec3(.97,.47,.116)*(endgrain+.36*key)*torn;
    #include <opaque_fragment>`);
};
chipMats15[1].onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 reflection=reflect(-normalize(vViewPosition),normal);
    float glint=pow(abs(sin(6.2*reflection.x+3.6*reflection.y)),8.);
    float band=smoothstep(.03,.14,reflection.y-.24*reflection.x);
    outgoingLight=outgoingLight*(.43+.55*band)+glint*vec3(.98,.73,.27)+vec3(.11,.023,.001);
    #include <opaque_fragment>`);
};
function face15(m,blink,shock){
  m.traverse(o=>{if(o.morphTargetInfluences){o.morphTargetInfluences[0]=blink;o.morphTargetInfluences[1]=shock;}});
}
function watch15(x){
  const r=x.rat?.children[0];if(!r||calm())return;
  const t=x.age,cycle=(t+.24)%1.93,peek=ease(clamp((t-.05)/.23,0,1));
  r.position.y=-.19*(1-peek)+.016*Math.sin(6*t);
  r.rotation.set(.072*Math.sin(5*t),.32*Math.sin(t*3.8)-.15,.085*Math.sin(4.6*t));
  face15(r,Math.max(0,1-Math.abs(cycle-1.1)/.085),x.target.claimed?.9:0);
}
function flee15(x){
  const m=x.rat;
  drop(x,x.areas.filter(a=>a.userData.part==='rat'));
  scene.attach(m);x.rat=null;
  const right=new V15(1,0,0).applyQuaternion(camera.quaternion);
  right.y=0;right.normalize().multiplyScalar(x.target.id%2?1:-1);
  face15(m,0,1);
  mice15.push({m,right,t:0,start:m.position.clone(),q:m.quaternion.clone(),size:m.scale.clone()});
}
const fractured=fractureSystem25(scene,camera,props);
// Two independent waves. Needle-like shards reach the silhouette during hit
// stop, then the actual frame and panels tumble away using the original UVs.
function splinters24(c,r,t,gold){
  if(t>.245)return;
  const u=t/.245;
  c.save();
  c.globalAlpha=(1-u)*(1-u);
  const g=c.createRadialGradient(0,0,.16*r,0,0,.75*r);
  g.addColorStop(0,'#ff6c0000');g.addColorStop(.29,gold?'#fcff82a0':'#ff570064');
  g.addColorStop(.61,'#ff3b001a');g.addColorStop(1,'#ff550000');
  c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);
  for(let i=0;i<23;i++){
    const width=.003+.011*(.5+.5*Math.cos(i*1.38));
    const length=.17+.37*(.5+.5*Math.sin(8.41*i));
    const from=(.326+.12*u+.108*Math.cos(7.09*i))*r;
    const to=from+length*r*(1+u);
    c.rotate(2.3999);
    const lance=c.createLinearGradient(from,0,to,0);
    lance.addColorStop(0,'#fffcdc00');lance.addColorStop(.17,'#fff9c8');lance.addColorStop(.3,'#ffcb42');
    lance.addColorStop(.55,gold?'#ffbb14':'#ff5003');lance.addColorStop(1,'#f9130000');
    c.fillStyle=lance;c.beginPath();c.moveTo(from,-width*r);c.lineTo(from+.13*r,-width*r);c.lineTo(to,.011*r);c.lineTo(from+.13*r,width*r);c.lineTo(from,width*r);c.fill();
  }
  c.restore();
}
function splinters27(at,size,gold){
  const count=gold?17:26;
  const view=camera.position.distanceTo(at);
  const spacing=Math.min(1,view/(size*2.08));
  for(let i=0;i<count;i++){
    if(pieces15.length>=76)scene.remove(pieces15.shift().m);
    const a=i*2.39996+.09*Math.sin(9.*i),u=.5+.5*Math.sin(4.77*i+at.y*8);
    const dx=Math.cos(a),dy=Math.sin(a),main=i%4!==2;
    const m=new THREE.Mesh(chips15[+gold][i%3],chipMats15[+gold]);
    const reach=(main?.405+.32*u:.57+.35*u)*spacing;
    m.position.set(reach*dx,reach*dy,.70*spacing+.1*Math.cos(8.17*i)).multiplyScalar(size).applyQuaternion(camera.quaternion).add(at);
    m.quaternion.copy(camera.quaternion);
    m.rotateZ(a+.36*Math.sin(i*9));m.rotateX(.94*Math.sin(7*i));m.rotateY(.51*Math.cos(i*11));
    const width=gold?.66:main?.95:.62;
    const scale=(gold?.086+u*.109:main?.167+u*.245:.061+u*.106)*size*spacing;
    m.scale.set(scale,width*scale,width*scale);
    scene.add(m);
    const v=new V15(dx*(.9+u*2.65),1.28+dy*(1.46+u*2.53),.66*Math.cos(i*7.4)-.59).applyQuaternion(camera.quaternion);
    pieces15.push({m,v,t:0,life:.39+u*.24,spin:(i%2?-1:1)*(4+u*11),scale,width,settled:false});
  }
}

function break15(x,kind,at){
  const gold=kind==='gold',size=x.size;
  if(!calm()){
    fractured.start(x);
    splinters27(at,size,gold);
  }
  flashes15.push({p:at.clone(),gold,t:0,size,beam:false});
}
function move15(dt,elapsed){fractured.step(dt);
  for(let i=mice15.length-1;i>=0;i--){
    const a=mice15[i],m=a.m,t=a.t+=elapsed;
    const u=clamp(t/.62,0,1),fade=calm()?clamp(1-t/.14,0,1):clamp((.79-t)/.16,0,1);
    if(fade<=0){scene.remove(m);mice15.splice(i,1);continue;}
    if(!calm()){
      m.position.copy(a.start).addScaledVector(a.right,1.58*u+.41*Math.max(0,t-.62)*4);
      m.position.y=a.start.y*(1-u)+.036*u+3.1*u*(1-u);
      m.quaternion.copy(a.q);m.rotateY((a.right.x>0?1:-1)*1.15*ease(u));m.rotateZ(.22*Math.sin(u*6.28));
      face15(m,Math.max(0,1-Math.abs(t-.62)*19),1-u);
    }
    m.scale.copy(a.size).multiplyScalar(fade);
  }
  for(let i=pieces15.length-1;i>=0;i--){
    const a=pieces15[i],m=a.m,t=a.t+=dt;
    if(t>=a.life){scene.remove(m);pieces15.splice(i,1);continue;}
    if(!a.settled){
      a.v.y-=13*dt;m.position.addScaledVector(a.v,dt);
      m.rotation.x+=dt*a.spin;m.rotation.z+=dt*a.spin*.59;
      if(m.position.y<.075&&a.v.y<0){
        m.position.y=.075;a.v.multiplyScalar(.52);a.v.y*=-.65;a.spin*=.45;
        m.rotation.set(Math.PI/2,0,m.rotation.z);a.settled=a.v.y<.83;
      }
    }
    const scale=a.scale*clamp((a.life-t)/.207,0,1);m.scale.set(scale,scale*a.width,scale*a.width);
  }
  for(let i=flashes15.length-1;i>=0;i--)if((flashes15[i].t+=elapsed)>.64)flashes15.splice(i,1);
}
function clean15(){fractured.clear();
  for(const a of [...pieces15,...mice15])scene.remove(a.m);
  pieces15.length=mice15.length=flashes15.length=0;
  ctx15.clearRect(0,0,layer15.width,layer15.height);layer15.hidden=true;drawn=false;
}
// Original giantHitStar cadence (8 steps over 320ms, last tile held to 360ms).
// Giant battle view.js k-slice / kjWave expressed in local canvas coordinates.
// The same camera projection as the nine-frame star keeps these on the crate.
const cut = new Path2D('M0 73 L23 48 4 50 49 29 36 33 88 9 72 25 100 8 86 47 64 65 79 62 39 90Z');
function recoil(c, span, age, gold, beam) {
  const wave = age / .64;
  const edge = beam ? '#35cfff' : gold ? '#ffba32' : '#ff752e';
  c.save();
  c.rotate(-.07);
  const radius = span * (.28 + 1.02 * ease(wave)) * .48;
  c.globalAlpha = .7 * Math.min(1, wave/.2) * (1-wave);
  c.lineWidth = Math.max(1, .013*span*(1-wave));
  c.strokeStyle = edge;
  c.shadowColor = edge;
  c.shadowBlur = 9;
  c.beginPath();
  c.ellipse(0, 0, radius, radius/2.9, 0, 0, Math.PI*2);
  c.stroke();
  c.restore();
  if (age >= .48) return;
  const u = age / .48, k = ease(u);
  c.save();
  c.globalAlpha = .92 * Math.min(u/.29, (1-u)/.71);
  c.rotate(-Math.PI/10);
  c.scale(span*(.32+.76*k)/100, span*.00165);
  c.translate(-75+31*k, -40-21*k);
  const streak = c.createLinearGradient(4,0,92,0);
  streak.addColorStop(0,'#ff752e00');
  streak.addColorStop(.30, edge);
  streak.addColorStop(.61,beam?'#e2ffff':'#fff1aa');
  streak.addColorStop(.76,'#ffffff55');
  streak.addColorStop(1,'#ffffff00');
  c.fillStyle = streak;
  c.fill(cut);
  c.restore();
}

function light15(){
  // The overlay covers the whole view, so it is left out of the page while nothing on it is lit.
  const lit=!calm()&&(flashes15.length>0||[...live.values()].some(x=>x.target.kind==='gold'&&x.leaving<0));
  if(!lit){if(drawn){ctx15.setTransform(1,0,0,1,0,0);ctx15.clearRect(0,0,layer15.width,layer15.height);layer15.hidden=true;drawn=false;}return;}
  layer15.hidden=false;drawn=true;({W,H,scale:pxPerMetreAt1}=size());
  const c=ctx15,dpr=Math.min(devicePixelRatio||1,2);
  if(layer15.width!==Math.round(W*dpr)||layer15.height!==Math.round(H*dpr)){
    layer15.width=Math.round(W*dpr);layer15.height=Math.round(H*dpr);
  }
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  c.globalCompositeOperation='source-over';
  for(const x of live.values()){
    if(x.target.kind!=='gold'||x.leaving>=0)continue;
    const p=project(x.g.position);if(!p.front)continue;
    const r=pxPerMetreAt1*x.g.scale.x/camera.position.distanceTo(x.g.position);
    if(p.x>.04&&p.x<.96&&r>16){
      c.save();c.globalCompositeOperation="source-over";c.translate(p.x*W,Math.max(H*.155,p.y*H-r*.715));c.rotate(-.245);
      const sz=Math.min(43,Math.max(18,r*.474));c.font='italic 1000 '+sz+'px "MP Display Latin",sans-serif';c.lineJoin="round";c.textAlign="center";
      const grad=c.createLinearGradient(0,-sz,0,0);grad.addColorStop(0,"#fffde2");grad.addColorStop(.57,"#fff347");grad.addColorStop(1,"#ff9302");
      c.shadowColor="#fa7d00";c.shadowBlur=8;c.strokeStyle="#310905";c.lineWidth=sz*.17;c.strokeText("×10",0,0);
      c.shadowBlur=0;c.strokeStyle="#951d00";c.lineWidth=sz*.066;c.strokeText("×10",0,0);c.fillStyle=grad;c.fillText("×10",0,0);c.restore();
    }
    c.globalCompositeOperation="screen";for(let i=0;i<3;i++){
      const a=.26+.74*Math.pow(.5+.5*Math.sin(x.age*5.3+i*4),4);
      if(a<.02)continue;
      const pt=project(x.g.localToWorld(new V15(i===1?-.436:.436,i===2?-.436:.436,.49)));
      c.save();c.translate(pt.x*W,pt.y*H);c.scale(r*a*.192,r*a*.192);
      c.shadowColor='#ff9c02';c.shadowBlur=7;c.fillStyle='#ffffe9';c.beginPath();
      for(let j=0;j<8;j++){let t=j*Math.PI/4,s=j%2?.14:1;c.lineTo(Math.cos(t)*s,Math.sin(t)*s*1.43);}
      c.fill();c.restore();
    }
  }
  c.globalCompositeOperation="screen";for(const {p,gold,t,size,beam} of flashes15){
    const at=project(p);if(!at.front)continue;
    const r=Math.min(W*.92,pxPerMetreAt1*size/camera.position.distanceTo(p));
    c.save();c.translate(at.x*W,at.y*H);
    function sheet(img,index,w,h,alpha){
      c.globalAlpha=alpha;
      c.drawImage(img,img.width/9*index,0,img.width/9,img.height,-w/2,-h/2,w,h);
    }
    if (at.x < -.45 || at.x > 1.45 || at.y < -.35 || at.y > 1.35) { c.restore(); continue; }
    const diameter = Math.min(W*(gold ? .51 : .42), Math.max(.23*W, r*1.72));
    if(t<.36){
      if(!beam)splinters24(c,r,t,gold); const span=diameter;
      sheet(beam?star15:palmStar,Math.min(8,Math.floor(t/.04)),span,span,1);
      if(gold)sheet(beam?arc15:palmArc,Math.min(8,Math.floor(t/.04)),span*1.3,span*1.3*290/384,.94);
      c.globalAlpha=1;
      const glow=c.createRadialGradient(0,0,0,0,0,r*(.6+t*2));
      glow.addColorStop(0,beam?'#c7f9ff':gold?'#fffada':'#ffe5b1');glow.addColorStop(.39,beam?'#06aeffbb':gold?'#ffb119aa':'#ff672776');glow.addColorStop(1,'#ff662000');
      c.fillStyle=glow;c.globalAlpha=.52*Math.max(0,1-t*5.5);c.fillRect(-r*2,-r*2,r*4,r*4);
    }
    recoil(c, diameter*1.33, t, gold, beam);
    for(let i=0;i<(gold?18:12);i++){
      const a=i*2.4,u=.5+.5*Math.sin(i*76.3),k=t/(.23+.32*u);
      if(k>=1)continue;
      const dist=r*(.37+(.6+.93*u)*ease(k));
      c.save();c.translate(Math.cos(a)*dist,Math.sin(a)*dist+r*t*t*2.7);c.rotate(a);
      c.globalAlpha=1-k*k;c.fillStyle=beam?'#88f6ff':gold?'#ffe65b':'#ffa13d';
      const l=r*(.05+.26*u)*(1-k),w=r*.012;
      c.beginPath();c.moveTo(-l,0);c.lineTo(0,-w);c.lineTo(w*2,0);c.lineTo(0,w);c.fill();
      c.fillStyle='#fffddd';c.fillRect(-l*.33,-w*.4,l*.4,w*.8);c.restore();
    }
    c.restore();
  }
}
// A hit light without shards, for a crate that a skill has already taken apart.
const flash = (point, kind, size) => { flashes15.push({ p: point.clone(), gold: kind === 'gold', size, t: 0, beam: true }); };
return { flash, shade: shade15, watch: watch15, flee: flee15, smash: break15, move: move15, clear: clean15, light: light15, layer: layer15 };
}
