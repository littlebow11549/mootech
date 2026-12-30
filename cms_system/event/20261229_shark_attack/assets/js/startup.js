// Start the catalogue before sound, account logic and the WebGL module graph.
// Use the actual img/CSS URLs so the browser's own image cache serves them too.
window.SharkAssets=(()=>{
  const get=id=>document.getElementById(id)
  const opening=get('opening'),lobby=get('lobby'),retry=get('artretry')
  const {images,logos,thumbs,models,packedCoast}=EVENT_CONFIG
  const art=new Map(),buffers=new Map()
  const translated=()=>logos[SharkText.lang]||logos.zh
  const pictureKeys=['greeting','harbor','underwater','chaseLoading','bonusLoading',
    'chase','reef','stills','rescue']
  // Only the location badges are rendered in play. Artwork from the external
  // design gallery is never required for a game.
  const badges=SharkText.art?EVENT_CONFIG.zoneIds.map(id=>thumbs[id]):[]
  function manifest(){
    if(get('replay'))return [translated(),get('poster').getAttribute('src'),...badges]
    const urls=opening?[translated(),...pictureKeys.map(k=>images[k])]:[images.chaseLoading]
    return [...new Set([...urls,...badges])]
  }
  let done=false,attached=false,generation=0,finish
  const ready=new Promise(resolve=>{finish=resolve})
  function picture(src,priority='auto'){
    if(art.has(src))return art.get(src)
    const img=new Image()
    img.decoding='async'
    img.fetchPriority=priority
    const task=new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>end(false),20000)
      function end(ok){
        clearTimeout(timeout)
        img.onload=img.onerror=null
        if(ok)resolve(img)
        else reject(Error('Image not ready: '+src))
      }
      img.onerror=()=>end(false)
      img.onload=async()=>{
        try{await img.decode?.();end(true)}catch{end(false)}
      }
      img.src=src
    }).catch(error=>{
      if(art.get(src)===task)art.delete(src)
      throw error
    })
    art.set(src,task)
    return task
  }
  function progress(value,failed=false){
    if(!opening)return
    const bar=get('artbar'),label=get('artstatus')
    bar.setAttribute('aria-valuenow',String(value))
    bar.style.setProperty('--progress',value+'%')
    label.textContent=failed?SharkText.t('artworkError'):SharkText.t('loadingRun')+' · '+value+'%'
    retry.hidden=!failed
  }
  function attachMenu(){
    attached=true
    if(done&&opening){
      opening.hidden=true
      lobby.removeAttribute('inert')
      lobby.removeAttribute('aria-busy')
    }
  }
  async function prepare(){
    const token=++generation,urls=manifest()
    let count=0,index=0,missed=false
    progress(0)
    async function worker(){
      while(token===generation&&index<urls.length){
        const i=index++,src=urls[i]
        try{
          await picture(src,i<4?'high':'auto')
          if(token===generation)progress(Math.floor(++count*100/urls.length))
        }catch{missed=true}
      }
    }
    await Promise.all(Array.from({length:Math.min(8,urls.length)},worker))
    if(token!==generation)return
    if(missed){
      if(opening){progress(Math.floor(count*100/urls.length),true);return}
      // A deep link into Chase has no lobby. Use the race's own retry screen.
      finish(false)
      return
    }
    done=true
    if(attached)attachMenu()
    finish(true)
    performance.mark?.('shark:art-ready')
  }

  // 3D005 stores byte deltas grouped by vertex component. Keep Kevin's
  // models intact and restore the exact 3D003 GLB before passing it to Three.
  async function unpack(response){
    const body=response.body.pipeThrough(new DecompressionStream('deflate'))
    const data=await new Response(body).arrayBuffer()
    const view=new DataView(data)
    if(data.byteLength!==7223564||view.getUint32(0,true)!==0x46546c67||
       view.getUint32(8,true)!==data.byteLength)throw Error('Invalid coastline')
    const n=view.getUint32(12,true)
    const {bufferViews}=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,n)))
    const bytes=new Uint8Array(data)
    let work=new Uint8Array(0)
    for(const v of bufferViews){
      const start=28+n+(v.byteOffset||0),len=v.byteLength,width=v.target===34963?2:12
      if(len%width||start+len>bytes.length)throw Error('Invalid vertex block')
      if(work.length<len)work=new Uint8Array(len)
      work.set(bytes.subarray(start,start+len))
      let p=0
      for(let column=0;column<width;column++){
        let value=0
        for(let j=column;j<len;j+=width)bytes[start+j]=value+=work[p++]
      }
    }
    return data
  }
  async function request(url,priority){
    const result=await fetch(url,{priority,cache:'force-cache'})
    if(!result.ok)throw Error('Unavailable model '+url)
    return result
  }
  async function bytes(path,priority){
    if(path===models.coast&&packedCoast&&typeof DecompressionStream==='function'){
      try{return await unpack(await request(packedCoast,priority))}catch{}
    }
    return (await request(path,priority)).arrayBuffer()
  }
  function model(path,priority='auto'){
    if(!buffers.has(path)){
      const task=bytes(path,priority).catch(error=>{
        buffers.delete(path)
        throw error
      })
      buffers.set(path,task)
    }
    return buffers.get(path)
  }
  function wrap(loader){
    if(typeof loader.parseAsync!=='function')return loader
    return {async loadAsync(path){
      const data=await model(path)
      // Each context gets separate skeletons, materials and clips.
      const base=new URL('.',new URL(path,document.baseURI)).href
      return loader.parseAsync(data,base)
    }}
  }

  // Generate the 512² ocean noise and optional material atlas while GLBs
  // are in transit. Hand off their buffers without another network texture.
  let worker,patterns
  function stop(){
    worker?.terminate()
    worker=null
  }
  function primePatterns(){
    if(typeof Worker!=='function')return
    try{
      worker=new Worker('assets/js/free/surface-patterns.js?v=sr23',{type:'module',name:'Shark Rush surfaces'})
      worker.onerror=event=>{event.preventDefault();stop()}
      worker.onmessage=event=>{
        const {wave,surface}=event.data
        if(worker&&wave?.length===1048576&&(!SharkText.art||surface?.length===1048576)){
          patterns={wave,surface}
          performance.mark?.('shark:patterns-ready')
        }
        stop()
      }
      worker.postMessage({art:SharkText.art})
    }catch{stop()}
  }
  function pattern(key){
    // A slow or unsupported worker never holds the first frame. If this
    // call wins, the scene uses the exact same generator on this thread.
    if(worker)stop()
    return patterns?.[key]
  }

  if(opening){
    const modeCover=get('loadingScene')
    if(modeCover)modeCover.src=images.bonusLoading
    retry.onclick=prepare
    get('artstatus').removeAttribute('data-text')
    lobby.style.setProperty('--panorama','url("'+new URL(images.harbor,document.baseURI).href+'")')
    for(const img of lobby.querySelectorAll('img.brand'))img.src=translated()
    addEventListener('shark:locale',()=>{
      if(done)picture(translated(),'high').catch(()=>{})
      else prepare()
    })
  }
  performance.mark?.('shark:art-start')
  prepare()
  // Fonts and 3D can overlap decoding, but must not block a usable menu.
  for(const font of ['H','B'])document.fonts?.load('16px '+font,'0123456789').catch(()=>{})
  if(window.WebGL2RenderingContext&&(!opening||!navigator.connection?.saveData)){
    primePatterns()
    if(opening){
      // Warm the shared dependency graph once without evaluating the menu.
      for(const file of ['three.module.min.js','GLTFLoader.js','BufferGeometryUtils.js']){
        const tag=document.createElement('link')
        tag.rel='modulepreload'
        tag.href='../20261222_porters_surprise/assets/js/vendor/'+file
        tag.fetchPriority='low'
        document.head.append(tag)
      }
    }
    if(SharkText.art&&document.currentScript){
      import('./free/scenery/supply.js?v=sr29').then(m=>m.prime()).catch(()=>{})
    }
    for(const path of SharkText.art?[models.shark,models.boat]:[models.shark,models.coast,models.boat]){
      model(path,opening?'low':'auto').catch(()=>{})
    }
  }
  return {attachMenu,wrap,ready,picture,pattern,get complete(){return done}}
})()
