"""Align the shirt of each native fist pose before interpolating the whole figure."""
import cv2
import numpy as np
from PIL import Image

# Measured source offsets of the bow, top button row and bottom button row
# relative to the common neutral pose, in native 768 by 960 canvas pixels.
OFFSETS = (
    ((0, 0), (0, 0), (0, 0)),
    ((-1, -7), (-.5, -6), (-.5, -3)),
    ((-6, -5), (-4.5, -3), (-4, -2)),
    ((-7, -5), (-6.5, -3), (-6.5, -2)),
    ((-6, 6), (-7.5, 7.5), (-7.5, 9)),
    ((-2, -1), (-2, -1), (-2, 1)),
)


def ease(t):
    t = np.clip(t, 0, 1)
    return t * t * (3 - 2 * t)


def sampling_offset(x, y, pose):
    top, middle, bottom = np.float32(OFFSETS[pose])
    reach = ease((y - 290) / 42) * ease((537 - y) / 68) * ease((138 - np.abs(x - 389)) / 68)
    upper = ease((y - 380) / 35)
    lower = ease((y - 424) / 16)
    return (top + (middle - top) * upper[..., None] + (bottom - middle) * lower[..., None]) * reach[..., None]


def align_pose(image, pose):
    y, x = np.mgrid[289:539, 249:529].astype("float32")
    coords = np.dstack((x, y)) + sampling_offset(x, y, pose)
    pixels = np.array(image)
    # Radius tapers to zero inside the sampled rectangle. Hair, feet and the
    # common anchor are untouched. Sample directly from the native drawing.
    pixels[289:539, 249:529] = cv2.remap(pixels, coords.astype("float32"), None, cv2.INTER_CUBIC)
    return Image.fromarray(pixels)


def aligned_points(points, pose):
    source = np.float32(points)
    target = source.copy()
    for _ in range(5):
        target = source - sampling_offset(target[:, 0], target[:, 1], pose)
    return target.tolist()
