"""Correspondence landmarks for the original full-body drawings (canvas pixels)."""

import cv2
import numpy as np
from scipy.spatial import Delaunay

from bodice import aligned_points

# In each hand: fist/fingertip, wrist and cuff centre, in screen order.
HANDS = {
    "eyes": [
        [(374, 492), (351, 502), (315, 480), (398, 492), (420, 502), (451, 480)],
        [(341, 421), (321, 439), (294, 442), (438, 423), (455, 440), (482, 443)],
        [(345, 379), (328, 407), (304, 420), (414, 378), (431, 406), (460, 419)],
        [(324, 365), (315, 394), (293, 421), (430, 364), (443, 396), (466, 416)],
        [(339, 379), (327, 407), (302, 420), (424, 378), (435, 408), (460, 420)],
        [(352, 435), (331, 454), (311, 454), (426, 435), (444, 455), (461, 453)],
    ],
    "wish": [
        [(374, 492), (351, 502), (315, 480), (398, 492), (420, 502), (451, 480)],
        [(381, 463), (350, 449), (321, 454), (395, 463), (431, 449), (457, 453)],
        [(379, 404), (351, 426), (331, 442), (398, 403), (420, 426), (448, 442)],
        [(381, 391), (348, 431), (322, 442), (400, 391), (430, 431), (451, 442)],
        [(384, 354), (370, 413), (347, 429), (392, 354), (407, 413), (427, 429)],
        [(386, 350), (371, 413), (347, 429), (392, 350), (405, 413), (426, 429)],
    ],
}

# The hand and cuff seeds follow the same registration as their native drawing.
HANDS["eyes"] = [aligned_points(points, i) for i, points in enumerate(HANDS["eyes"])]


def pose_slot(name, index):
    if name == "wish":
        return (0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0)[index]
    return index % 6


def landmarks(name, image, index):
    h, w = image.shape[:2]
    # Enclose the complete RGBA plane so the off-character background is also mapped.
    points = [
        (0, 0),
        (w / 2, 0),
        (w - 1, 0),
        (0, h - 1),
        (w / 2, h - 1),
        (w - 1, h - 1),
        (0, h / 2),
        (w - 1, h / 2),
    ]
    k = pose_slot(name, index)
    points.extend(HANDS[name][k])
    if name == "eyes":
        mx, my, cx, cy = [
            (388, 273, 388, 305), (389, 251, 389, 291),
            (375, 259, 376, 297), (368, 255, 369, 292),
            (391, 269, 391, 301), (387, 274, 388, 308),
        ][k]
        bx, by = 389, 357
    else:
        mx, my, cx, cy, bx, by = [
            (388, 273, 388, 305, 389, 357),
            (388, 270, 388, 304, 388, 345),
            (388, 274, 388, 306, 388, 348),
            (388, 273, 388, 307, 388, 348),
            (389, 273, 389, 307, 388, 348),
            (388, 267, 388, 302, 388, 348),
        ][k]
    points.extend(
        [
            (mx - 18, my),
            (mx + 18, my),
            (cx, cy),
            (bx, by),
            (bx - 43, by - 12),
            (bx + 43, by - 12),
            (bx - 42, by + 10),
            (bx + 42, by + 10),
        ]
    )
    points.extend(
        [
            (190, 260),
            (560, 260),
            (385, 230),
            (194, 470),
            (569, 470),
            (228, 568),
            (381, 570),
            (542, 568),
            (331, 870),
            (437, 870),
        ]
    )
    return np.array(points, np.float32)


def coordinate_maps(middle, left, right, width, height):
    triangles = Delaunay(middle).simplices
    y, x = np.indices((height, width), dtype=np.float32)
    maps = [np.stack((x, y), axis=-1), np.stack((x, y), axis=-1)]
    for indices in triangles:
        points = middle[indices]
        x0, y0 = np.maximum(np.floor(points.min(axis=0)).astype(int), 0)
        x1, y1 = np.minimum(
            np.ceil(points.max(axis=0)).astype(int) + 1, [width, height]
        )
        if x0 >= x1 or y0 >= y1:
            continue
        mask = np.zeros((y1 - y0, x1 - x0), np.uint8)
        cv2.fillConvexPoly(
            mask, np.rint((points - [x0, y0]) * 16).astype("int32"), 1, shift=4
        )
        ys, xs = np.nonzero(mask)
        coords = np.stack((xs + x0, ys + y0, np.ones_like(xs)), -1).astype("float32")
        for mapping, target in zip(maps, (left, right)):
            affine = cv2.getAffineTransform(points, target[indices])
            mapping[ys + y0, xs + x0] = coords @ np.float32(affine.T)
    return maps


def leg_maps(grid, left, right, t):
    """Continue the displacement below each sole into empty space, including during a lift."""
    # Columns are the two measured boot boxes (left, top, width, height).
    boxes = np.float32(
        [
            [(289, 758, 95, 125), (384, 758, 96, 125)],
            [(283, 723, 87, 122), (386, 768, 86, 116)],
            [(285, 675, 92, 128), (388, 754, 94, 130)],
            [(291, 748, 93, 135), (393, 748, 93, 135)],
            [(295, 761, 89, 123), (399, 671, 87, 127)],
            [(282, 770, 87, 114), (393, 726, 84, 113)],
        ]
    )
    a, b = boxes[left % 6], boxes[right % 6]
    middle = a * (1 - t) + b * t
    x, y = grid[:, :, 0], grid[:, :, 1]
    divide = (middle[0, 0] + middle[0, 2] + middle[1, 0]) / 2

    def mapping(source):
        side_maps = []
        for (sx, sy, sw, sh), (mx, my, mw, mh) in zip(source, middle):
            # The hem stays on the torso. The stocking shortens between it and the boot.
            py = np.interp(
                y[:, 0],
                [0, 560, 605, my, my + mh, 1000],
                [0, 560, 605, sy, sy + sh, 1000 + (sy + sh - my - mh)],
            ).astype("float32")[:, None]
            stretch = np.clip((y - 560) / (my - 560), 0, 1)
            px = x + stretch * (
                (sx + sw / 2 - mx - mw / 2) + (x - mx - mw / 2) * (sw / mw - 1)
            )
            side_maps.append(np.stack((px, np.broadcast_to(py, x.shape)), axis=2))
        side = np.clip((x - divide + 2) / 4, 0, 1)[:, :, None]
        return side_maps[0] * (1 - side) + side_maps[1] * side

    return mapping(a), mapping(b)
