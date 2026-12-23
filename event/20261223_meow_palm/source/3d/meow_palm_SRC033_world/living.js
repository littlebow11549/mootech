import {nursery} from './flora.js';
import {BoxGeometry,Mesh,MeshBasicMaterial,DoubleSide,Color} from '../../../assets/js/vendor/three-gltf.min.js';
const {sin,cos,PI}=Math, tau=2*PI;
// Use the exact BufferGeometry/BufferAttribute constructors in the vendored Three build.
const sample=new BoxGeometry(), Geometry=Object.getPrototypeOf(BoxGeometry.prototype).constructor;
const Attribute=sample.attributes.position.constructor;
sample.dispose();
export const breeze=`
vec2 gust33(vec2 root,float t){
  float zone=dot(root,vec2(.91,.56))+.19*sin(root.y*2.+root.x);
  float sweep=2.67*t-zone;
  float strength=.65+.35*sin(1.31*t-.53*zone);
  return vec2(.31+strength*(sin(sweep)+.28*sin(5.1*t-zone*1.68)),
              .42*sin(sweep+1.1)+.21*sin(t*4.-zone*2.7));
}
`;

function batch(root,time,name,vertex,fragment='',transparent=false,textures={}){
  const xyz=[],tint=[],anchor=[],indices=[];
  const geometry=new Geometry();
  function put(x,y,z,c,value,a){
    xyz.push(x,y,z);tint.push(c.r*value,c.g*value,c.b*value);
    anchor.push(...a);return xyz.length/3-1;
  }
  function tri(...i){indices.push(...i)}
  function commit(){
    geometry.setAttribute('position',new Attribute(new Float32Array(xyz),3));
    geometry.setAttribute('color',new Attribute(new Float32Array(tint),3));
    geometry.setAttribute('origin33',new Attribute(new Float32Array(anchor),4));
    geometry.setIndex(indices);
    const mat=new MeshBasicMaterial({vertexColors:true,side:DoubleSide,transparent,depthWrite:!transparent});
    mat.forceSinglePass=true;
    mat.customProgramCacheKey=()=>name;
    mat.onBeforeCompile=s=>{
      s.uniforms.clock33=time;
      const head='uniform float clock33; varying vec4 pass33; varying vec3 point33;\n';
      s.vertexShader=head+breeze+'\nattribute vec4 origin33;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n pass33=origin33;\n'+vertex+'\n point33=transformed;');
      let uniforms='';
      for(const [key,value] of Object.entries(textures)){
        s.uniforms[key]={value};uniforms+='uniform sampler2D '+key+';\n';
      }
      s.fragmentShader=head+uniforms+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+fragment);
    };
    const mesh=new Mesh(geometry,mat);mesh.name=name;
    mesh.frustumCulled=false;mesh.renderOrder=transparent?3:0;root.add(mesh);
  }
  return {put,tri,commit};
}

function meadow(root,time,rnd){
  const {put,tri,commit}=batch(root,time,'Wildflowers33',`
    float flex=origin33.w;
    vec2 v=gust33(origin33.xz,clock33-.16*flex);
    vec2 reach=v*origin33.y*.36;
    transformed.xz+=flex*reach;
    transformed.y-=flex*.5*dot(reach,reach)/max(.04,origin33.y);
    // A whole flower pivots around its head, so pollen and petals stay joined.
    float twist=v.x*.32*flex;
    float dx=position.x-origin33.x;
    transformed.y-=dx*sin(twist);
    transformed.x+=dx*(cos(twist)-1.);
    pass33.w=.74+.32*sin(.61*position.x+position.z-.93*clock33)+.14*v.x;
  `,`
    float glint=smoothstep(.52,.91,pass33.w);
    diffuseColor.rgb*=vec3(.77,.86,.95)+vec3(.67,.47,.15)*glint;
  `);
  const green=[0x98c431,0xa9ca3c,0x56963a,0x80b72f,0x398044,0x2b713e].map(c=>new Color(c));
  function blade(x,z,h,a,w,spread,leaf){
    const col=green[Math.floor(rnd()*green.length)],dx=cos(a),dz=sin(a);
    const origin=[x,h,z,0];
    const v=(u,r,weight)=>{
      const k=spread*u*u, r1=r*w;
      return put(x+dx*k-dz*r1,.003+h*u*(1-.23*u*u),z+dz*k+dx*r1,col,weight,[x,h,z,u*u]);
    };
    const base=put(x,.001,z,col,.065,origin),l=v(.48,-1,.49),r=v(.48,1,.34),end=v(1,0,.98);
    if(leaf){
      const m=v(.63,0,.89),a1=v(.79,-.68,.7),a2=v(.79,.68,.55);
      tri(base,l,m,base,m,r,m,l,a1,m,a2,r,m,a1,end,m,end,a2);
    }else tri(base,l,r,l,end,r);
  }
  for(let i=0;i<1100;i++){
    const a=tau*rnd(),r=6.4+4.2*rnd(),x=r*cos(a),z=r*sin(a);
    if((Math.abs(x)<2.1&&Math.abs(z)<8.6)||(z< -8.6&&x>-.8&&x<2.86))continue;
    const h=(.083+.21*rnd())*Math.min(1,(r-6)*.42);
    for(let j=0;j<9;j++){
      const s=j===1&&i%4===1;
      blade(x+.14*rnd(),z+.14*rnd(),h*(.62+rnd()),j*2.4+a,s?.018:.004+.006*rnd(),h*(.28+.69*rnd()),s);
    }
  }
  // A bank of reeds and wildflowers grows outside the shallow pool.
  for(let j=0;j<215;j++){
    const a=rnd()*PI, r=3.36+.54*rnd();
    const x=1.06+r*cos(a),z=-11.55+r*sin(a);
    const h=.082+Math.abs(cos(a))*.19;
    for(let k=0;k<6;k++)blade(x,z,h*(.44+1.07*rnd()),k*1.7,.009,.16*rnd(),false);
  }
  commit();
}

