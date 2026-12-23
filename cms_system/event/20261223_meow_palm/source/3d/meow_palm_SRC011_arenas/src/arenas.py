"""Rebuild both metre-scale, Y-up GLB arenas using numpy and ImageMagick."""
from pathlib import Path
from math import sin,cos,pi,sqrt,exp
import numpy as np, random as rand, struct,json,subprocess,os
os.chdir(Path(__file__).parent)
V=np.array
tau=pi*2
def rgb(h):
 if type(h)!=str:return h
 return V([int(h[i:i+2],16)/255 for i in (0,2,4)])**2.2
def add(name,pts,uv,colors,material='plain',inds=(0,1,2,0,2,3)):
 if isinstance(material,int):
  col,row=material%3,material//3
  uv=[((col+.009+.982*u)/3,(row+.009+.982*v)/3) for u,v in uv];material='tiles'
 g=groups.setdefault((name,material),[[],[],[],[]])
 n=len(g[0]);g[0].extend(pts);g[1].extend(uv);g[2].extend(colors);g[3].extend(i+n for i in inds)
UV=[(0,1),(1,1),(1,0),(0,0)]
def face(p,h='ffffff',m='plain',uv=UV):
 add(layer,p,uv,[rgb(h)]*4,m)
def rect(x,y,z,w,h,c,mat='plain',a=0,uv=UV):
 dx,dz=cos(a)*w/2,sin(a)*w/2
 face([(x-dx,y,z-dz),(x+dx,y,z+dz),(x+dx,y+h,z+dz),(x-dx,y+h,z-dz)],c,mat,uv)
def box(x,y,z,w,h,d,c,m='plain'):
 C=rgb(c)
 for u in [-1,1]:
  rect(x,y-h/2,z+u*d/2,w,h,C*(.85+.13*u),m)
  rect(x+u*w/2,y-h/2,z,d,h,C*(.63-.19*u),m,pi/2)
  face([(x+w*i/2,y+u*h/2,z+d*j/2) for i,j in [(-1,1),(1,1),(1,-1),(-1,-1)]],C*(1 if u==1 else .38))
def tube(a,b,r,c,R=None,n=8,m='plain',caps=False):
 a,b=V(a),V(b);r2=r if R is None else R;axis=b-a;axis=axis/np.linalg.norm(axis)
 u=np.cross(axis,[0,1,0] if abs(axis[1])<.92 else [0,0,1]);u/=np.linalg.norm(u);v=np.cross(axis,u)
 dirs=[u*cos(i*tau/n)+v*sin(i*tau/n) for i in range(n+1)]
 for i,(p,q) in enumerate(zip(dirs,dirs[1:])):
  t=.63+.34*np.dot((p+q)/2,[-.76,.55,.3])
  cs=rgb(c)*t
  add(layer,[a+p*r,a+q*r,b+q*r2,b+p*r2],[(i/n,1),((i+1)/n,1),((i+1)/n,0),(i/n,0)],[cs*.76,cs*.76,cs,cs],m)
  if caps:add(layer,[b,b+q*r2,b+p*r2],[(.5,.5),(0,0),(1,0)],[rgb(c)]*3,'plain',(0,1,2))
def disc(x,z,y,w,d,c,inner=0,n=48,a=0):
 def pos(i,r):
  u,v=w*cos(i*tau/n)*r,d*sin(i*tau/n)*r
  return (x+u*cos(a)-v*sin(a),y,z+u*sin(a)+v*cos(a))
 for i in range(n):
  if inner:face([pos(i,inner),pos(i,1),pos(i+1,1),pos(i+1,inner)],c)
  else:add(layer,[pos(i,0),pos(i,1),pos(i+1,1)],UV[:3],[rgb(c)]*3,'plain',(0,1,2))
def shadow(x,z,w,d):
 for i in range(5):
  disc(x,z,.002+i*.0002,w*(1-i*.13),d*(1-i*.13),'07132a',n=14)
def paw(z,y,c):
 disc(0,z+.25,y,.84,.59,c)
 for i in [-1,1]:
  disc(i*.49,z+.47,y+.001,.46,.4,c)
  disc(i*.98,z-.31,y,.28,.38,c,a=i*.5)
  disc(i*.37,z-.83,y,.31,.42,c,a=i*.2)
