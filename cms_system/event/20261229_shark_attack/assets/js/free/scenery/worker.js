import {forge} from './forge.js?v=sr34'

self.onmessage=async({data:key})=>{
  try{
    const value=await forge(key)
    const arrays=Object.values(value).filter(ArrayBuffer.isView)
    for(const cloud of value.clouds||[])arrays.push(cloud.pixels)
    self.postMessage({key,value},arrays.map(a=>a.buffer))
  }catch(error){
    self.postMessage({key,failure:error.message})
  }
}
