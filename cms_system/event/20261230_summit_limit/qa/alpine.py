"""Inspect the actual day, background and gust layers, at the real stage size.
python3 qa/alpine.py http://localhost:3215/event/20261230_summit_limit/ /tmp/scene
"""
from pathlib import Path
import json
import shutil
import sys

from playwright.sync_api import sync_playwright

base,out=sys.argv[1],Path(sys.argv[2])
out.mkdir(exist_ok=True,parents=True)
errors=[]
probe="""()=>{
 const pen=CanvasRenderingContext2D.prototype,draw=pen.drawImage,clear=pen.clearRect,fill=pen.fill
 const con=AudioNode.prototype.connect
 window.sky=[]
 window.backdrops=0
 AudioNode.prototype.connect=function(node){
   if(this instanceof AudioBufferSourceNode&&this.loop)window.bed=node
   if(this===window.bed)window.gain=node.gain
   return con.apply(this,arguments)
 }
 pen.clearRect=function(){
   if(this.canvas.id==='horizon')window.backdrops++
   if(this.canvas.id==='skylight')sky.push({t:performance.now(),rays:[],birds:[],clouds:[],camp:[],
     gain:window.gain?.value||0,flag:document.querySelector('.summit svg').style.transform})
   return clear.apply(this,arguments)
 }
 pen.drawImage=function(s,x,y,w,h){
   if(this.canvas.id==='skylight'&&sky.length){
     const m=this.getTransform(),sample=sky.at(-1)
     if(s.width===540)sample.rays.push([Math.atan2(m.b,m.a),this.globalAlpha])
     if(s.width===512)sample.clouds.push([x,y,w,h])
     if(s.width===192&&y>this.canvas.clientHeight*.79)sample.camp.push([x,y,w,h])
   }
   return draw.apply(this,arguments)
 }
 pen.fill=function(){
   if(this.canvas.id==='skylight'&&sky.length&&this.fillStyle==='#071f47'){
     const m=this.getTransform()
     sky.at(-1).birds.push([m.e,m.f,Math.atan2(m.b,m.a)])
   }
   return fill.apply(this,arguments)
 }
}"""
def snap(page,name):
    page.screenshot(path=out/(name+'.png'))

def centered(page,where):
    d=page.evaluate("""()=>{
      const r=k=>document.querySelector(k).getBoundingClientRect()
      const stage=r('#stage'),actor=r('#hero'),notice=r('.status'),word=r('#hint')
      const mid=r=>r.left+r.width/2
      return {delta:Math.abs(mid(notice)-mid(stage)),word:Math.abs(mid(word)-mid(stage)),
         clearance:notice.left-actor.right,
         top:notice.top-r('#board').bottom, bottom:r('footer').top-notice.bottom,
         fits:notice.width<=stage.width&&document.body.scrollWidth<=innerWidth+1&&
           document.querySelector('#hint').scrollWidth<=word.width+1}
    }""")
    assert d['delta']<.1 and d['word']<.1 and d['fits'],(where,d)
    assert d['clearance']>1 and min(d['top'],d['bottom'])>0,(where,d)
    return d

def still(page):
    page.wait_for_timeout(160)
    first=page.evaluate('[sky.length,backdrops]')
    page.wait_for_timeout(260)
    assert first==page.evaluate('[sky.length,backdrops]'),first

def open_page(w,h,lang,skin='sapphire',quiet=False):
    page=b.new_page(viewport=dict(width=w,height=h),has_touch=w<700,is_mobile=w<700,
                    reduced_motion='reduce' if quiet else 'no-preference')
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    page.add_init_script('('+probe+')()')
    page.set_default_timeout(30000)
    page.goto(base+'?lang='+lang+'&skin='+skin)
    page.wait_for_selector('#stage.equipped:not([inert])')
    page.evaluate('document.fonts.ready')
    return page

