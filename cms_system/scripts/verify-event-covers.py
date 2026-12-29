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
    page.set_default_timeout(15000)
    page.goto(base+'events.html?v=art05', wait_until='domcontentloaded')
    versions = {}
    for lang in ['en','ko','th','zh']:
        if lang == 'zh':
            page.evaluate('document.activeElement.blur()')
            with page.expect_navigation(wait_until='domcontentloaded'):
                page.keyboard.press('Control+Alt+l')
        else:
            page.locator('#v7-sidebar [data-locale]').select_option(lang, force=True)
        assert page.evaluate('V7I18N.current()') == lang
        versions[lang] = covers(page, '[data-event-grid]', 9)
        assert page.locator('a[href*="shark_attack/play.html"]').evaluate_all(
            '(links,lang)=>links.length>0 && links.every(a=>new URL(a.href).searchParams.get("lang")===lang)', lang)
        print(lang, 'grid ok', flush=True)
    assert all(len(set(group)) == 4 for group in zip(*versions.values()))
    urls = page.locator('[data-event-grid] .ev-card').evaluate_all('els=>els.map(a=>a.href)')
    page.goto(base+'index.html?v=art05', wait_until='domcontentloaded')
    assert covers(page, '[data-events]', 9) == versions['zh']
    page.evaluate('V7I18N.set("ko")')
    assert covers(page, '[data-events]', 9) == versions['ko']
    page.evaluate('document.querySelector("#v7-popup[open]")?.close()')
    page.locator('[data-events] .ev-card').first.click()
    page.locator('#pickMode').wait_for()
    assert page.locator('#game').is_hidden()
    assert page.locator('#choices .brand').evaluate('async img=>{await img.decode();return img.currentSrc}') == versions['ko'][0]
    page.locator('#prizeLink').click()
    page.locator('#game[data-phase=ready]').wait_for()
    assert page.locator('#toolbar > :first-child').get_attribute('id') == 'toLobby'
    assert not page.locator('#toolbar img').count()
    assert page.locator('#game').evaluate('g=>g.clientHeight>g.clientWidth')
    page.locator('#orientation').click()
    assert page.locator('#game').evaluate('g=>g.clientHeight<g.clientWidth')
    print('Shark Rush, portrait to landscape ok', flush=True)
    for i,url in enumerate(urls[1:],1):
        page.goto(url, wait_until='domcontentloaded')
        assert covers(page,'.ev-hero',1) == [versions['ko'][i]]
        frame = page.locator('#luckyWheelFrame')
        assert frame.evaluate('f=>f.clientHeight>f.clientWidth'), url
        page.evaluate('V7I18N.set("th")')
        assert covers(page,'.ev-hero',1) == [versions['th'][i]]
        page.evaluate('V7I18N.set("ko")')
        print(url.split('/')[-1], 'portrait + logo ok', flush=True)
    browser.close()
