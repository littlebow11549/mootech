const fs=require('fs');const input=process.argv[2],out=process.argv[3],b=fs.readFileSync(input),l=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+l)),bin=Buffer.from(b.subarray(l+28));
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),len=a=>Math.hypot(...a),norm=a=>mul(a,1/len(a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],conj=q=>[-q[0],-q[1],-q[2],q[3]];
function qmul(a,b){return [a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]]}
const qrot=(q,v)=>qmul(qmul(q,[...v,0]),conj(q)).slice(0,3), swing=(u,v)=>{u=norm(u);v=norm(v);let n=cross(u,v);return norm([...n,1+dot(u,v)])},slerp=(a,b,t)=>{let d=dot(a,b);if(d<0){b=mul(b,-1);d=-d}if(d>.9995)return norm(add(mul(a,1-t),mul(b,t)));let theta=Math.acos(Math.max(-1,Math.min(1,d))),s=Math.sin(theta);return norm(add(mul(a,Math.sin((1-t)*theta)/s),mul(b,Math.sin(t*theta)/s)))};
let parents={},names={};j.nodes.forEach((n,i)=>{names[n.name]=i;n.children?.forEach(c=>parents[c]=i)});
function access(i){let a=j.accessors[i],v=j.bufferViews[a.bufferView],off=(v.byteOffset||0)+(a.byteOffset||0),dim={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type],stride=v.byteStride||dim*4;return {a,dim,read(k){return Array.from({length:dim},(_,n)=>bin.readFloatLE(off+k*stride+n*4))},write(k,x){x.forEach((y,n)=>bin.writeFloatLE(y,off+k*stride+n*4))}}}
const tracks={}, changes=[];function all(a){let tr={};for(let c of a.channels){let s=a.samplers[c.sampler],n=j.nodes[c.target.node].name;tr[n]??={};let ar=access(s.output),ta=access(s.input);ar.times=Array.from({length:ta.a.count},(_,k)=>ta.read(k)[0]);ar.orig=Array.from({length:ar.a.count},(_,k)=>ar.read(k));tr[n][c.target.path]=ar}return tr}
let idleRef={};for(let a of j.animations){const tr=all(a),dur=a.name==='idle'?4:3,count=dur*24+1; const jobs=[];for(let n of ['hips','thigh.L','thigh.R','shin.L','shin.R','foot.L','foot.R','upper_arm.L','upper_arm.R','forearm.L','forearm.R','hand.L','hand.R'])for(let p of ['rotation','translation']){let ar=tr[n]?.[p];if(ar)for(let k=0;k<ar.times.length;k++)jobs.push({n,p,k,t:ar.times[k]})} const timeline=Array.from(new Set(jobs.map(x=>x.t))).sort((a,b)=>a-b);const results=new Map();
 for(let sec of timeline){let t=sec/dur,blend=a.name==='idle'?1:Math.max(0,1-Math.min(t,1-t)/.15),over={};
 function sample(n,p){const ar=tr[n]?.[p];if(!ar)return j.nodes[names[n]][p]||(p==='rotation'?[0,0,0,1]:[0,0,0]);let i=ar.times.findIndex(x=>x>=sec);if(i<=0)return ar.orig[i===-1?ar.orig.length-1:0];let t=(sec-ar.times[i-1])/(ar.times[i]-ar.times[i-1]);let u=ar.orig[i-1],v=ar.orig[i];return p==='rotation'?slerp(u,v,t):add(mul(u,1-t),mul(v,t))} function get(n,p){return over[n]?.[p]||sample(n,p)}
 function world(n){let q=get(n,'rotation'),v=get(n,'translation'),i=parents[names[n]];if(i===undefined)return{q,v};let pp=world(j.nodes[i].name);return{q:qmul(pp.q,q),v:add(pp.v,qrot(pp.q,v))}}
 function set(n,p,val){over[n]??={};over[n][p]=val}
 function aim(n,child,dir,amount){let w=world(n),p=world(j.nodes[parents[names[n]]].name),d0=child?sub(world(child).v,w.v):qrot(w.q,[0,1,0]);let rot=qmul(conj(p.q),qmul(swing(d0,dir),w.q));set(n,'rotation',slerp(get(n,'rotation'),norm(rot),amount))}
 // clasped host pose, follows approved 2D silhouette. Lower arm bend inwards, palms to camera.
 if(blend>0){for(let side of ['L','R']){let s=side==='L'?1:-1;let up='upper_arm.'+side,fo='forearm.'+side,ha='hand.'+side;aim(up,fo,[s*.010,-.145,.067],blend*.95);aim(fo,ha,[-s*.114,-.05,.066],blend*.93);aim(ha,null,[-s*.105,-.035,.016],blend*.88);}
 // Reduce idle kneebend toward source T stance; align feet by replacing hips/leg values with source neutral.
 let neutralBlend=blend*.87;for(let n of ['hips','thigh.L','thigh.R','shin.L','shin.R','foot.L','foot.R']){
  set(n,'rotation',slerp(get(n,'rotation'),j.nodes[names[n]].rotation||[0,0,0,1],neutralBlend));if(n==='hips')set(n,'translation',add(mul(get(n,'translation'),1-neutralBlend),mul(j.nodes[names[n]].translation,neutralBlend)));
 }
 }
  results.set(sec,over);
 }
 for(let job of jobs){const val=results.get(job.t)?.[job.n]?.[job.p];if(val)tr[job.n][job.p].write(job.k,val)}
 let weights=tr.Christmas_Jiyoon_Body?.weights;if(weights?.a.count%5===0){for(let k=0;k<weights.a.count/5;k++){let blink=weights.orig[k*5][0];weights.write(k*5,[Math.min(.72,blink*.82)]);let sm=weights.orig[k*5+1][0];weights.write(k*5+1,[sm*.85])}}changes.push({clip:a.name,keyframes:count,claspedBlend:a.name==='idle'?'all frames':'first and last 15%'});
}
// Source PBR still uses existing original color, metallic/roughness, and normal textures, more refined energy balance.
j.materials[0].normalTexture.scale=.48;j.materials[0].pbrMetallicRoughness.metallicFactor=.22;j.materials[0].pbrMetallicRoughness.roughnessFactor=.88;
j.materials[1].normalTexture.scale=.7;j.materials[1].pbrMetallicRoughness.metallicFactor=.82;j.materials[1].pbrMetallicRoughness.roughnessFactor=.68;
let raw=Buffer.from(JSON.stringify(j));let jp=Buffer.concat([raw,Buffer.alloc((4-raw.length%4)%4,32)]),bp=Buffer.concat([bin,Buffer.alloc((4-bin.length%4)%4)]),h=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);
h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(12+8+jp.length+8+bp.length,8);jh.writeUInt32LE(jp.length,0);jh.write('JSON',4);bh.writeUInt32LE(bp.length,0);bh.write('BIN\0',4);fs.writeFileSync(out,Buffer.concat([h,jh,jp,bh,bp]));console.log(JSON.stringify({changes,bytes:fs.statSync(out).size,materials:j.materials},null,2));