def motion():
    p=open_page(390,844,'zh')
    start=centered(p,'ready')
    snap(p,'calm')
    p.click('#action')
    p.wait_for_function('window.gain && sky.length>5')
    assert 0==p.evaluate('backdrops')
    snap(p,'takeoff')
    result=centered(p,'play')
    p.wait_for_function("sky.at(-1).gain>1.9 && sky.at(-1).flag")
    snap(p,'gust')
    p.wait_for_function("sky.at(-1).gain<1.02 && !sky.at(-1).flag")
    snap(p,'after')
    p.wait_for_function("sky.at(-1).birds.length>0 && sky.at(-1).t-sky[0].t>8200")
    snap(p,'return')
    records=p.evaluate('sky')
    (out/'motion.json').write_text(json.dumps(records))
    assert len(records)>65
    def span(a):return max(a)-min(a)
    def unique(key):return len({json.dumps(a[key]) for a in records})
    assert min(len(a['rays']) for a in records)==2
    swings=[span([a['rays'][i][0] for a in records]) for i in range(2)]
    assert min(swings)>.2 and unique('clouds')>60 and unique('camp')>55
    flock=[a['birds'] for a in records if a['birds']]
    assert len(flock)>23 and max(map(len,flock))==4 and len(flock)<len(records)
    assert span([v[0] for group in flock for v in group])>290
    assert any(g[0][2]>2 or g[0][2]<-2 for g in flock)
    print('390 day',len(records),'sky frames, fan angles', [round(a,2) for a in swings],
          'unique cloud and camp positions',unique('clouds'),unique('camp'),
          'bird frames',len(flock),'gust gain %.2f'%max(a['gain'] for a in records),'then calm PASS',flush=True)
    print('390 start',start,'choose',result,'PASS',flush=True)
    assert p.locator('#coins').inner_text()=='9,900'
    p.click('#help')
    still(p)
    p.click('#close')
    p.wait_for_timeout(320)
    p.evaluate("()=>{document.getElementById('stage').style.transform='translateY(-200%)'}")
    p.wait_for_selector('#stage.resting',state='attached')
    still(p)
    p.evaluate("()=>{document.getElementById('stage').style.transform=''}")
    p.wait_for_selector('#stage:not(.resting)')
    p.evaluate("()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}")
    still(p)
    p.evaluate("()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))}")
    p.emulate_media(reduced_motion='reduce')
    still(p)
    p.emulate_media(reduced_motion='no-preference')
    p.wait_for_selector('#stage:not(.resting)')
    p.click('#help')
    p.click('.snow-control')
    p.click('#close')
    still(p)
    p.reload()
    p.wait_for_selector('#stage.resting:not([inert])')
    still(p)
    p.click('#help')
    p.click('.snow-control')
    p.click('#close')
    p.wait_for_function('sky.length>8')
    print('Offscreen, hidden, dialog, reduced motion, weather control, reload and resume PASS',flush=True)
    p.close()

def responsive():
    for w,h,lang,skin in [(320,568,'th','amber'),(360,640,'en','amethyst'),
                          (430,932,'ja','sapphire'),(390,844,'ko','amethyst'),(1440,900,'zh','sapphire'),
                          (844,390,'zh','amber')]:
        page=open_page(w,h,lang,skin,quiet=w<800)
        a=centered(page,'start')
        snap(page,lang+str(w)+'-start')
        page.click('#action')
        d=centered(page,'choose')
        snap(page,lang+str(w)+'-choose')
        page.click('#secondary')
        scout=centered(page,'scout')
        snap(page,lang+str(w)+'-scout')
        if w==1440:
            page.wait_for_function('backdrops>10')
            snap(page,'desktop')
            assert page.evaluate("document.getElementById('horizon').width>800")
            page.set_viewport_size(dict(width=360,height=740))
            page.wait_for_function("document.getElementById('horizon').width===0")
            still_wide=page.evaluate('backdrops')
            page.wait_for_timeout(250)
            assert page.evaluate('backdrops')==still_wide
            centered(page,'resized')
        print(w,h,lang,skin,'max offset',max(x['delta'] for x in [a,d,scout]),
              'min actor clearance %.2f'%min(x['clearance'] for x in [a,d,scout]),'PASS',flush=True)
        page.close()

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    motion()
    responsive()
    assert not errors,errors
    b.close()
