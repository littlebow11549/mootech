"""Real mouse/touch gestures, visible feedback, hit areas and Web Audio. Exercise the whole ledge and a short swipe.
Run from the event directory with the same arguments as qa/play.py.
"""
import base64
import shutil
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

base, output = sys.argv[1], Path(sys.argv[2])
output.mkdir(parents=True, exist_ok=True)
errors = []
probe = """()=>{
  const play=AudioBufferSourceNode.prototype.start;
  window.hits=[];
  AudioBufferSourceNode.prototype.start=function(at,offset,duration){
    if(duration===.26)hits.push([offset,this.playbackRate.value,this.context.currentTime])
    return play.apply(this,arguments);
  }
  const connect=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(target){
    if(target instanceof AudioDestinationNode){
      const stream=this.context.createMediaStreamDestination(),chunks=[];
      connect.call(this,stream);
      const rec=new MediaRecorder(stream.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:192000});
      rec.ondataavailable=e=>chunks.push(e.data);
      window.record=()=>rec.start(250);
      window.saveRecording=()=>new Promise(resolve=>{
        rec.onstop=()=>{
          const fr=new FileReader();
          fr.onloadend=()=>resolve(fr.result.split(',')[1]);
          fr.readAsDataURL(new Blob(chunks,{type:'audio/webm'}));
        };
        rec.stop()
      })
    }
    return connect.apply(this,arguments)
  }
}"""


def coords(button):
    box = button.bounding_box()
    return round(box['x']+box['width']/2), round(box['y']+box['height']/2)


def hits():
    events = page.evaluate('hits')
    assert [e[0] for e in events] == [1.1, 3]*int(len(events)/2)
    return len(events)//2


def check_still():
    save = page.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1'))")
    assert save['coins']==9900 and not save['run']['steps'] and not save['logs']


def check_light(column=None, reduced=False):
    # Check the actual artwork separately from the button used for hit testing.
    cells = row.evaluate_all("""els=>els.map(el=>{
      const box=el.getBoundingClientRect(),face=el.querySelector('.ice-face')
      const rim=el.querySelector('.ice-rim')
      return {width:box.width,left:box.left,scale:face.getBoundingClientRect().width/box.width,
        glow:rim?+getComputedStyle(rim).opacity:0, gliding:el.classList.contains('gliding'),
        shadow:rim&&getComputedStyle(rim).filter, glints:face.getAnimations({subtree:true})
          .filter(a=>a.animationName==='ice-glint').length}
    })""")
    assert len(cells)==5
    for i,cell in enumerate(cells):
        assert abs(cell['width']-bounds[i]['width'])<.1 and abs(cell['left']-bounds[i]['x'])<.1,cell
        assert cell['gliding']==(i==column),cell
        if i==column:
            assert cell['glow']>.98 and 'drop-shadow' in cell['shadow'],cell
            if reduced:
                assert cell['glints']==0 and abs(cell['scale']-1)<.001,cell
            else:
                assert 1.07<cell['scale']<1.11,cell
        else:
            assert cell['glow']<.01 and abs(cell['scale']-1)<.001,cell


def finger(action, x=0, y=0):
    points = [] if action in ('End','Cancel') else [dict(x=x,y=y,id=1)]
    client.send('Input.dispatchTouchEvent',dict(type='touch'+action,touchPoints=points))


