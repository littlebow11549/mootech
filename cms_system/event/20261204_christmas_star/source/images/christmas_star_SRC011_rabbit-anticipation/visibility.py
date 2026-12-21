"""Visibility of the hands when they pass in front of the fixed costume."""

import cv2
import numpy as np
from registration import HANDS, pose_slot

BOW = {
    "eyes": [(389, 357)] * 6,
    "wish": [(389, 357), (388, 345), (388, 348), (388, 348), (388, 348), (388, 348)],
}


def hands(rgba, name, index):
    # Label only for occlusion: all geometric and texture sampling uses full-pose images.
    points = np.float32(HANDS[name][pose_slot(name, index)])
    rgb = np.uint8(np.clip(rgba[:, :, :3] * 255, 0, 255))
    x0, y0, x1, y1 = 208, 288, 558, 550
    rgb = rgb[y0:y1, x0:x1].copy()
    points -= (x0, y0)
    y, x = np.indices(rgb.shape[:2])
    distance = np.full(x.shape, 10.0)
    seed = np.zeros(x.shape, np.uint8)
    for j, (cx, cy) in enumerate(points):
        rx, ry = ((23, 28), (25, 28), (36, 35))[j % 3]
        distance = np.minimum(
            distance, np.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2)
        )
        cv2.circle(seed, (round(cx), round(cy)), 5, 1, -1)
    r, g, b = rgb.transpose(2, 0, 1).astype("float32")
    skin = (
        (r > 135)
        & (g > 73)
        & (b > 62)
        & (r > g * 1.10)
        & (b > g * 0.68)
        & (b < g * 1.04)
    )
    fur = (r > 130) & (g > 100) & (b > 92) & (r < g * 1.32) & (b > g * 0.82)
    labels = np.where(distance < 1.28, cv2.GC_PR_FGD, cv2.GC_PR_BGD).astype("uint8")
    labels[distance > 1.83] = cv2.GC_BGD
    labels[(distance < 0.72) & (skin | fur)] = cv2.GC_FGD
    labels[(seed > 0) & (skin | fur)] = cv2.GC_FGD
    # The deep red jacket and metallic yellow trim are exposed cloth.
    labels[(b < g * 0.52) | (r > 2.9 * np.maximum(g, 2))] = cv2.GC_BGD
    cv2.setRNGSeed(1)
    cv2.grabCut(
        rgb,
        labels,
        None,
        np.zeros((1, 65)),
        np.zeros((1, 65)),
        3,
        cv2.GC_INIT_WITH_MASK,
    )
    mask = np.zeros(rgba.shape[:2], np.float32)
    mask[y0:y1, x0:x1] = cv2.GaussianBlur(np.float32(labels % 2), (0, 0), 0.85)
    return mask


def costume(keys, name, grid):
    # Two unobstructed views of the same bodice: neutral bow and raised-hand waist.
    cx, cy = BOW[name][0]
    raised = 5 if name == "wish" else 3
    px, py = BOW[name][raised]
    maps = grid.copy()
    maps[:, :, 0] += px - cx
    maps[:, :, 1] += py - cy
    uncovered = cv2.remap(keys[raised], maps, None, cv2.INTER_LINEAR)
    low = np.clip((grid[:, :, 1] - 419) / 39, 0, 1)[:, :, None]
    return keys[0] * (1 - low) + uncovered * low


def eyes_bodice(neutral, grid):
    """One reference for the ribbon and four buttons throughout the hand lift."""
    x, y = grid[:, :, 0], grid[:, :, 1]
    # Follow the bow's broad outline, narrowing below it to the velvet placket.
    # The neutral sleeves and hands outside this area must never become fabric.
    width = np.interp(y[:, 0], [315, 339, 390, 417, 448, 464],
                      [44, 68, 67, 40, 32, 28])[:, None]
    weight = (np.clip((width - np.abs(x - 389)) / 10, 0, 1)
              * np.clip((y - 315) / 14, 0, 1)
              * np.clip((464 - y) / 12, 0, 1))
    return neutral, weight[:, :, None]


def stabilize_bodice(draw, bodice, coverage):
    cloth, region = bodice
    weight = region * (1 - coverage[:, :, None])
    return draw * (1 - weight) + cloth * weight


def repair(draw, clean, coverage, name, i, t, grid):
    cx, cy = BOW[name][pose_slot(name, i)]
    x2, y2 = BOW[name][pose_slot(name, i + 1)]
    x0, y0 = BOW[name][0]
    cx, cy = (1 - t) * cx + t * x2, (1 - t) * cy + t * y2
    coords = grid.copy()
    coords[:, :, 0] += x0 - cx
    coords[:, :, 1] += y0 - cy
    cloth = cv2.remap(clean, coords, None, cv2.INTER_LINEAR)
    x, y = coords[:, :, 0], coords[:, :, 1]
    # Repair the narrow front panel where one hand can reveal previously hidden buttons.
    # Avoid the outside silhouette and the seams at the sides of the torso.
    width = np.interp(
        y[:, 0], [315, 348, 398, 445, 495, 530], [60, 92, 103, 103, 85, 61]
    )[:, None]
    panel = (
        np.clip((width - np.abs(x - x0)) / 9, 0, 1)
        * np.clip((y - 316) / 12, 0, 1)
        * np.clip((531 - y) / 16, 0, 1)
    )
    weight = (panel * (1 - coverage))[:, :, None]
    return draw * (1 - weight) + cloth * weight


def visibility_prior(masks, name, index, t, grid):
    """Project native visibility independently of texture flow across occlusion boundaries."""
    before = np.float32(HANDS[name][pose_slot(name, index)]).reshape(2, 3, 2)
    after = np.float32(HANDS[name][pose_slot(name, index + 1)]).reshape(2, 3, 2)
    target = before * (1 - t) + after * t
    coverages = [np.zeros(grid.shape[:2], np.float32) for _ in range(2)]
    coordinates = [grid.copy(), grid.copy()]
    for side, points in enumerate(target):
        target_center = points.mean(axis=0)
        centered = points - target_center
        for k, source in enumerate((before[side], after[side])):
            source_center = source.mean(axis=0)
            u, _, vh = np.linalg.svd(centered.T @ (source - source_center))
            rotation = u @ vh
            scale = np.clip(
                np.linalg.norm(source - source_center) / np.linalg.norm(centered),
                0.90,
                1.12,
            )
            sampling = ((grid - target_center) @ rotation) * scale + source_center
            whole = masks[index + k]
            # At a clasp the two visible hands share an edge down the middle.
            centers = (before, after)[k].mean(axis=1)
            dx, dy = centers[1] - centers[0]
            boundary = (sampling[:, :, 0] - centers[:, 0].mean()) * dx + (
                sampling[:, :, 1] - centers[:, 1].mean()
            ) * dy
            reach = (boundary < 90) if side == 0 else (boundary > -90)
            visible = cv2.remap(whole, sampling, None, cv2.INTER_LINEAR) * reach
            use = visible > coverages[k]
            coordinates[k][use] = sampling[use]
            coverages[k] = np.maximum(coverages[k], visible)
    return coverages, coordinates
