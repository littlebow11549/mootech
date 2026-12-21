"""Build the live lossless atlases and optionally export the aligned PNG sequences."""
import argparse
import json
from pathlib import Path

from PIL import Image

SOURCE = Path(__file__).resolve().parent
EVENT = SOURCE.parents[2]
TIMELINE = json.loads((SOURCE / "timeline.json").read_text())
RESAMPLE = Image.Resampling.LANCZOS


def stage_pose(pose, anchor):
    if pose.get("anchor"):
        return anchor
    with Image.open(SOURCE / pose["file"]) as drawing:
        assert list(drawing.size) == pose["native"]
        drawing = drawing.convert("RGBA").resize(tuple(pose["size"]), RESAMPLE)
    frame = Image.new("RGBA", anchor.size)
    frame.alpha_composite(drawing, tuple(pose["at"]))
    return frame


def export(name, frames_directory):
    spec = TIMELINE["actions"][name]
    width, height = TIMELINE["canvas"]
    with Image.open(SOURCE / TIMELINE["anchor"]) as common:
        anchor = common.convert("RGBA").resize((width, height), RESAMPLE)
    poses = spec["poses"]
    if frames_directory:
        destination = frames_directory / name
        destination.mkdir(parents=True, exist_ok=True)
    for first in range(0, len(poses), 16):
        group = poses[first:first + 16]
        rows = (len(group) + 3) // 4
        atlas = Image.new("RGBA", (4 * width, rows * height))
        for local, pose in enumerate(group):
            frame = stage_pose(pose, anchor)
            atlas.paste(frame, (local % 4 * width, local // 4 * height))
            if frames_directory:
                frame.save(destination / f"{first + local:02}.png")
        part = first // 16
        asset_id = spec["atlasId"] + part
        filename = f"christmas_star_IMG{asset_id:03}_anticipation-{name}-{part + 1}.webp"
        atlas.save(EVENT / "assets/images/mascot" / filename, lossless=True, method=4, exact=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=TIMELINE["actions"])
    parser.add_argument("--frames", type=Path)
    args = parser.parse_args()
    export(args.action, args.frames)
