"""Use a real media clock for the lobby. Run alongside verify-shark-rush.py."""
import os
from playwright.sync_api import sync_playwright

URL = os.getenv('SHARK_URL', 'http://127.0.0.1:3215/event/20261229_shark_attack/play.html')


def check(browser, case):
    page = browser.new_page(viewport={'width': 390, 'height': 844}, has_touch=True,
                            reduced_motion='reduce' if case == 'reduced' else 'no-preference')
    errors, requests = [], []
    page.set_default_timeout(25000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: requests.append(r.url.split('?')[0]))
    delayed = []
    if case == 'slow':
        page.route('**/*VID001*', lambda route: delayed.append(route))
    if case == 'missing':
        page.route('**/*VID001*', lambda route: route.abort())
    if case == 'blocked':
        page.add_init_script("HTMLVideoElement.prototype.play = () => Promise.reject(new DOMException('Blocked','NotAllowedError'))")
    page.goto(URL, wait_until='domcontentloaded')
    page.locator('.greeting img').evaluate('img => img.decode()')
    assert page.locator('.greeting img').evaluate('img=>img.naturalWidth===1440&&img.naturalHeight===900')
    video = page.locator('.greeting video')
    page.evaluate('() => { window.clip = document.querySelector(".greeting video") }')
    assert video.evaluate('v=>v.muted&&v.loop&&v.playsInline&&!v.controls')
    assert not any(r.endswith(('.glb', '.mp3')) for r in requests)
    if case == 'slow':
        page.wait_for_function('clip.networkState===2')
        assert delayed and video.evaluate('v=>v.readyState===0')
        assert page.locator('.greeting img').is_visible()
        page.tap('#guide')
        page.wait_for_function('clip.paused')
        delayed.pop().continue_()
        page.tap('dialog button')
    if case == 'reduced':
        assert not any(r.endswith('.mp4') for r in requests)
        assert page.locator('.reef-air').is_hidden()
        page.emulate_media(reduced_motion='no-preference')
    if case in ('missing', 'blocked'):
        if case == 'missing':
            page.wait_for_function('clip.error!==null')
        assert video.evaluate("v=>v.paused && getComputedStyle(v).opacity==='0'")
        assert page.locator('.greeting img').is_visible()
        page.tap('#guide')
        assert page.inner_text('#heading') == '遊戲說明'
        page.tap('dialog button')
        assert page.locator('#freeLink').is_visible() and page.locator('#prizeLink').is_visible()
    else:
        page.wait_for_function('clip.currentTime>.09 && clip.classList.contains("ready")')
        assert video.evaluate('v=>v.duration===8&&v.videoWidth===1440&&v.videoHeight===900')
        assert video.bounding_box() == page.locator('.greeting img').bounding_box()
        assert page.locator('.reef-air i').evaluate_all("els=>els.length>0&&els.every(e=>getComputedStyle(e).animationPlayState==='running')")
        if case == 'reduced':
            page.emulate_media(reduced_motion='reduce')
            page.wait_for_function('clip.paused')
            assert not video.is_visible()
        elif case == 'play':
            page.tap('#orientation')
            page.tap('#orientation')
            for selector in ('#guide', '#logbook'):
                page.tap(selector)
                page.wait_for_function('clip.paused')
                stopped = video.evaluate('v=>v.currentTime')
                assert page.locator('.reef-air i').first.evaluate("e=>getComputedStyle(e).animationPlayState==='paused'")
                page.tap('dialog button')
                page.wait_for_function('!clip.paused && clip.currentTime!=='+str(stopped))
            page.wait_for_function('clip.currentTime>7.4')
            page.wait_for_function('clip.currentTime>.06 && clip.currentTime<1.5 && !clip.paused')
            page.tap('#prizeLink')
            page.wait_for_function('clip.paused')
            page.locator('#game[data-phase=ready]').wait_for()
            page.tap('#toLobby')
            page.wait_for_function('!clip.paused && clip.currentTime>.12')
            assert page.locator('.greeting video').count() == 1
    assert not errors, errors
    page.close()
    print(case, 'OK', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium',
                                     args=['--disable-webgl', '--disable-dev-shm-usage'])
        for case in ('play', 'reduced', 'slow', 'missing', 'blocked'):
            check(browser, case)
        browser.close()
