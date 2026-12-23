import {Mesh,MeshBasicMaterial,DoubleSide,SRGBColorSpace,BoxGeometry} from '../../../assets/js/vendor/three-gltf.min.js';
import {variants} from './variants.js';

const sample=new BoxGeometry();
const Geometry=Object.getPrototypeOf(BoxGeometry.prototype).constructor;
const Attribute=sample.attributes.position.constructor;
sample.dispose();

export async function grove(maps,Texture){
  await Promise.all([...Object.keys(variants),'river_small_rocks_diff','river_small_rocks_nor_gl'].map(async name=>{
    const image=new Image(), flora=name in variants;
    image.src=new URL('maps/'+name+(flora?'.webp':'.jpg'),import.meta.url).href;
    await image.decode();
    const map=new Texture(image);
    if(flora||name.endsWith('_diff'))map.colorSpace=SRGBColorSpace;
    map.wrapS=map.wrapT=1000;map.anisotropy=4;map.flipY=!flora;map.needsUpdate=true;
    maps[name]=map;
  }));
  const res=await fetch(new URL('flora.bin',import.meta.url));
  if(!res.ok)throw Error('Missing SRC033 foliage');
  maps.library=await res.arrayBuffer();
}

// Split the beds into sectors for view frustum culling. All vertices above the neck bend as one
// so individual petals and the pollen disc cannot come apart when wind peaks.
export function nursery(root,time,rnd,maps,breeze) {
  for(const [name,list] of Object.entries(variants)){
    const fern=name==='fern_02',daisy=name==='flower_gazania',grass=name==='grass_medium_02';
    const beds=new Map();
    function set(x,z,h,v){
      const sector=Math.floor((Math.atan2(z,x)+Math.PI)*5/Math.PI);
      if(!beds.has(sector))beds.set(sector,{positions:[],uv:[],anchor:[],light:[],indices:[]});
      const {positions,uv,anchor,light,indices}=beds.get(sector);
      const [start,count,num]=list[v],offset=positions.length/3;
      const data=new Float32Array(maps.library,start,count*8);
      const face=new Uint16Array(maps.library,start+count*32,num);
      const a=6.283*rnd(),c=Math.cos(a),s=Math.sin(a);
      const seed=rnd();
      for(let k=0;k<data.length;k+=8){
        const [u,y,w,nx,ny,nz]=data.subarray(k,k+6);
        const dx=(u*c-w*s)*h,dz=(w*c+u*s)*h;
        positions.push(x+dx,.003+y*h,z+dz);
        uv.push(data[k+6],data[k+7]);
        light.push(nx*c-nz*s,ny,nx*s+nz*c,seed);
        anchor.push(x,h,z,y);
      }
      for(const i of face)indices.push(offset+i);
    }
    const count=fern?31:grass?46:daisy?39:28;
    for(let i=0;i<count;i++){
      const near=i<(fern?10:grass?22:daisy?18:13);
      const a=near?(i+.38)*Math.PI/(fern?10:grass?22:daisy?18:13):2.39996*i;
      const r=near?3.52+rnd()*.61:7.6+rnd()*2.65;
      const x=(near?1.06:0)+r*Math.cos(a),z=(near?-11.55:0)+r*Math.sin(a);
      if(!near && Math.hypot(x-1.06,z+11.55)<3.6)continue;
      const size=fern?.36+.33*rnd():grass?.22+.31*rnd():daisy?.18+.24*rnd():.34+.29*rnd();
      set(x,z,size,daisy&&i%7===0?2:i%2);
    }
    const mat=new MeshBasicMaterial({map:maps[name],side:DoubleSide,alphaTest:.38});
    mat.alphaToCoverage=true;
    mat.customProgramCacheKey=()=>name+'33';
    mat.onBeforeCompile=s=>{
      s.uniforms.seconds33=time;
      s.vertexShader=breeze+`
        uniform float seconds33;
        attribute vec4 plant33;
        attribute vec4 orient33;
        varying vec4 light33;
      `+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float a=plant33.w;
        float flex=a*a*(2.-a);
        vec2 wind33=gust33(plant33.xz,seconds33-.17*flex);
        float tilt33=wind33.x*.37;
        float swing33=tilt33*flex;
        vec2 reach33=vec2(sin(swing33),wind33.y*.29*flex)*plant33.y;
        transformed.xz+=reach33;
        transformed.y-=(1.-cos(swing33))*plant33.y+(position.x-plant33.x)*swing33;
        vec3 N=normalize(orient33.xyz);
        N.x+=N.y*swing33;
        float high=max(0.,dot(N,normalize(vec3(.64,.8,-.28))));
        float swath=smoothstep(-.3,1.,sin(plant33.x*1.72+plant33.z-.98*seconds33));
        light33=vec4(.5+.67*high,swath,a,orient33.w);
      `);
      s.fragmentShader='varying vec4 light33;\n'+s.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 hue=diffuseColor.rgb;
        float petal=smoothstep(.026,.108,hue.r-hue.g)*smoothstep(.11,.24,hue.r);
        vec3 sky=vec3(.5,.71,.9)+vec3(1.26,1.12,.58)*light33.x;
        float glow=light33.y*smoothstep(.16,.81,light33.z);
        vec3 sun=vec3(1.37,1.19,.63)*glow;
        vec3 leaf=vec3(.56,.92,.58)*hue*(sky+sun);
        leaf+=vec3(.067,.103,.009)*glow*hue.g;
        vec3 blossom=hue*(vec3(.46,.46,.55)+.73*sky+.52*sun);
        ${daisy?`if(light33.w<.26)blossom=vec3(hue.r*.94,hue.r*.035,hue.r*.09)*(1.33+glow);
          else if(light33.w>.76)blossom=vec3(hue.r,hue.r*.86,hue.r*.68)*(1.41+glow);`:''}
        diffuseColor.rgb=mix(leaf,blossom,petal)*(.23+.77*smoothstep(.02,.61,light33.z));
      `);
    };
    for(const [sector,{positions,uv,anchor,light,indices}] of beds){
      const g=new Geometry();
      for(const [key,data,n] of [['position',positions,3],['uv',uv,2],['plant33',anchor,4],['orient33',light,4]])
        g.setAttribute(key,new Attribute(new Float32Array(data),n));
      g.setIndex(indices);
      g.computeBoundingSphere();
      g.boundingSphere.radius+=.56; // allow full wind excursion outside the rest pose
      const mesh=new Mesh(g,mat);
      mesh.name='Bed33_'+name+'_'+sector;
      root.add(mesh);
    }
  }
}
