import base64,json,pathlib,subprocess
P=pathlib.Path
subprocess.run(['node_modules/.bin/esbuild','source/Stage.js','--bundle','--minify','--outfile=phase.tmp.js'],check=True)
assets={f.stem:base64.b64encode(f.read_bytes()).decode() for f in P('art').glob('*')}
P('Preview.html').write_text(P('source/Viewer.html').read_text().replace('/*BUNDLE*/',P('phase.tmp.js').read_text()).replace('/*ASSETS*/',json.dumps(assets)).replace('/*PALM*/',base64.b64encode(P('audio/Palm.wav').read_bytes()).decode()).replace('/*BEAM*/',base64.b64encode(P('audio/Beam.wav').read_bytes()).decode()).replace('/*AUDIO*/',base64.b64encode(P('audio/Flurry.wav').read_bytes()).decode()))
P('phase.tmp.js').unlink()
