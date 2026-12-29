"""Exercise Shark Rush UI states against a local play.html. Uses review scenarios."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = os.getenv('SHARK_URL','http://127.0.0.1:3215/event/20261229_shark_attack/play.html')
RENDERER = os.getenv('SHARK_RENDERER', 'webgl')
assert RENDERER in ('webgl','stills')
OUT = Path(os.environ['SHARK_SHOTS']) if 'SHARK_SHOTS' in os.environ else None
seen = set()
issues = []

def check(page, width, height):
    # First use decodes three GLBs and compiles the WebGL programs.
    page.set_default_timeout(60000)
    page.on('pageerror', lambda e: issues.append(str(e)))
    page.on('response',lambda r: issues.append(str(r.status)+' '+r.url[:80]) if r.status>=400 else None)
    # Only advance the game's frame clock when requested. Image decoding and clicks use real time.
    page.add_init_script('''(()=>{
      const original=window.requestAnimationFrame.bind(window)
      let next
      window.requestAnimationFrame=fn=>{
        if(fn.name!=='frame')return original(fn)
        next=fn
      }
      window.step=ms=>{
        while(ms>0){const n=Math.min(ms,100);last+=n;ms-=n;next(last)}
      }
      let last=performance.now(); performance.now=()=>last
    })()''')
    def advance(t):
        page.evaluate("n=>step(n)",t)
    def click(name):
        scope = 'dialog' if page.locator('dialog[open]').count() else '#game'
        page.locator(f'{scope} button[data-do="{name}"]:visible').first.click()
    def screen(key,shot=False):
        page.wait_for_selector('dialog[open][data-screen="'+key+'"],#game[data-screen="'+key+'"]')
        actual=page.evaluate("(document.querySelector('dialog[open]')||document.querySelector('#game')).dataset.screen")
        assert key==actual,(key,actual)
        seen.add(key)
        if shot and OUT:
            page.wait_for_timeout(340)
            page.screenshot(path=OUT/f'{width}-{key}.jpg',quality=91)
    def points(amount):
        assert int(page.locator('#balance').text_content().replace(',',''))==amount, (page.locator('#balance').text_content(),amount)
    def scenario(case):
        click('menu');click('scenario');click('set-'+case)
    def launch(case,auto=False):
        scenario(case)
        click('action');screen('01');advance(3000)
        screen('20-A' if auto else '21-M',True)
        advance(900)
    def run():
        screen('20-PC' if width>=600 and width/height>=1.2 else '02')
    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight'),width
        for e in ['#toolbar','#controls','#historyBar','.step','#tabs','#recent']:
            assert page.locator(e).evaluate_all('els=>els.every(e=>e.scrollWidth<=e.clientWidth+3)'),(width,e)
    page.goto(URL + ('&' if '?' in URL else '?') + 'review=1')
    assert page.locator('#pickMode').is_visible() and page.locator('#freeLink').is_visible()
    assert page.locator('#game').is_hidden()
    def check_menu():
        # Read the game's own axes even when the phone rotates it 90 degrees.
        # Retain the close-up and test the reserved range through the entire jaw dip.
        assert page.evaluate('''() => {
          const rect = q => document.querySelector(q).getBoundingClientRect()
          const frame = rect('#lobby'), shark = rect('.greeting'), group = rect('#choices')
          const turned = document.body.dataset.turned === 'true'
          const top = r => turned ? frame.right - r.right : r.top - frame.top
          const bottom = turned ? group.left - frame.left : frame.bottom - group.bottom
          const height = turned ? frame.width : frame.height
          const sky = rect('.wave-cover')
          const mid = r => turned ? r.top + r.height/2 : r.left + r.width/2
          return bottom > 0 && Math.abs(top(group) - height*.452) < .5 &&
            top(rect('.brand')) >= height*.45 && top(rect('#freeLink')) > top(rect('.brand')) &&
            Math.abs(sky.width - innerWidth) < .5 && Math.abs(sky.height - innerHeight) < .5 &&
            Math.abs(sky.x) < .5 && Math.abs(sky.y) < .5 &&
            Math.abs((turned ? shark.width : shark.height) - height*.64) < .5 &&
            Math.abs((turned ? shark.height : shark.width) - height*1.024) < .5 &&
            Math.abs(top(shark) + height*.047) < .5 &&
            [shark, group, rect('.brand'), rect('#choices nav')].every(r =>
              Math.abs(mid(r) - mid(frame)) < .5)
        }'''), (width, height)
    check_menu()
    page.locator('#orientation').click()
    check_menu()
    page.locator('#orientation').click()
    check_menu()
    assert not page.evaluate('performance.getEntriesByType("resource").some(r=>r.name.includes(".glb"))')
    sound = page.locator('#sound')
    sound.click()
    assert sound.get_attribute('aria-pressed') == 'false'
    page.locator('#prizeLink').click()
    screen('00',True)
    screen('01',True);points(10000);fits()
    assert page.locator('#stage').get_attribute('data-renderer') == RENDERER
    assert page.locator('#bonusWater').is_visible() == (RENDERER=='webgl')
    assert page.locator('#art').is_visible() == (RENDERER=='stills')
    if RENDERER == 'webgl':
        assert page.locator('#bonusWater').get_attribute('data-clip') == 'chase_swim'
    assert sound.get_attribute('aria-pressed') == 'false'
    sound.click()
    assert sound.get_attribute('aria-pressed') == 'true'
    # Portrait on every device. A rotated viewport must still accept taps.
    orientation=page.locator('#orientation')
    def toggle():
        if width<1000: orientation.tap()
        else: orientation.click()
        fits()
    assert orientation.get_attribute('aria-pressed')=='false'
    assert page.locator('#game').evaluate('g=>g.clientWidth<g.clientHeight')
    toggle()
    assert orientation.get_attribute('aria-pressed')=='true'
    assert page.locator('#game').evaluate('g=>g.clientWidth>g.clientHeight')
    if not (width>=600 and width/height>=1.2): toggle()
    click('targetUp')
    assert page.input_value('#target')=='2.10×'
    click('stakeUp');assert page.input_value('#stake')=='110'
    click('stakeDown');click('targetDown')
    page.fill('#target','1.35');page.press('#target','Enter')
    assert page.input_value('#target')=='1.35×'
    page.fill('#stake','0');page.press('#stake','Enter')
    assert page.input_value('#stake')=='100'
    click('action');advance(300);click('action');points(10000)
    if width not in (390,1440):
        launch('safe')
        run();advance(1400);click('action');screen('07')
        return
    click('help');screen('18',True);click('history');screen('17',True)
    page.locator('#panel .records button').first.click();screen('19')
    click('history');screen('17');page.keyboard.press('Escape')
    assert not page.locator('dialog').is_visible()
    launch('safe');run();points(9900);advance(3000)
    screen('20-PC' if width>900 else '02',True)
    value=page.locator('#readout').text_content()
    target=page.input_value('#target')
    toggle();points(9900)
    screen('02' if width>900 else '20-PC')
    assert value==page.locator('#readout').text_content()
    assert page.input_value('#target')==target
    toggle();run()
    click('menu');value=page.locator('#readout').text_content();advance(3200)
    assert value==page.locator('#readout').text_content()
    click('close');advance(3200);screen('07',True);points(10100)
    click('last');screen('19',True)
    assert '+100 點' in page.locator('#panel').inner_text()
    assert not page.locator('#panel input').count()
    click('history');screen('17')
    click('close');click('action')
    launch('blast');advance(3500);screen('03',True);advance(1400);screen('04',True)
    advance(1200);screen('08',True);points(10000);click('action')
    for case,no in [('escape','05'),('rescue','06')]:
        launch(case);advance(4900);screen(no,True);advance(1500);run()
        advance(2000);screen('07');click('action')
    points(10200)
    launch('timeout');screen('21-F',True);points(10200)
    click('query');advance(900);run();points(10100)
    advance(600);click('action');screen('07');click('action')
    click('menu');click('trial');click('toggleTrial');screen('10',True);points(10000)
    launch('offline');advance(1800);screen('09',True);points(9900);advance(3100)
    click('connect');run();points(9900);advance(100);click('action');screen('07');click('action')
    click('auto');click('batch3')
    launch('safe',True);screen('14',True);advance(5300);screen('07')
    advance(1400);screen('15',True);advance(4000);advance(3900);screen('14')
    click('stop');advance(200);click('action');screen('07');advance(6000);screen('07')
    click('action');click('manual')
    launch('timeout');click('cancel');screen('10')
    click('menu');click('replenish');click('refill');points(10000)
    page.fill('#stake','10000');page.press('#stake','Enter')
    launch('caught');advance(2600);screen('08');points(0);click('action')
    click('action');click('refill');points(10000)
    launch('safe');advance(1200);points(0)
    page.reload()
    assert page.locator('#lobby').is_visible() and page.locator('#game').is_hidden()
    page.locator('#prizeLink').click()
    page.wait_for_selector('[data-do=close]')
    click('close');screen('02');advance(6000);screen('07');points(20000)
    click('action');fits()
    page.evaluate("dispatchEvent(new Event('offline'))");screen('09');click('connect');screen('10')
    print(width,'full flow OK',flush=True)

if __name__ == '__main__':
    with sync_playwright() as pw:
        args=['--no-sandbox','--disable-dev-shm-usage']
        if RENDERER=='stills': args.append('--disable-webgl')
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=args)
        for w,h in [(390,844),(1440,900),(320,640),(360,800),(768,1024),(844,390),(600,400),(1024,768)]:
            page=browser.new_page(viewport={'width':w,'height':h},has_touch=w<1000,is_mobile=w<1000)
            check(page,w,h)
            page.close()
        browser.close()
    print('States:',sorted(seen),flush=True)
    assert len(seen)==20
    assert not issues,issues
