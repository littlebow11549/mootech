// Canvas capture only. A recording never leaves this tab unless its owner saves it.
export function canFilm(){
  return typeof MediaRecorder==='function'&&typeof HTMLCanvasElement!=='undefined'&&
    typeof HTMLCanvasElement.prototype.captureStream==='function'
}
function chooseFormat(){
  if(!MediaRecorder.isTypeSupported)return ''
  return ['video/mp4;codecs=avc1.42E01F','video/mp4','video/webm;codecs=vp8','video/webm']
    .find(m=>MediaRecorder.isTypeSupported(m))||''
}
function label(ctx,x,y,w,h){
  ctx.fillStyle='rgba(0,25,72,.82)'
  if(!ctx.roundRect){ctx.fillRect(x,y,w,h);return}
  ctx.beginPath()
  ctx.roundRect(x,y,w,h,h*.5)
  ctx.fill()
}
export function capture(source,studio,onReady,onError){
  const film=document.createElement('canvas')
  const ratio=source.width/source.height
  const edge=matchMedia('(pointer:coarse)').matches?960:1280
  const even=n=>Math.max(2,2*Math.round(n/2))
  const w=film.width=ratio>=1?edge:even(edge*ratio)
  const h=film.height=ratio>=1?even(edge/ratio):edge
  const ctx=film.getContext('2d',{alpha:false})
  if(!ctx)throw Error('Canvas unavailable')
  const stream=film.captureStream(30),chunks=[]
  const clean=()=>stream.getTracks().forEach(track=>track.stop())
  let media,stopping=false,failed=false,finished=false,previous=-100
  function problem(){
    if(failed||finished)return
    failed=true
    clean();chunks.length=0
    onError()
  }
  try{
    const mimeType=chooseFormat()
    const params={videoBitsPerSecond:edge===960?2400000:3850000}
    if(mimeType)params.mimeType=mimeType
    media=new MediaRecorder(stream,params)
    media.ondataavailable=e=>{if(!failed&&e.data.size)chunks.push(e.data)}
    media.onerror=problem
    media.onstop=()=>{
      clean()
      if(failed||finished)return
      if(!chunks.length||!stopping)return problem()
      finished=true
      const blob=new Blob(chunks,{type:media.mimeType||chunks[0].type})
      chunks.length=0
      onReady(blob,/mp4/i.test(blob.type)?'mp4':'webm')
    }
    media.start(1000)
  }catch(error){clean();throw error}
  function pause(yes){
    if(stopping||failed||finished)return
    try{
      if(yes&&media.state==='recording')media.pause()
      if(!yes&&media.state==='paused'){previous=-100;media.resume()}
    }catch{problem()}
  }
  function stop(){
    if(stopping||failed||finished)return
    stopping=true
    try{media.stop()}catch{problem()}
  }
  function draw(now,area,caption,portion,last){
    if(stopping||failed||finished||(!last&&now-previous<31))return
    previous=now
    try{
      // Copy immediately after the WebGL draw, before the browser releases
      // its back buffer. A rotation letterboxes the source without stretching it.
      const factor=Math.min(w/source.width,h/source.height)
      const sw=source.width*factor,sh=source.height*factor,x=(w-sw)*.5,y=(h-sh)*.5
      ctx.fillStyle='#041b43';ctx.fillRect(0,0,w,h)
      ctx.drawImage(source,x,y,sw,sh)
      const rush=studio.querySelector('.rush-lines')
      if(rush&&!rush.hidden&&rush.width&&rush.height)ctx.drawImage(rush,x,y,sw,sh)
      const u=Math.min(w,h)/640
      ctx.font='800 '+Math.round(23*u)+'px system-ui,sans-serif'
      ctx.textBaseline='middle'
      const width=Math.min(w-44*u,ctx.measureText(area).width+44*u)
      label(ctx,20*u,19*u,width,46*u)
      ctx.fillStyle='#efffff';ctx.fillText(area,42*u,43*u,width-43*u)
      ctx.font='700 '+Math.round(20*u)+'px system-ui,sans-serif'
      const small=Math.min(w-44*u,ctx.measureText(caption).width+39*u)
      label(ctx,w-small-20*u,h-68*u,small,42*u)
      ctx.fillStyle='#ffef9d';ctx.fillText(caption,w-small,h-46*u,small-38*u)
      ctx.fillStyle='#061e4c';ctx.fillRect(0,h-6*u,w,6*u)
      ctx.fillStyle='#5dffed';ctx.fillRect(0,h-6*u,w*Math.min(1,portion),6*u)
    }catch{problem()}
  }
  return {draw,pause,stop}
}
