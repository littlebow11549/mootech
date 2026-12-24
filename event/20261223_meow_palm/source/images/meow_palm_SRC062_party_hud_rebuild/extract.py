from PIL import Image
import numpy as np
from pathlib import Path
base=Path(__file__).parent
im=np.array(Image.open(base/'party-hud-master.png').convert('RGB')).astype('float32')
# Solid magenta backing: remove spill and preserve antialiased edge on true alpha.
r,g,b=im[:,:,0],im[:,:,1],im[:,:,2]
key=np.clip((np.minimum(r,b)-g-22)/215,0,1)
key=np.where((r>190)&(b>190)&(g<50),1,key)
a=1-key
# Preserve intra-frame pixels except magenta color contamination on outer edge.
rgb=np.clip((im-key[:,:,None]*np.array([255,0,255],dtype=np.float32))/np.maximum(a[:,:,None],.001),0,255)
rgba=np.uint8(np.dstack((rgb,a*255)).round())
raw=Image.fromarray(rgba,'RGBA')
def remap(img,srcX,dstX,srcY,dstY,w,h):
 # piecewise resampling align frame sockets to existing SRC039 layout; no gameplay text.
 A=np.array(img)
 x=np.interp(np.arange(w)+.5,dstX,srcX)-.5
 y=np.interp(np.arange(h)+.5,dstY,srcY)-.5
 # premult RGBA prevents color fringes
 prem=A.astype(np.float32);prem[:,:,:3]*=prem[:,:,3:4]/255
 out=np.empty((h,w,4),np.float32)
 for c in range(4):
  tmp=np.array([np.interp(x,np.arange(A.shape[1]),row) for row in prem[:,:,c]])
  out[:,:,c]=np.array([np.interp(y,np.arange(A.shape[0]),col) for col in tmp.T]).T
 out[:,:,:3]*=255/np.maximum(out[:,:,3:4],.001)
 return Image.fromarray(np.uint8(out.clip(0,255).round()),'RGBA')
# 941x168 and 941x358 contract; center sockets at x=188/470/752.
top=remap(raw,[68,854,1086,1318,1910,2047,2105],[0,330,470.5,610,842,930,941],[22,222],[0,168],941,168)
bottom=remap(raw,[68,223,460,600,740,949,1087,1223,1432,1570,1712,1948,2105],[0,75,110,188,266,392,470,548,674,752,830,866,941],[278,441,536,555,660,693],[0,203,260,270,344,358],941,358)
for n,img in [('rail-top-party',top),('rail-bottom-party',bottom)]:
 img.save(base/(n+'.png'));img.save(base/(n+'.webp'),lossless=True,quality=85,method=3)
 print(n,img.size,img.getchannel('A').getextrema(),img.getchannel('A').getpixel((0,0)))
