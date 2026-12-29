import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// Off-axis perspective for the 1942 × 809 colour key. These UVs belong to
// individual meshes, so the structures and water keep separate parallax.
export async function loadBay(loader){
  const [bay,atlas]=await Promise.all([
    loader.loadAsync(EVENT_CONFIG.models.coast),new T.TextureLoader().loadAsync(EVENT_CONFIG.bay)
  ])
  atlas.flipY=false;atlas.anisotropy=4
  return (scene,uniforms)=>{
    const coast=bay.scene
    const eye=new T.Vector3(0,1.6,16)
    const strength={value:1}
    coast.userData.eye=eye
    coast.userData.strength=strength
    coast.name='Sunshine Bay'
    scene.add(coast)
    uniforms.atlas.value=atlas
    coast.traverse(mesh=>{
      if(!mesh.isMesh)return
      const kind=mesh.userData.kind
      mesh.material.dispose()
      mesh.material=new T.ShaderMaterial({
        uniforms:{...uniforms,eye:{value:eye},strength,kind:{value:kind}},
        transparent:true,side:T.DoubleSide,forceSinglePass:true,vertexShader:vertex,fragmentShader:fragment
      })
    })
    return coast
  }
}
const vertex=`
 uniform float t,kind;
 varying vec2 st;
 varying vec3 P;
 void main(){
   vec3 p=position;
   st=uv;P=p;
   if(kind==3.)p.z+=.095*sin(uv.x*124.-t*2.2);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`
const fragment=`
 uniform float kind,t,strength;
 uniform vec3 eye;
 uniform sampler2D atlas,noiseTex;
 uniform vec3 tint;
 varying vec2 st;
 varying vec3 P;
 void main(){
   // Reproject against a continuous reference depth near occlusion edges.
   // This prevents the same tower or rooftop appearing on the far horizon
   // after the camera has travelled beyond the original vantage point.
   vec2 slope=(P.xy-eye.xy)/max(.05,eye.z-P.z);
   vec2 base=vec2(971.,550.);
   vec2 f=vec2(1300.,-1300.);
   vec2 origin=eye.xy-vec2(0.,1.6)+slope*(eye.z-16.);
   vec2 ref=base+f*(slope+origin/54.);
   float nearPier=smoothstep(405.,640.,ref.y)*smoothstep(260.,780.,abs(ref.x-971.));
   float headland=1.-smoothstep(90.,285.,abs(ref.x-675.));
   float reference=57.-nearPier*6.-headland*4.;
   vec2 uv=(base+f*(slope+origin/reference))/vec2(1942.,809.);
   float edge=min(uv.x,1.-uv.x);
   if(edge<0.||uv.y<-.23||uv.y>.805)discard;
   float m=kind;
   vec2 px=uv*vec2(1942.,809.);
   float sky=max(0.,-uv.y);
   uv.y=max(0.,uv.y);
   if(sky>0.)uv.y=sky*.54;
   if(px.x>680.&&px.x<818.&&px.y>40.&&px.y<82.)uv.y+=.0032*sin(uv.x*170.-t*2.57)*smoothstep(680.,785.,px.x);
   vec3 c=texture2D(atlas,uv).rgb;
   if(m==0.){
     c=mix(c,vec3(.012,.348,.722),smoothstep(.0,.09,sky));
   }else if(m==6.){
     float mask=smoothstep(.55,.92,c.b)*smoothstep(.43,.89,c.g);
     float r=texture2D(noiseTex,vec2(px.x*.008,px.y*.0016-t*.54)).g;
     float f=texture2D(noiseTex,vec2(px.x*.016,px.y*.003-t*.9)).g;
     c+=mask*((r+f)*.39-.368);
   }else if(m==2.){
     c+=vec3(1.,.69,.12)*(.18+.15*sin(t*2.))*exp(-length(px-vec2(672.,137.))*.068);
   }else{
     float d=texture2D(noiseTex,P.xy*.27).g;
     c*=1.+(d-.49)*.09;
   }

   float haze=1.-strength;
   vec3 air=mix(vec3(.15,.64,1.),vec3(.63,.91,1.),smoothstep(.18,.71,uv.y));
   c=mix(c,air,haze*.72);
   float passage=smoothstep(.4,17.,abs(eye.z-16.));
   float margin=mix(.001,.27,passage);
   float fade=smoothstep(0.,margin,edge)*smoothstep(-.205,-.01,-sky);
   float cloud=(1.-smoothstep(.24,.52,uv.y))*smoothstep(.04,.31,c.b-c.r);
   fade*=1.-passage*cloud*.51;
   gl_FragColor=vec4(c*tint,fade*strength);

 }`