function pool(root,time,rnd,maps){
  // A shallow overflow at the foot of the falls. Keep the raised centre seal dry.
  const water=batch(root,time,'Spillway33',`
    vec2 q=position.xz-vec2(1.06,-11.55);
    float phase=length(q)*17.-clock33*8.;
    transformed.y+=.014*sin(phase)*(.65+.35*sin(q.x*13.-clock33*2.));
  `,`
    vec2 q=point33.xz-vec2(1.06,-11.55);
    float t=clock33;
    float r=length(q);
    float bank=length(q*vec2(.315,.32))+.066*sin(5.*q.x+.41)+.029*sin(12.*q.x+4.*q.y);
    vec2 micro=texture2D(fine33,q*.61+vec2(.034*t,-.287*t)).rg-.5;
    micro+=.74*(texture2D(fine33,q.yx*.92+vec2(-.139*t,.039*t)).gr-.5);
    float eddy=sin(q.x*28.+t+sin(q.y*22.-3.*t))+.66*cos(q.y*51.-t*5.+sin(23.*q.x));
    float fold=sin(8.*q.x+.22*eddy+.57*sin(q.y*7.-t*3.));
    float rip=sin(24.*r-9.*t+1.9*fold+.53*eddy)+.52*cos(69.*r-19.*t+sin(q.x*22.)+eddy);
    float ridge=pow(max(0.,.66*rip),8.);
    vec3 spec=reflect(normalize(point33-cameraPosition),normalize(vec3(.46*micro.x+.074*fold,1.,.077*rip+.092*eddy+micro.y*.64)));
    float white=pow(max(0.,dot(spec,normalize(vec3(.23,.54,-1.)))),62.);
    float streak=.5+.5*cos(16.*q.x+fold*2.+q.y*2.7-t*2.);
    float line=smoothstep(.91,.97,bank+.018*rip);
    float source=1.-smoothstep(.46,1.47,r+.22*fold);
    float waves=sin(74.*q.y-28.*t+2.3*eddy+fold*3.)+.42*cos(153.*q.y-48.*t+eddy);
    vec3 stream=mix(vec3(.002,.09,.095),vec3(.022,.33,.31),.42+.16*rip+.08*fold+.081*waves);
    stream+=vec3(.35,.76,.67)*pow(max(0.,waves*.69),9.);
    vec3 bed=texture2D(gravel33,q*.49+micro*.036+.01*vec2(fold,rip)).rgb;
    vec3 refractBed=bed*vec3(.75,1.32,1.26)+vec3(.001,.039,.029);
    float angle=abs(normalize(cameraPosition-point33).y);
    float shallows=.19+.68*smoothstep(.48,.97,bank);
    stream=mix(stream,refractBed,shallows*min(1.,angle*1.7));
    stream*=.56+.44*smoothstep(.016,.34,1.-bank);
    stream+=vec3(.027,.089,.088)*sin(eddy+micro.x*4.)*smoothstep(.08,.75,angle);
    stream+=vec3(.59,.94,.89)*(.083*ridge+white*.91+line*(.07+streak*.18)+source*(.58+streak*.32));
    diffuseColor=vec4(stream,(1.-smoothstep(.954,1.023,bank))*smoothstep(-12.29,-11.49,point33.z)*.89);
  `,true,{gravel33:maps.river_small_rocks_diff,fine33:maps.river_small_rocks_nor_gl});
  const cols=50;
  for(let i=0;i<=30;i++)for(let j=0;j<=cols;j++){
    const k=water.put(-2.55+j*.145,.07,-12.3+i*.144,new Color(0xffffff),1,[0,0,0,1]);
    if(i*j)water.tri(k,k-1,k-cols-1,k-1,k-cols-1,k-cols-2);
  }
  water.commit();
  // Each droplet follows a ballistic arc. Shared coordinates avoid shearing at reset.
  const spray=batch(root,time,'Spray33',`
    float u=fract(clock33*origin33.z+origin33.x*7.);
    float duration=1./origin33.z;
    transformed.y+=4.905*duration*duration*u*(1.-u);
    transformed.x+=u*origin33.w;
    transformed.z+=u*(.18+.91*origin33.y);
    pass33.w=sin(3.141593*u);
  `,`diffuseColor.a=pass33.w*.87;`,true);
  const blue=new Color(0xe6ffff);
  for(let j=0;j<350;j++){
    const x=.02+rnd()*2.2,z=-11.6+rnd()*.45;
    const a=[x,rnd(),1.25+2.1*rnd(),(x-1.09)*.69+rnd()-.5];
    const s=.004+.014*rnd();
    const i=spray.put(x-s,.105,z,blue,.61,a);
    spray.put(x,.105+s*2.6,z,blue,1.2,a);spray.put(x+s,.105,z,blue,.88,a);
    spray.tri(i,i+1,i+2);
  }
  spray.commit();
}

