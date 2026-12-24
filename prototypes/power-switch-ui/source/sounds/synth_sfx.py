import numpy as np, wave, sys, os
SR=48000
out=sys.argv[1]
def t(d): return np.arange(int(SR*d))/SR
def env(n,a,d,s=0.0,r=0.0):
    # attack/decay exp envelope
    x=np.arange(n)/SR
    e=np.minimum(1,x/max(a,1e-4))*np.exp(-np.maximum(0,x-a)/max(d,1e-4))
    return e
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); p=0.0
    for i,v in enumerate(x): p=(1-a)*v+a*p; y[i]=p
    return y
def hp(x,fc): return x-lp(x,fc)
def sweep(f0,f1,d,curve=2.0):
    tt=t(d); k=(tt/d)**curve; f=f0+(f1-f0)*k
    return np.sin(2*np.pi*np.cumsum(f)/SR), f
def fm(f,d,ratio=2.0,idx=3.0,dec=0.3):
    tt=t(d); m=idx*np.exp(-tt/dec)*np.sin(2*np.pi*f*ratio*tt)
    return np.sin(2*np.pi*f*tt+m)
def echo(x,delay=0.09,fb=0.32,n=4):
    y=np.concatenate([x,np.zeros(int(SR*delay*n))])
    for k in range(1,n+1):
        o=int(SR*delay*k); y[o:o+len(x)]+=x*(fb**k)
    return y
def pad(x,d): return np.concatenate([x,np.zeros(int(SR*d))])
def norm(x,peak=0.86):
    x=x-np.mean(x); m=np.max(np.abs(x)) or 1; return x/m*peak
def fade(x,ms=6):
    n=int(SR*ms/1000); x[-n:]*=np.linspace(1,0,n); x[:2]*=0; return x
def save(name,x):
    x=fade(norm(x)); x=np.clip(x,-1,1)
    with wave.open(os.path.join(out,name+'.wav'),'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x*32767).astype(np.int16).tobytes())
rng=np.random.default_rng(7)
# 1 press: crisp mechanical-digital click
d=0.09; n=int(SR*d)
noise=hp(rng.standard_normal(n),3500)*env(n,0.0005,0.006)
ping=np.sin(2*np.pi*2600*t(d))*env(n,0.0008,0.018)*0.6
body=np.sin(2*np.pi*180*t(d))*env(n,0.001,0.012)*0.5
save('press',noise*0.8+ping+body)
# 2 power-up: charging rise 0.8s
d=0.82; n=int(SR*d); s,f=sweep(110,1400,d,2.2)
saw=sum(np.sin(2*np.pi*np.cumsum(f*k)/SR)/k for k in range(1,6))
a=lp(saw,1800)*np.minimum(1,t(d)/0.05)*(0.4+0.6*t(d)/d)
shim=np.sin(2*np.pi*np.cumsum(f*3.01)/SR)*0.15*(t(d)/d)**2
trem=1+0.25*np.sin(2*np.pi*(6+30*(t(d)/d)**2)*t(d))
save('power-up',(a+shim)*trem)
# 3 connected: two-tone FM chime with echo
c1=fm(988,0.5,2.0,2.5,0.12)*env(int(SR*0.5),0.002,0.16)
c2=fm(1480,0.7,2.0,2.5,0.15)*env(int(SR*0.7),0.002,0.25)
x=np.zeros(int(SR*0.85)); x[:len(c1)]+=c1*0.7; o=int(SR*0.09); x[o:o+len(c2)]+=c2
sub=np.sin(2*np.pi*120*t(0.85))*env(int(SR*0.85),0.003,0.08)*0.5
save('connected',echo(x+sub,0.11,0.28,3))
# 4 power-down: falling sweep
d=0.5; n=int(SR*d); s,f=sweep(1100,90,d,0.6)
saw=sum(np.sin(2*np.pi*np.cumsum(f*k)/SR)/k for k in range(1,5))
x=lp(saw,1600)*env(n,0.004,0.22)
click=hp(rng.standard_normal(n),2500)*env(n,0.0005,0.004)*0.5
save('power-down',x+click)
# 5 dialog-open: airy whoosh + rising blip
d=0.42; n=int(SR*d)
wh=lp(hp(rng.standard_normal(n),900),5000)*np.sin(np.pi*np.minimum(1,t(d)/0.32))**2*0.35
bl=np.zeros(n); b,_=sweep(900,1900,0.09,1.0); bl[int(SR*0.12):int(SR*0.12)+len(b)]=b*env(len(b),0.002,0.04)
b2=np.sin(2*np.pi*2400*t(0.12))*env(int(SR*0.12),0.002,0.04)*0.6; bl[int(SR*0.19):int(SR*0.19)+len(b2)]+=b2
save('dialog-open',echo(wh+bl*0.8,0.07,0.25,3))
# 6 dialog-close: short falling blip
d=0.22; b,_=sweep(1800,700,0.11,0.8); x=np.zeros(int(SR*d)); x[:len(b)]=b*env(len(b),0.002,0.045)
x+=lp(hp(rng.standard_normal(len(x)),1200),4000)*env(len(x),0.003,0.05)*0.25
save('dialog-close',echo(x,0.06,0.22,2))
# 7 update-complete: bright arpeggio + shimmer pad
notes=[1047,1319,1568,2093]; L=1.3; x=np.zeros(int(SR*L))
for i,fq in enumerate(notes):
    o=int(SR*0.075*i); c=fm(fq,0.6,2.0,1.8,0.1)*env(int(SR*0.6),0.002,0.2)
    x[o:o+len(c)]+=c*(0.75 if i<3 else 0.9)
pad_=sum(np.sin(2*np.pi*fq*t(L)) for fq in (523,784,1047))*np.sin(np.pi*np.minimum(1,t(L)/L))**2*0.18
save('update-complete',echo(x+pad_,0.12,0.3,3))
# 8 update-tick: tiny data blip for progress steps
d=0.06; x=np.sin(2*np.pi*3200*t(d))*env(int(SR*d),0.0005,0.012)+hp(rng.standard_normal(int(SR*d)),5000)*env(int(SR*d),0.0003,0.003)*0.3
save('update-tick',x)
print('ok')
