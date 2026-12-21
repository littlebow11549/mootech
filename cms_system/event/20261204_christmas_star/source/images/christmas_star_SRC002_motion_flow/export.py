"""Export six full-pose keys via DIS correspondence, keeping RGB/alpha together.

Requires numpy, Pillow and opencv-python-headless. No chroma key or frame duplication.
Head geometry uses a rigid correspondence; articulated eyes/mouth/hands use local key art.
"""
from pathlib import Path
import json
import cv2
import numpy as np
from PIL import Image, ImageOps

SOURCE = Path(__file__).resolve().parent
ROOT = SOURCE.parents[2]
CLIPS = ['idle-1', 'idle-2', 'idle-3', 'anticipation', 'win-1', 'win-2', 'win-3']
DURATIONS = [83, 83, 84] * 8
SCALE = 1.5
SIZE = (600, 750)
GRID = np.stack(np.meshgrid(np.arange(SIZE[0]), np.arange(SIZE[1])), axis=-1).astype(np.float32)
POINTS = [0, 5, 10, 14, 19, 23]

def normalize(tile):
    data = np.asarray(tile)
    assert data[0, 0, 3] < 12, 'Background must be natively transparent'
    region = data[380:]
    y, x = np.where((region[:, :, 3] > 180) & (region[:, :, 0] > region[:, :, 1] * 1.4))
    assert len(x), 'Missing boot registration anchor'
    center, sole = (x.min() + x.max()) / 2, y.max() + 380
    out = Image.new('RGBA', (400, 500))
    out.alpha_composite(tile.resize((461, 461), Image.Resampling.LANCZOS),
                        (round(200 - center * .9), round(460 - sole * .9)))
    a = np.array(out)
    a[a[:, :, 3] < 8] = 0
    return np.array(Image.fromarray(a).resize(SIZE, Image.Resampling.LANCZOS))

def gray(a):
    alpha = a[:, :, 3:] / 255
    rgb = a[:, :, :3] * alpha + np.array([28, 49, 41]) * (1 - alpha)
    return cv2.cvtColor(rgb.astype('uint8'), cv2.COLOR_RGB2GRAY)

def flow(a, b):
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    dis.setFinestScale(0)
    dis.setVariationalRefinementIterations(15)
    return dis.calc(gray(a), gray(b), None)

def premultiplied(a):
    a = a.astype(np.float32) / 255
    return np.concatenate((a[:, :, :3] * a[:, :, 3:], a[:, :, 3:]), axis=-1)

