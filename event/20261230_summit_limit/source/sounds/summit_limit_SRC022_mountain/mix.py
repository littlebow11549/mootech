"""Rebuild the Summit Limit action reel. Requires NumPy, SciPy and ffmpeg.
Offsets in seconds at 48 kHz. The game decodes just this reel, the wind bed
and one localized guide. WEB playback window lengths are in sound.js.
"""
from pathlib import Path
import subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, sosfilt

base=Path(__file__).resolve().parent
radio=base.parent/'summit_limit_SRC019_radio'
delivery=base.parents[2]/'assets/sounds/summit_limit_SFX002_actions.mp3'
sr=48000
def at(t): return round(sr*t)
def read(f):
    hz,w=wavfile.read(f)
    assert hz==sr and w.dtype==np.int16
    w=w.astype(float)/32768
    return w.mean(1) if w.ndim==2 else w
def slice_(x,a,b,speed=100,attack=.003,tail=.04):
    part=x[at(a):at(b)].copy()
    if speed!=100:part=resample_poly(part,100,speed)
    part[:at(attack)]*=np.linspace(0,1,at(attack))
    part[-at(tail):]*=np.linspace(1,0,at(tail))
    return part/max(abs(part))
def layer(length,peak,*sources):
    out=np.zeros(at(length))
    for offset,w,vol in sources:
        start=at(offset)
        end=min(len(out),start+len(w))
        out[start:end]+=w[:end-start]*vol
    out[-at(.03):]*=np.linspace(1,0,at(.03))
    return out*(peak/max(abs(out)))
def stretch(x,speed):
    args=['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-',
          '-af','atempo='+str(speed),'-f','f32le','-']
    return np.frombuffer(subprocess.check_output(args,input=x.astype('f').tobytes()),dtype='f')
old=read(radio/'actions.wav')
bed=read(radio/'glacier.wav')
step=read(base/'step.wav')
breaks=read(base/'shatter.wav')
weather=read(base/'hazards.wav')
reel=np.zeros(at(15))
def put(t,sound):reel[at(t):at(t)+len(sound)]=sound

# Preserve the original offsets through the initial stress crack.
put(0,old[:at(5.52)])
put(5.52,layer(1.48,.9,(0,slice_(breaks,.435,1.905),1),
               (.011,slice_(old,5.522,6.54,84),.43)))
# Ice gives beneath a finger, followed by a compact boot-and-gem accent on safe footing.
put(7.1,layer(.38,.78,(0,slice_(step,.113,.414,112),1),
              (.019,slice_(old,1.106,1.45,92),.47)))
put(7.6,layer(.87,.86,(0,slice_(old,2.31,2.81,100),.74),
              (.063,slice_(old,3.033,3.72,120),.93),
              (.182,slice_(old,3.033,3.72,164),.62)))
# A separate longer bright summit flourish.
put(8.6,layer(1.97,.89,(0,slice_(step,1.93,3.88),1)))
# Rolling snow retains the original low-end pitch. The whistle uses only the
# second wind pass, stopping before the impact in the source sound.
slide=stretch(slice_(weather,.369,3.24),1.62)
put(10.7,layer(1.87,.86,(0,slide,1),(.28,slice_(old,4.91,5.29,71),.26),
               (.76,slice_(breaks,.46,1.19,80),.19)))
wind=slice_(weather,4.167,4.887,62,.12,.09)
air=sosfilt(butter(2,360,btype='highpass',fs=sr,output='sos'),bed)
put(12.7,layer(2.01,.79,(0,slice_(air,5.2,7.18,102,.17,.46),.44),
               (0,wind,1),(.63,slice_(weather,4.191,4.89,55,.20,.37),.82),
               (.03,slice_(old,1.71,2.14,77,.1,.14),.23)))
wavfile.write(base/'mountain.wav',sr,np.rint(32767*reel).astype('i2'))
subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-i',str(base/'mountain.wav'),
                '-ar','44100','-c:a','libmp3lame','-q:a','2',str(delivery)],check=True)
print(delivery.name,delivery.stat().st_size,'bytes')
