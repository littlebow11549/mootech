"""Check the CMS v4 trial shortcut and old public links against the Meow Fu event header."""
import os
from pathlib import Path
from urllib.parse import urljoin, urlparse
from playwright.sync_api import sync_playwright

base = os.getenv('CMS_URL', 'http://127.0.0.1:3215/').rstrip('/') + '/'
shots = os.getenv('SHARK_SHOTS')
version = os.getenv('CMS_QUERY', '')
v4 = base + 'v4/site/'
event = base + 'event/20261229_shark_attack/'

def check_header(page, label, title, reference):
    back = page.locator('.ev-head-back')
    back.wait_for()
    assert back.inner_text() == label
    assert page.locator('.ev-head h1').inner_text() == title
    assert page.locator('.ev-head').bounding_box()['y'] >= 0
    assert back.bounding_box() == reference, (back.bounding_box(), reference)
    assert page.locator('#luckyWheelFrame').bounding_box()['y'] == 56
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':430,'height':932}, is_mobile=True, has_touch=True)
    page.set_default_timeout(30000)
    page.goto(v4+'meow-palm.html'+version, wait_until='domcontentloaded')
    page.locator('.ev-head-back').wait_for()
    reference = page.locator('.ev-head-back').bounding_box()
    check_header(page, 'All events', 'Meow Fu Master', reference)
    if shots:
        page.screenshot(path=str(Path(shots)/'meow-header.png'),clip=dict(x=0,y=0,width=430,height=56))
    for lang in ['en','ko','th','zh']:
        page.evaluate('''lang=>{
            if(lang==='zh') sessionStorage.setItem('cms-zh-preview','1')
            else localStorage.setItem('v7.locale',lang)
        }''',lang)
        page.goto(base+version, wait_until='domcontentloaded')
        trial = page.locator('[data-trial=shark]')
        page.wait_for_function('lang=>new URL(document.querySelector("[data-trial=shark]").href).searchParams.get("lang")===lang',arg=lang)
        logo = trial.locator('img').evaluate('async img=>{await img.decode();return img.currentSrc}')
        trial.tap()
        page.wait_for_url(v4+'shark-rush.html*',wait_until='domcontentloaded')
        print('Trial opens', page.url, flush=True)
        assert urlparse(page.url).path == urlparse(v4+'shark-rush.html').path
        page.locator('.ev-head-back').wait_for()
        assert page.evaluate('V7I18N.current()') == lang
        if lang=='en':
            check_header(page, 'All events', 'Shark Rush', reference)
        game = page.frame_locator('#luckyWheelFrame')
        game.locator('#pickMode').wait_for()
        assert game.locator('#choices .brand').evaluate('async img=>{await img.decode();return img.currentSrc}') == logo
        if shots and lang=='en':
            page.screenshot(path=str(Path(shots)/'shark-mobile.png'))
        page.locator('.ev-head-back').tap()
        page.wait_for_url(v4+'events.html',wait_until='domcontentloaded')
        print(lang, 'hub → Shark Rush → All events passed', flush=True)
    page.evaluate('sessionStorage.clear();localStorage.setItem("v7.locale","en")')
    for old in ['play.html?lang=en','index.html','play.html']:
        page.goto(urljoin(event,old),wait_until='commit')
        page.wait_for_url(v4+'shark-rush.html*',wait_until='domcontentloaded')
        check_header(page,'All events','Shark Rush',reference)
        page.frame_locator('#luckyWheelFrame').locator('#pickMode').wait_for()
        page.locator('.ev-head-back').tap()
        page.wait_for_url(v4+'events.html',wait_until='domcontentloaded')
        print(old, '→ header → All events passed',flush=True)
    browser.close()
