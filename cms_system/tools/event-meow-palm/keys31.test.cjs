const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const trialPage = require('./trial-page.cjs');

(async () => {
  const dir = process.argv[3];
  fs.mkdirSync(dir, {recursive:true});
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox']});
  try {
    const page = await browser.newPage({viewport:{width:450,height:800},deviceScaleFactor:2});
    const errors = [];
    page.on('pageerror', e=>errors.push(e.message));
    await trialPage(page,process.argv[2],'dev=1&shop=page');
    const at = screen => page.waitForFunction(s=>window.MeowPalm?.screen===s,screen);
    await page.waitForFunction(()=>window.MeowPalm?.view);
    await page.evaluate(()=>{MeowPalm.manual(true); MeowPalm.seed(224); MeowPalm.choose(1)});
    await page.click('#coin');
    await at('select');
    await page.screenshot({path:path.join(dir,'Buttons.jpg'),quality:96,clip:{x:0,y:3,width:135,height:165}});
    await page.click('#selectBack');
    await at('coin');
    await page.locator('.mp-plus:visible').first().click();
    await at('menu');
    await page.click('#shopClose');
    await at('coin');
    assert.deepEqual(errors,[]);
    console.log('PASS Select back / Shop / Shop back');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
