"""Check restored manual play and time an identical climb at each speed in Chromium.
python3 qa/speed.py http://127.0.0.1:3238/event/20261230_summit_limit/
"""
from playwright.sync_api import sync_playwright
import shutil
import sys

url = sys.argv[1].rstrip('/') + '/?lang=zh'
errors = []

def state():
    return page.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1'))")

def restore(steps):
    page.evaluate("""steps => localStorage.setItem('summit-limit:v1', JSON.stringify({
        coins:9760, stake:100, level:0, logs:[],
        run:{steps,scout:null,hazards:Array.from({length:7},()=>[4]),events:steps.map(()=>null)}
    }))""", steps)
    page.reload()
    page.wait_for_selector('#takeover:enabled')
    page.evaluate("""()=>{
        Object.values(EVENT_CONFIG.mountainEvents).forEach(row=>row.fill(0))
        const native=Math.random
        Math.random=()=>new Error().stack.includes('randomStep') ? .45 : native()
    }""")

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url)
    page.wait_for_selector('#stage:not([inert])')
    assert not page.is_visible('#takeover')
    restore([2])
    page.tap('#secondary')
    before = state()
    assert before['run']['scout']==dict(row=1,column=4)
    page.reload()
    page.tap('#takeover')
    assert page.input_value('input[name=speed]:checked')=='1'
    assert page.input_value('input[name=rounds]:checked')=='20'
    page.tap('#confirm')
    page.wait_for_selector('#pace')
    assert page.evaluate("""()=>{
        const pace=document.querySelector('#pace')
        const rates=[pace.textContent]
        for(let i=0;i<3;i++){pace.click();rates.push(pace.textContent)}
        document.querySelector('#secondary').click()
        return rates
    }""")==['1×','2×','3×','1×']
    page.wait_for_timeout(850)
    assert state()==before and page.is_visible('#takeover') and page.is_disabled('#secondary')
    print('PASS restored climb, scout, live speed cycle, stop and unchanged wallet')

    elapsed=[]
    for speed in (1,2,3):
        restore([])
        page.tap('#takeover')
        page.check(f'input[name=speed][value="{speed}"]')
        page.select_option('#goal','1')
        page.evaluate("""()=>{
            const t=performance.now()
            const observer=new MutationObserver(()=>{
                if(JSON.parse(localStorage.getItem('summit-limit:v1')).logs.length&&document.getElementById('hint').textContent.includes('+')){
                    observer.disconnect()
                    window.cashElapsed=performance.now()-t
                }
            })
            observer.observe(document.querySelector('dialog'),{childList:true,subtree:true,attributes:true})
            document.querySelector('#confirm').click()
        }""")
        page.wait_for_function("window.cashElapsed > 0",timeout=15000)
        page.tap('#secondary')
        page.wait_for_selector('dialog[open] .auto-summary')
        assert state()["logs"][0]["events"]==[None]
        ms=page.evaluate("window.cashElapsed")
        saved=state()
        assert len(saved['logs'])==1 and saved['coins']==9880 and saved['run'] is None
        elapsed.append(ms)
        print(speed,'×',round(ms),'ms',saved['coins'],'coins')
    for speed,ms in enumerate(elapsed[1:],2):
        assert .72 < speed*ms/elapsed[0] < 1.32,elapsed
    assert elapsed[0]>elapsed[1]>elapsed[2]
    assert not errors,errors
    browser.close()
