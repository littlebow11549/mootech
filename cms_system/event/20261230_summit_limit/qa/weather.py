"""Inspect snow actually drawn, angle of movement and wind gain on all ledges.
Play locally via python3 qa/weather.py http://127.0.0.1:3215/event/20261230_summit_limit/ /tmp/snow
"""
import json
import shutil
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

base,out=sys.argv[1],Path(sys.argv[2])
out.mkdir(exist_ok=True,parents=True)
errors=[]
probe="""()=>{
    const hook=CanvasRenderingContext2D.prototype;
    const clear=hook.clearRect,draw=hook.drawImage;
    window.paints=0;
    window.layers={};
    hook.clearRect=function(...args){
      const id=this.canvas.id;
      if(id==='snow'||id==='flurry'){
        if(id==='snow')paints++;
        layers[id]={count:0,longest:0}
      }
      return clear.apply(this,args)
    };
    hook.drawImage=function(sheet,x,y,w,h){
      const layer=layers[this.canvas.id];
      if(layer && sheet.width===48){
        if(!layer.count){
          const m=this.getTransform();
          layer.angle=Math.atan2(m.b,m.a)*180/Math.PI
        }
        layer.count++;
        layer.longest=Math.max(w,layer.longest)
      }
      return draw.apply(this,arguments)
    };
    const start=AudioBufferSourceNode.prototype.start;
    const connect=AudioNode.prototype.connect;
    window.beds=0;
    AudioNode.prototype.connect=function(target){
      if(this instanceof AudioBufferSourceNode&&this.loop){
         window.windGain=target.gain
      }
      return connect.apply(this,arguments)
    }
    AudioBufferSourceNode.prototype.start=function(){
      if(this.loop)beds++;
      return start.apply(this,arguments)
    }
}"""
measure="""()=>({
    step:Number(document.querySelector('#snow').dataset.ledge),
    ...layers,paint:paints,wind:window.windGain?.value,beds,
    flag:document.querySelector('.summit').getAnimations()[0]?.playbackRate,
    hud:document.querySelector('#gauge b').textContent,
    money:document.querySelector('#coins').textContent,
    light:getComputedStyle(document.querySelector('#scenery'),'::after').opacity,
    block:document.querySelectorAll('.ice:enabled').length
})"""


def open_game(width,height,language='zh',steps=0,reduce=False):
    p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=width<800,
                       reduced_motion='reduce' if reduce else 'no-preference')
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(26000)
    p.add_init_script('('+probe+')()')
    if steps:
        save=dict(coins=9900,stake=100,logs=[],level=0,
                  run=dict(steps=[2]*steps,scout=None,hazards=[[0]]*7))
        p.add_init_script("localStorage.setItem('summit-limit:v1',JSON.stringify("+json.dumps(save)+"))")
    p.goto(base+'?lang='+language)
    # Hold weather clear for this isolated route. incidents.py covers random displacement.
    p.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    p.wait_for_selector('#stage.equipped')
    p.wait_for_selector('#snow[data-ledge]')
    return p


def next_step(p,fail=False):
    save=p.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1'))")
    row=len(save['run']['steps'])
    column=next(i for i in [2,3,1,0,4] if (i in save['run']['hazards'][row])==fail)
    p.locator('.current .ice').nth(column).tap()


def remaining(p,check):
    p.wait_for_timeout(100)
    before=p.evaluate('paints')
    p.wait_for_timeout(240)
    assert (p.evaluate('paints')>before)==check,(before,p.evaluate('paints'),check)


