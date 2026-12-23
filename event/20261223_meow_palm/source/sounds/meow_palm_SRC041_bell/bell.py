"""Original brass countdown and double boxing bell. No sampled recordings."""
import numpy as np
import wave
from pathlib import Path
for name,n in [('tick',.31),('go',1.05),('demo',4.1)]:
 t=np.arange(int(44100*n))/44100
 def ping(start,f,d):
    u=np.maximum(0,t-start)
    return (1-np.exp(-u*1600))*sum(a*np.sin(2*np.pi*f*r*u)*np.exp(-u*(4+r*.58)/d) for a,r in [(1,1),(.44,1.51),(.26,2.64),(.13,4.09),(.09,5.32)])
 x=sum((ping(i,784,.23)*.48 for i in ([0,1,2] if name=='demo' else [0] if name=='tick' else [])),np.zeros_like(t))
 if name!='tick':
    i=3 if name=='demo' else 0
    x+=.44*ping(i,523,.63)+.43*ping(i+.108,1046.5,.78)+.15*ping(i+.11,1318.5,.57)
 with wave.open(str(Path(__file__).with_name(name+'.wav')),'wb') as w:
    w.setparams((1,2,44100,0,'NONE',''))
    w.writeframes((np.tanh(x)*28000).astype('<i2').tobytes())
