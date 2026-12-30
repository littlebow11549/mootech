"""Build the transparent ice explosion with the Moo Rabbit full-cel DIS pipeline.

python3 export.py --draw   needs Playwright + Chromium, regenerates native keys
python3 export.py          uses the checked-in PNGs
Both modes need numpy and opencv-python-headless with WebP support.
"""
import argparse
from base64 import b64decode
from hashlib import sha256
from itertools import pairwise
import json
from pathlib import Path
import shutil

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT.parents[2] / 'assets'
KEYS = [0, 2, 4, *range(5, 17), *range(18, 35, 2), 35]
PACK = ASSETS / 'effects/summit_limit_VFX001_shatter.webp'


def draw():
    from playwright.sync_api import sync_playwright
    source = (ASSETS / 'js/ice-art.js').read_text().replace('export ', '')
    ice = (ASSETS / 'images/summit_limit_IMG005_ice.svg').read_text()
    (ROOT / 'poses').mkdir(exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page()
        page.add_script_tag(content=source)
        spec, frames = page.evaluate("""async ([svg, keys]) => {
          const img = new Image()
          img.src = 'data:image/svg+xml,'+encodeURIComponent(svg)
          await img.decode()
          const canvas = document.createElement('canvas')
          canvas.width = iceFilm.width
          canvas.height = iceFilm.height
          const ctx = canvas.getContext('2d')
          return [iceFilm,keys.map(i=>{
            drawIceFrame(ctx,img,i)
            return canvas.toDataURL('image/png').split(',')[1]
          })]
        }""", [ice, KEYS])
        browser.close()
    (ROOT / 'timing.json').write_text(json.dumps(dict(**spec, keys=KEYS), indent=2)+'\n')
    for tick, frame in zip(KEYS, frames):
        (ROOT / f'poses/ice-{tick:02d}.png').write_bytes(b64decode(frame))


def inverse(flow, grid, fraction):
    # Invert displacement by fixed point iteration, damping near discontinuities.
    p = grid.copy()
    for _ in range(8):
        sample = cv2.remap(flow, p, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        p = (p + grid - fraction*sample) * .5
    return p


def warp(im, coords):
    return cv2.remap(im, coords, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)


def tweens(left, right, grid, count):
    def prepare(im):
        rgba = im.astype(np.float32)/255
        rgba[:, :, :3] *= rgba[:, :, 3:]
        grey = cv2.cvtColor(rgba[:, :, :3], cv2.COLOR_BGR2GRAY)
        return rgba, np.rint((.78*grey+.22*rgba[:, :, 3])*255).astype(np.uint8)
    a, ga = prepare(left)
    b, gb = prepare(right)
    solver = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    solver.setFinestScale(0)
    ab = solver.calc(ga, gb, None)
    ba = solver.calc(gb, ga, None)
    # Prefer the end with lower round-trip error on newly occluded facets.
    err_a = np.linalg.norm(ab + warp(ba, grid+ab), axis=2)
    err_b = np.linalg.norm(ba + warp(ab, grid+ba), axis=2)
    for i in range(1, count):
        t = i / count
        ca, cb = inverse(ab, grid, t), inverse(ba, grid, 1-t)
        wa = (1-t)/(1+.6*warp(err_a, ca))
        wb = t/(1+.6*warp(err_b, cb))
        alpha = (wa / (wa+wb))[:, :, None]
        rgba = warp(a, ca)*alpha + warp(b, cb)*(1-alpha)
        rgba[:, :, :3] /= np.maximum(rgba[:, :, 3:], 1/255)
        rgba[rgba[:, :, 3] < 1/255] = 0
        yield np.rint(np.clip(rgba, 0, 1)*255).astype(np.uint8)


def pack():
    spec = json.loads((ROOT / 'timing.json').read_text())
    w,h,n,cols = (spec[k] for k in ('width','height','count','cols'))
    keys = spec['keys']
    grid = np.dstack(np.meshgrid(np.arange(w),np.arange(h))).astype(np.float32)
    source = {i:cv2.imread(str(ROOT/f'poses/ice-{i:02d}.png'),cv2.IMREAD_UNCHANGED) for i in keys}
    frames = []
    for a,b in pairwise(keys):
        frames.append(source[a])
        if b-a>1:
            frames.extend(tweens(source[a],source[b],grid,b-a))
    frames.append(source[keys[-1]])
    assert len(frames)==n and n%cols==0
    sheet = np.vstack([np.hstack(frames[i:i+cols]) for i in range(0,n,cols)])
    assert cv2.imwrite(str(PACK),sheet,[cv2.IMWRITE_WEBP_QUALITY,94])
    decoded = cv2.imread(str(PACK), cv2.IMREAD_UNCHANGED)
    assert np.array_equal(decoded[:,:,3],sheet[:,:,3])
    hashes = [sha256(decoded[i//cols*h:i//cols*h+h,i%cols*w:i%cols*w+w].tobytes()).hexdigest() for i in range(n)]
    assert len(set(hashes))==n
    print(f'{len(keys)} key poses, {n-len(keys)} DIS, {len(set(hashes))}/{n} distinct, {PACK.stat().st_size} bytes')


if __name__ == '__main__':
    cv2.setNumThreads(2)
    args = argparse.ArgumentParser()
    args.add_argument('--draw',action='store_true')
    if args.parse_args().draw:
        draw()
    pack()
