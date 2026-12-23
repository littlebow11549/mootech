// Rebuild from Claude runtime assets with meshoptimizer 0.24.0.
const fs=require('fs'),path=require('path'),{MeshoptSimplifier:opt}=require('meshoptimizer');
const assets=path.join(__dirname,'../../../assets/3d/models');
const sizes={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
function bake(key,match){
 const source=fs.readdirSync(assets).find(s=>s.includes(match)),b=fs.readFileSync(path.join(assets,source));
 const h=b.readUInt32LE(12),g=JSON.parse(b.subarray(20,20+h)),data=b.subarray(h+28);
 const out={asset:{version:'2.0',generator:'MP01 mobile'},scenes:[g.scenes[0]],scene:0,nodes:g.nodes.slice(0,g.scenes.length===2?1:undefined),materials:g.materials,meshes:[],accessors:[],bufferViews:[]};
 let bytes=0,triangles=0,original=0,chunks=[];
 function slice(i){const v=g.bufferViews[i];return data.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength)}
 function append(buffer){
  const index=out.bufferViews.length;
  out.bufferViews.push({buffer:0,byteOffset:bytes,byteLength:buffer.length});
  const pad=(-buffer.length)&3;
  chunks.push(buffer,Buffer.alloc(pad));bytes+=buffer.length+pad;
  return index;
 }
 if(g.images){out.images=g.images.map(img=>({...img,bufferView:append(slice(img.bufferView))}));out.textures=g.textures;out.samplers=g.samplers;}
 function read(i){
  const a=g.accessors[i],v=g.bufferViews[a.bufferView],buf=slice(a.bufferView),n=sizes[a.type];
  const T=a.componentType===5126?Float32Array:a.componentType===5125?Uint32Array:Uint16Array;
  const raw=new T(buf.buffer,buf.byteOffset,buf.byteLength/T.BYTES_PER_ELEMENT);
  const step=v.byteStride/T.BYTES_PER_ELEMENT||n,start=(a.byteOffset||0)/T.BYTES_PER_ELEMENT;
  return new T(n*a.count).map((_,k)=>raw[start+Math.floor(k/n)*step+k%n]);
 }
 function write(type,arr,pos=false){
  const n=sizes[type],idx=out.accessors.length,a={type,componentType:arr instanceof Float32Array?5126:5123,count:arr.length/n,bufferView:append(Buffer.from(arr.buffer,arr.byteOffset,arr.byteLength))};
  if(pos){a.min=[Infinity,Infinity,Infinity];a.max=a.min.map(x=>-x);arr.forEach((x,i)=>{const k=i%3;a.min[k]=Math.min(x,a.min[k]);a.max[k]=Math.max(x,a.max[k])})}
  out.accessors.push(a);return idx;
 }
 for(const [i,mesh] of g.meshes.entries()){
  if(mesh.name==='Crate_Gold'||mesh.name==='Crate_Wood')continue;
  const result={primitives:[]};out.meshes.push(result);
  for(const p of mesh.primitives){
   const xyz=read(p.attributes.POSITION),ind=p.indices!=null?Uint32Array.from(read(p.indices)):Uint32Array.from({length:xyz.length/3},(_,j)=>j);
   const hair=!('indices'in p);
   let reduced;
   if(hair){
    // Filament tips are read in triples in the palm shader, never share the strands.
    reduced=ind.filter(j=>Math.floor(j/3)%5===0);
   }else if(i===0 && key.startsWith("paw")){
    reduced=ind;  // preserve all rings defining the cuff boundary
   }else{
    const norm=read(p.attributes.NORMAL);
    [reduced]=opt.simplifyWithAttributes(ind,xyz,3,norm,3,[.021,.021,.021],null,Math.floor(ind.length*(key.startsWith("paw")?.32:.48)/3)*3,.011);
   }
   const map=new Map(),vertices=[];
   const reorder=Uint16Array.from(reduced,k=>{if(!map.has(k)){map.set(k,map.size);vertices.push(k)}return map.get(k)});
   const resultP={attributes:{},material:p.material};
   if(!hair)resultP.indices=write('SCALAR',reorder);
   for(const [attr,num] of Object.entries(p.attributes)){
    const src=read(num),type=g.accessors[num].type,n=sizes[type],dst=new Float32Array(n*vertices.length);
    vertices.forEach((k,j)=>dst.set(src.subarray(k*n,k*n+n),j*n));
    resultP.attributes[attr]=write(type,dst,attr==='POSITION');
   }
   original+=ind.length/3;triangles+=reduced.length/3;
   result.primitives.push(resultP);
  }
 }
 out.buffers=[{byteLength:bytes}];
 const json=JSON.stringify(out),hdr=Buffer.from(json+' '.repeat((-json.length)&3));
 const size=28+hdr.length+bytes;
 const words=(...nums)=>Buffer.from(Uint32Array.from(nums).buffer);
 fs.writeFileSync(path.join(__dirname,key+'.glb'),Buffer.concat([words(0x46546c67,2,size,hdr.length,0x4e4f534a),hdr,words(bytes,0x004e4942),...chunks]));
 console.log(key,original,triangles,size);
}
opt.ready.then(()=>{for(const [k,v] of Object.entries({woodFar:'3D004_',goldFar:'3D005_',pawLFar:'3D007_',pawRFar:'3D008_'}))bake(k,v)});
