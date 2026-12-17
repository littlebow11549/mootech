const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = (process.env.CHECK_BASE || 'http://127.0.0.1:8900').replace(/\/$/, '');
const events = [
  ['20261111_lucky_wheel', 'lucky-wheel'], ['20261111_survival_spin', 'survival-spin'],
  ['20261118_card_pack', 'card-pack'], ['20261118_blind_box', 'blind-box']
];
const sites = ['v1.5/site', 'v2/site', 'v2/site-mobile', 'v3/site', 'v3/site-mobile', 'archived-design-01/site', 'archived-design-02/site', 'archived-design-03/site', 'v4/site'];
const labels = { en: 'Shop Now', ko: '상점에서 구매', th: 'ซื้อที่ร้านค้า' };
const accessibleLabels = { en: 'Shop Now', ko: '상점에서 구매', th: 'ซื้อที่ร้านค้า' };
const screenshots = process.env.CHECK_OUTPUT || '/tmp/event-shop';
fs.mkdirSync(screenshots, { recursive: true });

(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const report = [];
  async function page(width = 390, setup, height = 900) {
    const p = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce', ignoreHTTPSErrors: true });
    p.setDefaultTimeout(15000);
    if (setup) await p.addInitScript(setup.code, setup.arg);
    return p;
  }
  function configure(options) {
    return { arg: options, code: options => {
      Object.defineProperty(window, 'EVENT_CONFIG', { configurable: true, set(cfg) {
        Object.defineProperty(window, 'EVENT_CONFIG', { value: cfg, configurable: true, writable: true });
        if (options.shopUrl) cfg.shopUrl = options.shopUrl;
        if (options.empty) { cfg.defaultContent.freeSpins = 0; cfg.defaultContent.freeOpens = 0; }
      }});
    }};
  }
  try {
    for (const [event] of events) {
      for (const [width, height] of [[320,568], [360,640], [390,844], [1440,900]]) for (const locale of ['en', 'ko', 'th']) {
        const p = await page(width, undefined, height), errors = [];
        p.on('pageerror', e => errors.push(e.message));
        await p.goto(`${base}/event/${event}/?lang=${locale}`);
        await p.locator('#loading').waitFor({ state: 'hidden' });
        const link = p.locator('#btnShop');
        assert.equal(await link.count(), 1);
        assert.equal(await link.innerText(), labels[locale]);
        assert.equal(await link.getAttribute('aria-label'), accessibleLabels[locale]);
        const shopBox = await link.boundingBox();
        const primary = await p.locator(event.includes('wheel') || event.includes('spin') ? '#btnAutoSpin' : '#btnAction').boundingBox();
        const ticker = await p.locator('#ticker').boundingBox();
        assert(shopBox.y >= primary.y + primary.height - 1, 'Shop must follow the main action');
        assert(shopBox.y + shopBox.height <= ticker.y + 1, 'Shop must precede the ticker');
        const sound = await p.locator('#btnSound').evaluate(e => { const r=e.getBoundingClientRect(), top=e.closest('.ev-topbar').getBoundingClientRect(); return {right:r.right,edge:top.right}; });
        assert(Math.abs(sound.edge-sound.right-16)<1, 'Sound must be rightmost');
        let url = new URL(await link.getAttribute('href'));
        assert(url.pathname.endsWith('/v2/site/mall.html')); assert.equal(url.searchParams.get('lang'), locale);
        assert.equal(await link.getAttribute('target'), '_self');
        assert((await link.evaluate(e => getComputedStyle(e).backgroundImage)).includes('_btn-primary.webp'));
        assert(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)));
        if (width === 390 && locale === 'en') {
          await p.evaluate(() => EventI18n.setLocale('th'));
          assert.equal(await link.innerText(), labels.th);
          assert.equal(new URL(await link.getAttribute('href')).searchParams.get('lang'), 'th');
          await p.evaluate(() => EventI18n.setLocale('en'));
        }
        await link.scrollIntoViewIfNeeded();
        const rect = await link.boundingBox(); assert(rect.height >= 44);
        assert(await link.evaluate(e => { const r=e.getBoundingClientRect(); return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('#btnShop') === e; }), 'Shop is covered');
        if (width === 390) await p.screenshot({ path: `${screenshots}/${event}-${locale}.png` });
        await Promise.all([p.waitForURL(u => u.pathname.endsWith('/v2/site/mall.html'), { waitUntil: 'domcontentloaded' }), link.click()]);
        assert.deepEqual(errors, []);
        report.push({ event, width, locale, standaloneNavigation: true, actionRow: true, soundRightmost: true });
        await p.close();
      }
      console.log('PASS standalone: three languages, 320/360/390/1440 action-row order, sound right and mall navigation', event);
    }
    for (const site of sites) for (const [event, slug] of events) {
      const p = await page(390, undefined, 640);
      await p.goto(`${base}/${site}/${slug}.html`);
      const frame = p.frameLocator('#luckyWheelFrame');
      await frame.locator('#loading').waitFor({ state: 'hidden' });
      const link = frame.locator('#btnShop');
      const sound = await frame.locator('#btnSound').evaluate(e => { const r=e.getBoundingClientRect(), top=e.closest('.ev-topbar').getBoundingClientRect(); return {right:r.right,edge:top.right}; });
      assert(Math.abs(sound.edge-sound.right-16)<1, 'Embedded sound must be rightmost');
      assert(new URL(await link.getAttribute('href')).pathname.endsWith(`/${site}/mall.html`));
      assert.equal(await link.getAttribute('target'), '_parent');
      await Promise.all([p.waitForURL(u => u.pathname.endsWith(`/${site}/mall.html`), { waitUntil: 'domcontentloaded' }), link.click()]);
      report.push({ event, site, embeddedNavigation: true }); await p.close();
      if (event === events.at(-1)[0]) console.log('PASS all four actual embedded events navigate their host storefront', site);
    }
    for (const [event] of events) {
      const p = await page(390, configure({ empty: true, shopUrl: 'javascript:alert(1)' }));
      await p.goto(`${base}/event/${event}/?lang=ko`); await p.locator('#loading').waitFor({ state: 'hidden' });
      assert.equal((await p.locator('#chances').innerText()).trim(), '0');
      const link = p.locator('#btnShop'); assert(await link.isEnabled());
      assert(new URL(await link.getAttribute('href')).pathname.endsWith('/v2/site/mall.html'));
      await link.scrollIntoViewIfNeeded(); await link.focus();
      await Promise.all([p.waitForURL(u => u.pathname.endsWith('/v2/site/mall.html'), { waitUntil: 'domcontentloaded' }), p.keyboard.press('Enter')]);
      await p.close();
      const custom = await page(390, configure({ shopUrl: `${base}/archived-design-03/site/mall.html?source=event` }));
      await custom.goto(`${base}/event/${event}/?lang=th`); await custom.locator('#loading').waitFor({ state: 'hidden' });
      let url = new URL(await custom.locator('#btnShop').getAttribute('href'));
      assert(url.pathname.endsWith('/archived-design-03/site/mall.html')); assert.equal(url.searchParams.get('source'), 'event'); assert.equal(url.searchParams.get('lang'), 'th');
      await Promise.all([custom.waitForURL(u => u.pathname.endsWith('/archived-design-03/site/mall.html'), { waitUntil: 'domcontentloaded' }), custom.locator('#btnShop').click()]);
      await custom.close(); report.push({ event, depleted: true, unsafeUrlRejected: true, keyboardNavigation: true, customUrl: true });
    }
    const nested = await page();
    await nested.route(`${base}/v2/studio/shop-test.html`, route => route.fulfill({ contentType: 'text/html', body: '<iframe id="preview" style="width:390px;height:900px" src="../site/lucky-wheel.html"></iframe>' }));
    await nested.goto(`${base}/v2/studio/shop-test.html`);
    const embedded = nested.frameLocator('#preview').frameLocator('#luckyWheelFrame');
    await embedded.locator('#loading').waitFor({ state: 'hidden' }); await embedded.locator('#btnShop').click();
    await nested.waitForFunction(() => document.querySelector('#preview').contentWindow.location.pathname.endsWith('/v2/site/mall.html'));
    assert(new URL(nested.url()).pathname.endsWith('/v2/studio/shop-test.html')); await nested.close();
    report.push({ studioPreviewPreserved: true });
    console.log('PASS zero chances, unsafe/configured URLs, keyboard access and nested studio preview');
    fs.writeFileSync(`${screenshots}/report.json`, JSON.stringify(report, null, 2));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
