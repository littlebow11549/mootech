"""Pack full-pose drawings into 600 x 750 RGBA frames at 12 Hz, one drawing per time sample."""
import argparse
import importlib.util
import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt

ROOT = Path(__file__).resolve().parent
EVENT = ROOT.parents[2]
HELPER = ROOT.parent / 'christmas_star_SRC005_cheer_jump/finish.py'
SPEC = importlib.util.spec_from_file_location('jump_material', HELPER)
material = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(material)
material.CROWN = {}
material.REGISTER = {1: .90, 2: .45, 3: .10, 12: .10, 13: .46, 14: .90}
ACTIONS = {'idle-wave':71, 'idle-tree':72, 'idle-beat':73, 'anticipation':74,
           'win-clap':75, 'win-arms':76, 'raised-palms':77, 'listen':78, 'win-yes':79}
NEUTRAL = ROOT.parent / 'christmas_star_SRC003_continuous_motion/base-frame.png'


def retouch_win_yes(cell, i, masks):
    # Work on the original straight RGB, before matting or material transfer.
    # The per-pose contours follow the visible velvet behind the moving fist.
    def contour(group):
        mask = np.zeros(cell.shape[:2], np.uint8)
        points = masks[group].get(str(i))
        if points:
            cv2.fillPoly(mask, [np.rint(np.float32(points) * 16).astype('int32')],
                         255, lineType=cv2.LINE_AA, shift=4)
        return mask

    rgb = cell[:, :, :3].astype('float32')
    red, green, blue = rgb.transpose(2, 0, 1)
    # Undo the pale matte contribution using the green:red ratio of adjacent velvet.
    # The inverse blend keeps the folds and red velvet texture from this very pose.
    spill = np.clip((green - .14 * red) / (255 * .86), 0, .70)
    cloth = np.clip((rgb - 255 * spill[:, :, None]) / (1 - spill[:, :, None]), 0, 255)
    strength = contour('velvet').astype('float32') / 255
    # Preserve the distinct warm skin tones and the near-white cape/cuffs.
    strength *= np.clip((222 - red) / 28, 0, 1) * np.clip((blue - green + 18) / 12, 0, 1)
    corrected = np.uint8(np.rint(rgb + strength[:, :, None] * (cloth - rgb)))
    # Reconstruct the small chalk-coloured flecks between the sleeve and the hair.
    hole = np.uint8((contour('underarm') > 0) & (green > 60) & (green > .48 * red))
    if hole.any():
        corrected = cv2.inpaint(corrected, cv2.dilate(hole, np.ones((3,3), np.uint8)), 2, cv2.INPAINT_TELEA)
    # Where a pale backing is baked into hair or velvet, extend nearby clean
    # pigment. Retain the drawing's original coverage and the gold hem detail.
    gap = np.zeros(cell.shape[:2], np.uint8)
    for polygon in masks['gaps'].get(str(i), []):
        cv2.fillPoly(gap, [np.rint(np.float32(polygon) * 16).astype('int32')],
                     255, lineType=cv2.LINE_AA, shift=4)
    pale = np.clip((green - .33 * red - 4) / 30, 0, 1)
    if gap.any():
        pigment = (red < 152) & (green < .40 * red) & (blue < .50 * red) & (cell[:, :, 3] > 232)
        near = distance_transform_edt(~pigment, return_distances=False, return_indices=True)
        sample = cv2.GaussianBlur(rgb[tuple(near)], (3, 3), .6)
        gold_or_skin = np.clip((green - blue - 20) / 12, 0, 1)
        fur = np.clip((red - 195) / 28, 0, 1) * np.clip((40 - red + green) / 15, 0, 1)
        # The narrow left underarm gap contains only hair and shadow. On
        # the right the same gap borders the gold embroidery on the skirt.
        skirt_side = np.arange(cell.shape[1])[None, :] > cell.shape[1] / 2
        weight = gap.astype('float32') / 255 * pale * (1 - gold_or_skin * skirt_side) * (1 - fur * skirt_side)
        corrected = np.uint8(np.rint(corrected + weight[:, :, None] * (sample - corrected)))
    touched = np.maximum(np.maximum(contour('velvet'), contour('underarm')), gap)
    # Do not transfer fur texture from the guide back into the repaired shadow.
    matte = cv2.GaussianBlur(cv2.dilate(touched, np.ones((3, 3), np.uint8)), (3, 3), .6)
    return np.dstack((corrected, cell[:, :, 3])), matte.astype('float32') / 255


