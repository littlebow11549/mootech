export const reduced = matchMedia('(prefers-reduced-motion: reduce)')

export function burst(tile, broken=false){
  if(reduced.matches) return
  const r=relativeRect(tile)
  for(let i=0;i<16;i++){
    const a=i*2*Math.PI/16, el=document.createElement('i'), dist=32+Math.random()*48
    el.style.cssText='position:absolute;pointer-events:none;z-index:4;top:'+(r.y+r.height/2)+'px;left:'+(r.x+r.width/2)+'px;background:'+(i%2?'white':broken?'#86eaff':'#ffe039')+';width:7px;height:12px;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)'
    document.querySelector('#stage').append(el)
    el.animate([{transform:'scale(1.4)'},{transform:'translate('+Math.cos(a)*dist+'px,'+(Math.sin(a)*dist+20)+'px) rotate(160deg) scale(.2)',opacity:0}],{duration:470,easing:'ease-out'}).onfinish=()=>el.remove()
  }
}

const hero=document.querySelector('#hero')
const stage=document.querySelector('#stage')
export function relativeRect(tile){
  const target=tile.getBoundingClientRect(), frame=stage.getBoundingClientRect()
  return {x:target.x-frame.x,y:target.y-frame.y,width:target.width,height:target.height}
}
export function position(tile,edge=false) {
  hero.classList.toggle('landed',!!tile)
  if(!tile){
    hero.style.cssText=''
    hero.classList.remove('celebrate')
    stage.classList.remove('crest')
    return
  }
  const box=relativeRect(tile)
  hero.style.left=box.x+box.width/2+'px'
  hero.style.top=box.y+box.height*(edge ? .19 : .85)+'px'
}