function drift(root,id,time,rnd){
  const gym=id==='gym',wood=id==='forest';
  const b=batch(root,time,'Drift33_'+id,`
    float t=clock33;
    float offset=origin33.w;
    vec3 p=position-origin33.xyz;
    float age=fract(t*(.125+.034*offset)+offset);
    float roll=age*17.+offset*12.;
    p.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*p.xy;
    p.z+=p.y*cos(roll*1.7);
    transformed=origin33.xyz+p;
    transformed.x+=(age-.5)*${gym?'2.1':wood?'4.6':'11.'}+.44*sin(roll*.66);
    transformed.z+=.61*cos(roll*.43);
    transformed.y+=${gym?'.6*sin(roll*.54)':wood?'2.92*(.5-age)+.35*sin(roll*.86)':'.44*sin(roll*.8)+.51*abs(sin(roll*.5))'};
    pass33.w=smoothstep(0.,.14,age)*(1.-smoothstep(.8,1.,age));
  `,`diffuseColor.a=pass33.w*smoothstep(.5,1.9,length(point33-cameraPosition));`,true);
  for(let j=0;j<(gym?170:wood?62:25);j++){
    let x=(rnd()-.5)*17,y=gym?rnd()*5:wood?1.17+3.8*rnd():.28+rnd()*.62,z=rnd()*18-10;
    if(gym){x=rnd()*7-1;z=x*.65-6.6+6*(rnd()-.5)}
    const a=[x,y,z,rnd()],s=gym?.003+.012*rnd():.023+.06*rnd();
    const c=new Color(gym?0xffe7a5:wood?[0xc5e05a,0xfac742,0x85d84a][j%3]:0xe68027);
    const k=b.put(x-s,y,z,c,.69,a);
    b.put(x,y+s*.53,z,c,1.45,a);b.put(x+s,y,z,c,1,a);b.put(x,y-s*.52,z-s*.18,c,.41,a);
    b.tri(k,k+1,k+2,k+2,k+3,k);
  }
  b.commit();
}
export function plant(root,id,time,maps){
  let seed=32893;
  const rnd=()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  if(id==='forest'){
    const rim=root.getObjectByName('Rim31');
    if(rim){
      const attr=rim.geometry.attributes.position;
      for(let i=0;i<attr.count;i++)if(attr.getZ(i)<-8)attr.setY(i,attr.getY(i)-.205);
      attr.needsUpdate=true;
    }
    for(const old of ['Bell31','Water31']){const layer=root.getObjectByName(old);if(layer)layer.visible=false}
    meadow(root,time,rnd);nursery(root,time,rnd,maps,breeze);pool(root,time,rnd,maps);shoreline(root,time,rnd,maps);
  }
  if(id==='street')flock(root,time,rnd);
  drift(root,id,time,rnd);
}