def isolate(cell, action):
    rgb = cell[:, :, :3].copy()
    original = cell[:, :, 3].astype('float32') / 255
    rim = np.concatenate((original[0], original[-1], original[:, 0], original[:, -1]))
    if action == 'win-yes':
        # This drawing carries a translucent rose backdrop below alpha 0.36.
        # Recover coverage from its native matte, including fingers and curls.
        alpha = np.clip((original - .40) / .55, 0, 1)
        solid = original > .89
        nearest = distance_transform_edt(~solid, return_distances=False, return_indices=True)
        rgb = np.where(((alpha > 0) & (alpha < .9))[:, :, None], rgb[tuple(nearest)], rgb)
    elif np.median(rim) < .10 and action != 'listen':
        alpha = np.clip((original - .012) / .974, 0, 1)
    else:
        # Some source sheets carry a pale backing in their alpha. Solve it
        # on the native grid before scaling, including white fur near the hem.
        background = np.median(rim)
        mask = np.full(original.shape, cv2.GC_PR_BGD, np.uint8)
        mask[original >= max(.86, background+.075)] = cv2.GC_PR_FGD
        mask[original >= .977] = cv2.GC_FGD
        mask[(original <= background+.012) & (rgb.min(2) >= 236)] = cv2.GC_BGD
        # Fingertips and the soft pink palms are less opaque than dark velvet.
        # Their local warm saturation is still unmistakable against this backing.
        red,green,blue = np.moveaxis(rgb.astype('int16'),2,0)
        warm = (red>185) & (red-blue>29) & (red-green>15) & (original>background+.035)
        mask[warm] = cv2.GC_FGD
        mask[0,0] = cv2.GC_BGD
        cv2.setRNGSeed(271)
        cv2.grabCut(rgb, mask, None, np.zeros((1,65)), np.zeros((1,65)), 4, cv2.GC_INIT_WITH_MASK)
        binary = (mask % 2).astype('uint8')
        softened = cv2.GaussianBlur(binary.astype('f'), (0,0), .93)
        alpha = np.clip((softened-.23)/.54, 0, 1)
        inner = cv2.erode(binary,np.ones((3,3),np.uint8)).astype(bool)
        nearest = distance_transform_edt(~inner,return_distances=False,return_indices=True)
        edge = rgb[tuple(nearest)]
        rgb = np.where((alpha>0)[:,:,None] & (alpha<.92)[:,:,None],edge,rgb)
    # Keep the character and antialias, dropping isolated extraneous pixels.
    count, labels, stats, _ = cv2.connectedComponentsWithStats((alpha>.18).astype('uint8'))
    if count < 2: raise ValueError('No character found')
    keep = (labels == 1+stats[1:,4].argmax()).astype('uint8')
    alpha *= cv2.dilate(keep, np.ones((5,5),np.uint8))
    return np.dstack((rgb.astype('f') / 255 * alpha[:,:,None], alpha))


def registration(cell):
    a = cell[:,:,3]>.78
    y,x = np.where(a)
    sole = y.max()
    boot = np.where(a & (np.indices(a.shape)[0] >= sole-6))[1]
    foot = .5*(boot.min()+boot.max())
    # Exclude raised fingers when locating the crown.
    center = np.indices(a.shape)[1]
    central = a & (np.abs(center-foot)<.13*cell.shape[1])
    crown = np.where(central)[0].min()
    return foot,sole,crown


