// Offline only. Run with meshoptimizer 0.24.0 on NODE_PATH.
const fs=require('node:fs'),path=require('node:path');
const {MeshoptSimplifier:opt}=require('meshoptimizer');
(async()=>{
 await opt.ready;
 const {variants}=await import('../meow_palm_SRC033_world/variants.js');
 const data=fs.readFileSync(path.join(__dirname,'../meow_palm_SRC033_world/flora.bin'));
 const low={};
 for(const list of Object.values(variants))for(const [start,n,count] of list){
   const verts=new Float32Array(data.buffer,data.byteOffset+start,n*8);
   const faces=Uint32Array.from(new Uint16Array(data.buffer,data.byteOffset+start+n*32,count));
   const [out,error]=opt.simplify(faces,verts,8,Math.floor(count*.38/3)*3,.035);
   if(!out.length||low[n])throw Error('unexpected plant');
   console.log(n,count/3,out.length/3,error);
   low[n]=Array.from(out);
 }
 fs.writeFileSync(path.join(__dirname,'distant.js'),'// Reduced index buffers by original vertex count. See pack.cjs.\nexport const distant='+JSON.stringify(low)+';\n');
})();
