import asyncio,json,time,math
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[1];BASE=__import__('os').environ.get('CHECK_BASE','http://127.0.0.1:3000')+'/event/20261204_christmas_star/'
async def main():
 async with async_playwright() as a:
  b=await a.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=await b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));cdp=await p.context.new_cdp_session(p)
  await cdp.send('Emulation.setCPUThrottlingRate',{'rate':6});await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{'cacheDisabled':True});await cdp.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':200000,'uploadThroughput':93750});await cdp.send('Performance.enable')
  start=time.monotonic();await p.goto(BASE,wait_until='domcontentloaded');await p.locator('#loading').wait_for(state='hidden',timeout=60000);load=round((time.monotonic()-start)*1000)
  initial=await p.evaluate("performance.getEntriesByType('resource').map(r=>({name:new URL(r.name).pathname,bytes:r.encodedBodySize,duration:Math.round(r.duration)}))")
  await p.wait_for_function("document.querySelector('#mascotCanvas').dataset.frame !== undefined",timeout=60000)
  first_animation=round((time.monotonic()-start)*1000)
  async def task():return next(x['value'] for x in (await cdp.send('Performance.getMetrics'))['metrics'] if x['name']=='TaskDuration')
  await p.evaluate('''()=>{window.idleSamples=[];new MutationObserver(()=>idleSamples.push(performance.now())).observe(document.querySelector('#mascotCanvas'),{attributes:true,attributeFilter:['data-frame']})}''')
  before=await task();await p.wait_for_timeout(2000);idle=round(((await task())-before)*1000)
  samples=await p.evaluate('idleSamples');assert 43<=len(samples)<=53,('Run without concurrent browser/test jobs; expected24fps',len(samples));intervals=[b-a for a,b in zip(samples,samples[1:])]
  await p.locator('#btnSpin').click();before=await task();await p.locator('#resultModal').wait_for(state='visible',timeout=15000);drawing=round(((await task())-before)*1000);assert await p.locator('#mascotCanvas').is_visible();await p.screenshot(path='/tmp/christmas-slow4g-result.png');assert not errors,errors
  performance={'conditions':'Chromium 390×844 touch; CPU6x; cold cache; 1.6Mbps,150ms; simulation, not a physical-device guarantee','usableMs':load,'firstAnimatedFrameMs':first_animation,'initialEncodedBytes':sum(r['bytes'] for r in initial),'idleTaskMsOver2s':idle,'idleFrameSamplesOver2s':len(samples),'idleFrameIntervalMedianMs':round(sorted(intervals)[len(intervals)//2],1) if intervals else None,'drawAndRevealTaskMs':drawing,'characterRemainedVisible':True,'errors':errors,'resources':initial}
  await p.close()
  p=await b.new_page(viewport={'width':390,'height':844});await p.add_init_script('''const originalConnect=AudioNode.prototype.connect;AudioNode.prototype.connect=function(target,...args){if(target===this.context.destination){const kind=this.gain&&Math.abs(this.gain.value-.22)<.001?'bgm':'sfx';this.context.christmasMeters=this.context.christmasMeters||{};if(!this.context.christmasMeters[kind])this.context.christmasMeters[kind]=this.context.createAnalyser();originalConnect.call(this,this.context.christmasMeters[kind]);window.christmasMeters=this.context.christmasMeters;}return originalConnect.call(this,target,...args);};''')
  await p.goto(BASE,wait_until='domcontentloaded');await p.locator('#loading').wait_for(state='hidden');await p.locator('.ev-title').click()
  async def rms(kind='sfx'):
   return await p.evaluate('''kind=>{let meter=window.christmasMeters?.[kind];if(!meter)return 0;let data=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(data);return Math.sqrt(data.reduce((s,v)=>s+v*v,0)/data.length)}''',kind)
  evidence=[]
  for label,expression in [('bgm',''),('draw','EventSound.drumroll(500)'),('reveal','EventSound.finale(false)'),('reward','EventSound.reward(false)')]:
   if expression:await p.evaluate(expression)
   values=[]
   for _ in range(5):await p.wait_for_timeout(100);values.append(await rms('bgm' if label=='bgm' else 'sfx'))
   assert max(values)>1e-5,(label,values);evidence.append({'event':label,'maxRms':max(values)})
  await p.locator('#btnSound').click();await p.wait_for_timeout(300);muted=max(await rms('bgm'),await rms('sfx'));assert muted<1e-5,muted
  evidence.append({'event':'mute','rms':muted})
  await b.close()
 (ROOT/'event/20261204_christmas_star/docs/PERFORMANCE.json').write_text(json.dumps(performance,indent=2)+'\n');(ROOT/'event/20261204_christmas_star/docs/AUDIO_VALIDATION.json').write_text(json.dumps(evidence,indent=2)+'\n')
 print(json.dumps({k:v for k,v in performance.items() if k!='resources'},indent=2));print('PASS audible Christmas BGM/draw/reveal/reward, muted output',muted)
asyncio.run(main())
