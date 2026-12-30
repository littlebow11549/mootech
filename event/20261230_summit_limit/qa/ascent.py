"""Measure the actual climbing sequence after a tap, including a full traverse.
Run with the same base URL and output-directory arguments as play.py.
"""
import json
import shutil
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

base, out = sys.argv[1], Path(sys.argv[2])
out.mkdir(exist_ok=True, parents=True)
errors = []
probe = """()=>{
    const stage=document.querySelector('#stage'), actor=document.querySelector('#hero');
    window.framesSeen=[];
    const observer = new MutationObserver(()=>{
      if(actor.dataset.frame===undefined)return;
      const n=Number(actor.dataset.frame),r=actor.getBoundingClientRect(),box=stage.getBoundingClientRect();
      if(n===framesSeen.at(-1)?.n)return;
      framesSeen.push({n,at:performance.now(),x:r.x-box.x+r.width/2,y:r.bottom-box.y,
        clearance:r.top-document.querySelector('#wallet').getBoundingClientRect().bottom,
        left:r.x-box.x+.05*r.width,right:box.right-r.right+.05*r.width,
        summit:stage.classList.contains('crest'),active:!!document.querySelector('.current button:enabled'),
        chips:stage.querySelectorAll('.ice-hit').length})
    });
    observer.observe(actor,{attributes:true,attributeFilter:['data-frame']})
}"""


def trial(resolution, steps, goal, fault=None):
    w,h = resolution
    save = dict(coins=9900, stake=100, level=0, logs=[], run=dict(steps=steps,scout=None,
                hazards=[[(n+1)%5] for n in steps+[goal]+[2]*(6-len(steps))]))
    ctx = browser.new_context(viewport=dict(width=w,height=h),has_touch=True,
                              is_mobile=w<800,reduced_motion='reduce' if fault=='reduced' else 'no-preference')
    if fault == 'missing':
        ctx.route('**/*IMG016*',lambda r:r.abort())
    page = ctx.new_page()
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(15000)
    page.add_init_script("localStorage.setItem('summit-limit:v1',JSON.stringify("+json.dumps(save)+"))")
    page.goto(base+'?lang=zh')
    # Hold weather clear for this isolated route. incidents.py covers random displacement.
    page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    page.wait_for_selector('.current .ice:enabled')
    if fault != 'missing':
        page.wait_for_selector('#stage.equipped')
    page.evaluate(probe)
    start = page.locator('#hero').bounding_box()
    start['x'] -= page.locator('#stage').bounding_box()['x']
    page.locator('.current .ice').nth(goal).tap()
    if fault=='resize':
        page.wait_for_selector('.ascending')
        page.set_viewport_size(dict(width=360,height=740))
    if fault=='background':
        page.wait_for_selector('.ascending')
        page.evaluate("""()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});
                               document.dispatchEvent(new Event('visibilitychange'))}""")
        count = page.evaluate('framesSeen.length')
        page.wait_for_timeout(260)
        assert count == page.evaluate('framesSeen.length')
        page.evaluate("""()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))}""")
    if len(steps)==6:
        page.wait_for_selector('#hero.celebrate')
        page.screenshot(path=out/f'summit{w}.png')
        page.wait_for_selector('dialog[open] .win')
        assert page.locator('.big').inner_text().strip()=='500'
    else:
        page.wait_for_selector('#action.collect:enabled')
        assert page.locator('#hero').evaluate("""el=>{
          const a=el.getBoundingClientRect(),t=[...document.querySelectorAll('.visited')].at(-1).getBoundingClientRect()
          return Math.abs(a.x+a.width/2-t.x-t.width/2)<1&&Math.abs(a.bottom-t.y-.85*t.height)<1
        }""")
    log = page.evaluate('window.framesSeen')
    (out/f'{w}-{goal}-{fault}.json').write_text(json.dumps(log,indent=2))
    if fault in ('reduced','missing'):
        assert not log
    else:
        path = [it for it in log if not it['summit']]
        cells = [it['n'] for it in path]
        if not steps:
            assert cells[:6]==list(range(24,30))
            cells=cells[6:]
        assert 0<len(cells)<=72 and cells==list(range(24))*(len(cells)//24),cells
        assert not any(it['active'] for it in log)
        assert min(min(it['left'],it['right']) for it in log)>-1
        assert min(it['clearance'] for it in log)>1
        assert all(it['chips'] for it in log if it['n'] in (8,15))
        if fault!='resize':
            assert path[0]['y']-path[-1]['y']>18
            assert abs(start['x']+start['width']/2-path[0]['x'])<5
            assert all(v['y']-u['y']<1 for u,v in zip(path,path[1:]))
        if len(steps)==6:
            summit = [it for it in log if it['summit']]
            assert [it['n'] for it in summit[-6:]]==list(range(29,23,-1))
            assert summit[-1]['y']<path[-1]['y']-15
    print(f'{w}x{h} {len(steps)+1}-{goal+1} {fault or "full"} {len(log)} poses',
          'rise %.1f px, control gap %.1f px'%(log[0]['y']-log[-1]['y'], min(it['clearance'] for it in log)) if log else '',
          'PASS',flush=True)
    ctx.close()


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    trial((390,844),[],1)
    trial((360,640),[0],4,'background')
    trial((390,844),[4],0,'resize')
    trial((320,568),[2,1,0,4,1,3],0)
    trial((1440,900),[0,1,2,3,4,3],4)
    trial((360,740),[2],2,'missing')
    trial((390,844),[],3,'reduced')
    browser.close()
assert not errors,errors
