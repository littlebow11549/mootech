"""Exercise mixed weather from the real buttons, without a runtime debug switch.
python3 qa/storm_routes.py http://localhost:3000/event/20261230_summit_limit/ /tmp/routes
"""
from pathlib import Path
import json
import shutil
import sys

from playwright.sync_api import sync_playwright

url,out=sys.argv[1],Path(sys.argv[2])
out.mkdir(exist_ok=True,parents=True)
errors=[]
# Leave the wall and effects alone. Intercept only the draw for each scripted
# event and, for auto play, its selection of a block on the current wall.
script="""()=>{
  window.moves=[]
  window.count=0
  window.pans=[]
  window.cues=[]
  const native=Math.random,start=AudioBufferSourceNode.prototype.start
  const pan=AudioParam.prototype.linearRampToValueAtTime
  AudioParam.prototype.linearRampToValueAtTime=function(value,time){
    if(Math.abs(value)===.65)pans.push(value)
    return pan.apply(this,arguments)
  }
  AudioBufferSourceNode.prototype.start=function(t,o,d){
    if(Math.round(this.buffer.duration)===15)cues.push(o)
    return start.apply(this,arguments)
  }
  Math.random=()=>{
    if(!moves.length)return native()
    const trace=new Error().stack
    const jump=trace.includes('Climb.jump')
    if(!jump&&!trace.includes('randomStep'))return native()
    const run=JSON.parse(localStorage.getItem('summit-limit:v1')).run
    const n=run.steps.length,m=moves[0]
    if(jump){
      moves.shift()
      count++
      return m==='slide'?.015:m==='left'?(9+2*n)/100:m==='right'?(15+3*n)/100:.97
    }
    const dx=m==='left'?-1:m==='right'?1:0
    const x=[2,3,1].find(x=>!run.hazards[n].includes(x+dx))
    return (x+.2)/5
  }
}"""
def state():
    return page.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1'))")
def shot(name):
    page.screenshot(path=out/(name+'.png'))
def ready():
    page.wait_for_selector('.current .ice:enabled')
def moves(*sequence):
    page.evaluate('a=>window.moves=a',list(sequence))
def auto(*sequence):
    moves(*sequence)
    page.tap('#secondary')
    page.select_option('#goal','2')
    page.tap('#confirm')
def pick(x,scene):
    ready()
    moves(scene)
    page.locator('.current .ice').nth(x).tap()
def callout(kind):
    page.wait_for_selector('#stage[data-incident='+kind+'] #notice')