def ascent():
    p=open_game(390,844)
    p.wait_for_function('performance.getEntriesByType("resource").filter(e=>e.name.includes(".mp3")).length===3')
    p.tap('#action')
    p.wait_for_function('window.windGain?.value>.2')
    readings=[]
    for i in range(8):
        if i:
            next_step(p)
            p.wait_for_selector('#snow[data-ledge="'+str(i)+'"]')
            if i<7:
                p.wait_for_selector('#action.collect:enabled')
                if i in (3,6):
                    p.wait_for_function('windGain.value<.14')
            else:
                p.wait_for_selector('#stage.crest')
        # Account for ducking while the guide speaks. Observe the clean return.
        if i<7:
            p.wait_for_function('i=>Math.abs(windGain.value-(.23+.38*i/7))<.006',arg=i)
            p.wait_for_timeout(530)
        else:
            p.wait_for_function('windGain.value>.6')
        if not i:
            # Compare unperturbed base wind with the summit. alpine.py
            # measures the increased angle and gain during the wind front.
            p.wait_for_function("layers.snow.angle>70")
        a=p.evaluate(measure)
        assert a['step']==i and a['hud'].startswith(str(i)+' /') and a['beds']==1,a
        if i<7:assert a['block']==5,a
        if i:
            prev=readings[-1]
            assert a['snow']['count']>prev['snow']['count'] and a['wind']>prev['wind'],(prev,a)
            assert a['flag']>prev['flag'] and float(a['light'])>float(prev['light']),(prev,a)
        readings.append(a)
        print('ledge',i,'distant',a['snow']['count'],'near',a['flurry']['count'],
              'angle %.1f° / longest %.1f / wind %.3f / flag %.2fx'%(
                  a['snow']['angle'],a['snow']['longest'],a['wind'],a['flag']),flush=True)
        if i==7:p.wait_for_selector('#hero.celebrate')
        p.screenshot(path=out/f'snow-{i}.png')
    assert readings[0]['snow']['angle']>70 and readings[-1]['snow']['angle']<25
    assert readings[-1]['flurry']['count']>readings[0]['flurry']['count']*4
    (out/'levels.json').write_text(json.dumps(readings,indent=2))
    p.wait_for_selector('dialog[open] .win')
    assert p.locator('.big').inner_text().strip()=='500'
    p.tap('#confirm')
    p.wait_for_selector('#snow[data-ledge="0"]')
    p.wait_for_timeout(990)
    assert p.evaluate('layers.snow.count')<=readings[0]['snow']['count']+2
    assert p.evaluate('beds')==1
    p.close()
    print('7 ledges + summit with one glacier loop, wind duck/recovery & reset PASS',flush=True)


def stationary():
    p=open_game(360,640,steps=4)
    p.wait_for_timeout(290)
    a=p.evaluate(measure)
    assert a['step']==4 and a['hud']=='4 / 7',a
    remaining(p,True)
    p.evaluate("""()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});
                       document.dispatchEvent(new Event('visibilitychange'))}""")
    remaining(p,False)
    p.evaluate("""()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))}""")
    remaining(p,True)
    p.tap('#help')
    p.locator('.snow-control').focus()
    p.keyboard.press('Enter')
    assert p.locator('.snow-control').inner_text()=='播放風雪動畫'
    p.tap('#close')
    remaining(p,False)
    p.reload()
    p.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    p.wait_for_selector('#snow[data-ledge="4"]')
    remaining(p,False)
    p.tap('#help')
    p.tap('.snow-control')
    p.tap('#close')
    remaining(p,True)
    p.emulate_media(reduced_motion='reduce')
    remaining(p,False)
    next_step(p)
    p.wait_for_selector('#action.collect:enabled')
    assert p.evaluate(measure)['step']==5
    remaining(p,False)
    p.emulate_media(reduced_motion='no-preference')
    remaining(p,True)
    p.tap('#action')
    p.wait_for_selector('dialog[open] .cash')
    assert p.evaluate(measure)['step']==5
    p.tap('#close')
    p.wait_for_selector('#snow[data-ledge="0"]')
    p.close()
    print('360 reload mid-climb, hide, keyboard snow pause, persistent setting, reduced motion, collect & reset PASS',flush=True)


def other_sizes():
    for w,h,lang,n in [(320,568,'ja',1),(1440,900,'en',6)]:
        p=open_game(w,h,lang,n)
        p.wait_for_timeout(550)
        data=p.evaluate(measure)
        assert data['step']==n and data['snow']['count']>40 and data['block']==5
        assert p.locator('#snow').bounding_box()['width']==w
        assert p.locator('#flurry').bounding_box()['width']<=506
        p.screenshot(path=out/f'width-{w}.png')
        next_step(p,True)
        p.wait_for_selector('dialog[open] .fall')
        assert p.evaluate(measure)['step']==n
        p.tap('#confirm')
        p.wait_for_selector('#snow[data-ledge="0"]')
        p.close()
        print(w,lang,'full-width + failed step stays at last safe altitude, retry PASS',flush=True)


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    ascent()
    stationary()
    other_sizes()
    browser.close()
assert not errors,errors
