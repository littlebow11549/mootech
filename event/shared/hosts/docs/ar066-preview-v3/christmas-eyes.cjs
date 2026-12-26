const fs=require('fs'),b=fs.readFileSync(process.argv[2]),l=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+l)),bin=Buffer.from(b.subarray(l+28));const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)};let count=0,maxMove=0;
function acc(i){let a=j.accessors[i],v=j.bufferViews[a.bufferView],off=(v.byteOffset||0)+(a.byteOffset||0),stride=v.byteStride||12;return {a,read(k){return Array.from({length:3},(_,n)=>bin.readFloatLE(off+k*stride+n*4))},write(k,x){x.forEach((y,n)=>bin.writeFloatLE(y,off+k*stride+n*4))}}}
// Local eye enlargement, feathered across cheek and brow. Existing mapped iris, eyelid, nose, mouth and hair UV are retained.
function warp([x,y,z]){let cx=x<0?-.075:.075,dx=x-cx,dy=y-1.224;let r=(dx/.065)**2+(dy/.053)**2,w=Math.exp(-r*1.35)*smooth(.045,.15,z);if(w<.001)return [x,y,z];return [x+dx*.37*w,y+dy*.42*w,z+.0035*w]}
for(let p of j.meshes[0].primitives){let a=acc(p.attributes.POSITION),tar=p.targets.filter(t=>j.accessors[t.POSITION].bufferView!==undefined).map(t=>acc(t.POSITION));for(let k=0;k<a.a.count;k++){let x=a.read(k),y=warp(x),d=Math.hypot(...y.map((v,i)=>v-x[i]));if(d<.000004)continue;count++;maxMove=Math.max(maxMove,d);a.write(k,y);for(let t of tar){let v=t.read(k),p=x.map((a,i)=>a+v[i]),q=warp(p);t.write(k,q.map((v,i)=>v-y[i]))}}}
const hdr=Buffer.from(b.subarray(0,28+l));fs.writeFileSync(process.argv[3],Buffer.concat([hdr,bin]));console.log({eyeVertexCount:count,maxMillimeters:maxMove*1000});


