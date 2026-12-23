// One depth-tested emissive quad. Use the constants from the installed Three.js
// build (the event's vendor bundle exports the mesh API only).
import { Mesh, MeshBasicMaterial, Vector2 } from './vendor/three-gltf.min.js';
import { GEO } from './stages.js';
const CustomBlending=5, OneFactor=201, ZeroFactor=200, OneMinusSrcColorFactor=203;

// The 240ms fire interval allows the previous ring to dissolve during the next shot.
const dissolve = .156;
export function palmLight(camera, project) {
  const layers=[makePalm(camera,project,0),makePalm(camera,project,1)];
  let next=0;
  return {
    fire(source,point,duration) {
      layers[next].shot={source,point,duration,t:0};
      next=1-next;
    },
    advance(dt){
      for(const l of layers) if(l.shot){
        l.shot.t+=dt;
        if(l.shot.t>=l.shot.duration+dissolve) l.shot=null;
        l.update(l.shot);
      }
    },
    clear(){ for(const l of layers){l.shot=null;l.update(null);}next=0; },
    warm(draw){layers[0].warm(draw);},
    meshes:layers.map(l=>l.mesh)
  };
}
function makePalm(camera, project, index) {
  // Screen RGB = source + destination * (1 - source). Preserve target alpha.
  const material=new MeshBasicMaterial({
    transparent:true, depthWrite:false, depthTest:true, toneMapped:false, fog:false,
    blending:CustomBlending, blendSrc:OneFactor, blendDst:OneMinusSrcColorFactor,
    blendSrcAlpha:ZeroFactor, blendDstAlpha:OneFactor
  });
  const centre={value:new Vector2()}, axis={value:new Vector2()}, extent={value:new Vector2()};
  const travel={value:0}, expansion={value:0};
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{centre,axis,extent,travel,expansion});
    shader.vertexShader=`
      uniform vec2 centre,extent;
      varying vec2 q;
      void main(){
        q=position.xy*4.6;
        // Depth sits beyond the complete foreground paws. The camera's depth
        // buffer masks fur and fingertips even during turns, sway or recoil.
        vec4 ray=projectionMatrix*vec4(0.,0.,-1.48,1.);
        gl_Position=vec4((centre+q*extent)*ray.w,ray.z,ray.w);
      }`;
    shader.fragmentShader=`
      uniform vec2 axis;
      uniform float travel,expansion;
      varying vec2 q;
      float toe(vec2 p,float side,float tilt){
        p.x-=side;
        p.y-=.62-abs(side)*.43;
        float c=cos(tilt),s=sin(tilt);
        return (length(mat2(c,s,-s,c)*p/vec2(.158,.226))-1.)*.16;
      }
      void main(){
        vec2 p=mat2(.978,-.208,.208,.978)*q;
        float d=length((p+vec2(0.,.28))/vec2(.55,.44))-.95;
        d=d*.45+.085*p.y*cos(p.x*8.)+.025*cos(p.x*11.);
        d=min(d,min(toe(p,.196,.14),toe(p,-.196,-.14)));
        d=min(d,min(toe(p,.584,.53),toe(p,-.584,-.53)));
        float along=dot(q,axis), across=dot(q,vec2(axis.y,-axis.x));
        float tail=smoothstep(.15,.67,along)*(1.-smoothstep(.74,2.91,along));
        float strand=across+.032*sin(along*4.+travel*5.);
        float ribbons=pow(max(0.,cos(strand*28.)),5.);
        float beam=tail*exp(-strand*strand*4.3)*(.4+ribbons)*(1.-smoothstep(.56,1.,travel));
        float angle=atan(q.y,q.x+.0001);
        float lobe=.5+.5*cos(angle*3.-travel*4.2-expansion*2.);
        float arc=abs(length(q)-.93-.08*lobe-.12*expansion);
        float streak=pow(.5+.5*sin(19.*angle+length(q)*3.),12.)*exp(-9.*abs(length(q)-.9));
        float ring=abs(length(q)-.88-.18*travel);
        vec3 light=vec3(1.,.185,.012)*exp(-max(0.,d)*5.)*.64;
        light+=vec3(1.,.68,.18)*beam;
        light+=vec3(1.,.5,.09)*(exp(-ring*64.)*.42+exp(-arc*41.)*lobe+.55*streak);
        light+=vec3(.95,.08,.012)*exp(-abs(d)*12.)*.48;
        light+=vec3(1.,.85,.38)*exp(-abs(d)*48.);
        light+=vec3(.95,.35+.35*p.y,.04)*(1.-smoothstep(-.016,.002,d));
        float fade=1.-smoothstep(.0,1.,expansion);
        gl_FragColor=vec4(clamp(light,0.,1.)*fade,1.);
      }`;
  };
  const mesh=new Mesh(GEO.box,material);
  mesh.name=index?'PalmLightB':'PalmLight';mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=999;
  camera.add(mesh);
  function update(shot) {
    mesh.visible=false;
    if(!shot)return;
    const start=project(shot.source),end=project(shot.point);
    if(!end.front||!start.front)return;
    const u=travel.value=Math.min(1,shot.t/shot.duration);
    const spread=expansion.value=Math.max(0,(shot.t-shot.duration)/dissolve);
    // It flies through the world and grows all the way. Its last size follows how large a crate looks at that distance, so the target stays in sight.
    const now=shot.source.clone().lerp(shot.point,u), at=project(now), x=at.x, y=at.y, far=shot.point.distanceTo(camera.position);
    const crate=.525/(2*far*Math.tan(camera.fov*Math.PI/360)*camera.aspect), last=Math.min(.27,Math.max(.12,2*crate)), first=Math.min(.09,last*.5);
    const radius=first+(last-first)*u+last*.4*spread;
    centre.value.set(x*2-1,1-2*y);
    axis.value.set((start.x-end.x)*camera.aspect,end.y-start.y).normalize();
    extent.value.set(radius*2,radius*2*camera.aspect);
    mesh.visible=true;
  }
  return { mesh, update, warm(draw){mesh.visible=true;draw();mesh.visible=false;} };
}
