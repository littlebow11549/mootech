// Rotate the game only. The host page and OS orientation stay untouched.
window.bindGameView=function(changed){
  const viewport=document.querySelector('#viewport'),orientation=document.querySelector('#orientation')
  let landscape=false
  // Layout only. Keep the same voyage, inputs, and clock when switching.
  function fitView(){
    const turned=landscape && innerHeight>innerWidth
    const w=turned?innerHeight:innerWidth, h=turned?innerWidth:innerHeight
    const width=landscape?Math.min(w,h*2.2,1920):Math.min(w,h*.58,520)
    const height=landscape?Math.min(h,width/1.5,1080):Math.min(h,width*2.35)
    const scale=Math.min(1,width/(landscape?600:320),height/(landscape?350:590))
    viewport.dataset.wide=landscape
    document.body.dataset.turned=turned
    viewport.style.width=width/scale+'px'
    viewport.style.height=height/scale+'px'
    viewport.style.setProperty('--scale',scale)
    viewport.style.setProperty('--turn',turned?'90deg':'0deg')
  }
  orientation.onclick=()=>{
    landscape=!landscape
    orientation.setAttribute('aria-pressed',String(landscape))
    orientation.title=landscape?'切換直式':'切換橫式'
    orientation.setAttribute('aria-label',orientation.title)
    fitView()
    changed(landscape)
  }
  if(new URLSearchParams(location.search).get('wide')==='1')orientation.click()
  addEventListener('resize',fitView)
  fitView()
}
