"""Render original stereo arcade Foley at 48 kHz, with fixed seed."""
import numpy as np, wave
from scipy.signal import butter,sosfilt
R=48000
T=np.arange(round(R*2.1))/R
rng=np.random.default_rng(224)
mix=np.zeros((len(T),2))
def add(at,signal,pan=0):
 start=round(at*R)
 n=min(len(signal),len(T)-start)
 mix[start:start+n]+=signal[:n,None]*np.sqrt([.5-.46*pan,.5+.46*pan])
def noise(t,l,h):
 a=sosfilt(butter(3,[l,h],btype='bandpass',fs=R,output='sos'),rng.normal(size=len(t)))
 return a/np.std(a)
def tone(f,t):
 return np.sin(2*np.pi*np.cumsum(f+0*t)/R)
t=T[:R]
add(.017,(noise(t,450,1400)*.05+tone(126+t**2*4410,t)*.04+tone(320+t*1120,t)*.023)*np.sin(np.clip(t/.42,0,1)*np.pi)**2)
for i,(at,p) in enumerate(zip([.5,.7,.5+11/30,1.2],[-.62,-.13,.61,.12])):
 last=i==3
 vol=[.74,.65,.83,1.18][i]
 dur=.2 if last else .124
 f=np.clip(t/dur,0,1)
 air=(noise(t,140,850)*.16+noise(t,1700,5600)*.044+tone(95+710*f**3,t)*.084)*np.sin(np.pi*f**1.5)**3
 add(at-dur,air*vol,p)
 # body, glove slap, floor rumble
 transient=1-np.exp(-t*4100)
 low=46 if last else [89,104,78][i]
 body=tone(low+224*np.exp(-t*48),t)*np.exp(-t*(8 if last else 19))*.88
 slap=(noise(t,140,490)*.42+noise(t,680,2550)*.26+noise(t,3800,11200)*.16)*np.exp(-t*64)
 add(at,vol*transient*(body+slap),p*.55)
 if last:
  add(at+.035,noise(t,46,115)*.26*np.exp(-t*4.7)*np.minimum(t*26,1))
  add(at+.062,noise(t,230,2600)*.15*np.exp(-t*6.7)*np.minimum(t*29,1))
 for j in range(11 if last else 5):
  dt=.009+rng.random()**2*(.34 if last else .123)
  freq=rng.uniform(440,1160)
  chip=noise(t,1200,9000)*.43+tone(freq+30*np.sin(t*38),t)*.62+tone(freq*2.32,t)*.34
  add(at+dt,chip*transient*np.exp(-t*rng.uniform(48,120))*.145*vol,rng.uniform(-.85,.85))
 if i==2 or last:
  pitch=1318.51 if i==2 else 987.77
  for n,k in enumerate([1,1.49,2.04,3.65,4.2]):
   add(at+.004+n*.002,tone(pitch*k,t)*transient*np.exp(-t*(6+n*3))*(.143 if i==2 else .071)/(1+n*.35),p)
dry=mix.copy()
for j in range(32):
 n=int(R*(.026+j*.007+rng.random()*.008))
 mix[n:]+=dry[:-n,::(-1 if j%2 else 1)]*rng.uniform(.024,.056)*np.exp(-j*.065)
mix=np.tanh(mix*1.28)*.91
mix[-3600:]*=np.linspace(1,0,3600)[:,None]
print('peak and rms dBFS',20*np.log10(abs(mix).max()),20*np.log10(np.sqrt(np.mean(mix**2))))
with wave.open('audio/Flurry.wav','w') as w:
 w.setparams((2,2,R,0,'NONE',''));w.writeframes((mix*32767).astype('<i2').tobytes())
