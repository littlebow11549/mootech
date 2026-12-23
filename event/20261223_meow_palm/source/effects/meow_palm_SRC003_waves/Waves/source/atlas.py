from pathlib import Path
from playwright.sync_api import sync_playwright
import json,base64
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page()
 page.add_script_tag(content=Path('source/Flurry.js').read_text().replace('export ',''))
 manifest={}
 for name,i,n,ms,cell in [('Contact',1,14,440,320),('Finisher',0,19,620,464)]:
  payload=page.evaluate("""([i,n,ms,cell])=>{
   const a=document.createElement('canvas');a.width=cell*5;a.height=cell*Math.ceil(n/5)
   const c=a.getContext('2d')
   for(let j=0;j<n;j++){
    c.save();c.translate(j%5*cell,Math.floor(j/5)*cell)
    c.beginPath();c.rect(0,0,cell,cell);c.clip()
    c.translate(cell/2,cell/2);c.scale(.86,.86)
    flurry(c,onset[i]+j*ms/(n*1000),Array(4).fill([0,0]),false,i)
    c.restore()
   }
   return a.toDataURL('image/png')
  }""",[i,n,ms,cell])
  Path('atlas/'+name+'.png').write_bytes(base64.b64decode(payload.split(',')[1]))
  manifest[name]=dict(count=n,cols=5,cell=cell,ms=ms,anchor=[.5,.5],scale=1/.86)
 Path('atlas/frames.json').write_text(json.dumps(manifest,indent=2))
 b.close()
