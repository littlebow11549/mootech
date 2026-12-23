# World-coordinate direct and bounce lighting on the mat, in metres.
import numpy as np
from scipy.ndimage import zoom
from PIL import Image
N=2048
rng=np.random.default_rng(21)
x=np.linspace(-12,12,N,dtype=np.float32)[None,:];y=np.linspace(12,-10,N,dtype=np.float32)[:,None]
def noise(n):return zoom(rng.standard_normal((n,n)).astype('f'),N/n,order=1)
def sm(p):
 t=np.minimum(1.,np.maximum(0.,p));return t*t*(3-2*t)
def gate(u,w,k):return sm((np.abs((u+.5)%1-.5)-w)/k+.5)
def spot(a,b,c,d):return np.exp(-((x-a)/c)**2-((y-b)/d)**2)
gr=noise(N);n=noise(160);weave=noise(960);grain=noise(580)
v=.96+.048*gr+.058*weave+.052*n+.042*grain+.044*noise(64)+.048*noise(14)
base=np.array([37,67,123])[None,None,:]*v[:,:,None]
u=y+(12-x)*.545;z=(12-x)*.403
k=.008+.0026*(12-x)
light=gate(u*1.11,.06,k*1.6)*gate(z*.96,.05,k*.64)*gate(u/4,.047,k*.55)*sm((z-1.2)/.3)*sm((7.76-z)/.45)
fade=.025+.88*sm((u-3.2)/5.4)*sm((x+3.8)/9.4)+.73*sm((x-3)/3.8)*sm((u+6.7)/3.1)
lit=light*fade
v=.64+.36*spot(0,.2,8,12)+.26*spot(7,1,4,10)
for t in [-1,1]:
 for a,c in [(3.025,3.19),(6.22,1.16),(8.81,-1.99),(10.25,-5.4)]:
  v-=.51*spot(t*a,c,.61,.41)
  lit*=1-.98*np.exp(-((x-t*a+2.7)/2.5)**4-((y-c-(x-t*a)*.545)/.47)**4)
 v-=.70*spot(t*4.36,5.66,3.2,.58)
 v-=.59*spot(t*9.9,4.4,.74,2.7)
 v-=.69*spot(t*8.,1.14,1.85,.59)
 v-=.34*spot(t*10.77,2.36,1.46,14)
v-=.82*spot(.81,2.75,1,.34)
v*=.54+.46*sm((11.96-np.abs(x))/.75)
ao=np.minimum(np.abs((x+1)%2-1),np.abs((y+1)%2-1));v*=.62+.38*sm(ao/.021)
v+=.072*np.exp(-((ao-.021)/.014)**2)
base*=v[:,:,None]
base+=np.array([206,142,80])*(lit*v*(1+.052*gr))[:,:,None]
base+=np.array([58,36,16])*spot(6.3,.2,3.7,7)[:,:,None]
base+=np.array([43,39,36])*(np.maximum(0,gr+weave+n*.52-2.45))[:,:,None]
# Painted four-toe court marking with worn sections on the same receiving surface.
r=np.sqrt(x*x+(y+.32)**2)
def ell(xo,yo,rx,ry):return (((x-xo)/rx)**2 + ((y+.32-yo)/ry)**2)<1
mark=(abs(r-2.08)<.037)|(abs(abs(x)-6.8)<.044)|((abs(y+6.5)<.044)&(abs(x)<6.8))|((abs(y+.32)<.045)&(abs(x)>2.1)&(abs(x)<6.8))
for t in [-1,1]:
 mark|=ell(.225*t,.515,.172,.264)|ell(t*.595,.213,.155,.216)|ell(t*.211,-.40,.301,.227)
mark|=ell(0.,-.303,.383,.315)
ink=(mark*.94*(1.-sm((gr+grain+weave+.54*n-1.98)/1.1)))[:,:,None]
base=base*(1-ink)+np.array([224,218,209])*(.93+lit*.22+.05*gr+.033*weave)[:,:,None]*ink
Image.fromarray(np.clip(base,0,255).astype('uint8')).save('source/Canvas.jpg',quality=91)