with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(1440,900),(390,844),(360,640)]:
        page=b.new_page(viewport={'width':w,'height':h},is_mobile=w<800,has_touch=w<800)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(22000)
        page.add_init_script('('+probe+')()')
        page.goto(base+'?lang=zh')
        # Hold weather clear for this isolated route. incidents.py covers random displacement.
        page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
        page.wait_for_selector('#stage.equipped')
        page.wait_for_function('performance.getEntriesByType("resource").filter(e=>e.name.includes(".mp3")).length===3')
        row = page.locator('.current .ice')
        if w>800:
            page.mouse.move(*coords(row.first))
            assert hits()==0
        page.click('#action')
        page.wait_for_timeout(2400)
        bounds = [button.bounding_box() for button in row.all()]
        targets = [coords(button) for button in row.all()]
        check_light()
        page.evaluate("record()")
        page.wait_for_timeout(200)
        if w>800:
            for i,(x,y) in enumerate(targets):
                page.mouse.move(x,y)
                page.wait_for_timeout(140)
                page.mouse.move(x+2,y+3,steps=2)
                page.wait_for_timeout(130)
                assert hits()==i+1, page.evaluate('hits')
                check_light(i)
            page.mouse.move(*coords(page.locator('.ledge').nth(1).locator('.ice').first))
            page.wait_for_timeout(210)
            check_light()
            assert hits()==5
            page.mouse.move(*targets[-1])
            page.wait_for_timeout(220)
            check_light(4)
            assert hits()==6
            rates=page.evaluate("hits.filter(e=>e[0]===1.1).map(e=>e[1])")
            print(w,'pointer glide + same tile / disabled / re-entry',rates,flush=True)
            assert rates[:5]==sorted(set(rates))
        else:
            client=page.context.new_cdp_session(page)
            x,y=targets[0]
            finger('Start',x,y)
            for goal in targets[1:]:
                for n in range(1,5):
                    finger('Move',x+(goal[0]-x)*n/4,goal[1])
                    page.wait_for_timeout(41)
                x,y=goal
            finger('End')
            page.wait_for_timeout(260)
            assert hits()>=4,page.evaluate('hits')
            check_still()
            check_light()
            print(w,'finger sweep',hits(),'audible cells, no tap or charge',flush=True)
            finger('Start',*targets[0])
            finger('Move',targets[0][0]+12,targets[0][1])
            finger('End')
            page.wait_for_timeout(210)
            check_light()
            check_still()
        page.wait_for_timeout(290)
        (output/f'ice-glide-{w}.webm').write_bytes(base64.b64decode(page.evaluate('saveRecording()')))
        check_still()
        page.click('#btnSound')
        before=hits()
        for x,y in targets[:3]:
            page.mouse.move(x,y)
            page.wait_for_timeout(120)
        page.wait_for_timeout(190)
        assert hits()==before
        check_light(2)
        page.mouse.move(0,0)
        page.wait_for_timeout(210)
        check_light()
        if w<800:
            for i in (0,2,4):
                x,y=targets[i]
                if not i:
                    finger('Start',x-14,y)
                finger('Move',x,y)
                page.wait_for_timeout(230)
                check_light(i)
                if i==2:
                    page.screenshot(path=output/f'ice-lit-{w}.png')
            finger('Cancel')
        else:
            page.mouse.move(*targets[2])
            page.wait_for_timeout(210)
            check_light(2)
            page.screenshot(path=output/f'ice-lit-{w}.png')
            page.evaluate("window.dispatchEvent(new Event('blur'))")
        page.wait_for_timeout(210)
        check_light()
        check_still()
        page.emulate_media(reduced_motion='reduce')
        page.mouse.move(*targets[3])
        page.wait_for_timeout(90)
        check_light(3,reduced=True)
        page.mouse.move(0,0)
        check_light()
        page.emulate_media(reduced_motion='no-preference')
        assert hits()==before
        print(w,'rim, 1.085 scale, stable hitbox, leave, mute, cancel/blur and reduced motion PASS',flush=True)
        page.click('#btnSound')
        page.click('#secondary')
        page.wait_for_timeout(390)
        page.mouse.move(*coords(page.locator('.current .trap')))
        page.wait_for_timeout(210)
        check_light()
        assert hits()==before
        check_still()
        safe=page.locator('.current .ice:enabled').first
        if w<800:
            safe.tap()
        else:
            safe.click()
        page.wait_for_selector('#action.collect:enabled')
        page.click('#action')
        page.wait_for_selector('dialog[open] .cash')
        assert page.locator('.big').inner_text().strip()=='120'
        print(w,'mute / revealed trap silent / normal selection to 120 PASS',flush=True)
        page.close()
    b.close()
assert not errors,errors
