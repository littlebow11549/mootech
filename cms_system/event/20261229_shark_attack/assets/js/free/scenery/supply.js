// Share the in-flight build between the picker and the loaded game. At most
// two sectors are retained. A slow request cannot displace a newer entry.
const jobs=new Map(),cache=new Map()
let thread,blocked=false
function terminate(){
  if(thread)thread.terminate()
  thread=null;blocked=true
  for(const key of jobs.keys())fallback(key)
}
async function fallback(key){
  const job=jobs.get(key)
  if(!job||job.busy)return
  job.busy=true
  try{
    const {forge}=await import('./forge.js?v=sr29')
    const value=await forge(key)
    complete(key,value)
  }catch(error){
    clearTimeout(job.timeout);jobs.delete(key);cache.delete(key);job.reject(error)
  }
}
function complete(key,value){
  const job=jobs.get(key)
  if(!job)return
  clearTimeout(job.timeout)
  jobs.delete(key)
  job.resolve(value)
}
function request(key){
  return new Promise((resolve,reject)=>{
    const job={resolve,reject,timeout:setTimeout(terminate,18000)}
    jobs.set(key,job)
    if(!blocked){
      try{
        if(!thread){
          thread=new Worker(new URL('./worker.js?v=sr29',import.meta.url),{type:'module',name:'Shark Rush coast'})
          thread.onerror=event=>{event.preventDefault();terminate()}
          thread.onmessageerror=terminate
          thread.onmessage=({data})=>{
            if(!data?.value||(!data.value.data&&!data.value.faces))return terminate()
            complete(data.key,data.value)
          }
        }
        thread.postMessage(key)
      }catch{terminate()}
    }else fallback(key)
  })
}
export function supply(key){
  const job=cache.get(key)||jobs.get(key)?.task||request(key)
  if(jobs.has(key))jobs.get(key).task=job
  cache.delete(key)
  cache.set(key,job)
  if(cache.size>(cache.has('cloud')?3:2)){
    const oldest=Array.from(cache.keys()).find(k=>k!=='cloud')
    cache.delete(oldest)
  }
  return job
}
export function prime(){
  return Promise.all([supply('cloud'),supply(0)])
}
