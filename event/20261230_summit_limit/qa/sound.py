"""Check the actual Web Audio buffers, cue order, mute and timing in Chromium.
    python3 qa/sound.py http://127.0.0.1:3215/event/20261230_summit_limit/
"""
from pathlib import Path
import sys,shutil
from playwright.sync_api import sync_playwright

url=sys.argv[1].rstrip('/')+'/'
probe="""() => {
    window.cues=[];
    const start=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(when,offset=0,duration){
        cues.push({t:performance.now(),length:this.buffer.duration,offset,duration,loop:this.loop});
        window.engine=this.context;
        return start.apply(this,arguments);
    };
    const connect=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(dest){
        if(dest instanceof AudioDestinationNode){
            window.master=this;
            window.meter=this.context.createAnalyser();
            meter.fftSize=4096;
            connect.call(this,meter);
            window.loudness=()=>{
                const data=new Float32Array(meter.fftSize);
                meter.getFloatTimeDomainData(data);
                return Math.max(...data.map(Math.abs))
            }
        }
        return connect.apply(this,arguments)
    };
}"""
def wait_track(page,offset):
    page.wait_for_function('off=>cues.some(c=>Math.round(c.length)==14&&c.offset===off)',arg=offset)
def ready(page):
    page.wait_for_selector('.current .ice:enabled')
def step(page,fail=False):
    ready(page)
    run=page.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1')).run")
    i=len(run['steps'])
    col=next(x for x in range(5) if (x in run['hazards'][i])==fail)
    page.locator('.current .ice').nth(col).tap()
def test_voice(browser,lang):
    page=browser.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
    page.set_default_timeout(16000)
    page.add_init_script('('+probe+')()')
    page.on('pageerror',lambda e: errors.append(str(e)))
    requests=[]
    page.on('request',lambda r:requests.append(r.url) if '.mp3' in r.url else None)
    page.goto(url+'?lang='+lang)
    # Hold weather clear for this isolated route. incidents.py covers random displacement.
    page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    page.wait_for_function('performance.getEntriesByType("resource").filter(e=>e.name.includes(".mp3")).length===3')
    assert page.evaluate("!window.engine && !window.master && cues.length===0")
    assert len(requests)==3 and sum('guide-'+lang in r for r in requests)==1
    page.tap('#action')
    wait_track(page,0)
    page.wait_for_function('cues.some(c=>c.loop&&Math.round(c.length)===18)&&loudness()>.01')
    assert page.evaluate("engine.state==='running'")
    page.tap('#secondary')
    wait_track(page,2)
    step(page)
    ready(page)
    page.tap('#action')
    wait_track(page,10)
    page.locator('dialog[open] .cash').wait_for()
    if lang=='zh':
        page.tap('#confirm')
        for i in range(7):
            step(page)
            if i==2:wait_track(page,4)
            if i==5:wait_track(page,6)
        wait_track(page,12)
        page.locator('dialog[open] .win').wait_for()
        page.tap('#confirm')
        step(page,True)
        wait_track(page,8)
        page.locator('dialog[open] .fall').wait_for()
        assert page.evaluate("cues.filter(c=>c.loop).length===1")
        impact=page.evaluate("cues.find(c=>c.offset===5.52).t-cues.find(c=>c.offset===4.9).t")
        assert 180<impact<1250,impact
        print('Seven guide cues / glacier loop / impact %.0f ms PASS'%impact,flush=True)
    page.tap('#close')
    page.tap('#plus')
    page.tap('#minus')
    if lang=='zh':
        offsets=page.evaluate('cues.filter(c=>Math.round(c.length)===15).map(c=>c.offset)')
        assert {0,.55,1.1,1.7,2.3,3.9,4.9,5.52,7.1,7.6,8.6}.issubset(offsets),offsets
        assert offsets.count(7.6)==8 and offsets.count(7.1)==9,offsets
        assert offsets.count(8.6)==offsets.count(3.9)==offsets.count(5.52)==1
        print('Press x9, success x8, summit, cash and shatter distinct PASS',flush=True)
    page.tap('#btnSound')
    page.wait_for_function("engine.state==='suspended'&&master.gain.value<.05")
    before=page.evaluate('cues.length')
    page.tap('#action')
    ready(page)
    assert page.evaluate('cues.length')==before
    page.reload()
    page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    ready(page)
    assert page.locator('#btnSound').get_attribute('aria-pressed')=='false'
    assert len(requests)==3
    page.tap('#btnSound')
    page.wait_for_function("window.engine?.state==='running' && cues.some(c=>c.loop) && loudness()>.001")
    page.tap('#secondary')
    wait_track(page,2)
    page.tap('#btnSound')
    page.tap('#btnSound')
    page.wait_for_timeout(150)
    assert page.evaluate("engine.state==='running' && master.gain.value>.9 && document.querySelectorAll('.tap-wave').length<=2")
    page.close()
    print(lang,'selected guide only / audible output / mute / reload / restore PASS',flush=True)

errors=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for lang in ['zh','en','ja','ko','th']:test_voice(b,lang)
    p=b.new_page(reduced_motion='reduce')
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.add_init_script('window.AudioContext=undefined;window.webkitAudioContext=undefined')
    p.goto(url+'?lang=zh')
    # Hold weather clear for this isolated route. incidents.py covers random displacement.
    p.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    p.click('#action')
    p.click('#secondary')
    p.locator('.current .ice:enabled').first.click()
    p.click('#action.collect:enabled')
    assert p.locator('dialog[open] .big').inner_text().strip()=='120'
    b.close()
assert not errors,errors
print('Web Audio unavailable / gameplay unaffected PASS')
