const fs=require('fs'),path=require('path');
const root=process.argv[2],src=process.argv[3]; const f=fs.readFileSync(src);const jn=f.readUInt32LE(12); let j=JSON.parse(f.subarray(20,20+jn)); const bin=f.subarray(28+jn); let stats=[];
for(const m of j.materials) {
 const p=m.pbrMetallicRoughness;const name=m.name;
 // Preserve original albedo and all texture images; de-amplify high frequency normals and set physically credible surfaces.
 if(/Lenses/.test(name)){m.normalTexture.scale=.08;p.metallicFactor=0.2;p.roughnessFactor=.35;m.emissiveFactor=[.11,.11,.11];}
 else if(/Headset|Zipper/.test(name)){m.normalTexture.scale=.25;p.metallicFactor=.45;p.roughnessFactor=.7;}
 else{m.normalTexture.scale=.12;p.metallicFactor=0;p.roughnessFactor=1;}
 stats.push({name,normal:m.normalTexture.scale,metal:p.metallicFactor,rough:p.roughnessFactor});
}
let raw=Buffer.from(JSON.stringify(j));let jp=Buffer.concat([raw,Buffer.alloc((4-raw.length%4)%4,32)]);let h=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(12+8+jp.length+8+bin.length,8);jh.writeUInt32LE(jp.length,0);jh.write('JSON',4);bh.writeUInt32LE(bin.length,0);bh.write('BIN\0',4);let candidate=Buffer.concat([h,jh,jp,bh,bin]);fs.writeFileSync(path.join(root,'rabbit-v3.glb'),candidate);fs.writeFileSync(path.join(root,'material-repair.json'),JSON.stringify({stats,source:f.length,candidate:candidate.length,identicalBIN:bin.equals(candidate.subarray(candidate.length-bin.length))},null,2));
