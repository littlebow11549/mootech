from pathlib import Path as P
import base64,json
src=P('source')
data=json.loads((src/'i18n.json').read_text())
for k,ls in json.loads((src/'more.json').read_text()).items():
 for i,l in enumerate(['zh','en','ko','th']):data[l][k]=ls[i]
P('Strings.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
html=(src/'index.html').read_text()
images={'cab':'Cabinet','arenas':'Arenas','rewards':'Rewards','dials':'Dials','play0':'01-street','play1':'02-gym','play2':'03-forest'}
js="const imgs="+json.dumps({k:base64.b64encode(P('art/'+v+'.png').read_bytes()).decode() for k,v in images.items()})+""";
for(const [name,value] of Object.entries(imgs)){
 const s=atob(value),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i)
 const url=URL.createObjectURL(new Blob([a],{type:'image/png'}))
 document.documentElement.style.setProperty('--'+name,'url('+url+')')
 const bitmap=new Image;bitmap.src=url;imgs[name]=bitmap
}
window.painted=Promise.all(Object.values(imgs).map(b=>b.decode()))
"""
P('Arcade.html').write_text(html.replace('/*STYLE*/',(src/'art.css').read_text()).replace('/*CODE*/',js+(src/'hud.js').read_text()+'\n'+(src/'demo.js').read_text()).replace('/*DICT*/',json.dumps(data,ensure_ascii=False)))
