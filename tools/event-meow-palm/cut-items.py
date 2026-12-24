"""Cuts the guide pictures of the bonus items out of the approved paintings, which stand on a plain grey ground.

python3 cut-items.py          writes source/images/meow_palm_SRC055_item-icons/*.png and assets/images/ui/meow_palm_IMG109..113
"""
from pathlib import Path
import cv2, numpy as np
E = Path(__file__).resolve().parents[2] / 'event/20261223_meow_palm'
SRC, UI = E / 'source/images', E / 'assets/images/ui'
OUT = SRC / 'meow_palm_SRC055_item-icons'
# picture, box around the item (x0, y0, x1, y1), what stays of it
ITEMS = SRC / 'meow_palm_SRC048_items/approved.png'
SHOTS = {'time': (ITEMS, (30, 160, 530, 830)), 'mp': (ITEMS, (580, 140, 940, 830)), 'score': (ITEMS, (955, 205, 1530, 820)), 'lady': (OUT / 'lady-approved.png', (300, 40, 980, 745)), 'rat': (OUT / 'rat-approved.png', (8, 60, 784, 735))}
# Fur against the ground: how much lighter full fur is than the ground, how colourful the skin and the bow are, and what is left out behind the shoulder.
FUR = {'lady': (95, 30), 'rat': (75, 60)}

# Outlines traced where the item is as dark as its own shadow or as grey as the ground: (from this height on, points). The exact edge is found within a few pixels of them.
TRACED = {
    'time': (712, [(100, 690), (108, 705), (122, 722), (142, 736), (133, 767), (129, 780), (132, 793), (143, 800), (157, 801), (166, 794), (171, 787), (188, 766), (215, 777), (250, 785), (285, 787), (320, 784), (350, 777), (380, 766), (400, 755), (420, 779), (428, 788), (440, 791), (452, 788), (460, 779), (461, 771), (456, 758), (441, 722), (462, 690)]),
    'mp': (0, [(702, 170), (750, 166), (802, 171), (825, 193), (825, 206), (846, 229), (875, 234), (911, 272), (914, 278), (914, 338), (902, 361), (898, 355), (902, 372), (902, 630), (903, 642), (916, 658), (915, 720), (882, 759), (876, 766), (863, 787), (846, 797), (835, 802), (728, 804), (690, 798), (662, 788), (648, 762), (640, 757), (620, 728), (604, 713), (603, 660), (617, 638), (620, 628), (617, 372), (624, 352), (618, 356), (603, 322), (604, 272), (637, 234), (665, 230), (683, 204), (684, 192)]),
    'score': (705, [(1050, 690), (1046, 735), (1052, 760), (1060, 775), (1075, 785), (1095, 794), (1113, 797), (1128, 793), (1150, 782), (1243, 725), (1290, 752), (1350, 777), (1400, 782), (1415, 785), (1430, 780), (1442, 765), (1447, 745), (1446, 690)]),
}
# The tail behind the shoulder of the cat stays out of her portrait.
TAIL = [(0, 520), (462, 520), (440, 552), (398, 612), (352, 682), (306, 752), (0, 752)]


