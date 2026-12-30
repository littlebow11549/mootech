"""Exercise a genuine in-game fall using a saved board with a known trap.
python3 qa/fracture.py http://127.0.0.1:3215/event/20261230_summit_limit/ /tmp/shots
"""
import json,shutil,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url,out=sys.argv[1],Path(sys.argv[2])
out.mkdir(exist_ok=True,parents=True)
errors=[]
record="""() => {
 window.log=[];
 const watch=new MutationObserver(records=>{
   for(const {target} of records){
     if(target.id!=='fracture')continue;
     const f=+target.dataset.frame;
     if(!Number.isFinite(f)||log.at(-1)?.frame===f)continue;
     const ice=document.querySelector('.broken').getBoundingClientRect(),canvas=target.getBoundingClientRect();
     const dx=ice.x+ice.width/2-canvas.x-canvas.width/2;
     const dy=ice.y+ice.height/2-canvas.y-canvas.height*156/384;
     log.push({frame:f,source:target.dataset.source,time:performance.now(),dx,dy});
   }
 });
 watch.observe(document.body,{attributes:true,subtree:true,attributeFilter:['data-frame']})
}"""

def trial(size,steps,column,mode):
    width,height=size
    opts=dict(viewport=dict(width=width,height=height),is_mobile=width<600,has_touch=True)
    if mode=='atlas' and width==390:
        opts.update(record_video_dir=out/'video',record_video_size=opts['viewport'])
    if mode=='reduced':opts['reduced_motion']='reduce'
    ctx=browser.new_context(**opts)
    if mode=='vector':ctx.route('**/*VFX001*',lambda route:route.abort())
    page=ctx.new_page()
    page.set_default_timeout(20000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
    save=dict(coins=9900,level=0,stake=100,logs=[],run=dict(steps=[1,3,0,2,1,3][:steps],scout=None,hazards=[[column if i==steps else 4] for i in range(7)]))
    page.add_init_script("localStorage.setItem('summit-limit:v1',JSON.stringify("+json.dumps(save)+"))")
    page.goto(url+'?lang=zh')
    # Hold weather clear for this isolated route. incidents.py covers random displacement.
    page.evaluate("Object.values(EVENT_CONFIG.mountainEvents).forEach(rows=>rows.fill(0))")
    page.wait_for_selector('.current .ice:enabled')
    page.evaluate("document.fonts.ready")
    assert page.evaluate("document.fonts.check('500 23px \"Summit Round\"','開始攀登')")
    if mode=='atlas':
        page.wait_for_function('performance.getEntriesByType("resource").some(e=>e.name.includes("VFX001"))')
    page.evaluate(record)
    page.wait_for_timeout(580)
    page.locator('.current .ice').nth(column).tap()
    page.evaluate("document.querySelectorAll('.current button').forEach(el=>el.click())")
    if mode!='reduced':
        page.wait_for_selector('#fracture')
        assert not page.locator('dialog[open]').count()
        if mode=='vector':
            page.set_viewport_size({'width':375,'height':730})
    page.wait_for_selector('dialog[open] .fall')
    page.wait_for_timeout(460)
    log=page.evaluate("window.log")
    state=page.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1'))")
    assert len(state['logs'])==1 and state['logs'][0]['kind']=='fall' and state['coins']==9900
    assert not page.locator('#fracture').count() and not page.locator('.broken svg:visible').count()
    if mode=='reduced':assert not log
    else:
        assert [item['frame'] for item in log]==list(range(36)),log
        assert all(item['source']==mode for item in log)
        assert max(abs(item['dx']) for item in log)<4
        assert max(abs(item['dy']) for item in log)<1
        (out/f'{mode}{width}.json').write_text(json.dumps(log))
    page.tap('#confirm')
    page.wait_for_selector('.current .ice:enabled')
    assert page.locator('#hero').evaluate("el=>getComputedStyle(el).opacity==='1' && el.className===''")
    assert page.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1')).coins")==9800
    print(mode,size,steps,column,len(log),'frames',round(log[-1]['time']-log[0]['time']) if log else 0, 'ms, restart PASS',flush=True)
    ctx.close()
    if opts.get('record_video_dir'):page.video.save_as(out/'fall.webm')

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    trial((390,844),3,2,'atlas')
    trial((1440,900),6,4,'atlas')
    trial((320,568),0,0,'vector')
    trial((360,640),1,4,'reduced')
    browser.close()
assert not errors, errors