def expected(x):
    return page.evaluate("""x=>{
      const c=el=>{const box=el.getBoundingClientRect();return box.left+box.width/2}
      const last=[...document.querySelectorAll('.visited')].at(-1)
      return last?.cellIndex===x&&Math.abs(c(last)-c(document.querySelector('#hero')))<1
    }""",x)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
    page.add_init_script('('+script+')()')
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
    page.set_default_timeout(26000)
    page.goto(url+'?lang=zh')
    page.wait_for_selector('#stage.equipped:not([inert])')
    page.wait_for_function('performance.getEntriesByType("resource").filter(e=>e.name.includes(".mp3")).length===3')
    auto('clear','slide','left','right')
    callout('avalanche')
    page.wait_for_timeout(650)
    shot('auto-slide')
    page.wait_for_function("document.querySelector('#action').style.getPropertyValue('--progress')==='5%'")
    page.tap('#secondary')
    page.wait_for_selector('dialog[open] .auto-summary')
    log=state()['logs'][0]
    assert [a and a['kind'] for a in log['events']]==[None,'avalanche','blizzard','blizzard']
    assert log['paid']==150 and log['steps']==2 and state()['coins']==10050
    assert page.evaluate('count===4 && pans.length===2 && pans[0]===-.65 && pans[1]===.65')
    print('Auto clear → slide to camp → left → right → 150. One entry, four draws, stereo pan both ways PASS',flush=True)
    page.tap('#close')
    auto('left','clear')
    callout('blizzard')
    page.tap('#secondary')
    ready()
    page.wait_for_timeout(940)
    assert page.evaluate('count===5') and len(state()['run']['steps'])==1
    assert expected(state()['run']['events'][0]['to'])
    assert state()['coins']==9950
    page.tap('#secondary')
    scout=state()['run']['scout']
    assert scout['row']==1
    wall=state()['run']['hazards']
    pick((scout['column']+1)%5,'slide')
    callout('avalanche')
    page.reload()
    ready()
    run=state()['run']
    assert run['scout']==scout and run['hazards']==wall and not run['steps']
    assert run['events'][-1]['kind']=='avalanche'
    assert state()['coins']==9950 and page.locator('#secondary').is_disabled()
    pick(next(i for i in range(5) if i not in wall[0]),'clear')
    ready()
    assert page.locator('.current .trap:disabled').evaluate('e=>e.cellIndex')==scout['column']
    assert page.locator('#chance').inner_text()=='100%'
    shot('scout-survived')
    print('Stop auto mid-wind → scout → reload mid-slide → same wall, same scout, same entry PASS',flush=True)
    hazard=scout['column']
    origin=hazard+1 if hazard<4 else 3
    pick(origin,'left' if origin>hazard else 'right')
    callout('blizzard')
    assert page.locator('.wind-target.trap').evaluate('e=>e.cellIndex')==hazard
    page.wait_for_timeout(660)
    shot('scouted-wind')
    page.wait_for_selector('.broken')
    assert page.locator('.broken').evaluate('e=>e.cellIndex')==hazard
    page.wait_for_selector('dialog[open] .fall')
    assert state()['logs'][0]['paid']==0 and state()['coins']==9950
    assert page.evaluate('cues.filter(x=>x===5.52).length===1')
    print('Wind from a safe block to marked ice → exact break column, one crack, no payout PASS',flush=True)
    page.tap('#confirm')
    for row in range(7):
        ready()
        h=state()['run']['hazards'][row][0]
        # First aim at an unmarked hazard, then alternate incoming headings.
        if row==0:
            x=h
            m='left' if h>=2 else 'right'
        else:
            m='left' if row%2 else 'right'
            dx=-1 if m=='left' else 1
            x=next(i for i in [2,1,3] if i+dx!=h)
        dest=x+(-1 if m=='left' else 1)
        pick(x,m)
        callout('blizzard')
        page.wait_for_timeout(380)
        if row==3:page.set_viewport_size(dict(width=320,height=568))
        if row==5:page.set_viewport_size(dict(width=390,height=844))
        page.wait_for_timeout(240)
        assert page.locator('.wind-target').evaluate('e=>e.cellIndex')==dest
        is_left=m=='left'
        assert page.locator('.summit svg').evaluate("e=>getComputedStyle(e).scale.startsWith('-1')")==is_left
        assert page.locator('#windCue').evaluate("""el=>{
          const r=el.getBoundingClientRect()
          const box=q=>document.querySelector(q).getBoundingClientRect()
          const a=box('.wind-target'),b=box('.wind-origin')
          return Math.abs((r.left+r.right)/2-(a.left+b.right)/2)<r.width*.27 &&
            r.top>box('#history').bottom &&
            (r.bottom<box('#notice').top || (r.top>box('#notice').bottom && box('#hero').top>box('#notice').bottom))
        }""")
        shot('gust-'+str(row+1))
        if row!=6:
            ready()
            assert expected(dest)
            assert state()['run']['steps'][-1]==dest
    page.wait_for_selector('dialog[open] .win')
    log=state()['logs'][0]
    assert log['paid']==500 and len(log['events'])==7 and state()['coins']==10350
    assert page.evaluate('cues.filter(x=>x===8.6).length===1')
    (out/'runs.json').write_text(json.dumps(state()['logs'],indent=2))
    print('Wind saves a bad pick → seven safe deflections → 500, arrow and flags through resize, one summit cue PASS',flush=True)
    browser.close()
assert not errors,errors
