#!/usr/bin/env python3
"""Writes one version for all scripts and styles of Meow Palm into index.html and version.json.

A phone keeps files for some minutes after a release. The page asks for version.json past that store and,
when it is behind, opens itself again under a new address; every file it then loads carries the version.
Run after changing anything in assets/js or assets/css; --check fails when that was forgotten.
"""
import hashlib, json, pathlib, re, sys
E = pathlib.Path(__file__).resolve().parents[2] / 'event/20261223_meow_palm'
page, note = E / 'index.html', E / 'version.json'
files = sorted(p for d in ('js', 'css') for p in (E / 'assets' / d).rglob('*') if p.suffix in ('.js', '.css'))
html = page.read_text()
plain = re.sub(r'(?<=\.(?:js))\?v=\w+|(?<=\.css)\?v=\w+', '', html)
plain = re.sub(r'<script type="importmap">.*?</script>', '<script type="importmap"></script>', plain, flags=re.S)
plain = re.sub(r"const BUILD = '\w*'", "const BUILD = ''", plain)
sha = hashlib.sha256(plain.encode())
for p in files: sha.update(p.relative_to(E).as_posix().encode() + p.read_bytes())
v = sha.hexdigest()[:10]
names = [p.relative_to(E).as_posix() for p in files if p.suffix == '.js']
table = json.dumps({'imports': {'./' + n: f'./{n}?v={v}' for n in names}}, separators=(',', ':'))
out = plain.replace('<script type="importmap"></script>', f'<script type="importmap">{table}</script>').replace("const BUILD = ''", f"const BUILD = '{v}'")
out = re.sub(r'((?:href|src)="assets/(?:js|css)/[\w./-]+\.(?:js|css))"', rf'\1?v={v}"', out)
ver = json.dumps({'version': v}) + '\n'
if '--check' in sys.argv:
    ok = html == out and note.exists() and note.read_text() == ver
    print('PASS version ' + v if ok else 'FAIL run tools/event-meow-palm/stamp.py'); sys.exit(not ok)
page.write_text(out); note.write_text(ver); print('version', v)
