import asyncio,json,re,hashlib,time
from pathlib import Path
from PIL import Image, ImageChops
from playwright.async_api import async_playwright
BASE=__import__('os').environ.get('CHECK_BASE','http://127.0.0.1:3000');ROOT=Path(__file__).resolve().parents[1];EVENT='20261204_christmas_star';reports=[]
async def setup(browser,locale='en',width=390,height=844,chances=10,empty=False,long=False,lose=False,duration=80):
 p=await browser.new_page(viewport={'width':width,'height':height});errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 script="""const opts=OPTS;Object.defineProperty(window,'EVENT_CONFIG',{configurable:true,set(cfg){Object.defineProperty(window,'EVENT_CONFIG',{value:cfg});cfg.spinDurationMs=opts.duration;cfg.resultHoldMs=40;cfg.idleBreathingLoops=30;window.EVENT_CONTENT={...cfg.defaultContent,freeSpins:opts.chances,prizes:opts.empty?[]:cfg.defaultContent.prizes.map((p,i)=>({...p,weight:(opts.lose?p.isLose:!p.isLose)?1:0,name:opts.long?{en:'A beautifully wrapped Christmas special reward with a very long descriptive prize name',ko:'아주 긴 이름을 가진 크리스마스 특별 선물 보상',th:'ของขวัญรางวัลพิเศษเทศกาลคริสต์มาสชื่อยาวมาก'}:p.name}))};}});""".replace('OPTS',json.dumps(dict(duration=duration,chances=chances,empty=empty,long=long,lose=lose)))
 await p.add_init_script(script);await p.goto(f'{BASE}/event/{EVENT}/?lang={locale}',wait_until='domcontentloaded');await p.locator('#loading').wait_for(state='hidden');return p,errors
