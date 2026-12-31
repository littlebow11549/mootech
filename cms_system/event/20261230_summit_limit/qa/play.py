"""Run with python qa/play.py http://localhost:3000/event/20261230_summit_limit/ <output dir>."""
from pathlib import Path
import shutil, sys, json
from playwright.sync_api import sync_playwright

url, output = sys.argv[1], Path(sys.argv[2])
output.mkdir(parents=True, exist_ok=True)
errors = []
def watch(page):
    page.set_default_timeout(15000)
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
def shot(name):
    page.screenshot(path=output/(name+'.png'))
def state():
    return page.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1'))")
def check_toolbar():
    page.wait_for_selector('#stage:not([inert])')
    controls=page.locator('.ev-topbar button')
    assert controls.evaluate_all('items=>items.map(b=>b.id)')==['history','help','btnSound']
    assert controls.evaluate_all("""items=>{
      const frames=items.map(b=>getComputedStyle(b,'::before'))
      return frames[0].backgroundImage!=='none' && items.every((b,i)=>{
        const icon=b.querySelector('svg')
        return b.offsetWidth===36 && b.offsetHeight===36 && b.offsetTop===items[0].offsetTop &&
          (!i || b.offsetLeft-items[i-1].offsetLeft===44) &&
          icon && icon.getBoundingClientRect().width>0 && b.getAttribute('aria-label') &&
          frames[i].backgroundImage===frames[0].backgroundImage && frames[i].filter===frames[0].filter
      })
    }""")
    muted=page.locator('#btnSound').get_attribute('aria-pressed')=='false'
    assert page.locator('#btnSound .sound-on').is_visible()!=muted
    assert page.locator('#btnSound .sound-off').is_visible()==muted

def check_stage():
    assert page.locator('.ice').count()==35
    check_toolbar()
    assert page.evaluate("""[...document.querySelectorAll('.ice, .tag, #action, #secondary, .status, #wallet, #btnSound')].every(e=>{
      const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.top>=0
    })""")
def next_tile(lose=False):
    run=state()['run']
    row=len(run['steps'])
    col=next(i for i in range(5) if (i in run['hazards'][row])==lose)
    return page.locator('.current .ice').nth(col)
def ready():
    page.wait_for_selector('.current .ice:enabled')
def result(kind):
    page.wait_for_selector('dialog[open] .big')
    page.wait_for_timeout(320)
    assert state()['logs'][0]['kind']==kind
    shot(kind)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium'))
    context=browser.new_context(has_touch=True,is_mobile=True,viewport=dict(width=390,height=844),record_video_dir=output/'video',record_video_size={'width':390,'height':844})
    page=context.new_page()
    watch(page)
    page.goto(url+'?lang=zh')
    # Hold weather clear for this isolated route. incidents.py covers random displacement.
    page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    check_stage()
    tap=page.tap
    page.evaluate('document.fonts.ready')
    assert page.evaluate("""document.fonts.check('500 23px "Summit Round"', '開始攀登')""")
    shot('ready')
    tap('#plus')
    tap('#minus')
    tap('#action')
    assert state()['coins']==9900
    tap('#secondary')
    assert page.locator('.current .trap:disabled').count()==1
    assert page.locator('#chance').inner_text()=='100%'
    shot('scout')
    tap('#action')
    ready()
    shot('step')
    page.reload()
    page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    ready()
    assert state()['coins']==9900
    tap('#action')
    result('cash')
    assert state()['coins']==10020
    tap('#confirm')
    next_tile(True).tap()
    result('fall')
    assert state()['coins']==9920
    tap('#confirm')
    for i in range(7):
        ready()
        next_tile().tap()
        if i==3:
            ready()
            shot('half')
    result('win')
    assert state()['coins']==10320
    tap('#close')
    tap('#history')
    assert page.locator('.log').count()==3
    tap('#close')
    tap('#secondary')
    page.select_option('#goal','1')
    tap('#confirm')
    page.wait_for_function("document.querySelector('#action').style.getPropertyValue('--progress')==='5%'")
    tap('#secondary')
    page.wait_for_selector('dialog[open] .auto-summary')
    assert len(state()['logs'])==4
    tap('#close')
    tap('#btnSound')
    assert page.locator('#btnSound').get_attribute('aria-pressed')=='false'
    check_toolbar()
    tap('#help')
    shot('rules')
    tap('#close')
    assert page.locator('#btnShare,#link,#native').count()==0
    context.close()
    print('touch PASS',flush=True)
    page=browser.new_page(reduced_motion='reduce')
    watch(page)
    for lang in ['zh','en','ko','th','ja']:
        for w,h,skin in [(360,640,'sapphire'),(430,932,'amber'),(1440,900,'amethyst')]:
            page.set_viewport_size(dict(width=w,height=h))
            page.goto(url+'?lang='+lang+'&skin='+skin)
            # Hold weather clear for this isolated route. incidents.py covers random displacement.
            page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
            check_stage()
            page.click('#mode')
            page.locator('.option').last.click()
            page.wait_for_selector('dialog',state='hidden')
            shot(lang+str(w))
            check_stage()
            page.focus('#action')
            page.keyboard.press('Enter')
            ready()
            page.evaluate("()=>{let el=document.querySelector('.current button');el.click();el.click()}")
            page.wait_for_timeout(260)
            s=state()
            assert (len(s['run']['steps'])==1 if s['run'] else s['logs'][0]['kind']=='fall')
            page.evaluate('localStorage.clear()')
    page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('no storage')}})")
    page.goto(url+'?lang=zh')
    # Hold weather clear for this isolated route. incidents.py covers random displacement.
    page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    page.click('#action')
    ready()
    page.click('#secondary')
    page.locator('.current button:enabled').first.click()
    ready()
    page.click('#action')
    page.wait_for_selector('dialog[open] .big')
    page.wait_for_timeout(320)
    print('keyboard / 5 languages / 3 themes / storage denied PASS')
    print('errors',errors)
    assert not errors
    browser.close()
