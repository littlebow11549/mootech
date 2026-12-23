import io,json,struct,numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt
from pathlib import Path
p=Path(__file__).resolve().parent
for name in ['lady','rat']:
 fn=p/f'{name}.glb';src=fn.read_bytes();l=struct.unpack_from('<I',src,12)[0];j=json.loads(src[20:20+l]);b=src[28+l:];views=j['bufferViews'];out=bytearray();imgs={i['bufferView']:i for i in j['images']};mask=np.load(p/f'{name}-nearest.npy')[::-1,:,3]>0;dist,ix=distance_transform_edt(~mask,return_indices=True)
 for index,v in enumerate(views):
  data=b[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]
  if index in imgs and 'normal' in imgs[index]['name']:
   im=Image.open(io.BytesIO(data)).convert('RGB');a=np.array(im);a=a[ix[0],ix[1]];a[dist>7]=(128,128,255);a=(np.round(a.astype(float)/4)*4).clip(0,255).astype(np.uint8);buf=io.BytesIO();Image.fromarray(a).save(buf,format='PNG',optimize=True);data=buf.getvalue()
  v['byteOffset']=len(out);v['byteLength']=len(data);out.extend(data);out.extend(b'\0'*(-len(out)%4))
 j['buffers'][0]['byteLength']=len(out);js=json.dumps(j,separators=(',',':')).encode();js+=b' '*(-len(js)%4);raw=struct.pack('<4sII',b'glTF',2,12+8+len(js)+8+len(out))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(out),b'BIN\0')+out
 (p/f'{name}-optimized.glb').write_bytes(raw);print(name,len(src),len(raw))
