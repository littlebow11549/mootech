"""Check the deterministic game trace and mux the captured frames and stereo mix."""
import hashlib
import json
import math
from pathlib import Path
import shutil
import subprocess
import sys
import zipfile

def run(folder, html, out):
    trace=json.loads((folder/'gym.json').read_text())
    before=Path(__file__).resolve().parents[2]/'event/20261223_meow_palm/source/3d/meow_palm_SRC025_strike/review/gym.json'
    prior=json.loads(before.read_text())
    assert trace['trace'][:96]==prior['trace'], 'Score, MP, position or rotation changed'
    assert trace['sounds'][:len(prior['sounds'])]==prior['sounds'], 'SFX timing changed'
    hits=[i for i,frame in enumerate(trace['trace']) if i and frame[1]!=trace['trace'][i-1][1]]
    sounds=[round(t*24) for t,name in trace['sounds'] if name=='body25']
    assert hits==sounds, (hits,sounds)
    assert len(trace['trace'])==144 and (folder/'gym.raw').stat().st_size==44100*2*4*6
    pictures=[folder/f'gymF{i:02d}.jpg' for i in range(144)]
    hashes={hashlib.sha256(p.read_bytes()).digest() for p in pictures}
    assert len(hashes)>110
    print('Distinct captured JPEG files',len(hashes),'hit frames',hits,'score',trace['score'])
    out.mkdir(parents=True,exist_ok=True)
    for name in ['gym.json','gymPlay.jpg','gymF15.jpg','gymF19.jpg','gymF55.jpg','gymF68.jpg','streetPlay.jpg','forestPlay.jpg']:
        shutil.copyfile(folder/name,out/name)
    with zipfile.ZipFile(out/'Meow-Gym27.zip','w',zipfile.ZIP_DEFLATED) as archive:
        archive.write(html,'Meow-Gym27.html')
    with zipfile.ZipFile(out/'Meow-Gym27.zip') as archive:
        assert archive.read('Meow-Gym27.html')==html.read_bytes()
    film=out/'Gym27.mp4'
    subprocess.run(['ffmpeg','-y','-v','error','-framerate','24','-i',str(folder/'gymF%02d.jpg'),
        '-f','f32le','-ar','44100','-ac','2','-i',str(folder/'gym.raw'),
        '-af','alimiter=limit=.91:latency=1,afade=t=out:st=5.74:d=0.26','-c:v','libx264','-threads','3',
        '-crf','14','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','faststart',str(film)],check=True)
    meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries',
        'stream=codec_type,codec_name,width,height,channels,duration,nb_frames','-of','json',str(film)]))
    video,audio=meta['streams']
    assert (video['width'],video['height'],int(video['nb_frames']))==(540,960,144)
    assert audio['channels']==2 and all(abs(float(x['duration'])-6)<.002 for x in (audio,video))
    pcm=subprocess.check_output(['ffmpeg','-v','error','-i',str(film),'-vn','-f','s16le','-'])
    samples=memoryview(pcm).cast('h')
    rms=math.sqrt(sum(x*x for x in samples)/len(samples))/32768
    assert .01<rms<.5
    print('Video and stereo audio checked. RMS',round(20*math.log10(rms),2),'dBFS')
if __name__=='__main__':
    run(*(Path(arg) for arg in sys.argv[1:]))
