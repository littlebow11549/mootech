from pathlib import Path
import json
r=Path('event/20261223_meow_palm')
m=Path('event/ASSET_MANIFEST.json')
a=json.loads(m.read_text())
f=r/'docs/ASSETS.md'
s=f.read_text()
for cat,key,at,title in [('images','037_cabinet','014_shop','投幣遮罩、機台介面、五分頁雙態、商城四方案與活動封面'),('3d','038_mobile','036_field','喵光波第一人稱後腳、遠距木金箱及低面雙掌'),('images','039_hud','037_cabinet','三場無字上下框、三招透明按鈕一般與按下態'),('sounds','041_bell','006_skills','開局倒數與開戰雙鐘')]:
 name='meow_palm_SRC'+key
 rel='source/'+cat+'/'+name
 u=r/rel
 n=sum(p.is_file() for p in u.rglob('*'))
 assert n>2
 assert not any(x['path']==rel for x in a['sources'])
 a['sources'].append(dict(event=r.name,category=cat,path=rel,purpose=title,files=n))
 i=s.index('\n',s.index('](../source/'+cat+'/meow_palm_SRC'+at+')'))
 label={'images':'圖片','3d':'3D 物件與貼圖','sounds':'音效'}[cat]
 s=s[:i]+f'\n| {label} | [{rel}](../{rel}) | {title} | {n} |'+s[i:]
 doc=u.parent/'README.md'
 doc.write_text(doc.read_text().rstrip()+f'\n- `{name}`　{title}。\n')
f.write_text(s)
m.write_text(json.dumps(a,ensure_ascii=False,indent=2)+'\n')
for p,d in [(Path('HANDOFF.md'),str(r)+'/docs/'),(Path('docs/art-requests/meow-palm.md'),'../../'+str(r)+'/docs/')]+[(r/'docs'/file,'./') for file in ['ART_NEXT.md','ART_HANDOFF.md','HANDOFF.md']]:
 s=p.read_text()
 i=s.index('\n',s.index('# '))
 p.write_text(s[:i]+f'\n\n[第 37 批補件]({d}CABINET_37.md)　SRC037、038、039、041。機台、商城、戰鬥框、招式按鈕、踢腿腳模、低面模型與倒數音。架構分支本機 trial=37，未發布。\n'+s[i:])