// Boulders follow the high water mark. Y normals, lichen and a darker tide mark give
// the shoreline depth without another fullscreen reflection pass.
function shoreline(root,time,rnd,maps){
  const b=batch(root,time,'RiverStones33','',`
    vec3 N=normalize(cross(dFdx(point33),dFdy(point33)));
    float l=clamp(dot(N,normalize(vec3(.73,.82,.21))),0.,1.);
    vec2 st=point33.xz+vec2(.24,.52)*point33.y;
    vec3 vein=texture2D(stone33,st*.9).rgb;
    float s=.5+.25*sin(st.x*43.+sin(st.y*37.))+.25*sin(75.*st.y+st.x*49.);
    float rough=fract(52.982*fract(dot(floor(st*399.),vec2(.06711,.00584))));
    float moss=smoothstep(.81,1.65,s+N.y*.66+.24*rough);
    float line=smoothstep(.037,.146,point33.y);
    diffuseColor.rgb*=max(.33,.8+1.86*(vein.b-.4)+dot(vein.rg-.5,vec2(.5,1.)))*mix(.22,1.,line)*(.27+.86*l)*(.5+.41*s+.47*rough);
    diffuseColor.rgb+=vec3(.029,.058,.002)*moss;
    diffuseColor.rgb+=vec3(.05,.116,.119)*(1.-line)*l;
  `,false,{stone33:maps.mossy_rock});
  for(let j=0;j<179;j++){
    const a=rnd()*Math.PI,dist=3.14+.57*(rnd()-.45);
    const x=1.06+dist*cos(a),z=-11.55+dist*sin(a);
    const s=(j<52?.14:.045)*(.45+1.32*rnd())*(1.+.63*Math.abs(cos(a)));
    const c=new Color([0x85918b,0x676b64,0x8f8c70,0x574839,0x798278][j%5]);
    let prev;
    const sides=12;
    for(let k=0;k<=5;k++){
      const ring=[];
      for(let h=0;h<sides;h++){
        const t=h*tau/sides,rad=s*sin(k*PI/5)*(.86+.25*rnd());
        const i=b.put(x+1.17*rad*cos(t),.041-s*.74*cos(k*PI/5),z+rad*sin(t),c,.68+.084*k,[0,0,0,0]);
        ring.push(i);
      }
      if(prev)for(let h=0;h<sides;h++){
        const r=(h+1)%sides;
        b.tri(prev[h],ring[h],ring[r],prev[h],ring[r],prev[r]);
      }
      prev=ring;
    }
  }
  b.commit();
}

// A loose flock travels behind the perimeter mesh. Reset out of view below roof height.
function flock(root,time,rnd){
  const b=batch(root,time,'Swifts33',`
    float u=fract(clock33*.094+.36+origin33.w*.094);
    float span=position.z-origin33.z;
    float flap=clock33*(15.+origin33.w)+origin33.w*19.;
    float bank=.17*sin(clock33*2.5+origin33.w);
    float angle=.83*sin(flap-abs(span)*2.6)+bank*sign(span);
    transformed.z=origin33.z+span*cos(angle);
    transformed.x=origin33.x+position.x+38.*(u-.5);
    transformed.y+=abs(span)*sin(angle)+.32*sin(u*19.+origin33.w)-16.*pow(abs(u-.5)*2.,4.);
  `);
  const shade=new Color(0x473344);
  for(let k=0;k<9;k++){
    const z=-14.75-rnd()*2.28,h=5.1+rnd()*1.31;
    const a=[rnd()*2.4-1.2,h,z,rnd()];
    for(const sign of [-1,1]){
      const i=b.put(.18,h,z,shade,.96,a);
      b.put(-.21,h-.027,z,shade,.73,a);b.put(.038,h+.016,z+.066*sign,shade,.69,a);
      b.put(.11,h+.042,z+.21*sign,shade,1,a);b.put(-.04,h,z+.21*sign,shade,.89,a);
      b.put(-.14,h-.013,z+.41*sign,shade,1.5,a);
      b.tri(i,i+1,i+2,i+2,i+3,i+4,i+3,i+4,i+5,i+2,i+4,i+1);
    }
  }
  b.commit();
}