def ground(forest):
 global layer
 layer='Terrain'
 N=84 if forest else 64
 grid={}
 for i in range(N+1):
  x=i*24/N-12
  for j in range(N+1):
   z=j*24/N-12;r=sqrt(x*x+(z+4)**2)
   f=sin(x*2+z*.9)+.7*sin(z*4-x*.7)+.55*cos(x*3-z*1.6)+sin(z*.52+x)
   if forest:
    light=np.clip(.78+.36*f-.05*max(0,r-5),.19,1.45)
    c=V([light,light*.92+.1,light*.45+.21])
   else:
    light=.78+.16*sin(x*.6+z*.49)+.04*f
    if (z+x*.6>6 or z-x*.8< -10):light*=.54
    c=V([light*1.2,light*.78,light*.79])
   grid[i,j]=((x,0,z),c*min(1,.34+.45*(12-max(abs(x),abs(z)))))
 div=N//(6 if forest else 4)
 for i in range(N):
  for j in range(N):
   p,c=zip(*(grid[i+u,j+v] for u,v in [(0,1),(1,1),(1,0),(0,0)]))
   uv=[(abs((i+u)%(div*2)/div-1),abs((j+v)%(div*2)/div-1)) for u,v in UV]
   add(layer,p,uv,c,1 if forest else 0)
def horizon(f):
 global layer
 layer='Valley' if f else 'Sunset'
 for i in range(120):
  def pt(j,y):return (25*sin(j*tau/120-.42),y,-25*cos(j*tau/120-.42))
  t=(i%40)/40;s=t+1/40
  if i//40==1:t,s=1-t,1-s
  hi,lo=(.503,.995) if f else (.004,.497)
  face([pt(i,-2.8),pt(i+1,-2.8),pt(i+1,14),pt(i,14)],'ffffff','horizon',[(t,lo),(s,lo),(s,hi),(t,hi)])
  add(layer,[pt(i,14),pt(i+1,14),(0,31,0)],[(t,hi),(s,hi),(.5,hi)], [rgb('ffffff')]*3,'horizon',(0,1,2))
