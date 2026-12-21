"""Finish the sixteen existing drawings and pack their transparent tiles.

Run with Python, opencv-python, numpy and Pillow. The input is one complete
drawing per output time. Registration locates corresponding material within a
drawing; it never samples an intermediate time or creates a new pose.
"""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

SOURCE = Path(__file__).resolve().parent
EVENT = SOURCE.parents[2]
OUTPUT = EVENT / 'assets/images/mascot/christmas_star_IMG070_cheer-jump.webp'
Y, X = np.indices((750, 600), dtype=np.float32)
GRID = np.dstack((X, Y))
BACK = np.array([0.13, 0.20, 0.17], np.float32)

# Crown registration on approach to the crouch and recovery from landing.
# Outside these drawings the native airborne silhouette and trajectory are kept.
CROWN = {1: 45, 2: 70, 3: 106, 4: 89, 12: 72, 13: 54, 14: 43}
# Near the shared pose remove off-model registration in hairline and costume.
REGISTER = {1: .83, 2: .35, 3: .08, 12: .12, 13: .52, 14: .88}


def read(path):
    rgba = np.asarray(Image.open(path).convert('RGBA')).astype('f') / 255
    rgba[:, :, :3] *= rgba[:, :, 3:]
    return rgba


def sample(pixels, coords):
    return cv2.remap(pixels, coords, None, cv2.INTER_LINEAR,
                     borderMode=cv2.BORDER_REPLICATE)


def blur(image, radius):
    return cv2.GaussianBlur(image, (0, 0), radius)


def gray(pixels):
    rgb = pixels[:, :, :3] + (1 - pixels[:, :, 3:]) * BACK
    return cv2.cvtColor((rgb * 255).astype('uint8'), cv2.COLOR_RGB2GRAY)


def limits(frame):
    ys = np.where(frame[:, :, 3] > .8)[0]
    return ys.min(), ys.max()


def fit_to_height(image, source_limits, target_limits):
    top, bottom = source_limits
    crown, sole = target_limits
    coords = GRID.copy()
    coords[:, :, 1] = top + (Y - crown) * (bottom - top) / (sole - crown)
    return sample(image, coords)


def finish(native, neutral, index, matcher, registration_weight=1, detail_weight=1):
    top, sole = limits(native)
    crown = CROWN.get(index, top)
    if index in CROWN:
        native = fit_to_height(native, (top, sole), (crown, sole))
    guide = fit_to_height(neutral, limits(neutral), (crown, sole))
    correction = REGISTER.get(index)
    if correction:
        # Keep the drawn pose. Register linework near rest to the neutral model
        # in the camera coordinates of this pose, with the soles anchored.
        correction_field = matcher.calc(gray(guide), gray(native), None)
        native = sample(native, GRID + correction * registration_weight * correction_field)

    # Transfer material detail only where the same surface is visible.
    # Reciprocal correspondence excludes changed mouth, hands and flying curls.
    to_ref = matcher.calc(gray(native), gray(guide), None)
    to_pose = matcher.calc(gray(guide), gray(native), None)
    ref_coords = GRID + to_ref
    tex = sample(guide, ref_coords)
    error = np.linalg.norm(to_ref + sample(to_pose, ref_coords), axis=2)
    confidence = np.exp(-(error / 3.0) ** 2)
    opaque = np.minimum(native[:, :, 3], tex[:, :, 3])
    weight = (confidence * np.clip((opaque - .84) / .15, 0, 1))[:, :, None]
    change = tex[:, :, :3] - native[:, :, :3]
    # Leave native broad lighting and expression; recover crisp fibres and
    # embroidery. Near rest also correct low-frequency pigment drift.
    low = blur(change, 4)
    weight *= np.clip(1 - np.max(np.abs(low), axis=2, keepdims=True) / .33, 0, 1)
    native[:, :, :3] += weight * detail_weight * (.90 * (change - low) + (.24 + .70 * (correction or 0)) * low)
    return native


def encode(frame):
    rgba = frame.copy()
    rgba[:, :, :3] /= np.maximum(rgba[:, :, 3:], 1e-7)
    return Image.fromarray((np.clip(rgba, 0, 1) * 255).round().astype('uint8'))


def main():
    paths = sorted((SOURCE / 'frames').glob('*.png'))
    if len(paths) != 16:
        raise ValueError('Expected sixteen complete drawings')
    out = SOURCE / 'finished'
    out.mkdir(exist_ok=True)
    matcher = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    matcher.setFinestScale(0)
    cv2.setNumThreads(2)
    neutral = read(paths[0])
    atlas = Image.new('RGBA', (2400, 3000))
    for i, path in enumerate(paths):
        if i in (0, len(paths) - 1):
            frame = Image.open(paths[0]).convert('RGBA')
        else:
            frame = encode(finish(read(path), neutral, i, matcher))
        frame.save(out / path.name)
        atlas.paste(frame, (i % 4 * 600, i // 4 * 750))
    atlas.save(OUTPUT, lossless=True, method=4, exact=True)


if __name__ == '__main__':
    main()
