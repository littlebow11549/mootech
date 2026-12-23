import {paw} from './Fur.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import fs from 'node:fs'
globalThis.FileReader=class{readAsArrayBuffer(blob){blob.arrayBuffer().then(b=>{this.result=b;this.onloadend()})}}
for(let n of [-1,1]){let o=paw(n);let bytes=await new GLTFExporter().parseAsync(o,{binary:true});fs.writeFileSync('art/'+o.name+'.glb',Buffer.from(bytes))}
