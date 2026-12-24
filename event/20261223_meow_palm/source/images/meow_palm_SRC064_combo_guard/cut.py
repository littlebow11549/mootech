from pathlib import Path
import numpy as np,json,hashlib
from PIL import Image
from scipy import ndimage as nd
d=Path(__file__).parent
a=np.array(Image.open(d/'combo-guard-concept.png').convert('RGBA'))
lab,n=nd.label(a[:,:,3]>64);count=np.bincount(lab.ravel());count[0]=0
keep=nd.binary_dilation(lab==count.argmax(),iterations=5)
a[~keep,3]=0;a[a[:,:,3]>249,3]=255;a[a[:,:,3]==0,:3]=0
im=Image.fromarray(a);im=im.crop(im.getchannel('A').getbbox());im.thumbnail((248,248),Image.Resampling.LANCZOS)
out=Image.new('RGBA',(256,256));out.alpha_composite(im,((256-im.width)//2,(256-im.height)//2))
p=d/'exports';p.mkdir(exist_ok=True);out.save(p/'combo-guard.png');out.save(p/'combo-guard.webp',lossless=True,quality=82,method=3)
b=np.array(Image.open(p/'combo-guard.webp').convert('RGBA'));a=np.array(out);assert out.size==(256,256) and a[:,:,3].min()==0 and a[:,:,3].max()==255 and np.array_equal(a[:,:,3],b[:,:,3]) and np.array_equal(a[a[:,:,3]>0],b[a[:,:,3]>0])
(d/'audit.json').write_text(json.dumps({'dimensions':[256,256],'mode':'RGBA','alpha_extrema':[int(a[:,:,3].min()),int(a[:,:,3].max())],'png_webp_visible_pixels_identical':True,'png_sha256':hashlib.sha256((p/'combo-guard.png').read_bytes()).hexdigest(),'webp_sha256':hashlib.sha256((p/'combo-guard.webp').read_bytes()).hexdigest()},indent=2))
