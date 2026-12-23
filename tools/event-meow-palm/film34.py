"""Assemble 25 fps game frames and mix the timeline of actual game cues."""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

root = Path(__file__).resolve().parents[2] / "event/20261223_meow_palm"
folder = Path(sys.argv[1])
dest = Path(sys.argv[2])
rate = 44100
dest.mkdir(parents=True, exist_ok=True)


def mix_stage(data, duration, offset):
    samples = np.zeros((round(duration*rate), 2))

    def add(file, at, level, speed, start=0):
        source = root / file.split('20261223_meow_palm/')[-1]
        cmd = ['ffmpeg','-v','error','-ss',str(start),'-i',str(source),'-t',str(duration+2),
               '-f','f32le','-ar',str(rate),'-ac','2','-']
        pcm = np.frombuffer(subprocess.check_output(cmd), np.float32).reshape(-1, 2)
        i = round(at * rate)
        ix = np.arange(0, len(pcm)-1, speed)[:max(0,len(samples)-i)]
        a = ix.astype(int)
        sound = pcm[a] + (pcm[a+1]-pcm[a])*(ix-a)[:,None]
        samples[i:i+len(ix)] += sound*level*data['volume']

    music = data['music']
    add(music['src'], 0, music['level'], 1, music['start'] + offset)
    last = {}
    for cue in data['cues']:
        key, at = cue['name'], cue['at']
        if at-last.get(key,-1) >= .025:
            last[key]=at
            add(cue['file'],at,cue['gain'],cue['rate'])
    envelope = np.linspace(0,1,round(.084*rate))[:,None]
    samples[:len(envelope)] *= envelope
    samples[-len(envelope):] *= envelope[::-1]
    return samples.astype('<f4')


def encode(path, tracks):
    audio = []
    args = ['ffmpeg','-v','error','-y']
    filters = []
    for i, name in enumerate(tracks):
        args.extend(['-framerate','25','-i',str(folder/(name+'F%03d.jpg'))])
        filters.append(f'[{i}:v]pad=488:1056:0:0,format=yuv420p,setsar=1[v{i}]')
        data=json.loads((folder/(('forest' if name=='shore' else name)+'.json')).read_text())
        if name=='shore':
            data.update(frames=65,cues=[])
        assert len(list(folder.glob(name+'F???.jpg')))==data['frames']
        audio.append(mix_stage(data,data['frames']/25,7.95 if name=='shore' else 3.95))
    args.extend(['-f','f32le','-ar',str(rate),'-ac','2','-i','-'])
    filters.append(''.join(f'[v{i}]' for i in range(len(tracks)))+f'concat=n={len(tracks)}:v=1:a=0[v]')
    args.extend(['-filter_complex',';'.join(filters),'-map','[v]','-map',f'{len(tracks)}:a',
                 '-af','alimiter=limit=0.87:level=false:latency=1','-c:v','libx264','-crf','15',
                 '-preset','fast','-threads','3','-c:a','aac','-b:a','192k','-movflags','+faststart',str(path)])
    subprocess.run(args,input=np.concatenate(audio).tobytes(),check=True)


encode(dest/'Game34.mp4',['gym'])

# Optional studio review of the very same GLB. Only this track uses a staged
# voice and manually timed whooshes. The game track uses the recorded event log.
if (folder/'M000.jpg').exists():
    data = json.loads((folder/'gym.json').read_text())
    whoosh = next(c for c in data['cues'] if c['name']=='whoosh')
    data['cues'] = [dict(file='source/3d/meow_palm_SRC021_v7_trial/call.mp3', name='call',
                         gain=1.1, rate=1, at=.24)]
    for frame in (137,171,300,340):
        data['cues'].append(dict(whoosh, at=frame/30, gain=.37))
    data['music']['level'] *= .55
    assert len(list(folder.glob('M???.jpg')))==417
    audio = mix_stage(data,417/30,10)
    cmd = ['ffmpeg','-y','-v','error','-framerate','30','-i',str(folder/'M%03d.jpg'),
           '-f','f32le','-ar',str(rate),'-ac','2','-i','-','-pix_fmt','yuv420p',
           '-af','alimiter=limit=0.87:level=false:latency=1','-c:v','libx264','-crf','15',
           '-preset','fast','-threads','3','-c:a','aac','-b:a','192k','-movflags','+faststart',
           str(dest/'Studio34.mp4')]
    subprocess.run(cmd,input=audio.tobytes(),check=True)
