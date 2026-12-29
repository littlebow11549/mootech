"""Rebuild the silent lobby loop from the approved GLB using Chromium WebGL."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

SOURCE = Path(__file__).resolve().parent
EVENT = SOURCE.parents[2]
EVENTS = EVENT.parent
FPS, COUNT = 30, 240


def local_assets(route):
    """Serve the project's modules to the renderer without running the game."""
    path = urlsplit(route.request.url).path
    if path == f'/{EVENT.name}/render':
        route.fulfill(content_type='text/html', body='<script src="assets/js/config.js"></script>')
        return
    asset = (EVENTS / path.lstrip('/')).resolve()
    if not asset.is_relative_to(EVENTS) or not asset.is_file():
        route.fulfill(status=404)
        return
    route.fulfill(path=asset)


def frames(out, isolate, sample):
    output = out / 'rgba' if isolate else out / 'frames'
    output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        backend = ['--use-gl=angle', '--use-angle=gl'] if os.getenv('DISPLAY') else ['--enable-unsafe-swiftshader']
        browser = pw.chromium.launch(
            executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),
            args=['--enable-webgl', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', *backend],
            headless=not os.getenv('DISPLAY'))
        page = browser.new_page()
        page.route('**/*', local_assets)
        page.goto(f'http://localhost/{EVENT.name}/render')
        page.evaluate("""async path => {
          const {setup} = await import(path);
          window.render = await setup(4);
        }""", './' + (SOURCE / 'studio.mjs').relative_to(EVENT).as_posix())
        if not isolate:
            vista = page.evaluate("render(0,'bay').toDataURL('image/png').split(',')[1]")
            (out / 'harbor.png').write_bytes(base64.b64decode(vista))
        keys = [0, 24, 75, 101, 125, 138, 150, 169, 184, 196, 209, 224, 239, COUNT]
        for i in (keys if sample else range(COUNT + 1)):
            encoded = page.evaluate("""([t,plane]) =>
              render(t,plane).toDataURL('image/png').split(',')[1]""",
                                    [i / FPS, 'fish' if isolate else 'composite'])
            (output / f'{i:04}.png').write_bytes(base64.b64decode(encoded))
        browser.close()
    if (output / '0000.png').read_bytes() != (output / '0240.png').read_bytes():
        raise RuntimeError('The two poses at the loop boundary must match.')
    print('Loop seam OK', output)


def package(out):
    movie = out / 'shark_attack_VID001_greeting.mp4'
    still = out / 'shark_attack_IMG012_greeting.webp'
    harbor = out / 'shark_attack_IMG013_harbor.webp'
    ffmpeg = ['ffmpeg', '-v', 'error', '-y']
    # 0240 is only for QA. Do not play the neutral pose twice.
    subprocess.run(ffmpeg + [
        '-framerate', str(FPS), '-i', out / 'frames/%04d.png', '-frames:v', str(COUNT),
        '-vf', 'crop=2048:1280:96:0,scale=1440:-2:flags=lanczos:out_color_matrix=bt709,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'slow', '-threads', '3', '-crf', '28', '-g', '120', '-keyint_min', '30',
        '-profile:v', 'high', '-level', '4.0', '-color_primaries', 'bt709', '-color_trc', 'bt709',
        '-colorspace', 'bt709', '-an', '-movflags', '+faststart', movie
    ], check=True)
    subprocess.run(ffmpeg + ['-i', movie, '-frames:v', '1', '-c:v', 'libwebp',
                              '-quality', '93', '-compression_level', '6', still], check=True)
    subprocess.run(ffmpeg + ['-i', out / 'harbor.png', '-frames:v', '1', '-c:v', 'libwebp',
                              '-quality', '89', '-compression_level', '6', harbor], check=True)
    probe = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams',
                                                 '-of', 'json', movie]))
    stream, = probe['streams']
    assert stream['codec_name'] == 'h264' and stream['pix_fmt'] == 'yuv420p'
    assert (stream['width'], stream['height']) == (1440, 900)
    assert int(stream['nb_frames']) == COUNT and float(stream['duration']) == COUNT / FPS
    for f in [movie, still, harbor]:
        print(f.name, f.stat().st_size, hashlib.sha256(f.read_bytes()).hexdigest())


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, help='Scratch directory outside event/')
    parser.add_argument('--isolate', action='store_true', help='Save transparent character poses only')
    parser.add_argument('--sample', action='store_true', help='Check key poses and the seam without encoding')
    args = parser.parse_args()
    if args.output.resolve().is_relative_to(EVENTS):
        parser.error('Choose a directory outside the event tree for working files')
    frames(args.output, args.isolate, args.sample)
    if not args.isolate and not args.sample:
        package(args.output)
