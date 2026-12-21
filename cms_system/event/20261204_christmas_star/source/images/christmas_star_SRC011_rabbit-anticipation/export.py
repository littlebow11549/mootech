"""Export whole-body poses with the Moo Rabbit bidirectional DIS method."""

import argparse
import json
import runpy
from itertools import pairwise
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from bodice import align_pose
from registration import coordinate_maps, landmarks, leg_maps
from scipy.interpolate import CubicHermiteSpline, PchipInterpolator
from visibility import costume, eyes_bodice, stabilize_bodice, hands, repair, visibility_prior

ROOT = Path(__file__).resolve().parent
MOTION = json.loads((ROOT / "motion.json").read_text())
SIZE = tuple(MOTION["canvas"])


def key_poses(name):
    source = runpy.run_path(str(ROOT / MOTION["input"] / "export.py"))
    timeline = source["TIMELINE"]
    with Image.open(source["SOURCE"] / timeline["anchor"]) as neutral:
        anchor = neutral.convert("RGBA").resize(SIZE, Image.Resampling.LANCZOS)
    poses = timeline["actions"][name]["poses"]
    keys = []
    for i in MOTION["actions"][name]["poses"]:
        im = source["stage_pose"](poses[i], anchor)
        if i and name == "eyes":
            im = align_pose(im, len(keys))
        if i and name == "stamp":
            alpha = np.array(im.getchannel("A"))
            distance = cv2.distanceTransform(np.uint8(alpha < 165), cv2.DIST_L2, 5)
            fade = np.clip((3.5 - distance) / 2.5, 0, 1)
            alpha[630:] = np.rint(alpha[630:] * fade[630:]).astype("uint8")
            im.putalpha(Image.fromarray(alpha))
        keys.append(im)
    return keys


def premultiply(image):
    rgba = np.asarray(image, dtype=np.float32) / 255
    rgba[:, :, :3] *= rgba[:, :, 3:]
    return rgba


def grayscale(rgba):
    return cv2.cvtColor(np.uint8(np.round(rgba[:, :, :3] * 255)), cv2.COLOR_RGB2GRAY)


def inverse_coordinates(flow, grid, fraction):
    # Invert the forward displacement to find the input coordinate for each pixel.
    coords = grid.copy()
    for _ in range(8):
        sample = cv2.remap(
            flow, coords, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE
        )
        coords = (coords + grid - fraction * sample) * 0.5
    return coords


def remap(image, coords):
    return cv2.remap(
        image, coords, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT
    )


