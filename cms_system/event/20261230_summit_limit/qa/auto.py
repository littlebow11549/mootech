"""Play 20 rounds from the real controls and reconcile entries, payouts and history.
python3 qa/auto.py http://127.0.0.1:3238/event/20261230_summit_limit/ /path/to/shots
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,sys
url,out=sys.argv[1],Path(sys.argv[2])
out.mkdir(exist_ok=True,parents=True)
errors=[]
def state():
    return page.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1'))")
def shot(name):
    page.screenshot(path=out/(name+'.png'))
def open_setup():
    page.tap('#secondary')
    page.wait_for_selector('.auto-setup')
    assert page.input_value('input[name=rounds]:checked')=='20'
    assert page.input_value('#goal')=='3'
    assert page.inner_text('#budget')=='100 × 20 = 2,000'
def begin(goal='1'):
    open_setup()
    page.select_option('#goal',goal)
    page.tap('#confirm')
    page.wait_for_selector('#secondary.stop-auto')
def summary():
    page.wait_for_selector('dialog[open] .auto-summary',timeout=220000)
    page.wait_for_timeout(420)
    return page.inner_text('.auto-summary strong')
def reset(coins=10000):
    page.evaluate("""coins=>localStorage.setItem('summit-limit:v1',
        JSON.stringify({coins,stake:100,level:0,logs:[],run:null}))""",coins)
    page.reload()
    page.wait_for_selector('#stage:not([inert])')

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
    page.goto(url+'?lang=zh')
    open_setup()
    assert page.locator('input[name=rounds]').evaluate_all('(nodes)=>nodes.map(n=>Number(n.value))')==[20,50,100,1000]
    for n in (50,100,1000):
        page.check(f'input[name=rounds][value="{n}"]')
        assert page.inner_text('#budget')==f'100 × {n:,} = {100*n:,}'
        assert f'{n:,}' in page.inner_text('#confirm')
    page.tap('#close')
    assert state()['coins']==10000
    begin()
    assert state()['coins']==9900
    assert page.inner_text('#action')=='第 1 / 20 局'
    page.tap('#help')
    page.wait_for_timeout(1300)
    assert state()['run']['steps']==[] and not state()['logs']
    page.tap('#close')
    page.wait_for_function("document.getElementById('action').textContent.includes(' 10 / 20')",timeout=155000)
    shot('ten')
    assert summary()=='20 / 20'
    shot('twenty')
    saved=state()
    logs=saved['logs']
    assert len(logs)==20 and not saved['run']
    assert all(l['stake']==100 and l['kind'] in ('cash','fall') and l['paid']==(120 if l['kind']=='cash' else 0) for l in logs)
    paid=sum(l['paid'] for l in logs)
    assert saved['coins']==10000-2000+paid
    assert page.locator('.total-row b').all_text_contents()==['2,000',f'{paid:,}',format(paid-2000,'+,') if paid!=2000 else '0']
    page.tap('#confirm')
    page.wait_for_timeout(2000)
    assert state()==saved
    page.tap('#history')
    assert page.locator('.log').count()==20
    page.tap('#close')
    print('20 real rounds PASS',len(logs),'entries, paid',paid,'balance',saved['coins'],'no 21st round',flush=True)

    reset()
    begin('7')
    page.tap('#secondary')
    page.wait_for_selector('.current .ice:enabled')
    page.wait_for_timeout(1600)
    assert state()['coins']==9900 and not state()['run']['steps']
    reset()
    begin()
    page.reload()
    page.wait_for_selector('.current .ice:enabled')
    page.wait_for_timeout(1300)
    assert state()['coins']==9900 and not state()['run']['steps']
    print('Cancel, help pause, manual takeover and reload PASS',flush=True)

    # Guaranteed broken ice isolates the insufficient-balance and stop branches.
    page.add_init_script("""const random=Math.random;Math.random=()=>{
        if(!new Error().stack.includes('randomStep'))return random()
        const run=JSON.parse(localStorage.getItem('summit-limit:v1')).run
        return (run.hazards[0][0]+.1)/5
    }""")
    for coins in (100,10000):
        reset(coins)
        page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(a=>a.fill(0))")
        begin()
        if coins==10000:
            page.wait_for_function("document.getElementById('action').style.getPropertyValue('--progress')==='5%'")
            page.tap('#secondary')
        assert summary()=='1 / 20'
        assert page.inner_text('dialog h2')==('金幣不足' if coins==100 else '連玩已停止')
        page.wait_for_timeout(1200)
        assert state()['coins']==coins-100 and not state()['run']
    print('No automatic refill, stop between rounds PASS',flush=True)
    assert not errors,errors
    b.close()
