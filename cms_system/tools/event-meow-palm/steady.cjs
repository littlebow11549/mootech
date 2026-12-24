// Compares where everything sits in each language: node steady.cjs <base url> [width x height] [limit px]
// A line of text on its own may be longer or shorter, as long as its left edge or its middle stays.
const { chromium } = require('playwright');
const [base, size = '390x664', limit = '1'] = process.argv.slice(2), [width, height] = size.split('x').map(Number), LANGS = ['en', 'ko', 'th', 'zh'];
const PARTS = {
  coin: '.mp-marquee,#soundTop,[data-wallet] > *,#coinNotice,.mp-coinplate,#coin,#nav,#nav button', select: '.mp-marquee,#selectBack,[data-wallet] > *,#carousel,#stageName,#thumbs > *,.mp-deck,#start',
  menu: '#menuHead,#menuBack,#menuBody > *,#menuBody .mp-row,#menuBody .mp-tiers > *,#menuBody .mp-stats > *,#menuBody .mp-kinds > *,#menuBody .mp-field,#menuBody .mp-reset,#menuBody .mp-soundrow,#menuBody .mp-offers > *,#menuBody .mp-card-box > *,.mp-recordsfoot .mp-main,#shopActs > *',
  vault: '#vault h2,#vault .mp-chip,#vault .mp-slot,#vault .mp-exchange > *,#vault button,#vaultStage,#vaultNotice', play: '#hudTop,#hudTop > *,#skills > *,#mpBar,#stick,#viewKey',
  paused: '.mp-panel,.mp-panel > *', result: '#result h2,#result .mp-score,#result button,#result .mp-tally > *,#result .mp-gain', draw: '#draw h2,#draw .mp-prizes,#draw button'
};
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), seen = {}; let bad = 0;
  await Promise.all(LANGS.map(async lang => {
    const c = await b.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }); if (lang === 'zh') await c.addInitScript(() => sessionStorage.setItem('event-zh-preview', '1'));
    const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', lang, e.message));
    await p.goto(`${base}/event/20261223_meow_palm/?dev=1&coins=20&shop=page&lang=${lang}`); await p.waitForFunction(() => window.MeowPalm && MeowPalm.view, null, { timeout: 90000 }); await p.waitForTimeout(800);
    const note = async (name, part) => { await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250); (seen[name] = seen[name] || {})[lang] = await p.evaluate(q => { const body = document.getElementById('menuBody'), down = body ? body.scrollTop : 0, n = {}; return Object.fromEntries([...document.querySelectorAll(q)].filter(e => e.getClientRects().length && !e.closest("details:not([open]) > .mp-foldbody")).map(e => { const r = e.getBoundingClientRect(), k = (e.id && '#' + e.id) || e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]; n[k] = (n[k] || 0) + 1; return [k + (n[k] > 1 ? ':' + n[k] : ''), [r.x, r.y + (body && body.contains(e) ? down : 0), r.width, r.height].map(Math.round)]; })); }, PARTS[part]); };
    const tap = q => p.evaluate(q => document.querySelector(q).click(), q), at = s => p.waitForFunction(s => MeowPalm.screen === s, s, { timeout: 90000 });
    await note('home', 'coin'); for (const [tab, name] of [['rules', 'guide'], ['settings', 'settings'], ['history', 'records']]) { await tap(`[data-tab=${tab}]`); await p.waitForTimeout(700); await note(name, 'menu'); } await tap('[data-kind=credit]'); await p.waitForTimeout(600); await note('records credit', 'menu'); await tap('#recordsBack');
    await p.evaluate(() => document.querySelector('[data-tab=collection]').click()); await at('vault'); await note('collection', 'vault'); await p.evaluate(() => document.querySelector('#vaultActs button').click()); await p.waitForTimeout(300);
    if (await p.evaluate(() => MeowPalm.screen) !== 'coin') await tap('[data-tab=home]'); await tap('.mp-plus'); await p.waitForTimeout(500); await note('shop', 'menu'); await p.evaluate(() => (document.querySelector('#menuBack:not([hidden])') || document.querySelector('#shopActs button:last-child')).click()); await p.waitForTimeout(300);
    if (await p.evaluate(() => MeowPalm.screen) !== 'coin') await p.evaluate(() => document.querySelector('[data-tab=home]').click());
    await p.waitForTimeout(500); await tap('#coin'); await at('select'); await p.waitForTimeout(600); await note('stage choice', 'select'); await p.evaluate(() => MeowPalm.manual(true)); await tap('#start'); await at('play'); await p.evaluate(() => MeowPalm.step(0.05)); await note('round', 'play');
    await p.evaluate(() => MeowPalm.manual(false)); await tap('#btnPause'); await at('paused'); await note('pause', 'paused'); await tap('#resume'); await at('play'); await p.evaluate(() => { MeowPalm.round.score = 230; MeowPalm.round.t = 59.98; }); await p.waitForSelector('#toDraw:not([disabled]), #again:not([disabled])', { timeout: 60000 }); await p.waitForTimeout(1500); await note('result', 'result'); await c.close();
  }));
  for (const [name, by] of Object.entries(seen)) { const first = by.en, out = []; for (const k of Object.keys(first)) { const off = LANGS.slice(1).map(l => by[l][k] ? by[l][k].map((v, i) => v - first[k][i]) : null); const text = /^h2|Title$|#toHome/.test(k), far = o => text ? Math.abs(o[1]) > +limit || Math.min(Math.abs(o[0]), Math.abs(o[0] + o[2] / 2)) > +limit : o.some(v => Math.abs(v) > +limit); if (off.some(o => !o || far(o))) out.push(`  ${k} [${first[k]}] ` + off.map((o, i) => LANGS[i + 1] + ' ' + (o ? o.join(',') : 'missing')).join(' | ')); } bad += out.length; console.log((out.length ? 'MOVES ' : 'PASS ') + name + ' ' + Object.keys(first).length); out.forEach(l => console.log(l)); }
  await b.close(); process.exitCode = bad ? 1 : 0;
})().catch(e => { console.log('STOP', e.message.slice(0, 400)); process.exit(1); });
