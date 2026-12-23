"""Mux the fixed-step gym test with the game's audio cues. Needs numpy and ffmpeg."""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

root = Path(__file__).resolve().parents[2] / 'event/20261223_meow_palm'
folder = Path(sys.argv[1])
data = json.loads((folder / 'sound.json').read_text())
rate = 44100
mix = np.zeros((round(51 * rate / 25), 2))


def add(file, at, level, speed, offset=0):
    source = root / file.split('20261223_meow_palm/')[-1]
    samples = subprocess.check_output([
        'ffmpeg', '-v', 'error', '-ss', str(offset), '-i', str(source),
        '-t', '4', '-f', 'f32le', '-ar', str(rate), '-ac', '2', '-'])
    pcm = np.frombuffer(samples, np.float32).reshape(-1, 2)
    start = round(at * rate)
    ix = np.arange(0, len(pcm) - 1, speed)[:max(0, len(mix) - start)]
    a = ix.astype(int)
    sound = pcm[a] + (pcm[a + 1] - pcm[a]) * (ix - a)[:, None]
    mix[start:start + len(ix)] += sound * level * data['volume']


music = data['music']
add(music['src'], 0, music['level'], 1, music['start'] + 3.95)
last = {}
for cue in data['cues']:
    name, at = cue['name'], cue['at']
    if at - last.get(name, -1) >= .025:
        last[name] = at
        add(cue['file'], at, cue['gain'], cue['rate'])
subprocess.run([
    'ffmpeg', '-v', 'error', '-y', '-framerate', '25', '-i', str(folder / 'gymF%03d.jpg'),
    '-f', 'f32le', '-ar', str(rate), '-ac', '2', '-i', '-',
    '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2,format=yuv420p',
    '-af', 'alimiter=limit=.88:level=false:latency=1,afade=t=out:st=1.9:d=0.14',
    '-c:v', 'libx264', '-crf', '15', '-threads', '3', '-c:a', 'aac', '-b:a', '192k',
    '-movflags', '+faststart', sys.argv[2]], input=mix.astype('<f4').tobytes(), check=True)
