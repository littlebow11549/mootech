"""Render original stereo arcade Foley at 48 kHz, with fixed seed."""
import numpy as np, wave
from scipy.signal import butter,sosfilt
R=48000
T=np.arange(round(R*2.4))/R
rng=np.random.default_rng(2223)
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
from scipy.signal import sosfiltfilt
def env(start,end):
 return np.sin(np.pi*np.clip((t-start)/(end-start),0,1))**2
def charge(beam):
 u=np.minimum(t/.516,1)
 for side in [-1,1]:
  f=(178+812*u**2 if beam else 88+183*u**1.7)*(1+.012*side)
  z=(tone(f,t)*.078+tone(1.502*f,t)*.038+tone(2.01*f,t)*.02)
  z+=noise(t,240 if beam else 94,1480 if beam else 570)*.054
  z*=env(0,.539)**.58
  add(.247,z,.5*side)
  for j in range(9):
   at=.27+.48*(1-np.exp(-j*.22))
   note=1300+270*j if beam else 450+88*j
   add(at,env(0,.059)*tone(note+note*t*1.7,t)*.014,side*.74)
def splinter(at,pan,metal=False):
 for i in range(17 if not metal else 12):
  delay=.022+rng.uniform(.015,.74)**2
  hz=rng.uniform(490,1270) if not metal else rng.uniform(1440,3120)
  grit=.57*noise(t,850,8900)+tone(hz*(1-.61*t),t)+tone(hz*1.813,t)*.41
  sig=grit*np.minimum(t*2500,1)*np.exp(-t*(rng.uniform(42,94) if not metal else rng.uniform(22,60)))
  add(at+delay,sig*.107*(1-delay),np.clip(pan+rng.uniform(-.68,.68),-.98,.98))
def contact(at,base,p,vol,metal=False):
 a=1-np.exp(-t*5000)
 sig=tone(base+269*np.exp(-t*49),t)*np.exp(-t*(8 if base<65 else 16))*.71
 sig+=tone(2*base+187*np.exp(-t*60),t)*np.exp(-t*17)*.34
 sig+=(noise(t,158,510)*.42+noise(t,1100,4600)*.34+noise(t,6000,14000)*.13)*np.exp(-t*55)
 add(at,sig*a*vol,p)
 if metal:
  for j,h in enumerate([1046.5,1567.98,2093,2750,4032]):
   add(at+.004+j*.001,tone(h,t)*a*np.exp(-t*(4.5+j*2.7))*.184/(1+.54*j),p)
 else:
  for j,h in enumerate([156,289,517,763]):
   add(at+j*.008,tone(h-56*t,t)*a*np.exp(-t*(23+j*5))*.176*vol,p)
 splinter(at,p,metal)
def render(beam):
 mix.fill(0);charge(beam)
 if beam:
  u=np.clip(t/.56,0,1)
  for s in [-1,1]:
   sweep=tone((1730-1510*u**.7)*(1+.009*s),t)
   sweep+=tone(1410-1200*u**.68,t)*.47+noise(t,1850,7600)*.75
   add(.73,(.52+s*(u-.5))**.64*sweep*env(0,.61)**.45*.139,s*.95)
   add(.765,noise(t,205,1360)*env(0,.55)*.18,s*.63)
  for j in range(17):
   add(.83+j*.027,noise(t,3500,11200)*env(0,.012)*.053,(j-8)*.1)
  contact(1,98,0,.85)
  contact(1.10,151,-.7,.57)
  contact(1.10,71,.66,1.1,True)
  add(1.16,noise(t,75,270)*np.minimum(t*47,1)*np.exp(-t*7.3)*.142,.16)
 else:
  add(.675,(noise(t,80,740)*.225+noise(t,1550,6500)*.055+tone(114+686*np.exp(-t*11),t)*.19)*env(0,.32)**.74,.44)
  contact(1,51,.09,1.24)
  add(1.021,noise(t,36,111)*np.exp(-t*4.6)*np.minimum(t*60,1)*.31)
  add(1.074,noise(t,231,2010)*.24*np.exp(-t*6.1)*np.minimum(t*47,1))
  for j in range(3):
   add(1.1+j*.044,tone([392,587.33,783.99][j],t)*np.exp(-t*6.2)*np.minimum(t*49,1)*.059,j*.45-.45)
 dry=mix.copy()
 for j in range(39):
  k=int((.029+.007*j+rng.uniform(0,.008))*R)
  mix[k:]+=dry[:-k,::(-1 if j%2 else 1)]*np.exp(-j*.052)*rng.uniform(.022,.058)
 sig=np.tanh(sosfiltfilt(butter(2,34,btype='highpass',fs=R,output='sos'),mix,axis=0)*1.5)*.89
 sig[-4000:]*=np.linspace(1,0,4000)[:,None]
 name='Beam' if beam else 'Palm'
 print(name,'peak and rms dBFS',20*np.log10(abs(sig).max()),20*np.log10(np.sqrt(np.mean(sig**2))))
 with wave.open('audio/'+name+'.wav','w') as w:
  w.setparams((2,2,R,0,'NONE',''));w.writeframes((sig*32767).astype('<i2').tobytes())
render(False);render(True)
