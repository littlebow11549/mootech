"""Validate Summit Limit menu, artwork, direct links and gameplay across CMS hosts.
Set CMS_URL and optionally SUMMIT_SHOTS. Run from the project root.
"""
from pathlib import Path
from urllib.parse import urlparse,parse_qs
import os,shutil
from playwright.sync_api import sync_playwright

BASE=os.getenv('CMS_URL','http://127.0.0.1:3215/').rstrip('/')+'/'
v4=BASE+'v4/site/'
shots=os.getenv('SUMMIT_SHOTS')
if shots:Path(shots).mkdir(parents=True,exist_ok=True)
errors=[]
def shot(page,name):
    if shots:page.screenshot(path=Path(shots)/(name+'.png'))
def check(page,lang):
    frame=page.frame_locator('#luckyWheelFrame')
    frame.locator('#brand img').wait_for()
    assert frame.locator('body').get_attribute('data-lang')==lang
    assert frame.locator('.ice').count()==35
    assert frame.locator('.ev-topbar button').evaluate_all('bs=>bs.map(b=>b.id)')==['history','help','btnSound']
    frame.locator('#brand img').evaluate('async i=>{await i.decode();await document.fonts.ready}')
    assert frame.locator('#stage').evaluate('''s=>{
        const box=s.getBoundingClientRect()
        return box.height>box.width && box.width<=innerWidth+1 &&
        [...document.querySelectorAll('#action,#secondary,#mode,.ice,.tag,#history,#help,#btnSound')].every(el=>{
           const b=el.getBoundingClientRect()
           return b.left>=box.left-1&&b.right<=box.right+1&&b.top>=box.top-1&&b.bottom<=box.bottom+1
        })
    }''')
    return frame

def play(frame):
    frame.locator('#action').click()
    frame.locator('.current .ice:enabled').first.wait_for()
    frame.locator('#secondary').click()
    assert frame.locator('#chance').inner_text()=='100%'
    # On Easy the single trap is visible after scouting. Pick a distant edge
    # so both it and its inward neighbor are safe. A slide can still cancel
    # this attempt. Keep the real draw and check that it never charges twice.
    trap=frame.locator('.current .trap:disabled').evaluate('el=>el.cellIndex')
    origin=0 if trap>1 else 4
    for _ in range(12):
        frame.locator('.current .ice').nth(origin).click()
        frame.locator('.current .ice:enabled').first.wait_for()
        if frame.locator('#action.collect:enabled').count():
            break
        assert frame.locator('#coins').inner_text()=='9,900'
        assert frame.locator('#gauge b').inner_text()=='0 / 7'
        assert frame.locator('.current .trap:disabled').evaluate('el=>el.cellIndex')==trap
    assert frame.locator('#gauge b').inner_text()=='1 / 7'
    assert abs(frame.locator('.visited').evaluate('el=>el.cellIndex')-origin)<=1
    frame.locator('#action.collect:enabled').click()
    frame.locator('dialog[open] .big').wait_for()
    assert frame.locator('.big').inner_text().strip()=='120'
    frame.locator('#close').click()

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    def new(w,h):
        page=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<=430,has_touch=w<=430,reduced_motion='reduce')
        page.set_default_timeout(30000)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 and '20261230_summit_limit' in r.url else None)
        return page
    for lang,w,h,skin in [('zh',390,844,'azure'),('en',1440,900,'amethyst'),('ko',360,640,'teal'),('th',320,568,'rose')]:
        page=new(w,h)
        page.add_init_script(f'''localStorage.setItem('v7.skin','{skin}')
            localStorage.setItem('v7.locale','{lang}')
            if('{lang}'==='zh')sessionStorage.setItem('cms-zh-preview','1')''')
        page.goto(v4+'events.html',wait_until='domcontentloaded')
        trial=page.locator('[data-event-grid] a[href*="summit-limit"]')
        trial.wait_for()
        logo=trial.locator('img.ev-mark').evaluate("async el=>{await el.decode();return el.currentSrc}")
        shot(page,'entry-'+lang)
        trial.click()
        page.wait_for_url(v4+'summit-limit.html*',wait_until='domcontentloaded')
        frame=check(page,lang)
        assert frame.locator('#brand img').evaluate('im=>im.currentSrc')==logo
        assert page.locator('.ev-head h1').inner_text()==page.evaluate("V7I18N.t('nav.SummitLimit')")
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        shot(page,'event-'+lang)
        play(frame)
        page.locator('.ev-head-back').click()
        page.wait_for_url(v4+'events.html',wait_until='domcontentloaded')
        link=page.locator('[data-event-grid] a[href*="summit-limit"]')
        link.wait_for()
        assert link.locator('img.ev-mark').evaluate('async e=>{await e.decode();return e.currentSrc}')==logo
        link.locator('img').first.evaluate('e=>e.decode()')
        shot(page,'grid-'+lang)
        link.click()
        frame=check(page,lang)
        assert frame.locator('#coins').inner_text()=='10,020'
        frame.locator('#action').click()
        frame.locator('.current .ice:enabled').first.wait_for()
        print(lang,skin,w,h,'CMS → game → return → Events → resume PASS',flush=True)
        page.close()
    for d in sorted(Path.cwd().glob('*/site*/summit-limit.html')):
        if d.parts[-3]=='v4':continue
        mobile=d.parent.name.endswith('mobile')
        page=new(390,844) if mobile else new(1366,768)
        path=d.relative_to(Path.cwd())
        # Older desktop editions put Events in the demo member sidebar.
        edition=path.parts[0]
        if edition in ('archived-design-01','archived-design-02'):
            version=4 if edition.endswith('01') else 5
            page.add_init_script(f"""localStorage.setItem('cms-v{version}-auth',JSON.stringify({{name:'Demo'}}))""")
        member=not mobile and edition in ('archived-design-01','archived-design-02','v1.5','v2')
        start='account.html' if member else 'index.html'
        print('Testing', path,flush=True)
        page.goto(BASE+str(path.parent)+'/'+start,wait_until='domcontentloaded')
        if mobile and edition=='v2':
            page.keyboard.press('Escape')  # Close home promotions before opening Menu.
            page.locator('[data-tabbar-menu]').click()
        link=page.locator('a[href*="summit-limit.html"],button[data-nav-href*="summit-limit.html"]').first
        link.wait_for(state='attached')
        target=link.evaluate('el=>el.href||new URL(el.dataset.navHref,location.href).href')
        assert urlparse(target).path.endswith(str(path))
        page.goto(target,wait_until='domcontentloaded')
        frame=check(page,'en')
        shot(page,'-'.join(path.parts[:2]))
        play(frame)
        print(path,'navigation + portrait + collect PASS',flush=True)
        page.close()
    b.close()
assert not errors,errors
