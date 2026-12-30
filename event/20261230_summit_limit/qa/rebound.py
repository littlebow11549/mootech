"""Check pressed and released poses on a slow paint, then play through both storms.

python3 qa/rebound.py http://localhost:3000/event/20261230_summit_limit/ /tmp/press [chromium|webkit]
The optional WebKit run uses its native frame clock. Neither case changes the saved wall.
"""
from pathlib import Path
import json
import shutil
import sys

from playwright.sync_api import sync_playwright

base, target = sys.argv[1:3]
engine = sys.argv[3] if len(sys.argv) > 3 else 'chromium'
assert engine in ('chromium', 'webkit')
out = Path(target)
out.mkdir(exist_ok=True, parents=True)
errors = []
probe = """() => {
  const native = window.requestAnimationFrame.bind(window)
  document.addEventListener('click', e => {
    const hit = e.target.closest('.ice:enabled')
    if (!hit) return
    const face = hit.querySelector('.ice-face'), begin = performance.now()
    const samples = window.pressTrace = []
    // Simulate one missing paint longer than the entire normal animation.
    // Schedule all pending callbacks together, without blocking the browser.
    if (window.delayPaint) {
      const queue = []
      window.requestAnimationFrame = fn => queue.push(fn)
      setTimeout(() => {
        window.requestAnimationFrame = native
        queue.forEach(fn => native(fn))
      }, 500)
    }
    function record() {
      if (!hit.isConnected) return
      const a = hit.getBoundingClientRect(), b = face.getBoundingClientRect()
      samples.push({ms: Math.round(performance.now()-begin), x:a.x, y:a.y,
        width:a.width, height:a.height, shift:b.top+b.height/2-a.top-a.height/2})
      if (performance.now()-begin < 2400) requestAnimationFrame(record)
    }
    record()
  }, true)
}"""

with sync_playwright() as pw:
    api = getattr(pw, engine)
    exe = shutil.which('chromium') if engine == 'chromium' else api.executable_path
    browser = api.launch(executable_path=exe)
    p = browser.new_page(viewport=dict(width=390, height=844), device_scale_factor=2,
                         is_mobile=True, has_touch=True, reduced_motion='no-preference')
    p.on('pageerror', lambda error: errors.append(str(error)))
    p.add_init_script('('+probe+')()')
    p.set_default_timeout(30000)
    p.goto(base+'?lang=zh')
    p.wait_for_selector('#stage.equipped')
    p.tap('#action')
    for n, (row, kind) in enumerate([(0, None), (1, 'avalanche'), (0, 'blizzard')]):
        p.wait_for_selector('.current .ice:enabled')
        traps = p.evaluate("""([row,kind,slow]) => {
          window.delayPaint = slow
          const odds = EVENT_CONFIG.mountainEvents
          odds.avalanche[row] = kind === 'avalanche' ? 100 : 0
          odds.blizzard[row] = kind === 'blizzard' ? 100 : 0
          return JSON.parse(localStorage.getItem('summit-limit:v1')).run.hazards[row]
        }""", [row, kind, engine == 'chromium' and n == 0])
        # Both possible redirected targets have to be safe on this test.
        if kind == 'blizzard':
            column = next(i for i in [2, 1, 3] if i-1 not in traps and i+1 not in traps)
        else:
            column = next(i for i in [2, 1, 3] if i not in traps)
        p.locator('.current .ice').nth(column).tap()
        if kind:
            p.wait_for_selector('[data-incident="'+kind+'"] #incident:visible')
        p.wait_for_selector('.current .ice:enabled')
        assert p.locator('#snow').get_attribute('data-ledge') == ('0' if kind == 'avalanche' else '1')
        trace = p.evaluate('pressTrace')
        name = kind or 'plain'
        (out / f'{engine}-{name}.json').write_text(json.dumps(trace, indent=2))
        if not n and engine == 'chromium':
            assert trace[1]['ms']-trace[0]['ms'] >= 450, trace[:2]
        assert len({(v['x'], v['y'], v['width'], v['height']) for v in trace}) == 1
        down = next(i for i, v in enumerate(trace) if v['shift'] > 5)
        up = next(i for i, v in enumerate(trace) if i > down and v['shift'] < -3)
        assert up < len(trace)-1 and abs(trace[-1]['shift']) < .2
        print(engine, browser.version, name, 'press %.1f, rebound %.1f, rest %.1f px PASS' %
              (max(v['shift'] for v in trace), min(v['shift'] for v in trace), trace[-1]['shift']), flush=True)
    p.tap('#action')
    p.wait_for_selector('dialog[open] .cash')
    assert p.locator('.big').inner_text().strip() == '120'
    assert p.evaluate("JSON.parse(localStorage.getItem('summit-limit:v1')).logs[0].events.map(e=>e?.kind||null)") == [None, 'avalanche', 'blizzard']
    assert not errors, errors
    print(engine, 'L1, slide to camp, blow to L1, correct history, collect 120 PASS')
    browser.close()