def write(name):
 raw=bytearray();d={k:[] for k in ('nodes','meshes','accessors','bufferViews','materials','images','textures')}
 d.update(asset={'version':'2.0','generator':'Meow Palm • Arena 09'},scene=0,scenes=[{'nodes':[]}],extensionsUsed=['KHR_materials_unlit'])
 def view(data):
  i=len(d['bufferViews']);d['bufferViews'].append(dict(buffer=0,byteOffset=len(raw),byteLength=len(data)))
  raw.extend(data);raw.extend(bytes(-len(raw)%4));return i
 def acc(a,typ):
  idx=typ=='SCALAR';arr=np.asarray(a,dtype='<u2' if idx else '<f4')
  obj=dict(bufferView=view(arr.tobytes()),componentType=5123 if idx else 5126,count=len(arr),type=typ)
  if typ=='VEC3':obj.update(min=arr.min(axis=0).tolist(),max=arr.max(axis=0).tolist())
  d['bufferViews'][obj['bufferView']]['target']=34963 if idx else 34962;d['accessors'].append(obj);return len(d['accessors'])-1
 mats={};count=0
 for (label,m),(p,uv,c,ids) in groups.items():
  if m not in mats:
   material=dict(name=m,doubleSided=True,pbrMetallicRoughness={'metallicFactor':0},extensions={'KHR_materials_unlit':{}})
   if m in ['leaves','tiles','horizon']:
    png=m=='leaves';data=subprocess.check_output(['convert','leaves.png','-resize','900x900','png:-']) if png else subprocess.check_output(['convert',m+'.png','-quality','92','jpg:-'])
    d['images'].append(dict(bufferView=view(data),mimeType='image/png' if png else 'image/jpeg'))
    material['pbrMetallicRoughness']['baseColorTexture']={'index':len(d['textures'])}
    d['textures'].append(dict(source=len(d['images'])-1))
    if png:material.update(alphaMode='MASK',alphaCutoff=.48)
   if m in ['shade','mist']:
    material.update(alphaMode='BLEND');material['pbrMetallicRoughness']['baseColorFactor']=[1,1,1,.135 if m=='shade' else .21]
   mats[m]=len(d['materials']);d['materials'].append(material)
  assert len(p)<65535
  attrs=dict(POSITION=acc(p,'VEC3'),COLOR_0=acc(np.clip(c,0,1),'VEC3'))
  if m in ['leaves','tiles','horizon']:attrs['TEXCOORD_0']=acc(uv,'VEC2')
  prim=dict(attributes=attrs,material=mats[m],indices=acc(ids,'SCALAR'))
  count+=len(ids)//3
  d['scenes'][0]['nodes'].append(len(d['nodes']));d['nodes'].append(dict(name=label+'_'+m,mesh=len(d['meshes'])))
  d['meshes'].append(dict(name=label,primitives=[prim]))
 d['buffers']=[dict(byteLength=len(raw))]
 js=json.dumps(d,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
 data=struct.pack('<4sIII4s',b'glTF',2,28+len(js)+len(raw),len(js),b'JSON')+js+struct.pack('<I4s',len(raw),b'BIN\0')+raw
 Path('../'+name+'.glb').write_bytes(data)
 print(name,count,len(d['meshes']),len(data))
def boundary():
 global layer
 for i in (-1,1):
  layer='COLLIDER_end'+str(i);box(0,1,i*10.97,22,3,.12,'000000')
  layer='COLLIDER_side'+str(i);box(i*10.97,1,0,.12,3,22,'000000')
def street():
 global layer
 ground(False);horizon(False);boundary()
 layer='Court'
 for i in [-1,1]:
  box(i*7.8,.004,0,.07,.003,20,'ffcd86')
  box(0,.004,10*i,15.6,.003,.08,'ffd798')
  for x in [-2.35,2.35]:box(x,.005,7.65*i,.08,.005,4.7,'ffce87')
  box(0,.005,i*5.3,4.7,.004,.08,'ffc176')
  disc(0,i*5.3,.007,2.34,2.34,'ffbc7c',.975)
 box(0,.004,0,15.5,.003,.075,'ffdc92')
 for z in [0,-5.3,5.3]:
  s=2.38 if z==0 else 1.77
  disc(0,z,.008,s,s,'242a47')
  disc(0,z,.009,s,s,'ff9a38',.966)
  paw(z,.012,'ff992d')
 layer='District'
 for i in range(48):
  a=tau*i/48
  x,z=sin(a)*19,cos(a)*19
  h=rand.uniform(4,14)
  if abs(x)<7:h=rand.uniform(3,6)
  w=rand.uniform(2,4.2)
  box(x,h/2-6,z,w,h,w,rand.choice(['ffe4ce','f6ceaf','a6afdf','baa6c7']),8)
  box(x,h-6,z,w+.13,.25,w+.13,'45445e')
  box(x,h-5.7,z,w*.5,.46,w*.45,'9f7b78')
 layer='Fence'
 for sign in [-1,1]:
  for side in [0,1]:
   def along(u,y,r=11.35):return (sign*r,y,u) if side else (u,y,sign*r)
   def beam(u,y,w,h,d,c):
    box(*along(u,y),d if side else w,h,w if side else d,c)
   beam(0,.19,22.7,.38,.28,'454261')
   beam(0,.38,22.7,.08,.32,'ffa159')
   beam(0,3.48,22.7,.065,.075,'433248')
   beam(0,3.52,22.7,.014,.078,'e59a79')
   for j in range(-4,5):beam(j*2.825,1.75,.085,3.5,.09,'272741')
   for j in range(-48,49):
    for k in [-1,1]:
     u=j*.265;y=.42;v=u+k*1.8
     if abs(u)>11.34 or abs(v)>11.34:continue
     x1,y1,z1=along(u,y);x2,y2,z2=along(v,3.48)
     face([(x1,y1,z1),(x1,y1+.015,z1),(x2,y2+.015,z2),(x2,y2,z2)],'383451')
 layer='Hoops'
 for s in [-1,1]:
  x=s*2.12;z=s*10.86
  box(x,1.86,z,.17,3.72,.17,'151732')
  box(x,1,z,.34,2,.32,'993229')
  box(x,3.48,z-.53*s,.13,.16,1.08,'353349')
  z-=1.06*s
  box(x,3.6,z,2.19,1.45,.12,'322a3c')
  box(x,3.6,z-.03*s,2.1,1.35,.12,'fff0c3')
  for k in [-1,1]:
   box(x+.39*k,3.43,z-.1*s,.052,.56,.02,'d03916')
   box(x,3.43+k*.27,z-.1*s,.83,.05,.02,'d03916')
  box(x,3.16,z-.16*s,.28,.09,.26,'ad2e1a')
  z-=.44*s
  def hoop(a,r=.29,h=3.17):return (x+r*cos(a),h,z+r*sin(a))
  for i in range(18):
   a=i*tau/18;t=a+tau/18
   tube(hoop(a),hoop(t),.029,'ff5117',n=5)
   for k in [-1,1]:tube(hoop(a),hoop(a+.48*k,.2,2.73),.009,'fffbe5',n=3)
 layer='Railworks'
 for s in [-1,1]:
  for q in [-1,1]:
   x,z=11.95*s,6*q
   box(x,1.54,z,2,3.08,6.6,'fff7dd',7)
   for u in [-3.25,0,3.25]:box(s*10.93,1.54,z+u,.12,3.12,.1,'342333')
   for y in [.1,3.03]:box(s*10.92,y,z,.11,.13,6.65,'58242a')
   rect(s*10.91,.29,z,3,2.51,'fffaf8',6,pi/2)
   x,z=6.5*s,q*13.45
   for u in [-1,1]:
    for v in [-1,1]:
     tube((x+u*1.05,0,z+v),(x+u*.9,4,z+v),.09,'453849')
     tube((x+u*1.05,.1,z+v),(x-u*.9,4,z+v),.036,'514459')
   tube((x,4,z),(x,6.62,z),1.58,'eda765',n=24)
   for y in [4,4.28,5.35,6.35,6.57]:tube((x,y,z),(x,y+.09,z),1.61,'433848',n=24)
   tube((x,6.66,z),(x,7.65,z),1.78,'54576b',.03,n=24)
   x,z=4.27*s,q*11.68
   tube((x,0,z),(x,5.9,z),.083,'56546a')
   box(x,5.7,z,1.59,.8,.21,'302c47')
   for u in range(4):
    for v in range(2):
     box(x-.56+u*.37,5.53+v*.35,z-.15*q,.29,.28,.085,'ffcc6e')
     box(x-.56+u*.37,5.53+v*.35,z-.2*q,.246,.235,.04,'fffde0')
 layer='Stereo'
 for s in [-1,1]:
  x,z=-s*2,10.74*s
  box(x,.42,z,1.64,.82,.46,'343446')
  box(x,.43,z-.22*s,1.56,.73,.08,'655661')
  box(x,.47,z-.27*s,.37,.21,.05,'ffb84c')
  for j in [-1,1]:
   for k,(r,c) in enumerate([(.299,'ffbc80'),(.26,'14152e'),(.2,'413b52'),(.104,'171526')]):
    t=z-(.264+k*.028)*s;tube((x+.47*j,.395,t),(x+.47*j,.395,t-.033*s),r,c,n=16,caps=True)
   box(x+.34*j,.93,z,.05,.23,.05,'34344c')
  box(x,1.04,z,.72,.06,.08,'242438')
  for j in range(3):
   box(s*9.8,.26,2*j-1.9,1,.52,.24,'4c3243')
   box(s*9.8,.55,2*j-1.9,1.15,.09,1.93,'d57843')
def leaf(x,y,z,w,h,k,a=0,c='ffffff'):
 u,v,U,W=[(.006,.008,.494,.444),(.504,.012,.993,.44),(.006,.458,.49,.994),(.507,.50,.995,.89)][k]
 rect(x,y,z,w,h,c,'leaves',a,[(u,W),(U,W),(U,v),(u,v)])
def stone(x,z,y,w,h,d):
 n=8
 base=rand.random()
 rings=[]
 for j,(radius,off) in enumerate([(1,0),(.88,.75),(.59,1)]):
  ring=[]
  for i in range(n):
   a=tau*i/n+base
   r=radius*rand.uniform(.84,1.08)
   ring.append((x+w*r*cos(a),y+h*off*rand.uniform(.94,1.07),z+d*r*sin(a)))
  rings.append(ring)
 for i in range(n):
  j=(i+1)%n
  for k in [0,1]:
   a,b=rings[k:k+2]
   add(layer,[a[i],a[j],b[j],b[i]],[(i%2*.5,1),(.5+i%2*.5,1),(.5+i%2*.5,0),(i%2*.5,0)],[rgb('80929b')]*2+[rgb('fbf8c9')]*2,4)
  add(layer,[rings[2][i],rings[2][j],(x,y+h*1.08,z)],[(.5+.45*cos(q),.5+.45*sin(q)) for q in [i*tau/n,j*tau/n]]+[(.5,.5)],[rgb('c1e28f')]*3,1,(0,1,2))
def forest():
 global layer
 ground(True);horizon(True);boundary()
 layer='Circle'
 for z in [-4,6]:
  n=56
  for i in range(n):
   a=tau*i/n;b=a+tau/n
   for j in range(5):
    def at(r,t):return (r*cos(t),.006,z+r*sin(t))
    r=.7*j;v=.7*(j+1)
    p=[at(r,a),at(r,b),at(v,b),at(v,a)]
    # Continuous UVs over the centre flagstone.
    add(layer,p,[(.5+x/7.5,.5+(q-z)/7.5) for x,y,q in p],[rgb('ffe7c2')*(.86+.12*sin(i*.53+j))]*4,2)
   a0=at(3.1,a);a1=at(3.1,b)
   tube(a0,a1,.032,'644c38',n=5)
  disc(0,z,.013,1.96,1.96,'674932',.96)
  paw(z,.017,'745138')
 layer='Roots'
 for i in range(23):
  a=tau*i/23+.1
  if abs(sin(a))<.26 and cos(a)>0:continue
  t,r=sin(a),-cos(a);D=13.55/max(abs(t),abs(r));x,z=t*D,r*D
  w=rand.uniform(.63,1.43);h=rand.uniform(8,13)
  x1,z1=x+rand.uniform(-1.2,1.2),z+rand.uniform(-.7,.7)
  tube((x,-.6,z),(x,.85,z),w*1.72,'dcad7d',w*1.1,12,3)
  tube((x,.85,z),(x1,h,z1),w*1.1,'fadaaf',w*.52,12,3)
  for j in range(5):
   b=a+j*tau/5
   tube((x,1.7,z),(x+2.8*sin(b),-.085,z+2.8*cos(b)),w*.57,'cca079',.11,6,3)
  for j in [-1,1]:
   b=a+j*1.28;l=rand.uniform(3.2,5.7)
   end=(x1+l*sin(b),h*.84,z1-l*cos(b))
   tube((x,h*.39,z),end,w*.64,'f4dba7',w*.19,8,3)
   leaf(end[0],end[1]-2.1,end[2],8,6,0,a)
   leaf(end[0],end[1]-3.8,end[2],3.2,3.85,2,a)
   leaf(end[0],end[1]-1.5,end[2],7,6,0,a+1.1)
  leaf(x1,h-3,z1,10,8,0,a)
 layer='Boulders'
 for i in range(61):
  a=i*tau/61;t,r=sin(a),-cos(a);D=12.2/max(abs(t),abs(r))
  if r<-.9 and abs(t)<.28:continue
  stone(t*D,r*D,-.16,rand.uniform(.68,1.51),rand.uniform(.72,2.85),1.08)
 layer='Falls'
 for j in [-1,1]:
  for i in range(3):stone(j*(4.9+i*1.9),-15+i*.23,-.3,2.56,9-i*2.25,3.6)
  leaf(j*3.75,2.65,-13,2,5,2)
  leaf(j*4.7,4,-11.85,5,4,0)
 for j in [-1,0,1]:
  x=j*1.85;y=7.1-1.62*abs(j)
  for k in range(9):
   def fl(s,t):return (x+1.04*s*(1+.25*(1-t)),.04+t*y,-12.55-.72*abs(j)-2.5*t+.44*sin(t*pi))
   v=k/9;u=(k+1)/9
   face([fl(-1,v),fl(1,v),fl(1,u),fl(-1,u)],'efffff',5,[(0,1-v),(1,1-v),(1,1-u),(0,1-u)])
  leaf(x,y-.45,-15.5,6,4.2,0)
 box(0,-.12,-14,9,.29,6,'168e9f')
 for i in range(26):
  x=rand.uniform(-3.2,3.2);z=rand.uniform(-14,-11.1)
  disc(x,z,.031+i*.0001,rand.uniform(.16,.57),.123,'90e4de',.92,16)
 layer='Garden'
 for i in range(132):
  a=tau*i/132;xx,zz=sin(a),-cos(a);D=rand.uniform(10.93,11.93)/max(abs(xx),abs(zz))
  if zz<-.94 and abs(xx)<.16:continue
  x,z=xx*D,zz*D;w=rand.uniform(.74,2.52)
  for k in [-.39,.68]:leaf(x,-.06,z,w,w*.68,3 if i%4==0 else 1,a+k)
 for i in range(76):
  x,z=rand.uniform(-10,10),rand.uniform(-10,10)
  disc(x,z,.022,.027,.073,rand.choice(['ffc23c','e4c855','bde34f']),n=6,a=rand.random()*6)
 layer='Light'
 for i in range(75):
  x,z=rand.uniform(-10,10),rand.uniform(-11,11)
  rect(x,rand.uniform(.2,3.1),z,.032,.038,'fff78b')
for name,fn in [('street',street),('forest',forest)]:
 groups={};rand.seed(84);fn();write(name)
