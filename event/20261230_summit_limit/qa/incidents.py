"""Exercise physical input, both weather animations, sound cues and game state.

python3 qa/incidents.py http://localhost:3000/event/20261230_summit_limit/ /tmp/incidents
Only this test page supplies the weather draw. The actual saved wall is used.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
import shutil
import sys

url,out=sys.argv[1],Path(sys.argv[2])
out.mkdir(exist_ok=True,parents=True)
errors=[]
probe="""()=>{
  const random=Math.random,play=AudioBufferSourceNode.prototype.start,clear=CanvasRenderingContext2D.prototype.clearRect
  window.sceneFrames=[]
  window.sounds=[]
  window.roll=.97
  window.rolls=0
  Math.random=()=>{
    if(new Error().stack.includes('Climb.jump')){
      rolls++
      return roll
    }
    return random()
  }
  CanvasRenderingContext2D.prototype.clearRect=function(...args){
    if(this.canvas.id==='incident')sceneFrames.push(performance.now())
    return clear.apply(this,args)
  }
  AudioBufferSourceNode.prototype.start=function(when,offset,duration){
    if(Math.round(this.buffer.duration)===15){
      const data=this.buffer.getChannelData(0), hz=this.buffer.sampleRate
      let peak=0
      for(let i=Math.round(hz*offset);i<Math.round(hz*(offset+duration));i++)peak=Math.max(peak,Math.abs(data[i]))
      sounds.push({offset,duration,peak,at:performance.now(),rate:this.playbackRate.value})
    }
    return play.apply(this,arguments)
  }
  window.faceSample=tile=>{
    const a=tile.getBoundingClientRect(),b=tile.querySelector('.ice-face').getBoundingClientRect()
    return {dy:(b.top+b.height/2-a.top-a.height/2)/a.height,scale:b.height/a.height,
      x:a.x,y:a.y,w:a.width,h:a.height,t:performance.now()}
  }
  document.addEventListener('click',e=>{
    const tile=e.target.closest('.ice:enabled')
    if(!tile)return
    window.samples=[]
    const start=performance.now()
    const sample=()=>{
      if(!tile.isConnected)return
      samples.push(faceSample(tile))
      if(performance.now()-start<585)requestAnimationFrame(sample)
    }
    sample()
  },true)
}"""
def state():
    return p.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1'))")
def ready():
    p.wait_for_selector('.current .ice:enabled')
def shot(n):
    p.screenshot(path=out/(n+'.png'))
def plan(roll,fail=False):
    ready()
    run=state()['run']
    row=len(run['steps'])
    col=next(x for x in [2,1,3,4,0] if (x in run['hazards'][row])==fail)
    p.evaluate("r=>{window.roll=r;window.sceneFrames=[]}",roll)
    return p.locator('.current .ice').nth(col)
def check_motion(tag):
    a=p.evaluate('samples')
    (out/(tag+'.json')).write_text(json.dumps(a))
    assert len(a)>4,len(a)
    for key in ('x','y','h','w'):
        assert max(abs(sample[key]-a[0][key]) for sample in a)<.15,(key,a)
    low=max(range(len(a)),key=lambda i:a[i]['dy'])
    high=min(range(low,len(a)),key=lambda i:a[i]['dy'])
    assert a[low]['dy']>.094 and a[low]['scale']<.91,(a[low],a[high])
    assert a[high]['dy']<-.061 and a[high]['scale']>1.05,a[high]
    assert abs(a[-1]['dy'])<.001 and abs(a[-1]['scale']-1)<.001,a[-1]
    print(tag,'press %.1f px, rebound %.1f px, rest %.1f px, fixed hitbox PASS'%tuple(x['dy']*x['h'] for x in [a[low],a[high],a[-1]]),flush=True)
def scene(name):
    p.locator('#stage[data-incident="'+name+'"] #incident:visible').wait_for()
    assert p.locator('#notice').inner_text()==('雪崩' if name=='avalanche' else '暴風雪')
    assert p.evaluate("""()=>{
      const box=id=>document.querySelector(id).getBoundingClientRect()
      const fx=box('#incident'),msg=box('#notice'),foot=box('footer')
      return fx.bottom<=foot.y+1 && fx.y>box('#btnSound').bottom-4 &&
        msg.y>box('#board').bottom && msg.bottom<foot.y &&
        msg.left>=0 && msg.right<=innerWidth &&
        !document.querySelector('.ice:enabled') && document.querySelector('#action').disabled &&
        getComputedStyle(document.querySelector('#incident')).pointerEvents==='none'
    }""")
    p.wait_for_function('sceneFrames.length>=6')
    p.wait_for_timeout(235)
    def pixels():
        return p.evaluate("""()=>{
          const c=document.querySelector('#incident')
          const b=c.getContext('2d').getImageData(0,0,c.width,c.height).data
          let sum=0,body=0
          for(let i=3;i<b.length;i+=100){sum+=b[i-1];if(b[i]>80)body++}
          return [body,sum,c.width*c.height]
        }""")
    a=pixels()
    shot(name+'-1-'+str(p.viewport_size['width']))
    p.wait_for_timeout(210)
    b=pixels()
    shot(name+'-2-'+str(p.viewport_size['width']))
    assert min(a[0],b[0])>180 and abs(b[1]-a[1])>1000,(a,b)
    assert a[2]<452000
    if name=='avalanche':
        p.evaluate("""()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true})
            document.dispatchEvent(new Event('visibilitychange'))}""")
        count=p.evaluate('sceneFrames.length')
        p.wait_for_timeout(240)
        assert p.evaluate('sceneFrames.length')==count
        p.evaluate("""()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))}""")
        p.set_viewport_size(dict(width=360,height=740))
    p.wait_for_selector('#notice',state='hidden')
    assert p.locator('#incident').is_hidden()
    assert not p.locator('[data-incident]').count()
    frames=p.evaluate("sceneFrames")
    assert len(frames)>15,len(frames)
    print(name,len(frames),'frames, changing pixels, hero, controls and cleanup PASS',flush=True)

def open_page(w=390,h=844,touch=True,lang='zh',skin='sapphire',reduced=False):
    page=browser.new_page(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch,
        reduced_motion='reduce' if reduced else 'no-preference')
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
    page.set_default_timeout(16000)
    page.add_init_script('('+probe+')()')
    page.goto(url+'?lang='+lang+'&skin='+skin)
    page.wait_for_selector('#stage.equipped')
    page.wait_for_function('performance.getEntriesByType("resource").filter(e=>e.name.includes(".mp3")).length===3')
    return page

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=open_page()
    p.tap('#action')
    p.wait_for_timeout(550)
    plan(.96).tap()
    ready()
    check_motion('touch')
    assert not p.evaluate('sceneFrames.length') and state()['run']['events']==[None]
    plan(.02).tap()
    scene('avalanche')
    ready()
    assert state()['run']['events']==[None,'avalanche']
    assert len(p.workers)==1
    p.set_viewport_size(dict(width=390,height=844))
    plan(.21).tap()
    scene('blizzard')
    ready()
    assert state()['run']['events']==[None,'avalanche','blizzard']
    plan(.07,True).tap()
    p.wait_for_selector('dialog[open] .fall')
    assert p.evaluate('rolls')==4
    log=state()['logs'][0]
    assert log['steps']==3 and log['events']==[None,'avalanche','blizzard','avalanche'] and log['paid']==0
    sounds=p.evaluate('sounds')
    (out/'sound-cues.json').write_text(json.dumps(sounds,indent=2))
    for cue,n in [(7.1,4),(10.7,2),(12.7,1),(7.6,3),(5.52,1),(8.6,0)]:
        hits=[s for s in sounds if s['offset']==cue]
        assert len(hits)==n,(cue,hits)
        assert all(.18<s['peak']<1 for s in hits),hits
    assert p.evaluate('sounds.filter(a=>a.offset===7.6).every((s,i)=>Math.abs(1+.039*i-s.rate)<.001)')
    assert sounds[-1]['offset']==5.52
    p.tap('#close')
    p.reload()
    p.tap('#history')
    assert p.locator('.trail span').all_inner_texts()==['2 · 雪崩','3 · 暴風雪','4 · 雪崩']
    p.wait_for_timeout(300)
    shot('history')
    print('Real decoded sounds, one draw per step, fail, reload & weather trail PASS',flush=True)
    p.close()

    p=open_page(1440,900,False)
    p.click('#action')
    tile=plan(.93)
    tile.hover()
    p.mouse.down()
    p.wait_for_timeout(155)
    assert tile.evaluate('b=>faceSample(b).dy')>.14
    shot('held')
    p.mouse.up()
    ready()
    check_motion('held-release')
    p.click('#btnSound')
    tile=plan(.02)
    tile.focus()
    p.keyboard.press('Enter')
    ready()
    check_motion('key-press')
    assert p.evaluate('!sounds.some(s=>s.offset===10.7) && rolls===2')
    assert state()['run']['events']==[None,'avalanche']
    print('Held click, keyboard, muted event and restored hit area PASS',flush=True)
    p.close()

    p=open_page(320,568)
    p.evaluate('window.Worker=undefined')
    p.tap('#action')
    plan(.02).tap()
    scene('avalanche')
    ready()
    assert not p.workers
    assert state()['run']['events']==['avalanche']
    p.close()
    print('Main thread 2D renderer fallback PASS',flush=True)

    p=open_page(360,640)
    p.tap('#help')
    p.tap('.snow-control')
    p.tap('#close')
    p.tap('#action')
    plan(.11).tap()
    p.wait_for_selector('#notice')
    assert p.locator('#incident').is_hidden()
    ready()
    assert not p.evaluate('sceneFrames.length') and state()['run']['events']==['blizzard']
    p.reload()
    ready()
    assert state()['run']['events']==['blizzard']
    p.tap('#action')
    p.wait_for_selector('.cash')
    assert state()['coins']==10020
    p.close()
    print('Paused snowfall, static alert, resume after reload, payout PASS',flush=True)
    for lang,w,h,skin in [('zh',390,844,'sapphire'),('en',320,568,'amethyst'),('th',360,640,'amber'),('ja',430,932,'amethyst'),('ko',1440,900,'sapphire')]:
        p=open_page(w,h,True,lang,skin,True)
        p.tap('#help')
        p.tap('.forecast summary')
        assert p.locator('.forecast tbody tr').count()==7
        for i in range(7):
            assert p.locator('.forecast tbody tr').nth(i).locator('td').all_inner_texts()==[f'{8+i*2}%',f'{12+i*2}%']
        p.locator('.forecast tr').last.scroll_into_view_if_needed()
        assert p.evaluate("""()=>{const a=document.querySelector('.scroll'),b=document.querySelector('#close')
          return a.scrollWidth<=a.clientWidth+1 && a.getBoundingClientRect().top>=b.getBoundingClientRect().bottom}""")
        shot('odds-'+lang)
        p.tap('#close')
        p.tap('#action')
        plan(.01).tap()
        p.wait_for_selector('#notice')
        assert p.locator('#incident').is_hidden() and not p.evaluate('sceneFrames.length')
        assert p.locator('#notice').evaluate("el=>el.clientWidth>=el.scrollWidth && el.innerText.length>0")
        assert p.locator('.pressed').evaluate('el=>faceSample(el).dy===0')
        shot('static-'+lang)
        ready()
        assert state()['run']['events']==['avalanche']
        p.close()
        print(lang,w,skin,'localized odds, static alert, no motion, controls PASS',flush=True)
    browser.close()
assert not errors,errors
