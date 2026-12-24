// The countdown of every mode, with a mouse: nothing in the HUD may lie over the box that lists the keys. Usage: node opening.cjs <base-url>
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); let bad = 0;
  for (const [w, h] of [[480, 800], [390, 664], [1280, 720]]) for (const [mode, id] of [['party', 'partyCoins'], ['challenge', 'coinTen'], ['normal', 'coin']]) {
    const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); p.on('pageerror', e => { bad++; console.log('FAIL page error', e.message); });
    await p.goto(process.argv[2] + '/event/20261223_meow_palm/?dev=1&shop=page&coins=60&lang=en'); await p.waitForFunction(() => window.MeowPalm && MeowPalm.view, null, { timeout: 90000 });
    await p.click('#' + id); await p.waitForFunction(() => MeowPalm.screen === 'select', null, { timeout: 60000 }); if (mode === 'challenge') await p.click('#modes [data-mode=challenge]');
    await p.click('#start'); await p.waitForFunction(() => MeowPalm.screen === 'ready', null, { timeout: 120000 }); await p.waitForTimeout(150);
    const look = () => p.evaluate(() => { const vis = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }), k = document.getElementById('gateKeys'), a = k.getBoundingClientRect(), ladder = document.getElementById('ladder');
      return { mode: MeowPalm.round.mode, keys: vis(k), ladder: vis(ladder), over: vis(k) ? [...document.querySelectorAll('#hud *')].filter(e => vis(e) && !e.children.length).filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && r.left < a.right - 1 && r.right > a.left + 1 && r.top < a.bottom - 1 && r.bottom > a.top + 1; }).map(e => (e.id || e.className || e.tagName) + '').slice(0, 6) : [] }; });
    const r = await look(); if (process.argv[3]) await p.screenshot({ path: `${process.argv[3]}/${w}_${mode}.png` });
    await p.waitForFunction(() => MeowPalm.screen === 'play', null, { timeout: 60000 }); await p.waitForTimeout(700); const q = await look(), ok = !r.over.length && (h < 631 || r.keys) && q.ladder === (mode === 'party'); if (!ok) bad++;
    console.log(ok ? 'PASS' : 'FAIL', w, h, mode, JSON.stringify(r), 'playing', JSON.stringify(q)); await c.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('STOP', e.message.slice(0, 400)); process.exit(1); });
