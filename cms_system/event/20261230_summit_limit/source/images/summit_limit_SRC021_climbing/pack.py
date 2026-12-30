"""Export the whole-pose climbing cycle and turn, retaining native keys at 512 px.

python3 pack.py --masters /tmp/summit-frames
Requires scipy, numpy and opencv-python-headless. All source images have real alpha.
"""
import argparse
from hashlib import sha256
from itertools import pairwise
import json
from pathlib import Path
import runpy

import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
GAME = HERE.parents[2]
tweens = runpy.run_path(str(GAME/'source/effects/summit_limit_SRC013_shatter/export.py'))['tweens']
PACK = GAME/'assets/images/summit_limit_IMG016_climb.webp'
SIZE = 192
N = 512
COLUMNS = 6
# The first frame after crossing the seam is the common standing pose.
KEYS = [0, 4, 5, 8, 9, 10, 11, 12, 15, 16, 17, 20, 24]


def read_cels(filename):
    source = cv2.imread(str(HERE/filename), cv2.IMREAD_UNCHANGED)
    assert source.shape == (N*2, N*3, 4)
    cells = [source[y*N:(y+1)*N, x*N:(x+1)*N].copy() for y in range(2) for x in range(3)]
    for cel in cells:
        a = cel[:, :, 3]
        assert np.max([a[0], a[-1], a[:, 0], a[:, -1]]) < 6
        assert np.sum(a > 128) > N*N/4
    return cells


def reduce_cel(im):
    # Area sampling in premultiplied alpha prevents dark fringes on the ice.
    rgba = im.astype(np.float32)
    rgba[:, :, :3] *= rgba[:, :, 3:] / 255
    out = cv2.resize(rgba, (SIZE, SIZE), interpolation=cv2.INTER_AREA)
    out[:, :, :3] *= 255 / np.maximum(out[:, :, 3:], 1)
    out[out[:, :, 3] < 3] = 0
    return np.rint(np.clip(out, 0, 255)).astype(np.uint8)


# Landmarks in 320x320 review coordinates. A single continuous registration
# field for the whole cel, not cut-up layers. Without the larger displacement
# prior DIS can match an ice pick to a boot of the same value across a swing.
# Head, pack, axes, gloves, left and right knees and boots, tail tip, scarf.
LANDMARKS = [
[151,60,156,152,79,76,227,76,80,114,228,114,121,225,196,225,117,277,204,277,53,227,63,150],
[156,70,154,157,74,76,225,102,78,118,220,143,112,219,205,220,117,270,199,268,57,232,64,152],
[149,65,152,148,74,76,216,21,78,115,216,61,114,225,207,185,117,277,191,231,48,215,59,150],
[156,70,158,151,81,96,216,13,88,127,216,51,125,227,211,165,127,287,200,213,61,226,76,166],
[146,70,151,151,75,93,207,24,83,130,213,63,124,225,211,172,124,270,196,220,54,226,66,162],
[151,68,155,148,74,84,217,65,81,122,217,105,121,220,206,191,122,275,193,242,50,223,58,157],
[170,91,172,167,105,95,237,106,106,136,236,141,124,215,217,213,149,263,205,263,76,240,87,169],
[163,81,164,152,103,30,229,103,102,73,230,142,111,191,186,212,117,239,187,275,70,220,84,156],
[158,65,160,140,100,13,229,100,100,54,231,139,105,173,173,224,115,210,173,292,61,204,80,147],
[168,63,166,148,111,15,233,103,106,53,229,143,113,167,182,215,116,202,204,264,65,198,87,138],
[151,63,158,150,90,60,222,100,89,104,222,142,121,220,210,187,125,271,196,230,60,214,68,152],
[156,66,157,151,85,80,224,87,86,119,225,123,106,207,208,207,112,265,206,263,54,224,66,153],
]


def registered_tween(a,b,grid,im1,im2,t):
    from scipy.interpolate import RBFInterpolator
    p = np.array(LANDMARKS[a%12],dtype=np.float32).reshape(-1,2) * (N/320)
    q = np.array(LANDMARKS[b%12],dtype=np.float32).reshape(-1,2) * (N/320)
    delta = RBFInterpolator((1-t)*p+t*q, q-p, smoothing=60)(grid[::4,::4].reshape(-1,2))
    delta = cv2.resize(delta.reshape(N//4,N//4,2).astype('float32'), (N,N), interpolation=cv2.INTER_CUBIC)
    def reproject(im, coords):
        rgba = im.astype(np.float32)
        rgba[:, :, :3] *= rgba[:, :, 3:] / 255
        rgba = cv2.remap(rgba, coords, None, cv2.INTER_LINEAR)
        rgba[:, :, :3] *= 255 / np.maximum(rgba[:, :, 3:],1)
        return np.rint(np.clip(rgba,0,255)).astype(np.uint8)
    left = reproject(im1, grid - t*delta)
    right = reproject(im2, grid + (1-t)*delta)
    return next(tweens(left,right,grid,2))


def export(masters):
    sources = read_cels('reach-right.png') + read_cels('reach-left.png')
    keys = dict(zip(KEYS, sources + sources[:1]))
    grid = np.dstack(np.meshgrid(np.arange(N), np.arange(N))).astype(np.float32)
    frames = []
    for a,b in pairwise(KEYS):
        frames.append(keys[a])
        if b-a > 1:
            i = KEYS.index(a)
            for k in range(1,b-a):
                frames.append(registered_tween(i,i+1,grid,keys[a],keys[b],k/(b-a)))
    frames.append(keys[0])
    assert len(frames) == 25 and np.array_equal(frames[0],frames[-1])
    distinct = len({sha256(f.tobytes()).digest() for f in frames})
    assert distinct == 24
    turn = read_cels('turn.png')
    if masters:
        masters.mkdir(exist_ok=True,parents=True)
        for action, cels in [('climb',frames),('turn',turn)]:
            for i, cel in enumerate(cels):
                assert cv2.imwrite(str(masters/f'{action}-{i:02}.png'), cel)
    # Each turn key is a direct exposure, especially where the tools are revealed.
    packed = [reduce_cel(f) for f in frames[:-1]+turn]
    atlas = np.vstack([np.hstack(packed[i:i+COLUMNS]) for i in range(0,len(packed),COLUMNS)])
    assert cv2.imwrite(str(PACK),atlas,[cv2.IMWRITE_WEBP_QUALITY,92])
    check = cv2.imread(str(PACK),cv2.IMREAD_UNCHANGED)
    assert np.array_equal(check[:,:,3],atlas[:,:,3])
    spec = dict(cell=SIZE,cols=COLUMNS,rows=len(packed)//COLUMNS,nativeCell=N,
                climb=dict(keys=KEYS[:-1],native=len(sources),masterFrames=len(frames),
                           different=distinct,atlas=[0,23],seam=0,durationMs=1000,
                           frameMs=[round((i+1)*1000/24)-round(i*1000/24) for i in range(24)],
                           axeContacts=[8,15]),
                turn=dict(native=len(turn),atlas=[24,29],durationMs=250),
                sha256=sha256(PACK.read_bytes()).hexdigest())
    (HERE/'timing.json').write_text(json.dumps(spec,indent=2)+'\n')
    print(PACK.name,PACK.stat().st_size,'bytes',spec['sha256'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--masters',type=Path)
    export(parser.parse_args().masters)