def segment(a, b, grid, fractions, left, right, name, index, masks, clean, bodice):
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    dis.setFinestScale(0)
    for fraction in fractions:
        if name == "stamp":
            map_a, map_b = leg_maps(grid, index, index + 1, fraction)
        else:
            middle = left * (1 - fraction) + right * fraction
            map_a, map_b = coordinate_maps(middle, left, right, *SIZE)
        ga = grayscale(remap(a, map_a))
        gb = grayscale(remap(b, map_b))
        if masks is not None:
            ga = np.uint8(0.68 * ga + 77 * remap(masks[index], map_a))
            gb = np.uint8(0.68 * gb + 77 * remap(masks[index + 1], map_b))
        forward, backward = dis.calc(ga, gb, None), dis.calc(gb, ga, None)
        if name == "stamp":
            # Keep residual registration inside the already matched boot contours.
            limit = np.clip((710 - grid[:, :, 1]) / 30, 0, 1) * 34 + 3
            for flow in (forward, backward):
                flow *= np.minimum(
                    1, limit / np.maximum(np.linalg.norm(flow, axis=2), 1e-6)
                )[:, :, None]
        ca = inverse_coordinates(forward, grid, fraction)
        cb = inverse_coordinates(backward, grid, 1 - fraction)
        # Compose the registration and flow before reading the original RGBA texture.
        # A coordinate map stores pixel addresses. Zero padding it blends a
        # border address with (0, 0) and reads opaque pixels from mid-frame.
        # Clamp addresses at the border; RGBA sampling still pads with transparency.
        ua = cv2.remap(map_a, ca, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        ub = cv2.remap(map_b, cb, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        la, rb = remap(a, ua), remap(b, ub)
        # Near occlusions, prefer the side whose correspondence survives a round trip.
        fail_a = np.linalg.norm(forward + remap(backward, grid + forward), axis=2)
        fail_b = np.linalg.norm(backward + remap(forward, grid + backward), axis=2)
        wa = (1 - fraction) / (1 + remap(fail_a, ca) * 0.6)
        wb = fraction / (1 + remap(fail_b, cb) * 0.6)
        mix = (wb / np.maximum(wa + wb, 1e-6))[:, :, None]
        if name == "wish":
            va = remap(masks[index], ua)
            vb = remap(masks[index + 1], ub)
            coverage = np.clip(
                (va * (1 - fraction) + vb * fraction - 0.15) / 0.70, 0, 1
            )
            fa, fb = va * (1 - fraction), vb * fraction
            foreground = (la * fa[:, :, None] + rb * fb[:, :, None]) / np.maximum(
                (fa + fb)[:, :, None], 1e-6
            )
            ordinary = la * (1 - mix) + rb * mix
            draw = (
                ordinary * (1 - coverage[:, :, None])
                + foreground * coverage[:, :, None]
            )
            draw = repair(draw, clean, coverage, name, index, fraction, grid)
        elif masks is not None:
            # Resolve ambiguity between skin and similarly coloured velvet highlights.
            # Each registered full-pose image supplies its own source coordinates
            # wherever a hand becomes visible or occludes the chest.
            visibility, hand_maps = visibility_prior(masks, name, index, fraction, grid)
            va, vb = visibility
            ca, cb = hand_maps
            pa = remap(a, ca)
            pb = remap(b, cb)
            ga = grayscale(pa)
            gb = grayscale(pb)
            ga = np.uint8(ga * va * 0.52 + va * 118)
            gb = np.uint8(gb * vb * 0.52 + vb * 118)
            # Register the remaining within-hand detail on top of the anatomical seed.
            # Limit correction to small displacements within the visible overlap.
            fwd = dis.calc(ga, gb, None)
            bwd = dis.calc(gb, ga, None)
            for residual in (fwd, bwd):
                residual *= np.minimum(
                    1, 6 / np.maximum(np.linalg.norm(residual, axis=2), 1e-6)
                )[:, :, None]
            qa = inverse_coordinates(fwd, grid, fraction)
            qb = inverse_coordinates(bwd, grid, 1 - fraction)
            pa = remap(a, remap(ca, qa))
            pb = remap(b, remap(cb, qb))
            va, vb = remap(va, qa), remap(vb, qb)
            distance = []
            for v in (va, vb):
                inside = np.uint8(v > 0.5)
                distance.append(
                    cv2.distanceTransform(inside, cv2.DIST_L2, 5)
                    - cv2.distanceTransform(1 - inside, cv2.DIST_L2, 5)
                )
            coverage = np.clip(
                0.5 + (1 - fraction) * distance[0] + fraction * distance[1], 0, 1
            )
            fa, fb = va * (1 - fraction), vb * fraction
            foreground = (pa * fa[:, :, None] + pb * fb[:, :, None]) / np.maximum(
                (fa + fb)[:, :, None], 1e-6
            )
            ordinary = la * (1 - mix) + rb * mix
            draw = ordinary * (1 - coverage[:, :, None]) + foreground * coverage[:, :, None]
            draw = repair(draw, clean, coverage, name, index, fraction, grid)
            draw = stabilize_bodice(draw, bodice, coverage)
        else:
            draw = la * (1 - mix) + rb * mix
        np.divide(draw[:, :, :3], np.maximum(draw[:, :, 3:], 1e-6), out=draw[:, :, :3])
        yield Image.fromarray(np.uint8(np.clip(draw * 255 + 0.5, 0, 255)))


def export(name, output):
    action = MOTION["actions"][name]
    keys = key_poses(name)
    ticks = action["ticks"]
    # Run through intermediate gestures without pausing at every drawing.
    positions = np.arange(len(ticks))
    slopes = PchipInterpolator(ticks, positions).derivative()(ticks)
    for tick in action["settleTicks"]:
        slopes[ticks.index(tick)] = 0
    progress = CubicHermiteSpline(ticks, positions, slopes)
    grid = np.stack(
        np.meshgrid(np.arange(SIZE[0]), np.arange(SIZE[1])), axis=-1
    ).astype("float32")
    layers = [premultiply(key) for key in keys]
    masks = (
        [hands(key, name, i) for i, key in enumerate(layers)]
        if name != "stamp"
        else None
    )
    clean = costume(layers, name, grid) if masks is not None else None
    bodice = eyes_bodice(layers[0], grid) if name == "eyes" else None
    directory = output / name
    directory.mkdir(parents=True, exist_ok=True)
    for i, (start, end) in enumerate(pairwise(ticks)):
        image = keys[i]
        if name == "eyes" and i:
            # Native drawings and their in-betweens share the same chest surface.
            # Composite the original hand and cuff back over it at each contact.
            corrected = stabilize_bodice(layers[i], bodice, masks[i])
            # The repair touches only opaque cloth. Preserve the original straight
            # RGBA values, including subpixel hair edges, everywhere else.
            pixels = np.array(image)
            region = bodice[1][:, :, 0] > 0
            pixels[region] = np.uint8(np.clip(corrected[region] * 255 + .5, 0, 255))
            image = Image.fromarray(pixels)
        image.save(directory / f"{start:02}.png")
        fractions = [float(progress(k) - i) for k in range(start + 1, end)]
        a, b = layers[i : i + 2]
        left = landmarks(name, a, i) if masks is not None else None
        right = landmarks(name, b, i + 1) if masks is not None else None
        frames = segment(a, b, grid, fractions, left, right, name, i, masks, clean, bodice)
        for tick, frame in enumerate(frames, start + 1):
            frame.save(directory / f"{tick:02}.png")
    keys[-1].save(directory / f"{ticks[-1]:02}.png")


def pack_atlases(name, frames):
    action = MOTION["actions"][name]
    count = action["ticks"][-1] + 1
    event = ROOT.parents[2]
    for first in range(0, count, 16):
        length = min(16, count - first)
        width, height = SIZE
        atlas = Image.new("RGBA", (4 * width, ((length + 3) // 4) * height))
        for local in range(length):
            with Image.open(frames / name / f"{first + local:02}.png") as im:
                atlas.paste(im, (local % 4 * width, local // 4 * height))
        number = action["atlas"] + first // 16
        path = next((event / "assets/images/mascot").glob(f"*IMG{number:03}_*.webp"))
        atlas.save(path, lossless=True, exact=True, method=4)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=MOTION["actions"])
    parser.add_argument("output", type=Path)
    parser.add_argument(
        "--atlases", action="store_true", help="also rebuild the runtime WebP atlases"
    )
    args = parser.parse_args()
    cv2.setNumThreads(1)
    export(args.action, args.output)
    if args.atlases:
        pack_atlases(args.action, args.output)