async def main():
 async with async_playwright() as a:
  b=await a.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  for locale in ['en','ko','th']:
   for width,height in [(320,568),(360,640),(390,844),(1440,900)]:
    p,errors=await setup(b,locale,width,height)
    assert await p.locator('.cs-tier').count()==3
    assert await p.locator('.cs-gift').count()==12
    straight_drops=await p.locator('#giftTies').evaluate("""ties=>{
      const paths=Array.from(ties.querySelectorAll('path'));
      return [[441,289,311],[405,473,490],[451,675,694]].every(([x,start,end])=>{
        const lines=paths.filter(path=>{
          const tip=path.getPointAtLength(0);
          return tip.x===x && tip.y===start;
        });
        // The edge and highlight trace a single cord from the ring to the gift.
        return new Set(lines.map(path=>path.getAttribute('d'))).size===1 &&
          document.querySelectorAll('.cs-gift[data-hook="'+x+','+end+'"]').length===1 &&
          lines.every(path=>{
            const len=path.getTotalLength(), tip=path.getPointAtLength(len);
            return Math.abs(len-(end-start))<.01 && tip.x===x && tip.y===end;
          });
      });
    }""")
    assert straight_drops,(locale,width,'right-side gift cord is missing, forked or angled')
    center_error=await p.locator('#stage').evaluate('''stage=>{
      const center=el=>{const r=el.getBoundingClientRect();return r.left+r.width/2;};
      return Math.abs(center(stage)-center(stage.querySelector('.cs-tree')));
    }''')
    assert center_error<.5,(locale,width,'tree off the stage center',center_error)
    ticker_safe=await p.locator('#ticker').evaluate("""bar=>{
     const frame=bar.getBoundingClientRect(), track=bar.querySelector('.ev-ticker-track');
     // The green interior at text height ends around x=645 on the 690px artwork.
     return getComputedStyle(track).overflowX==='hidden' && track.getBoundingClientRect().right<=frame.left+frame.width*645/690;
    }""")
    assert ticker_safe,(locale,width,'winner text extends onto the right gold cap')
    assert await p.evaluate("""()=>Number(getComputedStyle(document.querySelector('.cs-host')).zIndex)>
      Number(getComputedStyle(document.querySelector('.cs-tree')).zIndex)""")
    gifts_visible=await p.evaluate("""()=>Array.from(document.querySelectorAll('.cs-gift-button')).every(gift=>{
      const r=gift.getBoundingClientRect();
      return [[.3,.35],[.7,.35],[.5,.65],[.3,.8],[.7,.8]].every(([x,y])=>
       gift.contains(document.elementFromPoint(r.left+r.width*x,r.top+r.height*y)));
     })""")
    assert gifts_visible,(locale,width,'gift controls overlap or leave the stage')
    assert not await p.evaluate('document.documentElement.scrollWidth>innerWidth')
    assert await p.locator('body').bounding_box() is not None
    assert await p.locator('#btnSound').evaluate('(el)=>el.getBoundingClientRect().width')==36
    for arrow in ('#btnPrev', '#btnNext', '#btnBackTop'):
     background = await p.locator(arrow).evaluate("(el) => getComputedStyle(el, '::before').backgroundImage")
     assert 'christmas_star_IMG055_arrow-frame.webp' in background, (arrow, background)
    assert not re.search('[\u4e00-\u9fff]',await p.locator('body').inner_text())
    assert await p.locator('#drawQuantity').count()==0
    layout=await p.evaluate("""()=>{let sels=['.ev-chances','#btnSpin','#btnAutoSpin','#btnSkipSpin','#btnShop'];return sels.map(s=>{let r=document.querySelector(s).getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom}})}""")
    badge,draw,auto,skip,shop=layout
    assert max(x['w']for x in layout[1:])-min(x['w']for x in layout[1:])<.2,layout
    assert max(x['h']for x in layout[1:])-min(x['h']for x in layout[1:])<.2,layout
    assert all(x['h']>=44 for x in layout[1:]),layout
    assert abs(draw['y']-auto['y'])<.2 and abs(skip['y']-shop['y'])<.2,layout
    assert abs(draw['x']-skip['x'])<.2 and abs(auto['x']-shop['x'])<.2,layout
    assert badge['bottom']<draw['y']<skip['y'] and abs(badge['x']-draw['x'])<.2,layout
    assert abs(badge['w']-(shop['x']+shop['w']-draw['x']))<.2,layout
    await p.locator('#btnAutoSpin').click();await p.locator('#resultModal').wait_for(state='visible')
    assert await p.locator('#autoResults li').count()==10
    assert await p.locator('#chances').inner_text()=='0'
    await p.locator('#btnNext').click();assert await p.locator('#resultPage').inner_text()=='2 / 10'
    canvas=await p.locator('.cs-host').bounding_box();card=await p.locator('#resultModal').bounding_box()
    # Protect the whole character canvas, including maximum hand excursions, from the reward card.
    assert card['x']+card['width']<=canvas['x']+canvas['width']*(64/600),(locale,width,card,canvas)
    if width in [360,390]:await p.screenshot(path=f'/tmp/christmas-{locale}-{width}-result.png')
    await p.locator('#btnClose').click();assert await p.locator('#resultModal').is_hidden()
    assert await p.locator('.ev-record').count()==10
    await p.reload(wait_until='domcontentloaded');await p.locator('#loading').wait_for(state='hidden');assert await p.locator('#chances').inner_text()=='0'
    assert not errors,errors;reports.append({'locale':locale,'viewport':[width,height],'singleBatchPersistence':'PASS','cardClearOfCharacter':'PASS'});await p.close()
  for options in [dict(chances=0),dict(empty=True),dict(long=True),dict(lose=True,chances=1),dict(chances=10,duration=4000)]:
   p,errors=await setup(b,**options)
   if options.get('chances')==0 or options.get('empty'):
    assert await p.locator('#btnSpin').is_disabled();assert await p.locator('#btnShop').is_visible()
   else:
    if options.get('duration')==4000:
     await p.locator('#btnAutoSpin').click();await p.locator('#btnSkipSpin').click()
    else:await p.locator('#btnSpin').dblclick()
    await p.locator('#resultModal').wait_for(state='visible')
    expected=10 if options.get('duration')==4000 else 1
    assert await p.locator('.ev-record').count()==expected
    assert await p.locator('#chances').inner_text()==str(1 if options.get('lose') else 10-expected)
   assert not errors,errors;reports.append({'scenario':options,'result':'PASS'});await p.close()
  # Real source/renderer frame cadence and all configured clip transitions, including reduced motion.
  p,errors=await setup(b);await p.wait_for_function("document.querySelector('#mascotCanvas').dataset.frame !== undefined")
  await p.evaluate('''()=>{window.framesSeen=[];let c=document.querySelector('#mascotCanvas');window.frameObserver=new MutationObserver(()=>framesSeen.push({t:performance.now(),i:Number(c.dataset.frame),clip:c.dataset.clip}));frameObserver.observe(c,{attributes:true,attributeFilter:['data-frame']});}''')
  await p.wait_for_timeout(2200);seen=await p.evaluate('framesSeen');assert 40<=len(seen)<=58,len(seen)
  assert max(x["i"]for x in seen)>=38,seen
  cadence=sorted(b["t"]-a["t"]for a,b in zip(seen,seen[1:])if b["i"]!=a["i"]);assert 30<=cadence[len(cadence)//2]<=56,cadence
  # A fresh visitor should only request the current breath and the upcoming anticipation.
  background=await p.evaluate("""()=>{
    const m=EVENT_CONFIG.mascot;
    const allowed=new Set([m.idle[0],m.spinning[0]].flatMap(src=>m.clips[src].images).concat(m.poster)
      .map(src=>new URL(src,document.baseURI).href));
    return performance.getEntriesByType('resource').filter(r=>r.name.includes('/mascot/')&&!allowed.has(r.name)).map(r=>r.name);
  }""")
  assert not background,background
  spinning=await p.evaluate("EVENT_CONFIG.mascot.spinning.map(url => url.match(/IMG[0-9]+/)[0])")
  assert spinning==['IMG084','IMG082'],spinning
  clips=await p.evaluate('EVENT_CONFIG.mascot.idle.concat(EVENT_CONFIG.mascot.spinning,EVENT_CONFIG.mascot.result)')
  # Exercise a delayed paint in every clip on the actual canvas. Start with a
  # different idle so the initial breath cannot be mistaken for the requested one.
  for src in clips[1:]+clips[:1]:
   print('checking clip',src,flush=True)
   await p.evaluate("""src=>{
     framesSeen.length=0;
     const canvas=document.querySelector('#mascotCanvas');
     const stall=new MutationObserver(()=>{
       if(canvas.dataset.clip!==src || Number(canvas.dataset.frame)!==3)return;
       stall.disconnect();
       const until=performance.now()+220;
       while(performance.now()<until){}
     });
     stall.observe(canvas,{attributes:true,attributeFilter:['data-frame']});
     return ChristmasActor.request(src);
   }""",src)
   count=await p.evaluate('src=>EVENT_CONFIG.mascot.clips[src].frameCount',src)
   await p.wait_for_function('([src,last])=>framesSeen.some(f=>f.clip===src&&f.i===last)',arg=[src,count-1],timeout=6000)
   sequence=await p.evaluate('src=>framesSeen.filter(f=>f.clip===src).map(f=>f.i)',src)
   assert sequence[:count]==list(range(count)),(src,sequence)
  wave=clips[2]
  await p.evaluate('(src)=>ChristmasActor.request(src)',wave)
  await p.wait_for_function("Number(document.querySelector('#mascotCanvas').dataset.frame)===4")
  await p.locator('.ev-info').evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
  await p.wait_for_timeout(160)
  frozen=int(await p.locator('#mascotCanvas').get_attribute('data-frame'))
  assert 4<=frozen<=7,frozen
  await p.wait_for_timeout(220)
  assert int(await p.locator('#mascotCanvas').get_attribute('data-frame'))==frozen
  await p.evaluate('framesSeen.length=0')
  await p.locator('#mascotCanvas').evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
  await p.wait_for_function('framesSeen.length>=2')
  resumed=await p.evaluate('framesSeen.slice(0,2).map(x=>x.i)')
  assert resumed==[frozen+1,frozen+2],(frozen,resumed)
  await p.emulate_media(reduced_motion='reduce');await p.wait_for_timeout(200);first=await p.locator('#mascotCanvas').get_attribute('data-frame');await p.wait_for_timeout(300);assert await p.locator('#mascotCanvas').get_attribute('data-frame')==first and int(first) in (0,5,6,9,12)
  await p.emulate_media(reduced_motion='no-preference');await p.locator('.ev-info').scroll_into_view_if_needed();await p.wait_for_timeout(200);first=await p.locator('#mascotCanvas').get_attribute('data-frame');await p.wait_for_timeout(250);assert await p.locator('#mascotCanvas').get_attribute('data-frame')==first
  reports.append({'motion':f'{len(clips)} active clips show every frame in sequence under a 220ms main-thread stall; 24fps breathing observed; reduced/offscreen stop','framesOver2200ms':len(seen),'result':'PASS'});await p.close()
  # Adding/removing one gift preserves every surviving hook, label and source prize.
  p,errors=await setup(b)
  async def hooks():
   return await p.locator('.cs-gift').evaluate_all("(items)=>Object.fromEntries(items.map(el=>[el.title,el.dataset.hook]))")
  original=await hooks()
  previous=original
  for count in list(range(11,2,-1))+list(range(4,13))+[11,10]:
   await p.keyboard.press('Control+Alt+Arrow'+('Up' if count>len(previous) else 'Down'))
   current=await hooks()
   assert len(current)==len(set(current.values()))==count,(count,current)
   assert len(current.keys() & previous.keys())==min(count,len(previous))
   assert all(current[k]==previous[k] for k in current.keys() & previous.keys())
   previous=current
  await p.reload();await p.locator('#loading').wait_for(state='hidden')
  assert await hooks()==previous
  await p.evaluate("document.dispatchEvent(new Event('ev:skin'))")
  assert await hooks()==previous
  await p.emulate_media(reduced_motion='reduce')
  assert await p.locator('.cs-snow').is_hidden()
  assert await p.locator('.cs-bulbs g').first.evaluate("e=>getComputedStyle(e).animationName")=='none'
  assert not errors,errors
  reports.append({'randomHooks':'3–12 prizes, stable survivors on add/remove, session restore, redraw','environment':'reduced motion','result':'PASS'})
  await p.close()
  # Record the actual draw on the native timeline, including an artificial
  # main-thread stall after entry and the shared neutral frames at each seam.
  p,errors=await setup(b,duration=5000)
  await p.wait_for_function("document.querySelector('#mascotCanvas').dataset.frame !== undefined")
  await p.evaluate("""()=>{const c=document.querySelector('#mascotCanvas');window.poses={};
    new MutationObserver(()=>{const src=c.dataset.clip,frame=Number(c.dataset.frame);
      (poses[src]||=[]).push(frame);
      if(src===EVENT_CONFIG.mascot.result[0] && frame===1){
        const end=performance.now()+210;while(performance.now()<end){}
      }
    }).observe(c,{attributes:true,attributeFilter:['data-frame']});}""")
  await p.locator('#btnSpin').click()
  await p.wait_for_function("poses[EVENT_CONFIG.mascot.spinning[0]]?.includes(4)")
  await p.locator('.ev-info').evaluate("el=>el.scrollIntoView({block:'end'})")
  await p.wait_for_timeout(250)
  await p.locator('#mascotCanvas').evaluate("el=>el.scrollIntoView({block:'center'})")
  await p.wait_for_function("Object.values(poses).length>=3 && document.querySelector('#mascotCanvas').dataset.clip===EVENT_CONFIG.mascot.idle[0] && poses[EVENT_CONFIG.mascot.result[0]]?.includes(15)")
  traces=await p.evaluate("()=>[poses[EVENT_CONFIG.mascot.spinning[0]],poses[EVENT_CONFIG.mascot.result[0]]]")
  wait,cheer=traces
  assert wait==list(range(24)),wait
  assert cheer==list(range(16)),cheer
  assert await p.locator('.cs-star-points circle').count()==5
  await p.emulate_media(reduced_motion='reduce')
  assert await p.locator('.cs-star-filament').evaluate("e=>getComputedStyle(e).animationName")=='none'
  assert not errors,errors
  reports.append({'reveal':'one forward wide-eye anticipation, then one full side-step cheer under a delayed callback, return to breath','star':'five LED tips and reduced motion','result':'PASS'})
  await p.close()
  # Storage rejection keeps a functional in-memory draw.
  p=await b.new_page(viewport={'width':390,'height':844});await p.add_init_script("Storage.prototype.getItem=function(){throw new Error('denied')};Storage.prototype.setItem=function(){throw new Error('denied')}")
  await p.goto(f'{BASE}/event/{EVENT}/',wait_until='domcontentloaded');await p.locator('#loading').wait_for(state='hidden');await p.locator('#btnSpin').click();await p.locator('#btnSkipSpin').click();await p.locator('#resultModal').wait_for(state='visible');reports.append({'scenario':'storage denied','result':'PASS'});await p.close()
  # Failed mandatory artwork must retain a keyboard-usable retry and inert stage.
  p=await b.new_page();await p.route('**/christmas_star_IMG039_tree.webp*',lambda route:route.abort())
  await p.goto(f'{BASE}/event/{EVENT}/',wait_until='domcontentloaded');await p.locator('.cs-retry').wait_for(state='visible');assert await p.locator('#stage').evaluate('(el)=>el.inert');await p.unroute('**/christmas_star_IMG039_tree.webp*');await p.locator('.cs-retry').click();await p.locator('#loading').wait_for(state='hidden');assert not await p.locator('#stage').evaluate('(el)=>el.inert');reports.append({'scenario':'artwork failed then retry','result':'PASS'});await p.close()
  # Compare unchanged shared layout with the wheel at the same dimensions/content.
  for w,h in [(320,568),(360,640),(390,844),(1440,900)]:
   pages=[];coords=[]
   for event in ['20261111_lucky_wheel',EVENT]:
    p=await b.new_page(viewport={'width':w,'height':h});await p.goto(f'{BASE}/event/{event}/?lang=en',wait_until='domcontentloaded');await p.locator('#loading').wait_for(state='hidden');pages.append(p)
    coords.append(await p.evaluate("Object.fromEntries(['.ev-title','.ev-period-wrap','#wheelArea'].map(s=>{let r=document.querySelector(s).getBoundingClientRect();return [s,[r.x,r.y,r.width,r.height]]}))"))
   diff={key:[round(y-x,3) for x,y in zip(coords[0][key],coords[1][key])] for key in coords[0]};assert all(abs(n)<=.1 for key,values in diff.items() for n in (values[:3] if key=='.ev-info' else values)),(w,h,diff)
   reports.append({'layoutViewport':[w,h],'sharedPositionDeltas':diff,'result':'PASS'})
   for p in pages:await p.close()
  await b.close()
 # All released clips share the same RGBA endpoint pixels.
 source=ROOT/f'event/{EVENT}/source/images/christmas_star_SRC003_continuous_motion';base=Image.open(source/'base-frame.png').convert('RGBA').tobytes()
 event = ROOT/'event'/EVENT
 sources = event/'source/images'
 sets = [(70, sources/'christmas_star_SRC005_cheer_jump/finished')]
 for number, name in enumerate(('idle-wave','idle-tree','idle-beat','anticipation','win-clap','win-arms'),71):
  sets.append((number, sources/'christmas_star_SRC007_host_performance'/(name+'-frames')))
 for number, name in [(77,'raised-palms'),(78,'listen'),(79,'win-yes')]:
  sets.append((number, sources/'christmas_star_SRC007_host_performance'/(name+'-frames')))
 for number, folder in sets:
  atlas_path = folder.parent/'listen-archived-atlas.webp' if number==78 else next((event/'assets/images/mascot').glob(f'*IMG{number:03}_*.webp'))
  atlas = Image.open(atlas_path)
  frames = sorted(folder.glob('*.png'))
  assert len(frames)==16
  hashes = set()
  for i,path in enumerate(frames):
   pixels=Image.open(path).convert('RGBA').tobytes()
   x,y=i%4*600,i//4*750
   assert atlas.crop((x,y,x+600,y+750)).tobytes()==pixels, path
   if i in (0,15): assert pixels==base,path
   if number==79 and 4<=i<=11:
    # An exposed patch under the raised elbow stays red velvet in each pose.
    cx,cy=[(333,355),(312,353),(316,357),(304,380),(311,371),(315,373),(332,370),(338,370)][i-4]
    patch=atlas.crop((x+cx-2,y+cy-2,x+cx+3,y+cy+3))
    for u in range(patch.width):
     for v in range(patch.height):
      r,g,b,a=patch.getpixel((u,v))
      assert a>=248 and g<.32*r and b<.40*r,path
   hashes.add(hashlib.sha256(pixels).digest())
  assert len(hashes)==15,folder
 reports.append({'sourceMotion':'10 archived and active native full-pose clips at 12fps, 16 frames per clip; exact common RGBA seam and lossless tiles','result':'PASS'})
 # Compare released frames against the lossless whole-pose interpolation master.
 package = sources/'christmas_star_SRC011_rabbit-anticipation'
 timeline = json.loads((package/'motion.json').read_text())
 checksums = json.loads((package/'frame-hashes.json').read_text())
 width,height = timeline['canvas']
 with Image.open(source/'base-frame.png') as shared:
  anchor = shared.convert('RGBA').resize((width,height),Image.Resampling.LANCZOS)
 anchor_hash = hashlib.sha256(anchor.tobytes()).hexdigest()
 for name,spec in timeline['actions'].items():
  count=spec['ticks'][-1]+1
  assert len(set(spec['poses']))==6
  assert len(checksums[name])==count
  assert all(a!=b for a,b in zip(checksums[name],checksums[name][1:])),name
  assert checksums[name][0]==checksums[name][-1]==anchor_hash
  for first in range(0,count,16):
   number=spec['atlas']+first//16
   path=next((event/'assets/images/mascot').glob(f'*IMG{number:03}_*.webp'))
   length=min(count-first,16)
   with Image.open(path) as atlas:
    assert atlas.size==(4*width,((length+3)//4)*height)
    for i in range(length):
     x,y=i%4*width,i//4*height
     frame=atlas.crop((x,y,x+width,y+height))
     assert hashlib.sha256(frame.tobytes()).hexdigest()==checksums[name][first+i],(name,first+i)
     if name in ('eyes','wish'):
      # The camera has a transparent gutter on all four sides in these poses.
      alpha=frame.getchannel('A')
      for gutter in ((0,0,12,height),(width-12,0,width,height),(0,0,width,6),(0,height-6,width,height)):
       assert alpha.crop(gutter).getextrema()==(0,0),(name,first+i,gutter)
     if name=='eyes':
      # Exposed star and both pairs of buttons must stay registered even at native key poses.
      for cx,cy in [(389,357),(373,420),(406,420),(373,443),(406,443)]:
       box=(cx-2,cy-2,cx+3,cy+3)
       delta=ImageChops.difference(frame.crop(box),anchor.crop(box)).getextrema()
       assert max(high for _,high in delta)<=4,(name,first+i,box,delta)
 reports.append({'anticipationAtlas':'Three whole-pose DIS clips with six source poses each at 12 fps, lossless 768×960 playback and common endpoints','result':'PASS'})
 (ROOT/f'event/{EVENT}/docs/VALIDATION.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2)+'\n');print('PASS',len(reports),'checks')
asyncio.run(main())
