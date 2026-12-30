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
    phone = min(width,height)<=430
    # First use decodes three GLBs and compiles the WebGL programs.
    page.set_default_timeout(60000)
    page.on('pageerror', lambda e: issues.append(str(e)))
    page.on('response',lambda r: issues.append(str(r.status)+' '+r.url[:80]) if r.status>=400 else None)
    # The video and 3D menu have dedicated live-clock tests.
    page.emulate_media(reduced_motion='reduce')
    # Only advance the game's frame clock when requested. Image decoding and clicks use real time.
    page.add_init_script('''(()=>{
      const original=window.requestAnimationFrame.bind(window)
      // Only the multiplier clock is stepped. Keep the real lobby renderer.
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
    def is_wide():
        return page.locator('#viewport').get_attribute('data-wide') == 'true'
    def run():
        screen('20-PC' if is_wide() else '02')
    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight'),width
        for e in ['#toolbar','#controls','#historyBar','.step','#tabs','#recent']:
            assert page.locator(e).evaluate_all('els=>els.every(e=>e.scrollWidth<=e.clientWidth+3)'),(width,e)
    page.goto(URL + ('&' if '?' in URL else '?') + 'review=1&lang=zh')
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
    assert page.locator('#orientation,#mode').count()==0
    assert page.locator('#prizeLink').get_attribute('aria-disabled')=='true'
    assert not page.locator('#prizeLink').get_attribute('href')
    assert page.inner_text('#menuCoins')=='0'
    page.evaluate("location.hash='#bonus'")
    page.wait_for_function("!location.hash")
    assert page.locator('#game').is_hidden()
    # Feed a test chase result through the production wallet, never via a game shortcut.
    page.evaluate("new Promise(resolve=>SharkCoins.earn('qa-run',100,resolve))")
    page.wait_for_function("document.querySelector('#prizeLink').getAttribute('href')==='#bonus'")
    sound = page.locator('#sound')
    sound.click()
    assert sound.get_attribute('aria-pressed') == 'false'
    page.locator('#prizeLink').click()
    screen('00',True)
    screen('01',True);points(100);fits()
    assert page.locator('#stage').get_attribute('data-renderer') == RENDERER
    assert page.locator('#bonusWater').is_visible() == (RENDERER=='webgl')
    assert page.locator('#art').is_visible() == (RENDERER=='stills')
    if RENDERER == 'webgl':
        assert page.locator('#bonusWater').get_attribute('data-clip') == 'chase_swim'
    assert sound.get_attribute('aria-pressed') == 'false'
    sound.click()
    assert sound.get_attribute('aria-pressed') == 'true'
    assert is_wide()==(phone and width>height)
    def resize(w,h):
        page.set_viewport_size(dict(width=w,height=h))
        wide = phone and w>h
        page.wait_for_function("w=>document.querySelector('#viewport').dataset.wide===String(w)",arg=wide)
        assert is_wide()==wide
        fits()
    resize(height,width)
    resize(width,height)
    click('targetUp')
    assert page.input_value('#target')=='2.10×'
    click('stakeUp');assert page.input_value('#stake')=='20'
    click('stakeDown');click('targetDown')
    page.fill('#target','1.35');page.press('#target','Enter')
    assert page.input_value('#target')=='1.35×'
    page.fill('#stake','0');page.press('#stake','Enter')
    assert page.input_value('#stake')=='10'
    click('action');advance(300);click('action');points(100)
    if width not in (390,1440):
        launch('safe')
        run();advance(1400);click('action');screen('07')
        return
    click('help');screen('18',True);click('history');screen('17',True)
    page.locator('#panel .records button').first.click();screen('19')
    click('history');screen('17');page.keyboard.press('Escape')
    assert not page.locator('dialog').is_visible()
    click('menu')
    assert not page.locator('[data-do=trial],[data-do=replenish],[data-do=refill]').count()
    click('close')
    launch('safe');run();points(100);advance(3000)
    screen('02',True)
    value=page.locator('#readout').text_content()
    target=page.input_value('#target')
    resize(height,width);points(100);run()
    if phone: screen('20-PC',True)
    assert value==page.locator('#readout').text_content()
    assert page.input_value('#target')==target
    resize(width,height);run()
    click('menu');value=page.locator('#readout').text_content();advance(3200)
    assert value==page.locator('#readout').text_content()
    click('close');advance(3200);screen('07',True);points(100)
    click('action')
    launch('blast');advance(3500);screen('03',True);advance(1400);screen('04',True)
    advance(1200);screen('08',True);points(100);click('action')
    for case,no in [('escape','05'),('rescue','06')]:
        launch(case);advance(4900);screen(no,True);advance(1500);run()
        advance(2000);screen('07');click('action')
    launch('timeout');screen('21-F',True);points(100)
    click('query');advance(900);run();points(100)
    advance(600);click('action');screen('07');click('action')
    launch('offline');advance(1800);screen('09',True);points(100);advance(3100)
    click('connect');run();points(100);advance(100);click('action');screen('07');click('action')
    launch('timeout');click('cancel');screen('01')
    # The review sheet is balance-neutral. A regular run must charge and settle once.
    page.evaluate('Math.random=()=>.00052')
    click('auto');click('batch3')
    click('action');advance(3100);screen('20-A',True);advance(900);screen('14',True)
    points(90);advance(5400);screen('07');points(110)
    click('last');screen('19',True)
    assert '+10' in page.locator('#panel').inner_text()
    click('close');advance(1400);screen('15',True)
    advance(4000);advance(3900);screen('14')
    click('stop');advance(200);click('action');screen('07');advance(6000);screen('07')
    click('action');click('manual')
    page.fill('#stake','10000');page.press('#stake','Enter')
    click('action');click('adjust');points(110)
    assert page.input_value('#stake')=='110'
    click('action');advance(3900);run();points(0)
    page.reload()
    assert page.locator('#lobby').is_visible() and page.locator('#game').is_hidden()
    page.locator('#prizeLink').click()
    page.wait_for_selector('[data-do=close]')
    click('close');screen('02');advance(6000);screen('07');points(220)
    click('action');fits()
    page.evaluate("dispatchEvent(new Event('offline'))");screen('09');click('connect');screen('01')
    page.evaluate('Math.random=()=>0')
    page.fill('#stake','220');page.press('#stake','Enter')
    click('action');advance(3900);run();advance(1500);screen('08');points(0)
    click('lobby')
    assert page.locator('#prizeLink').get_attribute('aria-disabled')=='true'
    print(width,'full flow OK',flush=True)

if __name__ == '__main__':
    with sync_playwright() as pw:
        args=['--no-sandbox','--disable-dev-shm-usage']
        if RENDERER=='stills': args.append('--disable-webgl')
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=args)
        for w,h in [(390,844),(1440,900),(320,640),(360,800),(768,1024),(844,390),(600,400),(1024,768)]:
            phone=min(w,h)<=430
            opts={'user_agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile Safari'} if phone else {}
            page=browser.new_page(viewport={'width':w,'height':h},has_touch=w<1000,is_mobile=phone,**opts)
            check(page,w,h)
            page.close()
        browser.close()
    print('States:',sorted(seen),flush=True)
    assert len(seen)==19
    assert not issues,issues
