#!/usr/bin/env python3
"""Cuts the game fonts down to the characters the game shows. Run again whenever a text in i18n.js gains new characters.
  make-fonts.py <node_modules>   needs @fontsource/{kanit,chiron-goround-tc,black-han-sans,gothic-a1} and dseg; pip: fonttools brotli
  make-fonts.py --check          lists characters no shipped font covers"""
import glob, re, sys, tempfile
from pathlib import Path
from fontTools import merge, subset
from fontTools.ttLib import TTFont
EVENT = Path(__file__).resolve().parents[2] / 'event/20261223_meow_palm'
OUT = EVENT / 'assets/fonts'
text = ''.join((EVENT / f'assets/js/{n}.js').read_text() for n in ('i18n', 'menu', 'app'))
chars = {c for c in text if ord(c) >= 0xA0} | {chr(c) for c in range(0x20, 0x7F)}
hangul = {c for c in chars if 0xAC00 <= ord(c) <= 0xD7A3 or 0x3130 <= ord(c) <= 0x318F}
thai = {c for c in chars if 0x0E00 <= ord(c) <= 0x0E7F} | {chr(c) for c in range(0x0E01, 0x0E3B)} | {chr(c) for c in range(0x0E3F, 0x0E4F)}
han = {c for c in chars if ord(c) >= 0x2000} - hangul
latin = {c for c in chars if ord(c) < 0x2000} - thai | set('–—‘’“”…−×·')
JOBS = [('001_display-latin', 'kanit', 'latin-900-italic', latin, True), ('002_display-thai', 'kanit', 'thai-900-italic', thai, True), ('003_display-hant', 'chiron-goround-tc', '*-900-normal', han, False), ('004_display-hangul', 'black-han-sans', '*-400-normal', hangul, False),
        ('005_text-latin', 'kanit', 'latin-600-normal', latin, True), ('006_text-thai', 'kanit', 'thai-600-normal', thai, True), ('007_text-hant', 'chiron-goround-tc', '*-700-normal', han, False), ('008_text-hangul', 'gothic-a1', '*-700-normal', hangul, False)]
def cut(src, want, layout, dest):
    o = subset.Options(); o.flavor = None; o.layout_features = ['*'] if layout else []; o.name_IDs = ['*']; o.notdef_outline = True; o.drop_tables += ['DSIG', 'vhea', 'vmtx', 'VORG']
    f = subset.load_font(src, o); s = subset.Subsetter(o); s.populate(text=''.join(want)); s.subset(f); f.flavor = None; f.save(dest)
def build(root):
    OUT.mkdir(exist_ok=True); licences = []
    for name, pack, pattern, want, layout in JOBS:
        with tempfile.TemporaryDirectory() as tmp:
            parts, left = [], set(want)
            for src in sorted(glob.glob(f'{root}/@fontsource/{pack}/files/{pack}-{pattern}.woff2')):
                take = left & {chr(c) for c in TTFont(src).getBestCmap()}
                if take: parts.append(f'{tmp}/{len(parts)}.ttf'); cut(src, take, layout, parts[-1]); left -= take
            font = TTFont(parts[0]) if len(parts) == 1 else merge.Merger().merge(parts)
            font.flavor = 'woff2'; dest = OUT / f'meow_palm_FNT{name}.woff2'; font.save(dest); print(dest.name, dest.stat().st_size // 1024, 'KB', 'missing: ' + ''.join(sorted(left)) if left else '')
    led = glob.glob(f'{root}/dseg/**/DSEG7Classic-BoldItalic.woff2', recursive=True)[0]; tmp = OUT / 'led.ttf'; cut(led, set('0123456789:'), False, tmp); f = TTFont(tmp); f.flavor = 'woff2'; f.save(OUT / 'meow_palm_FNT009_led.woff2'); tmp.unlink()
    for p in ('@fontsource/kanit', '@fontsource/chiron-goround-tc', '@fontsource/black-han-sans', '@fontsource/gothic-a1', 'dseg'):
        file = next(x for x in Path(root, p).iterdir() if 'LICENSE' in x.name.upper()); licences.append(f'===== {p} =====\n{file.read_text().strip()}\n')
    (OUT / 'LICENSES.txt').write_text('\n'.join(licences))
def check():
    bad = {}
    for kind in ('display', 'text'):
        have = {chr(c) for f in OUT.glob(f'*_{kind}-*.woff2') for c in TTFont(f).getBestCmap()}
        bad[kind] = ''.join(sorted(c for c in chars - have if c.isprintable()))
    print(bad); return any(bad.values())
sys.exit(check()) if sys.argv[1:] == ['--check'] else build(sys.argv[1])
