"""Use a real media clock for the lobby. Run alongside verify-shark-rush.py."""
import os
from playwright.sync_api import sync_playwright

URL = os.getenv('SHARK_URL', 'http://127.0.0.1:3215/event/20261229_shark_attack/play.html')


def colors(element):
    """Review the actual decoded poster or video, even when WebGL is off."""
    return element.evaluate("""el => {
      const c = document.createElement('canvas')
      c.width = 720; c.height = 450
      const ctx = c.getContext('2d', {willReadFrequently:true})
      ctx.drawImage(el, 0, 0, c.width, c.height)
      function count(x,y,w,h,sample) {
        const {data} = ctx.getImageData(x,y,w,h)
        let n = 0
        for(let i = 0; i < data.length; i += 4) if(sample(data[i],data[i+1],data[i+2])) n++
        return n
      }
      const gold = (r,g,b) => r>212 && g>90 && b<98
      return {
        tower:count(238,46,70,102,(r,g,b) => r>130 && r-g>58 && r-b>40),
        hill:count(460,47,74,96,(r,g,b) => g>b+35 && g>r+7),
        eyes:[count(271,120,65,82,gold),count(385,120,75,82,gold)]
      }
    }""")


def check(browser, case):
    page = browser.new_page(viewport={'width': 390, 'height': 844}, has_touch=True,
                            reduced_motion='reduce' if case == 'reduced' else 'no-preference')
    errors, requests = [], []
    page.set_default_timeout(25000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append((r.status,r.url)) if r.status >= 400 else None)
    page.on('request', lambda r: requests.append(r.url.split('?')[0]))
    delayed = []
    if case == 'slow':
        page.route('**/*VID001*', lambda route: delayed.append(route))
    if case == 'missing':
        page.route('**/*VID001*', lambda route: route.abort())
    if case == 'blocked':
        page.add_init_script("HTMLVideoElement.prototype.play = () => Promise.reject(new DOMException('Blocked','NotAllowedError'))")
    page.goto(URL + ('&' if '?' in URL else '?') + 'standalone=1', wait_until='domcontentloaded')
    page.locator('.greeting img').evaluate('img => img.decode()')
    assert page.locator('.greeting img').evaluate('img=>img.naturalWidth===1440&&img.naturalHeight===900')
    still = colors(page.locator('.greeting img'))
    assert still['tower'] > 75 and still['hill'] > 75 and max(still['eyes']) < 25, still
    assert sum('IMG012' in r for r in requests) == 1
    assert not any('IMG013' in r for r in requests)
    video = page.locator('.greeting video')
    page.evaluate('() => { window.clip = document.querySelector(".greeting video") }')
    assert video.evaluate('v=>v.muted&&v.playsInline&&!v.controls')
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
        if case == 'stalled':
            # Deliver two identical stalls, preserving native pause, seek and play.
            # Only the first should rewind, with the island still on screen.
            for retry in (True, False):
                page.evaluate('clip.currentTime=0')
                page.wait_for_function('!clip.seeking && clip.currentTime>.06 && clip.currentTime<.4')
                assert video.evaluate('''v => {
                  Object.defineProperty(v, 'readyState', {value:v.HAVE_CURRENT_DATA, configurable:true})
                  v.dispatchEvent(new Event('stalled'))
                  delete v.readyState
                  return v.seeking
                }''') == retry
                page.wait_for_function('clip.currentTime>.7 && !clip.paused')
                assert video.evaluate("v=>v.classList.contains('ready')")
        elif case == 'reduced':
            page.emulate_media(reduced_motion='reduce')
            page.wait_for_function('clip.paused')
            assert not video.is_visible()
        elif case == 'play':
            page.evaluate("""() => {
              window.finished = []
              clip.addEventListener('ended', e => { if (e.isTrusted) finished.push(clip.currentTime) }, true)
            }""")
            assert not page.locator('#orientation').count()
            page.set_viewport_size({'width':844, 'height':390})
            page.wait_for_function('''() => getComputedStyle(document.querySelector('.wave-cover'),
              '::after').backgroundImage.includes(new URL(EVENT_CONFIG.images.harbor,document.baseURI).href)''')
            page.wait_for_function("performance.getEntriesByType('resource').some(r=>r.name.includes('IMG013'))")
            page.evaluate('''async () => {
              const image = new Image()
              image.src = EVENT_CONFIG.images.harbor
              await image.decode()
              if(image.naturalWidth!==3600 || image.naturalHeight!==1120) throw Error('Harbor size')
            }''')
            page.set_viewport_size({'width':390, 'height':844})
            for selector in ('#guide', '#logbook'):
                page.tap(selector)
                page.wait_for_function('clip.paused')
                page.evaluate("clip.dispatchEvent(new Event('ended'))")
                assert video.evaluate('v=>v.paused')
                stopped = video.evaluate('v=>v.currentTime')
                assert page.locator('.reef-air i').first.evaluate("e=>getComputedStyle(e).animationPlayState==='paused'")
                page.tap('dialog button')
                page.wait_for_function('!clip.paused && clip.currentTime!=='+str(stopped))
            page.wait_for_function('clip.currentTime>=6.32 && clip.currentTime<6.85')
            angry = colors(video)
            assert min(angry['eyes']) > 30, angry
            page.wait_for_function('clip.currentTime>7.4')
            page.wait_for_function('finished.length && clip.currentTime>.06 && clip.currentTime<.6 && !clip.paused')
            assert page.evaluate('finished.every(t => t >= 7.96)')
            assert max(colors(video)['eyes']) < 25
            assert page.locator('#prizeLink').get_attribute('aria-disabled') == 'true'
            page.evaluate("new Promise(resolve => SharkCoins.earn('greeting-test',10,resolve))")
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
        for case in ('play', 'reduced', 'slow', 'missing', 'blocked', 'stalled'):
            check(browser, case)
        browser.close()
