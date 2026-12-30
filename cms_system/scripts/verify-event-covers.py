"""Regression test for V4 event art, language changes and portrait players."""
import os
from playwright.sync_api import sync_playwright

base = os.getenv('CMS_URL', 'http://127.0.0.1:3215/').rstrip('/') + '/v4/site/'

def covers(page, container, count):
    marks = page.locator(container + ' [data-event-mark]')
    assert marks.count() == count, (page.url, marks.count())
    page.locator(container + ' .ev-local img').evaluate_all('''images => Promise.all(
        images.map(img => { img.loading = "eager"; return img.decode() }))''')
    return marks.evaluate_all('images=>images.map(img=>img.currentSrc)')

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport=dict(width=1440, height=900))
    page.set_default_timeout(90000)
    page.goto(base+'events.html?v=summit02', wait_until='domcontentloaded')
    versions = {}
    for lang in ['en','ko','th','zh']:
        if lang == 'zh':
            page.evaluate('document.activeElement.blur()')
            with page.expect_navigation(wait_until='domcontentloaded'):
                page.keyboard.press('Control+Alt+l')
        else:
            page.locator('#v7-sidebar [data-locale]').select_option(lang, force=True)
        assert page.evaluate('V7I18N.current()') == lang
        versions[lang] = covers(page, '[data-event-grid]', 10)
        assert page.locator('a[href*="shark-rush.html"]').evaluate_all(
            '(links,lang)=>links.length>0 && links.every(a=>new URL(a.href).searchParams.get("lang")===lang)', lang)
        print(lang, 'grid ok', flush=True)
    assert all(len(set(group)) == 4 for group in zip(*versions.values()))
    urls = page.locator('[data-event-grid] .ev-card').evaluate_all('els=>els.map(a=>a.href)')
    page.goto(base+'index.html?v=summit02', wait_until='domcontentloaded')
    assert covers(page, '[data-events]', 10) == versions['zh']
    page.evaluate('V7I18N.set("ko")')
    assert covers(page, '[data-events]', 10) == versions['ko']
    page.evaluate('document.querySelector("#v7-popup[open]")?.close()')
    assert 'summit-limit.html' in urls[0] and 'shark-rush.html' in urls[1]
    page.locator('[data-events] .ev-card[href*="summit-limit"]').click()
    summit = page.frame_locator('#luckyWheelFrame')
    summit.locator('#action').wait_for()
    assert covers(page,'.ev-hero',1) == [versions['ko'][0]]
    assert summit.locator('#brand img').evaluate('async img=>{await img.decode();return img.currentSrc}') == versions['ko'][0]
    assert summit.locator('#stage').evaluate('g=>g.clientHeight>g.clientWidth')
    summit.locator('#action').click()
    summit.locator('.current .ice:enabled').first.wait_for()
    page.locator('.ev-head-back').click()
    page.wait_for_url(base+'events.html',wait_until='domcontentloaded')
    print('Summit Limit, desktop gameplay + return ok', flush=True)
    page.locator('[data-event-grid] .ev-card[href*="shark-rush"]').click()
    back = page.locator('.ev-head-back')
    back.wait_for()
    assert back.inner_text() == '전체 이벤트'
    assert covers(page,'.ev-hero',1) == [versions['ko'][1]]
    game = page.frame_locator('#luckyWheelFrame')
    game.locator('#pickMode').wait_for()
    assert game.locator('#game').is_hidden()
    assert game.locator('#choices .brand').evaluate('async img=>{await img.decode();return img.currentSrc}') == versions['ko'][1]
    assert game.locator('#orientation').count() == 0
    assert game.locator('#prizeLink').get_attribute('aria-disabled') == 'true'
    game.locator('#lobby').evaluate("() => new Promise(resolve => SharkCoins.earn('cover-test',10,resolve))")
    game.locator('#prizeLink').click()
    game.locator('#game[data-phase=ready]').wait_for(timeout=90000)
    assert game.locator('#toolbar > :first-child').get_attribute('id') == 'toLobby'
    assert not game.locator('#toolbar img').count()
    assert game.locator('#game').evaluate('g=>g.clientHeight>g.clientWidth')
    assert game.locator('#orientation,#mode').count() == 0
    page.evaluate('V7I18N.set("en")')
    page.wait_for_function("luckyWheelFrame.contentDocument.documentElement.lang==='en'")
    assert game.locator('#game').get_attribute('data-phase') == 'ready'
    assert game.locator('#balance').inner_text() == '10'
    page.evaluate('V7I18N.set("ko")')
    back.click()
    page.wait_for_url(base+'events.html',wait_until='domcontentloaded')
    print('Shark Rush, desktop gameplay + return ok', flush=True)
    for lang, w, h in [('en',360,740),('ko',390,844),('th',320,640),('zh',844,390)]:
        page.set_viewport_size(dict(width=w,height=h))
        if lang == 'zh':
            page.evaluate('sessionStorage.setItem("cms-zh-preview","1")')
            page.reload(wait_until='domcontentloaded')
        else:
            page.evaluate('lang=>V7I18N.set(lang)',lang)
        page.locator('[data-event-grid] a[href*="shark-rush.html"]').click()
        game.locator('#pickMode').wait_for()
        assert game.locator('#choices .brand').evaluate('async img=>{await img.decode();return img.currentSrc}') == versions[lang][1]
        assert back.inner_text() == page.evaluate('V7I18N.t("events.all")')
        box = back.bounding_box()
        assert 0 <= box['x'] <= w - box['width']
        assert 0 <= box['y'] <= page.locator('#luckyWheelFrame').bounding_box()['y'] - box['height']
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        back.click()
        page.wait_for_url(base+'events.html',wait_until='domcontentloaded')
        print(lang, w, h, 'mobile return ok', flush=True)
    page.evaluate('V7I18N.set("ko")')
    page.set_viewport_size(dict(width=1440,height=900))
    for i,url in enumerate(urls[2:],2):
        page.goto(url, wait_until='domcontentloaded')
        assert covers(page,'.ev-hero',1) == [versions['ko'][i]]
        frame = page.locator('#luckyWheelFrame')
        assert frame.evaluate('f=>f.clientHeight>f.clientWidth'), url
        page.evaluate('V7I18N.set("th")')
        assert covers(page,'.ev-hero',1) == [versions['th'][i]]
        page.evaluate('V7I18N.set("ko")')
        print(url.split('/')[-1], 'portrait + logo ok', flush=True)
    browser.close()
