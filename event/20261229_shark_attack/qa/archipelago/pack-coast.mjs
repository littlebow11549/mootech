// Node 20+. No arguments validates the committed transfer and the actual
// browser decoder. A new path writes a regenerated transfer, never an original.
import {readFileSync,writeFileSync} from 'node:fs'
import {deflateSync,inflateSync} from 'node:zlib'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const read=path=>readFileSync(new URL('../../'+path,import.meta.url))
const conf={window:{}}
runInNewContext(read('assets/js/config.js').toString(),conf)
const {models,packedCoast}=conf.window.EVENT_CONFIG
const original=read(models.coast)
function convert(raw,restore){
  const size=raw.readUInt32LE(12),out=Buffer.from(raw)
  const {bufferViews}=JSON.parse(raw.toString('utf8',20,20+size))
  for(const v of bufferViews){
    const start=28+size+(v.byteOffset||0),width=v.target===34963?2:12
    assert.equal(v.byteLength%width,0)
    let dst=start
    for(let col=0;col<width;col++){
      let prev=0
      for(let i=start+col;i<start+v.byteLength;i+=width){
        if(restore){out[i]=prev+raw[dst++];prev=out[i]}
        else{out[dst++]=raw[i]-prev;prev=raw[i]}
      }
    }
  }
  return out
}
const transfer=process.argv[2]?deflateSync(convert(original,false),{level:9}):read(packedCoast)
assert.ok(original.equals(convert(inflateSync(transfer),true)))
const source=read('assets/js/startup.js').toString()
const decode=source.slice(source.indexOf('async function unpack('),source.indexOf('async function request('))
const run=runInNewContext('('+decode+')',{DecompressionStream,Response,TextDecoder})
const bytes=await run(new Response(transfer))
assert.ok(original.equals(Buffer.from(bytes)))
if(process.argv[2])writeFileSync(process.argv[2],transfer,{flag:'wx'})
console.log('Identical coastline',original.length,'->',transfer.length)