def ground(img):
    """The ground without the item: a smooth surface through the border."""
    h, w = img.shape[:2]; m = np.zeros((h, w), bool); m[:14], m[:h // 2, :10], m[:h // 2, -10:] = True, True, True
    y, x = np.nonzero(m); q = lambda y, x: np.stack([np.ones_like(x), x, y, x * y], -1).astype(float)
    c = np.linalg.lstsq(q(y / h, x / w), img[m].astype(float), rcond=None)[0]; Y, X = np.mgrid[:h, :w]
    return q(Y / h, X / w) @ c


def cut(name):
    path, (x0, y0, x1, y1) = SHOTS[name]; img = cv2.imread(str(path))[y0:y1, x0:x1]; h, w = img.shape[:2]; bg = ground(img); far = np.abs(img - bg).max(-1)
    if name in FUR:  # what a pixel has of the way from the ground to the fur is its share
        light = (img.mean(-1) - bg.mean(-1)) / FUR[name][0]; sat = img.max(-1).astype(int) - img.min(-1); a = np.clip(np.maximum(light, (sat - FUR[name][1]) / 40), 0, 1)
        solid = cv2.morphologyEx((a > .8).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((25, 25))); n, lab, st, _ = cv2.connectedComponentsWithStats(solid); solid = lab == 1 + st[1:, 4].argmax()
        flood = np.pad(solid, 1).astype(np.uint8); flood[-1] = 1; f = flood.copy(); cv2.floodFill(f, None, (0, 0), 1); solid = np.pad(solid, 1)[1:-1, 1:-1] | (f[1:-1, 1:-1] == 0)
        t = np.zeros((h, w), np.uint8); name == 'lady' and cv2.fillPoly(t, [np.array(TAIL) - (x0, y0)], 1); solid = solid & (t == 0)
        core = (cv2.erode(solid.astype(np.uint8), np.ones((5, 5))) > 0) & ((a > .8) | (cv2.erode(solid.astype(np.uint8), np.ones((61, 61))) > 0) | (img.mean(-1) < bg.mean(-1) - 12)); near = cv2.dilate(solid.astype(np.uint8), np.ones((23, 23))) > 0; a = np.where(core, 1, np.where(near, a, 0)) * (1 - cv2.GaussianBlur(t.astype(np.float32), (0, 0), 1.5))
    else:
        m = np.full((h, w), cv2.GC_PR_FGD, np.uint8); m[far < 9] = cv2.GC_PR_BGD; m[:8], m[:, :6], m[:, -6:], m[-8:] = 0, 0, 0, 0
        low, pts = TRACED[name]; p = np.zeros((h, w), np.uint8); cv2.fillPoly(p, [np.array(pts) - (x0, y0)], 1); row = np.mgrid[:h, :w][0] + y0 >= low
        m[row & (cv2.dilate(p, np.ones((9, 9))) == 0)] = cv2.GC_BGD; m[row & (cv2.erode(p, np.ones((9, 9))) == 1)] = cv2.GC_FGD; m[row & (p == 1) & (m == cv2.GC_PR_BGD)] = cv2.GC_PR_FGD
        cv2.grabCut(img, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK); a = ((m == 1) | (m == 3)).astype(np.uint8)
        n, lab, st, _ = cv2.connectedComponentsWithStats(a); a = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8)
        a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3))).astype(np.float32), (0, 0), 1.1)
    # The ground is taken out of the half-covered edge as well.
    k = np.maximum(a, .05)[..., None]; rgb = np.clip((img - bg * (1 - k)) / k, 0, 255); rgb = np.where(a[..., None] > .02, rgb, 0)
    y, x = np.nonzero(a > .1); a = a[y.min():y.max() + 1, x.min():x.max() + 1]; rgb = rgb[y.min():y.max() + 1, x.min():x.max() + 1]; h, w = a.shape
    if name in FUR: a = a * np.clip((h - 1 - np.arange(h)) / (h * .16), 0, 1)[:, None]
    n = int(max(h, w) * 1.05); z = np.zeros((n, n, 4), np.uint8); t, l = (n - h if name in FUR else (n - h) // 2), (n - w) // 2; z[t:t + h, l:l + w] = np.dstack([rgb, a * 255]).round()
    return z


for i, name in enumerate(SHOTS):
    z = cut(name); cv2.imwrite(str(OUT / f'{name}.png'), z); p = z.astype(np.float32); p[..., :3] *= p[..., 3:] / 255
    s = cv2.resize(p, (192, 192), interpolation=cv2.INTER_AREA); s[..., :3] /= np.maximum(s[..., 3:], 1) / 255; out = UI / f'meow_palm_IMG{109 + i}_item-{name}.webp'
    cv2.imwrite(str(out), np.clip(s, 0, 255).round().astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 92]); print(name, z.shape[0], out.stat().st_size)
