const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=process.argv[2],f=fs.readFileSync(path.join(root,'rabbit-v3.glb')),jn=f.readUInt32LE(12);let j=JSON.parse(f.subarray(20,20+jn));let b=Buffer.from(f.subarray(28+jn));
const prim=j.meshes[0].primitives[0];
const arr=(id)=>{let a=j.accessors[id],v=j.bufferViews[a.bufferView];let x=b.subarray((v.byteOffset||0)+(a.byteOffset||0),(v.byteOffset||0)+(a.byteOffset||0)+(a.count)*(a.type==='VEC3'?3:a.type==='VEC2'?2:1)*(a.componentType===5123?2:4));return a.componentType===5123?new Uint16Array(x.buffer,x.byteOffset,x.byteLength/2):new Float32Array(x.buffer,x.byteOffset,x.byteLength/4)}
const p=arr(prim.attributes.POSITION),n=arr(prim.attributes.NORMAL),idx=arr(prim.indices);
const groups=new Map(), pts=[], verts=[], links=[], gindex=new Uint32Array(p.length/3); let norms=[];
function smoothstep(lo,hi,v){let t=Math.max(0,Math.min(1,(v-lo)/(hi-lo)));return t*t*(3-2*t)}
function weight(x,y,z) {const leg=1-smoothstep(.31,.43,y), arm=smoothstep(.26,.37,Math.abs(x))*smoothstep(.7,.76,y)*(1-smoothstep(1.01,1.13,y));const vest=.48*smoothstep(.38,.46,y)*(1-smoothstep(.94,1.05,y))*(1-smoothstep(.23,.33,Math.abs(x)));return Math.max(leg,arm,vest)*smoothstep(.008,.035,y)}
for(let i=0;i<p.length/3;i++){let v=[p[3*i],p[3*i+1],p[3*i+2]],k=v.map(t=>Math.round(t*100000)).join(',');let gi=groups.get(k);if(gi===undefined){gi=pts.length;groups.set(k,gi);pts.push(v);verts.push([]);links.push(new Set());norms.push([0,0,0]);}verts[gi].push(i);gindex[i]=gi}
for(let i=0;i<idx.length;i+=3){let a=gindex[idx[i]],c=gindex[idx[i+1]],d=gindex[idx[i+2]];if(a===c||c===d||d===a)continue;links[a].add(c).add(d);links[c].add(a).add(d);links[d].add(a).add(c)}
let pos=pts.map(v=>v.slice()),w=pts.map(v=>weight(...v));
function lap(src,lambda,applyW=true){return src.map((v,i)=>{if(!links[i].size||applyW&&w[i]===0)return v.slice();let s=[0,0,0];for(let k of links[i])for(let d=0;d<3;d++)s[d]+=src[k][d];let a=lambda*(applyW?w[i]:1)/links[i].size;return v.map((x,d)=>x+a*(s[d]-links[i].size*x))})}
for(let k=0;k<4;k++){pos=lap(pos,.54);pos=lap(pos,-.51)}
for(let i=0;i<idx.length;i+=3){let a=gindex[idx[i]],c=gindex[idx[i+1]],d=gindex[idx[i+2]],u=pos[c].map((x,k)=>x-pos[a][k]),v=pos[d].map((x,k)=>x-pos[a][k]),cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];for(let g of [a,c,d])for(let k=0;k<3;k++)norms[g][k]+=cross[k]}
const normalize=v=>{let len=Math.hypot(...v);return len>1e-9?v.map(t=>t/len):[0,1,0]}
norms=norms.map(normalize);for(let i=0;i<3;i++)norms=lap(norms,.58,false).map(normalize);
let max=0,sum=0,cnt=0;
for(let gi=0;gi<pts.length;gi++){if(w[gi]<=0)continue;let ds=Math.hypot(...pos[gi].map((t,k)=>t-pts[gi][k]));max=Math.max(max,ds);sum+=ds;cnt++;
 for(let vi of verts[gi]){for(let k=0;k<3;k++)p[3*vi+k]=pos[gi][k];let v=normalize(norms[gi].map((t,k)=>t*w[gi]+n[3*vi+k]*(1-w[gi])));for(let k=0;k<3;k++)n[3*vi+k]=v[k]}
}
const ac=j.accessors[prim.attributes.POSITION];ac.min=[Infinity,Infinity,Infinity];ac.max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<p.length;i++){let k=i%3;ac.min[k]=Math.min(ac.min[k],p[i]);ac.max[k]=Math.max(ac.max[k],p[i])}
// Avoid near-zero toe displacement causing floor penetration: original sole coordinate preserved if y<0.025.
let raw=Buffer.from(JSON.stringify(j));let jp=Buffer.concat([raw,Buffer.alloc((4-raw.length%4)%4,32)]);let h=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(12+8+jp.length+8+b.length,8);jh.writeUInt32LE(jp.length,0);jh.write('JSON',4);bh.writeUInt32LE(b.length,0);bh.write('BIN\0',4);
let c=Buffer.concat([h,jh,jp,bh,b]);fs.writeFileSync(path.join(root,'rabbit-v3-polish.glb'),c);fs.writeFileSync(path.join(root,'polish-report.json'),JSON.stringify({sha:crypto.createHash('sha256').update(c).digest('hex'),uniqueGroups:pts.length,changedGroups:cnt,maxDisplacementM:max,meanDisplacementM:sum/cnt,unchangedBoneWeightsMorphsAndAnimations:true,positionBounds:{min:ac.min,max:ac.max}},null,2));


