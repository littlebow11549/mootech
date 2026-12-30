"""Prepare Summit Limit game audio. Usage: python3 mix.py /path/to/dry-wavs
Python 3.10+, numpy, scipy, FFmpeg. Supply the named Sound WAV masters.
"""
from pathlib import Path
import sys,subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
from functools import lru_cache

ROOT=Path(__file__).resolve().parent
OUT=ROOT.parents[2]/'assets/sounds'
DRY=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT
RATE=48000

@lru_cache(maxsize=6)
def wave(name):
    rate,data=wavfile.read(DRY/(name+'.wav'))
    assert rate==RATE
    return data.astype(np.float64)/32768

def frames(x):
    return round(RATE*x)

def cut(name,start,end):
    return wave(name)[frames(start):frames(end)].mean(axis=1)

def norm(x,rms=-21,peak=.87):
    return x*min(10**(rms/20)/np.sqrt(np.mean(x*x)),peak/max(1e-6,np.max(abs(x))))

def fade(x,attack=.004,release=.046):
    x=x.copy()
    x[:frames(attack)]*=np.linspace(0,1,frames(attack))
    x[-frames(release):]*=np.linspace(1,0,frames(release))
    return x

def write(x,num,name,rate=44100):
    wav=ROOT/(name+'.wav')
    wavfile.write(wav,RATE,np.int16(np.clip(x,-1,1)*32767))
    dest=OUT/f'summit_limit_SFX{num:03}_{name}.mp3'
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(wav),'-ar',str(rate),'-codec:a','libmp3lame','-q:a','2',str(dest)],check=True)
    print(name,len(x)/RATE,'s',dest.stat().st_size,'bytes')

def bed():
    x=wave('glacier')
    x=sosfilt(butter(2,42,'highpass',output='sos',fs=RATE),x,axis=0)
    upper=sosfilt(butter(1,320,'highpass',output='sos',fs=RATE),x,axis=0)
    x=norm(x+upper*1.8,-21)
    n=frames(2)
    # Keep physical neighbours on the loop boundary, blend the cut within the loop.
    u=np.linspace(0,np.pi/2,n)[:,None]
    cross=x[-n:]*np.cos(u)+x[:n]*np.sin(u)
    write(np.concatenate([x[n:-n],cross]),1,'glacier')

def foley():
    # Start time in the action reel, source, interval, target RMS.
    cues=[
        (.0,'foley',.153,.435,-24),       # press
        (.55,'foley',1.642,1.906,-21),    # release
        (1.1,'snowStep',.276,.603,-21),   # axe
        (1.7,'snowStep',1.814,2.213,-23), # leap
        (2.3,'snowStep',3.59,4.115,-23),  # boot
        (3.,'foley',7.845,8.564,-22),     # gem
        (3.9,'foley',9.56,10.363,-19),    # coins
        (4.9,'shatterSfx',.209,.593,-22), # creak
        (5.52,'shatterSfx',1.47,2.695,-20)# fracture
    ]
    x=np.zeros(frames(6.9))
    for t,name,a,b,level in cues:
        y=norm(fade(cut(name,a,b)),level)
        x[frames(t):frames(t)+len(y)]=y
    write(x,2,'actions')

# Cues in each reel: start, scout, intermediate, near summit, fall, collect, summit.
# Use only complete, clear reactions. The summit card always displays the full result.
lines={
    'zh':('guideZh',[(.70,1.95),(3.19,4.95),(6.22,8.07),(9.33,11.21),(12.40,14.),(15.25,16.96),(18.14,19.07)]),
    'en':('guideEn',[(.43,1.77),(3.39,4.31),(6.51,7.39),(9.29,10.02),(12.34,13.13),(15.57,16.42),(19.13,19.7)]),
    'ja':('guideJa2',[(.68,1.96),(3.67,4.85),(6.99,7.94),(9.99,10.86),(12.82,13.85),(15.85,16.86),(18.64,19.91)]),
    'ko':('guideKo',[(.71,1.84),(4.,4.9),(6.59,7.96),(10.06,10.94),(12.84,13.85),(15.92,16.77),(18.79,19.92)]),
    'th':('guideTh',[(.84,2.03),(3.94,4.96),(7.19,7.99),(10.1,10.88),(12.93,13.73),(6.37,7.),(6.37,7.)])
}

def voices():
    for number,(lang,(name,cues)) in enumerate(lines.items(),3):
        x=np.zeros(frames(14))
        for i,(a,b) in enumerate(cues):
            raw=cut(name,a,b)
            # Narrow the extremes like a hand-held mountain radio, retaining sibilants.
            y=sosfilt(butter(2,[175,6650],'bandpass',output='sos',fs=RATE),raw)
            y=norm(np.tanh(1.4*norm(y,-17)),-16)
            y=fade(y,.007,.055)
            x[frames(2*i):frames(2*i)+len(y)]=y
        write(x,number,'guide-'+lang,32000)

if __name__=='__main__':
    bed()
    foley()
    voices()
