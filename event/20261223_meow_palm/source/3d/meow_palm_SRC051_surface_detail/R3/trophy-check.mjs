import fs from 'node:fs';import {prepareTrophySurface} from './refine-materials.mjs';
const ref=JSON.parse(fs.readFileSync('surface-qa/gym-geometry.json')).Champions;
class Attribute{constructor(array,itemSize){this.array=array;this.itemSize=itemSize;this.count=array.length/itemSize;}getX(i){return this.array[i*this.itemSize]}getY(i){return this.array[i*this.itemSize+1]}getZ(i){return this.array[i*this.itemSize+2]}}
const attributes={position:new Attribute(Float32Array.from(ref.verts),3),color:new Attribute(Float32Array.from(ref.colors),3)};
const index=new Attribute(Uint32Array.from(ref.indices),1);
const geometry={userData:{},getAttribute:k=>attributes[k],getIndex:()=>index,setAttribute:(k,v)=>attributes[k]=v};
prepareTrophySurface(geometry);
const count=geometry.userData.trophySurface35;console.log(count);
const p=attributes.position,k=attributes.trophyKind35,n=attributes.trophyNormal35,centers=new Set();let invalid=0;
for(let i=0;i<p.count;i++)if(k.getX(i)>0){let len=Math.hypot(n.getX(i),n.getY(i),n.getZ(i));if(!Number.isFinite(len)||Math.abs(len-1)>1e-4)invalid++;centers.add((p.getX(i)>0?'+':'-')+(Math.abs(p.getX(i))<2.17?'inner':'outer')+'-'+(p.getY(i)<2.2?'lower':'upper'))}
console.log('Cup positions',centers.size,[...centers],'invalid smoothed normals',invalid,'original positions unchanged',p.array.every((v,i)=>v===Math.fround(ref.verts[i])),'indices preserved',index.array.every((v,i)=>v===ref.indices[i]));
if(centers.size!==8||invalid)process.exit(1);
