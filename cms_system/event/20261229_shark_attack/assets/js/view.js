// Only phones follow a physical orientation change. Never rotate a desktop
// iframe, react to a keyboard shrinking the viewport, or lock the OS screen.
// A shared document switches between the picker and Bonus with no resize
// event. Call the returned fit function whenever its playable state changes.
window.bindGameView=function(changed,canRotate=()=>true){
  const viewport=document.querySelector('#viewport')
  const ua=navigator.userAgent||''
  const coarse=matchMedia('(pointer: coarse)')
  const horizontal=matchMedia('(orientation: landscape)')
  function isPhone(){
    if(/iPad|Tablet|Silk|Macintosh|CrOS|Windows NT/i.test(ua))return false
    if(navigator.userAgentData?.mobile===true||/iPhone|iPod|Android.*Mobile|Windows Phone/i.test(ua))return true
    return navigator.userAgentData?.mobile!==false&&navigator.maxTouchPoints>0&&coarse.matches&&
      Math.min(screen.width,screen.height)<=540
  }
  function fitView(){
    const w=innerWidth,h=innerHeight
    if(w<=0||h<=0)return
    const type=screen.orientation?.type
    const sideways=type?type.startsWith('landscape'):typeof window.orientation==='number'?
      Math.abs(window.orientation)===90:horizontal.matches
    const wide=canRotate()&&isPhone()&&sideways&&w>h
    const width=wide?Math.min(w,h*2.2,1920):Math.min(w,h*.58,520)
    const height=wide?Math.min(h,width/1.5,1080):Math.min(h,width*2.35)
    const scale=Math.min(1,width/(wide?600:320),height/(wide?350:590))
    const switched=viewport.dataset.wide!==String(wide)
    viewport.dataset.wide=String(wide)
    viewport.style.width=width/scale+'px'
    viewport.style.height=height/scale+'px'
    viewport.style.setProperty('--scale',scale)
    if(switched)changed(wide)
  }
  addEventListener('resize',fitView)
  addEventListener('pageshow',fitView)
  addEventListener('orientationchange',fitView)
  screen.orientation?.addEventListener?.('change',fitView)
  horizontal.addEventListener?.('change',fitView)
  fitView()
  return fitView
}
