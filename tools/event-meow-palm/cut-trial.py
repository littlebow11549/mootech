#!/usr/bin/env python3
"""Cuts the archived arcade sheets into slot-sized previews for `trial` in config.js. Output stays under source/."""
from pathlib import Path
from PIL import Image, ImageDraw
HOME = Path(__file__).resolve().parents[2] / 'event/20261223_meow_palm/source/images'
ART, OUT = HOME / 'meow_palm_SRC002_arcade/Arcade/art', HOME / 'meow_palm_SRC090_trial'
OUT.mkdir(exist_ok=True)
def save(im, name, size):
    im.resize(size, Image.LANCZOS).save(OUT / f'{name}.webp', quality=88, method=6)
def disc(im):
    k = 4; m = Image.new('L', (im.width * k, im.height * k)); ImageDraw.Draw(m).ellipse((k, k, m.width - k - 1, m.height - k - 1), fill=255)
    im = im.convert('RGBA'); im.putalpha(m.resize(im.size, Image.LANCZOS)); return im
arenas = Image.open(ART / 'Arenas.png').convert('RGB')
dials, rewards = Image.open(ART / 'Dials.png').convert('RGB'), Image.open(ART / 'Rewards.png').convert('RGBA')
for i, n in enumerate(('street', 'gym', 'forest')): save(arenas.crop((0, i * 512, 1024, i * 512 + 512)), f'card-{n}', (924, 462))
for n, (x, y) in {'portrait': (0, 0), 'skill-wave': (627, 0), 'skill-beam': (0, 627), 'skill-flurry': (627, 627)}.items():
    save(disc(dials.crop((x + 10, y + 7, x + 613, y + 610))), n, (228, 228))
for n, (x, y) in {'badge-bronze': (0, 0), 'badge-silver': (627, 0), 'badge-gold': (0, 627), 'prize-closed': (627, 627)}.items():
    save(rewards.crop((x, y, x + 627, y + 627)), n, (348, 348))
print(*(f'{p.name} {p.stat().st_size // 1024} KB' for p in sorted(OUT.glob('*.webp'))), sep='\n')