def warp(a, displacement, t):
    coords = GRID.copy()
    for _ in range(3):
        coords = GRID - t * cv2.remap(displacement, coords[:, :, 0], coords[:, :, 1],
                                     cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return cv2.remap(premultiplied(a), coords[:, :, 0], coords[:, :, 1],
                     cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)

def rgba(p):
    alpha = p[:, :, 3:]
    rgb = np.divide(p[:, :, :3], alpha, out=np.zeros_like(p[:, :, :3]), where=alpha > .001)
    a = np.uint8(np.clip(np.concatenate((rgb, alpha), axis=-1), 0, 1) * 255)
    a[a[:, :, 3] < 8] = 0
    return a

def lock_texture(base, key, geometry, blink=False, laugh=False):
    # Keep the HD head/boot texture; use complete torso keys for hand/cloth occlusions.
    backward = flow(key, geometry)
    yy, xx = np.mgrid[:SIZE[1], :SIZE[0]]
    head = (yy < 255) & (yy > 50) & (xx > 160) & (xx < 440)
    points = GRID[head][::8]
    affine,_ = cv2.estimateAffinePartial2D(np.ascontiguousarray(points), np.ascontiguousarray((GRID + backward)[head][::8]), method=cv2.RANSAC, ransacReprojThreshold=1.5)
    if affine is not None:
        scale=np.hypot(affine[0,0],affine[1,0])
        center=np.array([300,160]); mapped_center=affine[:,:2] @ center + affine[:,2]
        affine[:,:2] /= scale
        affine[:,2]=mapped_center-affine[:,:2] @ center
        rigid=GRID @ affine[:,:2].T + affine[:,2] - GRID
        blend=np.clip((yy-245)/35,0,1)[:,:,None]
        backward=rigid*(1-blend)+backward*blend
    backward[510:] = 0
    coords = (GRID + backward).astype(np.float32)
    mapped = cv2.remap(premultiplied(base), coords[:, :, 0], coords[:, :, 1],
                       cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
    yy, xx = yy / SCALE, xx / SCALE
    # Only expression-bearing features and articulated hands require local key artwork.
    eyes = ((((xx - 175) / 19) ** 2 + ((yy - 117) / 9) ** 2 < 1) | (((xx - 226) / 19) ** 2 + ((yy - 117) / 9) ** 2 < 1)) & blink
    mouth = (((xx - 200) / 14) ** 2 + ((yy - 148) / 10) ** 2 < 1) & laugh
    # Whole torso key art supplies newly visible cloth when a hand leaves the waist.
    # A warped neutral hand cannot reconstruct the cloth behind it.
    torso=np.minimum(np.clip((yy*SCALE-245)/30,0,1),np.clip((625-yy*SCALE)/30,0,1))
    mask = np.maximum(cv2.GaussianBlur((eyes | mouth).astype(np.float32), (0, 0), 3),torso)[:, :, None]
    return rgba(mapped * (1 - mask) + premultiplied(key) * mask)

def export():
    sheet = Image.open(SOURCE / 'idle-1-keys.png').convert('RGBA')
    geometry = normalize(sheet.crop((0, 0, 512, 512)))
    hd = Image.open(SOURCE / 'character-hd.png').convert('RGBA')
    data=np.array(hd); ys,xs=np.where((data[:,:,3]>180)&(np.indices(data.shape[:2])[0]>1100)&(data[:,:,0]>data[:,:,1]*1.4))
    sole=ys.max(); center=(xs.min()+xs.max())/2
    top=np.where(data[:,:,3]>180)[0].min(); scale=(460-27)*SCALE/(sole-top)
    registered=Image.new('RGBA',SIZE)
    registered.alpha_composite(hd.resize((round(hd.width*scale),round(hd.height*scale)),Image.Resampling.LANCZOS),(round(300-center*scale),round(690-sole*scale)))
    high=np.array(registered)
    yy=np.arange(SIZE[1])[:,None,None]
    body=np.minimum(np.clip((yy-245)/30,0,1),np.clip((625-yy)/30,0,1))
    base=rgba(premultiplied(high)*(1-body)+premultiplied(geometry)*body)
    Image.fromarray(base).save(SOURCE / 'base-frame.png')
    Image.fromarray(base).save(ROOT / 'assets/images/mascot/christmas_star_IMG019_poster.webp', lossless=True, method=6)
    info, compression = [], []
    for k, name in enumerate(CLIPS):
        sheet = Image.open(SOURCE / (name + '-keys.png')).convert('RGBA')
        assert sheet.size == (1536, 1024)
        keys = [normalize(sheet.crop((i % 3 * 512, i // 3 * 512, i % 3 * 512 + 512, i // 3 * 512 + 512))) for i in range(6)]
        keys = [base] + [lock_texture(base, key, geometry, blink=(j == 3 and name != 'anticipation'), laugh=(j == 3 and name in ['win-1','win-3'])) for j,key in enumerate(keys) if 0 < j < 5] + [base]
        frames = []
        for j in range(5):
            forward, backward = flow(keys[j], keys[j+1]), flow(keys[j+1], keys[j])
            for index in range(POINTS[j], POINTS[j+1]):
                t = (index - POINTS[j]) / (POINTS[j+1] - POINTS[j])
                t = t * t * (3 - 2 * t)
                p = warp(keys[j], forward, t) * (1 - t) + warp(keys[j+1], backward, 1 - t) * t
                frames.append(Image.fromarray(rgba(p)))
        frames.append(Image.fromarray(base)); frames[0] = frames[-1].copy()
        directory = SOURCE / (name + '-frames'); directory.mkdir(exist_ok=True)
        atlas = Image.new('RGBA', (3600, 3000))
        for i, frame in enumerate(frames):
            frame.save(directory / f'{i:03d}.png')
            atlas.paste(frame, ((i % 6) * 600, (i // 6) * 750))
        path = ROOT / f'assets/images/mascot/christmas_star_IMG{45+k:03d}_{name}-atlas.webp'
        master = SOURCE / (path.stem + '-lossless.webp')
        atlas.save(master, lossless=True, method=4)
        atlas.save(path, quality=95, method=6, exact=True)
        decoded = np.array(Image.open(path).convert('RGBA')); original = np.array(atlas)
        opaque = original[:, :, 3] > 240
        mse = np.mean((decoded[:, :, :3][opaque].astype(float) - original[:, :, :3][opaque]) ** 2)
        compression.append({'path':str(path.relative_to(ROOT)), 'beforeBytes':master.stat().st_size,
                            'afterBytes':path.stat().st_size, 'psnrOpaqueRgb':round(float(10*np.log10(255**2/mse)),2),
                            'alphaExact':bool(np.array_equal(decoded[:,:,3],original[:,:,3])), 'applied':True})
        frames[0].save(SOURCE / (name + '.webp'), save_all=True, append_images=frames[1:],
                        duration=DURATIONS, loop=0, lossless=True, method=4)
        bounds = [f.getchannel('A').point(lambda a: 255 if a > 16 else 0).getbbox() for f in frames]
        assert all(b and b[0] >= 12 and b[1] >= 12 and b[2] <= 588 and b[3] <= 738 for b in bounds), (name,bounds)
        info.append({'name':name, 'keyPoses':6, 'keyCell':[512,512], 'frames':24, 'fps':12,
                     'durationMs':sum(DURATIONS), 'frameDurationsMs':DURATIONS,
                     'sameEndpoints':frames[0].tobytes()==frames[-1].tobytes(),
                     'distinctFrames':len({f.tobytes() for f in frames}), 'sourceCanvas':list(SIZE),
                     'runtimeTile':list(SIZE), 'runtimeAtlas':[3600,3000], 'bounds':bounds,
                     'bytes':path.stat().st_size, 'method':'6 keys → DIS bidirectional full-pose correspondence; shared RGB/alpha flow; registered texture lock; smoothstep easing'})
        preview=[]
        for f in frames:
            o=Image.new('RGB',SIZE,'#123d31');o.paste(f,(0,0),f);o.thumbnail((400,500));preview.append(o)
        preview[0].save(f'/tmp/christmas-{name}-flow.gif',save_all=True,append_images=preview[1:],duration=[80,80,90]*8,loop=0)
        print(name, path.stat().st_size, flush=True)
    (ROOT/'docs/MOTION_EXPORTS.json').write_text(json.dumps(info,indent=2)+'\n')
    (ROOT/'docs/MOTION_COMPRESSION.json').write_text(json.dumps(compression,indent=2)+'\n')
    export_ui()


def export_ui():
    art = Image.open(SOURCE / 'wood-clean.png').convert('RGBA')
    art = ImageOps.contain(art, (600,760), Image.Resampling.LANCZOS)
    panel = Image.new('RGBA',(600,760)); panel.alpha_composite(art,((600-art.width)//2,(760-art.height)//2))
    panel.save(ROOT/'assets/images/ui/christmas_star_IMG022_modal-bg.webp',quality=95,method=6,exact=True)
    rope=Image.open(SOURCE/'rope-continuous.png').convert('RGBA')
    box=rope.getchannel('A').point(lambda a:255 if a>16 else 0).getbbox()
    assert box
    center=(box[0]+box[2])//2
    rope.crop((center-32,0,center+32,1536)).save(ROOT/'assets/images/ui/christmas_star_IMG052_rope.webp',lossless=True,method=6)

if __name__ == '__main__':
    import sys
    export_ui() if '--ui' in sys.argv else export()
