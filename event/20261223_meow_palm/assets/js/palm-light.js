// One depth-tested emissive quad. Use the constants from the installed Three.js
// build (the event's vendor bundle exports the mesh API only).
import { Mesh, MeshBasicMaterial, Vector2 } from './vendor/three-gltf.min.js';
import { GEO } from './stages.js';
const CustomBlending=5, OneFactor=201, ZeroFactor=200, OneMinusSrcColorFactor=203;

export function palmLight(camera, project) {
  // Screen RGB = source + destination * (1 - source). Preserve target alpha.
  const material=new MeshBasicMaterial({
    transparent:true, depthWrite:false, depthTest:true, toneMapped:false, fog:false,
    blending:CustomBlending, blendSrc:OneFactor, blendDst:OneMinusSrcColorFactor,
    blendSrcAlpha:ZeroFactor, blendDstAlpha:OneFactor
  });
  const centre={value:new Vector2()}, axis={value:new Vector2()}, extent={value:new Vector2()};
  const travel={value:0};
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{centre,axis,extent,travel});
    shader.vertexShader=`
      uniform vec2 centre,extent;
      varying vec2 q;
      void main(){
        q=position.xy*6.;
        // Depth sits beyond the complete foreground paws. The camera's depth
        // buffer masks fur and fingertips even during turns, sway or recoil.
        vec4 ray=projectionMatrix*vec4(0.,0.,-1.48,1.);
        gl_Position=vec4((centre+q*extent)*ray.w,ray.z,ray.w);
      }`;
    shader.fragmentShader=`
      uniform vec2 axis;
      uniform float travel;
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
        float beam=tail*exp(-strand*strand*4.3)*(.4+ribbons);
        float ring=abs(length(q)-.88-.18*travel);
        vec3 light=vec3(1.,.27,.027)*exp(-max(0.,d)*5.)*.64;
        light+=vec3(1.,.68,.18)*beam;
        light+=vec3(1.,.46,.06)*exp(-ring*57.)*.41;
        light+=vec3(1.,.85,.38)*exp(-abs(d)*48.);
        light+=vec3(.95,.35+.35*p.y,.04)*(1.-smoothstep(-.016,.002,d));
        gl_FragColor=vec4(clamp(light,0.,1.),1.);
      }`;
  };
  const mesh=new Mesh(GEO.box,material);
  mesh.name='PalmLight';mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=999;
  camera.add(mesh);
  function update(shot) {
    mesh.visible=false;
    if(!shot?.shot || shot.t>=shot.duration)return;
    const start=project(shot.source),end=project(shot.point);
    if(!end.front||!start.front)return;
    const u=travel.value=shot.t/shot.duration, distance=.17+.83*u;
    const x=start.x+(end.x-start.x)*distance, y=start.y+(end.y-start.y)*distance;
    const radius=.121-.065*u;
    centre.value.set(x*2-1,1-2*y);
    axis.value.set((start.x-end.x)*camera.aspect,end.y-start.y).normalize();
    extent.value.set(radius*2,radius*2*camera.aspect);
    mesh.visible=true;
  }
  return { update, warm(draw){mesh.visible=true;draw();mesh.visible=false;} };
}
