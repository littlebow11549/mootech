"""Add a read-only history dialog to the disposable build."""
import json

def assets(event, uri):
    root = event/'source/images'
    pack = root/'meow_palm_SRC013_records'
    old = root/'meow_palm_SRC009_arcade'
    css = (pack/'records.css').read_text()
    for k,f in [('deck',old/'webp/deck.webp'),('button',root/'meow_palm_SRC008_controls/png/button.png'),('champion',pack/'champion.webp')]:
        css = css.replace('@'+k,uri(f))
    images = {k:uri(old/'cards'/(k+'.webp')) for k in ('street','gym','forest')}
    images.update({k:uri(old/'webp'/('badge-'+k+'.webp')) for k in ('gold','silver','bronze')})
    images['empty']=uri(old/'webp/prize-empty.webp')
    return css,images,pack

def prepare(event, js, page, uri):
    css,images,pack=assets(event,uri)
    app=js/'app.js'
    src=app.read_text()
    if 'apply(); wallet.state.credit' not in src:
        raise ValueError('Review records mount after locale setup')
    init='const images10='+json.dumps(images)+';\n'+(pack/'records.js').read_text()
    app.write_text(src.replace('apply(); wallet.state.credit','apply();\n'+init+'\nwallet.state.credit'))
    return page.replace('</head>','<style>'+css+'</style></head>')

if __name__ == '__main__':
    import base64, mimetypes, sys
    from pathlib import Path
    repo=Path(__file__).resolve().parents[2]
    dest=Path(sys.argv[1]).resolve()
    if dest.exists() or repo in dest.parents:
        sys.exit('Use a fresh destination outside the repository.')
    def uri(p):
        return 'data:'+mimetypes.guess_type(p)[0]+';base64,'+base64.b64encode(p.read_bytes()).decode()
    css,images,pack=assets(repo/'event/20261223_meow_palm',uri)
    html="""<!doctype html><html lang="zh-Hant"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="data:,"><title>喵來神掌 · Records</title><style>
*{box-sizing:border-box}body{margin:0;background:#030818}button{color:inherit;font:inherit}h2{margin:0}
[hidden]{display:none!important}
footer:has(button[hidden]){display:none}
""" + css + """</style><body data-preview><div id="coinScreen" hidden><div class="mp-wallet"></div></div>
<script>const lang10=new URLSearchParams(location.search).get('lang');
if(['en','ko','th'].includes(lang10))document.documentElement.lang=lang10;
const images10="""+json.dumps(images)+';\n'+(pack/'records.js').read_text()+"""</script>
</body></html>"""
    dest.write_text(html)
