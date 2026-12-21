"""Verify the Christmas quality revision in real CMS-sized stages and source frames."""
import asyncio, io, json, mimetypes, subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]
EVENT = 'event/20261204_christmas_star'
BASE = __import__('os').environ.get('CHECK_BASE', 'http://127.0.0.1:3000')
REPORT = ROOT / EVENT / 'docs/QUALITY_VALIDATION.json'
SELECTORS = ['.ev-title', '.ev-period-wrap', '#wheelArea', '#btnAutoSpin', '#btnSkipSpin', '#btnShop', '#ticker', '.cs-tree', '.cs-host']
KEY = 'event_20261204_christmas_star_player'

async def bounds(page):
    return await page.evaluate('ss=>Object.fromEntries(ss.map(s=>{let r=document.querySelector(s).getBoundingClientRect();return[s,[r.x,r.y,r.width,r.height]]}))', SELECTORS)

async def main():
    report = {'conditions':'Chromium; 320×568,360×640,390×844,1440×900; browser simulation, no physical-device claim', 'layout':[], 'rope':[], 'motion':[]}
    baseline_files = [p for p in subprocess.check_output(['git','diff','--name-only','43c34f0'],cwd=ROOT,text=True).splitlines() if p.startswith(EVENT+'/') and ('/assets/' in p or p.endswith('/index.html'))]
    originals = {}
    for path in baseline_files:
        result=subprocess.run(['git','show','43c34f0:'+path],cwd=ROOT,capture_output=True)
        if result.returncode == 0: originals['/'+path]=result.stdout
    async with async_playwright() as a:
        browser=await a.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        for width,height in [(320,568),(360,640),(390,844),(1440,900)]:
            before=await browser.new_page(viewport={'width':width,'height':height},reduced_motion='reduce')
            async def old_route(route):
                path=__import__('urllib.parse',fromlist=['urlparse']).urlparse(route.request.url).path
                if path=='/'+EVENT+'/': path+='index.html'
                if path in originals: await route.fulfill(body=originals[path],content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
                else: await route.continue_()
            await before.route('**/*',old_route)
            await before.goto(f'{BASE}/{EVENT}/?lang=en');await before.locator('#loading').wait_for(state='hidden');old=await bounds(before)
            await before.screenshot(path=f'/tmp/christmas-quality-before-{width}.png');await before.close()
            page=await browser.new_page(viewport={'width':width,'height':height},device_scale_factor=2,reduced_motion='reduce')
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            await page.goto(f'{BASE}/{EVENT}/?lang=en');await page.locator('#loading').wait_for(state='hidden');new=await bounds(page)
            assert await page.locator('#drawQuantity').count()==0
            for key in SELECTORS[:-2]: assert max(abs(x-y) for x,y in zip(old[key],new[key]))<=.1,(width,key,old[key],new[key])
            assert new['.cs-tree'][2]>old['.cs-tree'][2]
            assert new['.cs-host'][2]>old['.cs-host'][2]
            body=await page.locator('body').bounding_box()
            assert abs(new['.cs-tree'][0]+new['.cs-tree'][2]/2-body['x']-body['width']/2)<.1
            await page.screenshot(path=f'/tmp/christmas-quality-idle-{width}.png')
            await page.locator('#btnSpin').click();await page.locator('#btnSkipSpin').click();await page.locator('#resultModal').wait_for(state='visible')
            card=await page.locator('#resultModal').bounding_box();canvas=await page.locator('#mascotCanvas').bounding_box()
            assert card['x']+card['width'] < canvas['x']+canvas['width']*140/600
            assert card['y']+card['height']<=new['#wheelArea'][1]+new['#wheelArea'][3]+1
            rope=await page.locator('.ev-modal-wrap').evaluate('el=>{let r=el.getBoundingClientRect(),c=getComputedStyle(el,"::before");return{top:r.top+parseFloat(c.top),bottom:r.top+parseFloat(c.top)+parseFloat(c.height),anchor:r.top,knot:r.top+r.height*.13,repeat:c.backgroundRepeat,animation:getComputedStyle(el).animationName}}')
            assert rope['top']<=0 and abs(rope['bottom']-rope['knot'])<2 and rope['repeat']=='no-repeat'
            assert rope['animation']=='none'
            await page.screenshot(path=f'/tmp/christmas-quality-result-{width}.png')
            await page.locator('#btnClose').click()
            await page.locator('#btnAutoSpin').click();await page.locator('#btnSkipSpin').click();await page.locator('#resultModal').wait_for(state='visible')
            assert await page.locator('#autoResults li').count() in [9,10]
            await page.locator('#btnNext').click();assert (await page.locator('#resultPage').inner_text()).startswith('2 /')
            await page.screenshot(path=f'/tmp/christmas-quality-batch-{width}.png')
            close=await page.locator('#btnClose').bounding_box();pager=await page.locator('#resultPager').bounding_box()
            assert pager['y']+pager['height']<=close['y']+1,(width,pager,close)
            assert not errors,errors
            report['layout'].append({'viewport':[width,height],'before':old,'after':new,'sharedCoordinates':'unchanged','treeCentered':'PASS','treeWidthIncreasePercent':round((new['.cs-tree'][2]/old['.cs-tree'][2]-1)*100,1),'hostCanvasWidthIncreasePercent':round((new['.cs-host'][2]/old['.cs-host'][2]-1)*100,1),'cardClearOfWholeMotionSilhouette':'PASS','quantityRemovedSingleAndAuto':'PASS','rope':rope})
            await page.close()
        # Observe the actual drop, rather than only asserting an animation declaration.
        page=await browser.new_page(viewport={'width':390,'height':844},record_video_dir='/tmp/christmas-quality-video',record_video_size={'width':390,'height':844})
        await page.goto(f'{BASE}/{EVENT}/?lang=en');await page.locator('#loading').wait_for(state='hidden')
        await page.locator('#btnSpin').click();await page.locator('#btnSkipSpin').click();await page.locator('#resultModal').wait_for(state='visible')
        samples=[]
        for delay in [0,180,220,600]:
            await page.wait_for_timeout(delay)
            samples.append(await page.locator('.ev-modal-wrap').evaluate('el=>({time:performance.now(),y:el.getBoundingClientRect().top,transform:getComputedStyle(el).transform})'))
        assert samples[0]['y']<0 and samples[-1]['y']>0,samples
        assert abs(samples[-1]['y']-208.046875)<1,samples
        report['rope'].append({'actualDropSamples':samples,'settledAtFixedPoint':'PASS'})
        clips=await page.evaluate('EVENT_CONFIG.mascot.idle.concat(EVENT_CONFIG.mascot.spinning,EVENT_CONFIG.mascot.result)')
        for index,src in enumerate(clips):
            await page.evaluate('(src)=>ChristmasActor.request(src)',src)
            await page.wait_for_function('src=>document.querySelector("#mascotCanvas").dataset.clip===src',arg=src)
            await page.wait_for_timeout(2100)
            await page.screenshot(path=f'/tmp/christmas-quality-motion-{index}.png')
        video=page.video
        await page.close();video_path=await video.path()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(video_path),'-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart','/tmp/christmas-quality-playback.mp4'],check=True)
        report['playbackEvidence']='/tmp/christmas-quality-playback.mp4'
        await browser.close()
    source=ROOT/EVENT/'source/images/christmas_star_SRC002_motion_flow'
    base=np.array(Image.open(source/'base-frame.png').convert('RGBA'))
    for name in ['idle-1','idle-2','idle-3','anticipation','win-1','win-2','win-3']:
        frames=[np.array(Image.open(source/(name+'-frames')/f'{i:03d}.png').convert('RGBA')) for i in range(24)]
        assert frames[0].shape==(750,600,4)
        assert np.array_equal(frames[0],frames[-1]) and np.array_equal(frames[0],base)
        assert len({f.tobytes() for f in frames})==23
        master=Image.open(source/(name+'.webp'));duration=0
        for i in range(master.n_frames):master.seek(i);master.load();duration+=master.info['duration']
        assert master.n_frames==24 and duration==2000
        # Corresponding static boot texture must not flash between independent designs.
        boot_mae=max(float(np.mean(np.abs(f[610:680,230:365,:3].astype(float)-base[610:680,230:365,:3]))) for f in frames)
        report['motion'].append({'clip':name,'source':'6 complete torso keys + HD head/hair/boots / DIS →24 samples','nativeTexture':list(Image.open(source/'character-hd.png').size),'runtimeTile':[600,750],'durationMs':duration,'sameCommonEndpoints':True,'bootTextureMaxMAE':round(boot_mae,3)})
    REPORT.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    preview=Path('/tmp/christmas-motion-review');preview.mkdir(exist_ok=True)
    font=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',28)
    names=[('idle-1','待機①　呼吸眨眼'),('idle-2','待機②　親切揮手'),('idle-3','待機③　側頭微笑'),('anticipation','開獎中的期待'),('win-1','中獎①　開心鼓掌'),('win-2','中獎②　韓系比心'),('win-3','中獎③　開心握拳')]
    for clip,(name,title) in enumerate(names):
        for repeat in range(2):
            for i in range(24):
                frame=Image.open(source/(name+'-frames')/f'{i:03d}.png').convert('RGBA')
                out=Image.new('RGB',(600,840),'#123d31');out.paste(frame,(0,80),frame)
                draw=ImageDraw.Draw(out);draw.text((300,24),title,font=font,fill='#ffe4a8',anchor='mt')
                out.save(preview/f'{clip*48+repeat*24+i:04d}.png')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','12','-i',str(preview/'%04d.png'),'-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','/tmp/christmas-character-seven-clips.mp4'],check=True)
    print('PASS enlarged centered tree / HD actor / quantity removal / long ropes / actual drop / 7 HD loops')

asyncio.run(main())
