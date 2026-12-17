import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[1];BASE=__import__('os').environ.get('CHECK_BASE','http://127.0.0.1:3000');reports=[]
roots=['v1.5/site','v2/site','v2/site-mobile','v3/site','v3/site-mobile','archived-design-01/site','archived-design-02/site','archived-design-03/site']
async def main():
 async with async_playwright() as a:
  b=await a.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  for root in roots:
   for width in [390,1440]:
    p=await b.new_page(viewport={'width':width,'height':844});errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    await p.goto(f'{BASE}/{root}/christmas-star.html?lang=en',wait_until='domcontentloaded');await p.wait_for_function("document.querySelector('#luckyWheelFrame')?.contentWindow?.EventI18n")
    f=p.frame_locator('#luckyWheelFrame');await f.locator('#loading').wait_for(state='hidden')
    assert await f.locator('.cs-gift').count()==12
    if root=='v2/site-mobile':
     await p.evaluate('window.__v2mOpenMenuDrawer()');await p.locator('[data-drawer-panel]').wait_for(state='visible')
    order=await p.evaluate("""()=>{let expected=['christmas-star.html','sweet-kingdom.html','card-pack.html','blind-box.html','survival-spin.html','lucky-wheel.html','check-in.html'];let file=el=>{let value=el.getAttribute('data-nav-href')||el.getAttribute('href');try{return new URL(value,location.href).pathname.split('/').pop()}catch{return ''}};for(let start of document.querySelectorAll('[href],[data-nav-href]')){if(file(start)!=='christmas-star.html')continue;for(let parent=start.parentElement;parent;parent=parent.parentElement){let names=[...parent.querySelectorAll('[href],[data-nav-href]')].map(file).filter(x=>expected.includes(x));if(new Set(names).size===7)return [...new Set(names)]}}return []}""")
    assert order==['christmas-star.html','sweet-kingdom.html','card-pack.html','blind-box.html','survival-spin.html','lucky-wheel.html','check-in.html'],(root,order)
    if root=='v2/site-mobile':
     await p.locator('button[data-drawer-close]').click();await p.locator('[data-drawer-panel]').wait_for(state='hidden')
    assert not await f.locator('html').evaluate('(el)=>el.scrollWidth>innerWidth')
    assert await p.locator('[href*="christmas-star.html"],[data-nav-href*="christmas-star.html"]').count()>0 or root.startswith('v2/site-mobile')
    await f.locator('#btnShop').scroll_into_view_if_needed();href=await f.locator('#btnShop').get_attribute('href');assert '/'+root+'/mall.html' in href,(root,href);assert 'event=christmas_star' in href
    if root=='v3/site' and width==390:await p.screenshot(path='/tmp/christmas-cms-v3.png')
    assert not errors,(root,errors)
    reports.append({'cms':root,'viewport':[width,844],'iframeAndShop':'PASS','eventOrder':order})
    await p.goto(f'{BASE}/{root}/mall.html?event=christmas_star&lang=en',wait_until='domcontentloaded')
    button=p.locator('[data-mall-event="christmas_star"]');await button.wait_for();await p.wait_for_function("document.querySelector('[data-mall-event=christmas_star]')?.getAttribute('aria-pressed')==='true'")
    images=p.locator('.mall-promo-art img');assert await images.count()==4
    for image in await images.all():
     await image.scroll_into_view_if_needed();await image.evaluate('(img)=>img.decode()');assert 'christmas_star' in await image.get_attribute('src')
    link=p.locator('[data-mall-draw-now]').first;assert 'christmas-star.html' in await link.get_attribute('href')
    await link.click();await p.wait_for_url('**/christmas-star.html*');await p.wait_for_function("document.querySelector('#luckyWheelFrame')?.contentWindow?.EventI18n")
    reports.append({'mall':root,'viewport':[width,844],'artAndDrawNow':'PASS'});await p.close();print('PASS',root,width,flush=True)
  # Actual mobile UA must keep the new activity when v2 redirects to its mobile storefront.
  p=await b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1')
  await p.goto(f'{BASE}/v2/site/christmas-star.html?lang=en',wait_until='domcontentloaded');await p.wait_for_url('**/v2/site-mobile/christmas-star.html*')
  f=p.frame_locator('#luckyWheelFrame');await f.locator('#loading').wait_for(state='hidden');assert await f.locator('.cs-gift').count()==12
  await f.locator('#btnShop').scroll_into_view_if_needed();assert '/v2/site-mobile/mall.html' in await f.locator('#btnShop').get_attribute('href')
  reports.append({'mobileUserAgent':'iPhone Safari UA, Chromium emulation','v2Redirect':'christmas-star.html stays on Christmas activity','result':'PASS'});await p.close()
  # Three-tier gift distribution supports the wheel's full 3–12 prize range without asset changes.
  p=await b.new_page(viewport={'width':360,'height':640});await p.goto(f'{BASE}/event/20261204_christmas_star/?lang=th',wait_until='domcontentloaded');await p.locator('#loading').wait_for(state='hidden')
  await p.screenshot(path='/tmp/christmas-th-12-prizes.png')
  for count in range(12,2,-1):
   if count<12:await p.keyboard.press('Control+Alt+ArrowDown')
   assert await p.locator('.cs-gift').count()==count
   assert await p.locator('.cs-tier').count()==3
   errors=await p.locator('.cs-gift').evaluate_all('els=>els.map(el=>{let t=document.querySelector("#wheelDisc").getBoundingClientRect(),g=el.getBoundingClientRect(),h=el.dataset.hook.split(",").map(Number);return Math.max(Math.abs(g.x+g.width/2-t.x-t.width*h[0]/680),Math.abs(g.y+g.height*.1-t.y-t.height*h[1]/800))})')
   assert max(errors)<.2,(count,errors)
  await p.locator('.cs-gift-button').first.click();assert await p.locator('#toast').is_visible()
  reports.append({'prizeDistribution':'3–12 across exactly 3 tiers; full name on gift activation','result':'PASS'});await p.close()
  await b.close()
 (ROOT/'event/20261204_christmas_star/docs/CMS_VALIDATION.json').write_text(json.dumps(reports,indent=2)+'\n')
 print('PASS',len(reports),'CMS/mall/distribution cases')
asyncio.run(main())