def export(name):
    sheet = np.array(Image.open(ROOT / (name+'.png')).convert('RGBA'))
    h,w = sheet.shape[:2]
    raw = [sheet[r*h//4:(r+1)*h//4, c*w//4:(c+1)*w//4]
           for r in range(4) for c in range(4)]
    if name == 'win-yes':
        masks = json.loads((ROOT / 'win-yes-retouch.json').read_text())
        assert masks['cell'] == [w//4, h//4]
        raw, repaired_regions = zip(*(retouch_win_yes(cell, i, masks) for i, cell in enumerate(raw)))
    cells = [isolate(cell, action=name) for cell in raw]
    anchors=[registration(cell) for cell in cells]
    neutral=material.read(NEUTRAL)
    matcher=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    matcher.setFinestScale(0)
    nominal=np.median([anchors[i][1]-anchors[i][2] for i in (0,1,14,15)])
    atlas=Image.new('RGBA',(2400,3000))
    destination=ROOT/(name+'-frames')
    destination.mkdir(exist_ok=True)
    shadow=neutral.copy()
    shadow[(material.Y<666)|(shadow[:,:,3]>.62)] = 0
    for i,(cell,(foot,sole,crown)) in enumerate(zip(cells,anchors)):
        if i in (0,15):
            frame=Image.open(NEUTRAL).convert('RGBA')
        else:
            # Use a common lens, with almost-neutral drawings registered to
            # the shared crown and floor at the entry and exit of the motion.
            if name == 'idle-beat':
                # The free boot deliberately moves across the camera. Keep the
                # neutral camera center instead of following the feet midstep.
                foot = (anchors[0][0] + anchors[-1][0]) / 2
            native_height=sole-crown
            settle={1:.96,2:.70,3:.28,12:.28,13:.70,14:.96}.get(i,.15)
            scale=648/(nominal + (native_height-nominal)*settle)
            coords=np.dstack((foot+(material.X-300)/scale,sole+(material.Y-689)/scale))
            placed=cv2.remap(cell,coords.astype('f'),None,cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
            placed=np.clip(placed,0,1)
            placed += shadow * (1-placed[:,:,3:])
            registration_weight = 1
            if name == 'win-yes' and i in (2, 3, 12):
                # The neutral cuff overlaps the waist in camera space. Let the
                # native drawing own that band as the arms separate and return.
                above = np.clip((288 - material.Y) / 36, 0, 1)
                below = np.clip((material.Y - 480) / 38, 0, 1)
                registration_weight = np.maximum(above, below)[:, :, None]
            if name in ('idle-wave', 'idle-tree', 'idle-beat', 'win-clap'):
                # The moving hands leave the neutral silhouette. Registering
                # the rest-pose cuff here erases the fingers on lift-off.
                # Keep the native arm(s) from shoulder to waist on both passes.
                upper = np.clip((295 - material.Y) / 45, 0, 1)
                lower = np.clip((material.Y - 476) / 38, 0, 1)
                band = np.maximum(upper, lower)
                if name in ('idle-wave', 'idle-tree'):
                    band = np.maximum(band, np.clip((material.X - 283) / 35, 0, 1))
                registration_weight = band[:, :, None]
            detail_weight = 1
            if name == 'win-yes':
                repaired = cv2.remap(repaired_regions[i], coords.astype('float32'), None, cv2.INTER_LINEAR)
                detail_weight = 1 - repaired[:, :, None]
            polished=material.finish(placed,neutral,i,matcher,registration_weight,detail_weight)
            frame=material.encode(polished)
        frame.save(destination/f'{i:03d}.png')
        atlas.paste(frame,(i%4*600,i//4*750))
    file=EVENT/f'assets/images/mascot/christmas_star_IMG{ACTIONS[name]:03d}_{name}.webp'
    if name == 'listen': file = ROOT / 'listen-archived-atlas.webp'
    atlas.save(file,lossless=True,exact=True,method=4)
    print(name,w,h,file.stat().st_size,flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('actions',nargs='*')
    cv2.setNumThreads(2)
    for action in parser.parse_args().actions or ACTIONS: export(action)
