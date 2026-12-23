import fs from 'node:fs';import {MeshoptEncoder as E} from '../../simplifier/package/meshopt_encoder.js';import {MeshoptDecoder as D} from '../../simplifier/package/meshopt_decoder.mjs';
await Promise.all([E.ready,D.ready]);
for(const n of ['lady','rat']){
 const p=new URL('./'+n+'.glb',import.meta.url),b=fs.readFileSync(p),jl=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+jl)),bin=b.subarray(28+jl);
 let chunks=[],offset=0,virtual=0,compressed=0;function add(data){let off=offset,pad=(-data.length)&3;chunks.push(Buffer.from(data),Buffer.alloc(pad));offset+=data.length+pad;return off}
 for(let vi=0;vi<j.bufferViews.length;vi++){
  const v=j.bufferViews[vi],old=bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength),a=j.accessors.filter(a=>a.bufferView===vi);
  if(a.length===1&&v.byteLength>2048&&!(a[0].byteOffset)&&a[0].count){
   const count=a[0].count,stride=v.byteLength/count,mode=v.target===34963?'INDICES':'ATTRIBUTES';
   if(Number.isInteger(stride)&&((mode==='INDICES'&&[2,4].includes(stride))||(mode==='ATTRIBUTES'&&stride%4===0&&stride<=256))){
    const enc=E.encodeGltfBuffer(old,count,stride,mode,0),test=new Uint8Array(old.length);D.decodeGltfBuffer(test,count,stride,enc,mode);
    if(Buffer.compare(Buffer.from(test),old)!==0)throw Error('not lossless '+n+' '+vi);
    if(enc.length+200<old.length){const off=add(enc);v.buffer=1;v.byteOffset=virtual;virtual+=(old.length+3)&~3;v.extensions={...(v.extensions||{}),EXT_meshopt_compression:{buffer:0,byteOffset:off,byteLength:enc.length,byteStride:stride,count,mode,filter:'NONE'}};compressed++;continue}
   }
  }v.buffer=0;v.byteOffset=add(old)
 }
 j.buffers=[{byteLength:offset},{byteLength:virtual,extensions:{EXT_meshopt_compression:{fallback:true}}}];j.extensionsUsed=[...new Set([...(j.extensionsUsed||[]),'EXT_meshopt_compression'])];j.extensionsRequired=[...new Set([...(j.extensionsRequired||[]),'EXT_meshopt_compression'])];
 const jt=Buffer.from(JSON.stringify(j)),pad=(-jt.length)&3,J=Buffer.concat([jt,Buffer.alloc(pad,32)]),B=Buffer.concat(chunks);const head=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);head.write('glTF');head.writeUInt32LE(2,4);head.writeUInt32LE(12+8+J.length+8+B.length,8);jh.writeUInt32LE(J.length,0);jh.write('JSON',4);bh.writeUInt32LE(B.length,0);bh.write('BIN\0',4);const out=Buffer.concat([head,jh,J,bh,B]);fs.writeFileSync(new URL('./'+n+'-meshopt.glb',import.meta.url),out);console.log(n,'exact byte roundtrip checks',compressed,'original',b.length,'compressed',out.length)
}
