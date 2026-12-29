"""Sunshine Island. Blender 4.3. Run blender -b -P build.py -- <proof-dir>.
All positions in metres. Camera faces north. No source images, textures or UVs.
"""
import bpy, sys, random
from mathutils import Vector as V
from mathutils.bvhtree import BVHTree
from math import pi, tau, sin, cos, sqrt
from pathlib import Path
import numpy as np

out=Path(sys.argv[-1]).resolve()
out.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
random.seed(79)
rnd=random.uniform
pick=random.choice
white='fff6d9'
cream='ffe8ad'
brick='e94c14'
gold='fca721'
red='e91d32'
navy='08335c'
blue='0888bc'
wood='a85e32'
dark='522c20'
leaf=['267029','568d13','90bb11','367820','709905']
stone=['bc8660','d89a60','cd976a','966449','dfab75','b27750']
mats={}
def mat(h):
 if h in mats:return mats[h]
 m=bpy.data.materials.new(h)
 m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 c=tuple((int(h[j:j+2],16)/255)**2.2 for j in (0,2,4))+(1,)
 m.diffuse_color=c
 p.inputs['Base Color'].default_value=c
 p.inputs['Roughness'].default_value=.68
 if h=='ffd143':
  p.inputs['Emission Color'].default_value=c
  p.inputs['Emission Strength'].default_value=3.2
 mats[h]=m
 return m
parts=[]
def finish(name):
 global vertices,faces,shades,soft
 if vertices:
  mesh=bpy.data.meshes.new(name)
  mesh.from_pydata(vertices,[],faces)
  colors={c:i for i,c in enumerate(dict.fromkeys(shades))}
  for c in colors:mesh.materials.append(mat(c))
  mesh.polygons.foreach_set('material_index',np.array([colors[c] for c in shades],dtype='i'))
  mesh.polygons.foreach_set('use_smooth',np.array(soft,dtype=bool))
  mesh.update()
  obj=bpy.data.objects.new(name,mesh)
  scene.collection.objects.link(obj)
  parts.append(obj)
 vertices=[];faces=[];shades=[];soft=[]
vertices=[]
finish('')
def face(ids,m,s=False):
 faces.append(ids);shades.append(m);soft.append(s)
def poly(pts,m):
 k=len(vertices);vertices.extend(pts);face(tuple(range(k,len(vertices))),m)
def stitch(a,b,m,s=True):
 for j in range(len(a)):face((a[j-1],a[j],b[j],b[j-1]),m,s)
def band(pts):
 k=len(vertices);vertices.extend(pts);return list(range(k,len(vertices)))
up=V((0,0,1))
def beam(a,b,r,m,n=7,end=None):
 a=V(a);b=V(b);axis=(b-a).normalized()
 v=axis.orthogonal().normalized()
 w=axis.cross(v)
 dirs=[v*cos(i*tau/n)+w*sin(i*tau/n) for i in range(n)]
 lo=band([a+r*d for d in dirs])
 hi=band([b+(r if end is None else end)*d for d in dirs])
 stitch(lo,hi,m,n>5)
 face(lo[::-1],m);face(hi,m)
def pole(x,y,z,h,r,m,n=9,end=None):beam((x,y,z),(x,y,z+h),r,m,n,end)
def box(x,y,z,w,d,h,m):
 a=band([(x+i*w/2,y+j*d/2,z+k*h/2) for k in [-1,1] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]])
 stitch(a[:4],a[4:],m,False);face(a[3::-1],m);face(a[4:],m)
def blob(x,y,z,w,d,h,m,n=7,rough=.07):
 last=None
 phase=rnd(0,6)
 for j in range(n//2+1):
  a=(.055+.89*j/(n//2)-.5)*pi
  row=[]
  for i in range(n):
   u=i*tau/n+phase+(j%2)*pi/n
   q=cos(a)*rnd(1-rough,1+rough)
   row.append((x+w*cos(u)*q,y+d*sin(u)*q,z+h*sin(a)*rnd(.97,1.03)))
  b=band(row)
  if last:stitch(last,b,m)
  else:face(b[::-1],m)
  last=b
 face(b,m)
def bush(x,y,z,r,flower=False):
 for i in range(6):
  a=i*2.4
  c=pick(['f8146a','ff6891','c91259']) if flower else pick(leaf)
  blob(x+cos(a)*r*.63,y+sin(a)*r*.6,z+r*rnd(-.18,.33),r*.65,r*.52,r*.58,c,7,.16)
def rock(x,y,z,w,d,h):
 n=9;phase=rnd(0,tau);m=pick(stone)
 ribs=[rnd(.71,1.16) for i in range(n)]
 shear=rnd(-.36,.36)
 for j,(e,r) in enumerate([(0,.93),(.28,1),(.63,.86),(.91,.7),(1,.4)]):
  coords=[]
  for i in range(n):
   a=tau*i/n+phase
   q=ribs[i]*r*rnd(.87,1.14)
   coords.append((x+w*(q*cos(a)+e*shear),y+d*q*sin(a),z+h*(e+rnd(-.04,.04))))
  b=band(coords)
  if j:stitch(last,b,m,False)
  else:face(b[::-1],m)
  last=b
 face(b,m)
def strand(a,b,dip,r,m,count=10,flags=False):
 p=V(a)
 for j in range(1,count+1):
  t=j/count;q=V(a).lerp(V(b),t)-up*(4*dip*t*(1-t))
  beam(p,q,r,m,4)
  if flags:
   v=(q-p)*.86
   poly([p,p+v,p+v*.7-up*rnd(.24,.46)],pick([red,gold,'07cbd8',white,'f87262']))
  p=q
def palm(x,y,z,h,lean=0):
 # Bent, ringed trunks, a central rib and split blades on each frond.
 a=V((x,y,z));r=.023*h
 for i in range(10):
  f=(i+1)/10
  b=V((x+lean*f**1.6,y+.055*h*sin(pi*f),z+f*h))
  beam(a,b,r*(1.2-f*.55),pick(['aa6a32','87512b','a26430']),7,r*(1.06-f*.54))
  a=b
 for i in range(12):
  u=tau*i*.382;v=V((cos(u),sin(u),0));side=V((-sin(u),cos(u),0))
  length=h*rnd(.29,.414);lift=1.45-i*.105
  def leafpos(t):return a+length*(v*t+up*(lift*t-1.03*t*t))
  c=pick(leaf+['b5ce1b','90bc1f'] if i<7 else leaf[:4])
  for j in range(10):
   t=j/10;s=t+1/10
   p=leafpos(t);q=leafpos(s)
   if i<3:beam(p,q,length*.009,'bac429',3)
   for k in [-1,1]:
    def tip(f):return leafpos(f)+length*max(.007,sin(f*pi)**.7)*(.13*k*side+.115*v-up*rnd(.072,.14))
    poly([p,q,tip(s*.996),tip(t+.009)],c)
 for i in range(3):blob(a.x+r*cos(i*2),a.y+r*sin(i*2),a.z-.07,r*.8,r*.8,r,wood,5)

# Irregular solid headlands. A tier of separate granite blocks surrounds each core.
for x,y,w,d,h in [(-28,52,16,12,11),(-18,48,8,8,7),(-11.9,51,6.3,6.4,9.4),(-7,52,3,5,4.7),
 (-22,37,6,6,5),(-15.4,40,6,3,3.35), (30,51,9,10,6.2),(24,42,5,5,4.9),(21.25,48,3.6,5,3.45),
 (39,77,11,8,20.6),(16,79,6.3,7,12.8)]:
 rock(x,y,-1,w,d,h+1)
 for i in range(22):
  a=tau*i/22;X=x+w*.84*cos(a);Y=y+d*.83*sin(a)
  H=h*rnd(.56,1)
  rock(X,Y,-.8,w*rnd(.18,.4),d*.32,H+.8)
  if i%2==0:bush(X,Y,H-.3,min(1.75,w*.27))
  if sin(a)<.3:rock(x+w*1.09*cos(a),y+d*1.08*sin(a),-.8,w*.16,d*.21,h*rnd(.15,.39))
 for i in range(10):bush(x+rnd(-.7,.7)*w,y+rnd(-.6,.6)*d,h-.25,rnd(.65,1.3))
finish('Headlands')
# Bridge with open tunnel. Extrude the full vault and both reveals.
for j in range(29):
 t=j/28;u=t*pi
 x=24.45-5.95*cos(u);z=-1+12.3*sin(u)**.72
 top=12.8+6.9*t+sin(u)*1.55
 X=24.7-10.7*cos(u)
 cur=band([(x,74+rnd(-.58,.58),z),(x,84,z),(X,84,top),(X,74,top)])
 if j:stitch(prev,cur,pick(stone),False)
 else:face(cur[::-1],stone[1])
 prev=cur
 rock(X,74,top-rnd(2.8,4.2),1.6,1.35,3.25)
 bush(X,73,top,1.45)
 for k in range(3):
  f=rnd(.23,.71)
  rock(X*f+x*(1-f),74.3,z+(top-z)*f,.9,1.12,1.6)
 if j%2==0:
  for k in range(random.randint(3,10)):blob(X+.19*sin(k),72.5,top-.44*k,.43,.48,.76,pick(leaf),7)
face(prev,stone[1])
finish('Vault')
for x,y,h,w in [(15,70,13,2.6),(29.6,70.6,18.2,3.35)]:
 for i in range(40):
  X=x+w*(i/40-.5)
  speed=rnd(.7,1.23);Y=y+rnd(-.3,.3)
  c=pick(['c1e9ff','96d3f5','b6e4ff','ecffff','defdff'])
  start=h+rnd(-.33,.27)
  for j in range(11):
   t=j/10;u=X+.14*sin(7*t+i);v=Y-speed*3.7*t
   z=start*(1-t*t)
   b=band([(u-w*.022,v,z),(u+w*.022,v,z),(u,v+.31,z)])
   if j:stitch(b,old,c)
   old=b
 for i in range(45):
  blob(x+rnd(-w,w),y-4.6+rnd(-1,1),rnd(-.14,.64),rnd(.37,1.5),.72,rnd(.25,.79),'d6faff',6)
 for j in range(70):
  blob(x+rnd(-w,w),y-rnd(4.5,6),rnd(.5,2.45),.09,.075,.105,'e0fdff',5)
finish('Cascades')
for X,Y in [(16,63),(29.8,66),(8.9,75),(17,39),(-5,43),(-11,34),(-16.3,30),(-22,25),(24,28)]:
 for i in range(8):
  x=X+rnd(-2.1,2.1);y=Y+rnd(-1.4,1.4)
  h=rnd(.7,2.55)
  rock(x,y,-.74,rnd(.63,1.63),1.1,h)
  if h>2 and i%2:bush(x,y,h-.8,.61)
  for j in range(5):blob(x+rnd(-1.4,1.4),y-1,.01,.65,.42,rnd(.07,.23),'c4f5fa',5)
finish('Breakwater')

# Keeper's tower. Spiral banding is part of the conical shell.
x=-11.35;y=50.6
pole(x,y,8.1,1.7,3.12,cream,36)
for i in range(24):
 a=tau*i/24;X=x+3*cos(a);Y=y+3*sin(a)
 pole(X,Y,8.4,1.55,.093,white)
 if sin(a)<0:bush(X,Y,8.68,.39,i%4!=0)
pole(x,y,9.85,.25,3.22,brick,40,2.4)
for j in range(61):
 h=j/60
 r=2.07-.71*h
 b=band([(x+r*cos(i*tau/60+h*2.58*pi),y+r*sin(i*tau/60+h*2.58*pi),10+h*6.2) for i in range(60)])
 if j:
  for i in range(60):
   face((old[i-1],old[i],b[i],b[i-1]),red if i%30<13 else white,True)
 old=b
for j in range(3):
 z=10.9+1.62*j
 Y=y-2+.19*j
 box(x-.05,Y,z,.48,.24,.72,gold)
 box(x-.05,Y-.14,z,.31,.08,.53,navy)
 box(x-.05,Y-.19,z,.036,.02,.54,cream)
for z,h,r,s,c in [(16,.31,1.41,1.93,cream),(16.31,.24,1.95,1.95,white),(16.55,.14,1.89,1.89,gold),
 (16.69,.67,1.21,1.21,red),(17.36,.12,1.29,1.29,navy),(17.48,1.18,1.04,1.04,'ffd143'),(18.66,.22,1.43,1.25,navy)]:
 pole(x,y,z,h,r,c,42,s)
for i in range(26):
 a=tau*i/26;b=tau*(i+1)/26
 X=x+1.78*cos(a);Y=y+1.78*sin(a)
 pole(X,Y,16.58,.68,.035,wood)
 for z in (16.9,17.26):beam((X,Y,z),(x+1.78*cos(b),y+1.78*sin(b),z),.044,gold)
 if i%2==0:pole(x+1.13*cos(a),y+1.13*sin(a),17.42,1.27,.068,dark)
blob(x,y,18.78,1.27,1.27,.98,'0060ad',24,0)
pole(x,y,19.5,2.08,.04,wood)
blob(x,y,19.93,.26,.26,.28,gold)
for i in range(21):
 t=i/20;z=21.27-.64*t+.13*sin(t*11)
 b=band([(x+t*5.53,y+.42*sin(t*10),z-.48*j*(1-t*.75)) for j in [0,.23,1]])
 if i:
  for j in [0,1]:face((old[j+1],b[j+1],b[j],old[j]),white if not j else red)
 old=b
finish('Beacon')
def railing(x,y,z,w):
 for i in range(int(w*4)+1):pole(x+i*.25,y,z,.71,.044,white,6)
 box(x+w/2,y,z+.72,w+.12,.14,.1,cream)
def cottage(x,y,z,w,h,c,garage=False):
 d=w*.96;f=y-d/2;top=z+h;roof=top+w*.28
 box(x,y,z+h/2,w,d,h,c)
 for k in (-1,1):
  X=x+k*w*.493
  box(X,y,z+.5*h,.135,d+.08,h,white)
  for i in range(3):
   Y=y+d*(i-1)*.29
   box(X+k*.09,Y,z+h*.55,.12,w*.204,h*.52,cream)
   box(X+k*.17,Y,z+h*.55,.06,w*.167,h*.44,navy)
   box(X+k*.21,Y,z+h*.55,.04,.038,h*.45,white)
  poly([(X,f,top),(x,f,roof),(x,f,top)],c)
  poly([(X,f+d,top),(x,f+d,roof),(x,f+d,top)],c)
  X=x+k*w*.588
  poly([(x,f-.24,roof),(X,f-.24,top-.08),(X,f+d+.22,top-.08),(x,f+d+.22,roof)],brick)
  for j in range(1+int(d/.177)):
   Y=f-.22+j*(d+.43)/int(d/.177)
   beam((x,Y,roof),(X,Y,top-.08),.101,pick(['ff671e','e74110','fc5514','d53b0f']),6)
  for Y in (f-.31,f+d+.25):beam((X,Y,top-.2),(x,Y,roof-.12),.127,cream,6)
  box(X,y,top-.19,.16,d+.51,.17,white)
 beam((x,f-.36,roof+.045),(x,f+d+.25,roof+.045),.122,brick)
 box(x,f-.05,top+w*.088,.125*w,.11,w*.179,white)
 box(x,f-.12,top+w*.088,.088*w,.04,w*.138,navy)
 box(x,f-.15,top+w*.088,.032,.02,w*.14,cream)
 if garage:
  for i in range(17):box(x-w*.47+i*w*.059,f-.023,z+h*.48,.017,.04,h*.96,navy if c==blue else brick)
  box(x,f-.1,z+.43*h,w*.63,.16,h*.86,white)
  box(x,f-.21,z+.4*h,w*.53,.12,h*.79,dark)
  for k in [-1,1]:
   X=x+k*w*.135
   if c==blue and k==1:continue
   box(X,f-.29,z+.397*h,w*.25,.09,h*.78,c)
   for j in [-1,1]:beam((X+j*.119*w,f-.35,z+.08),(X-j*.119*w,f-.35,z+h*.78),.032,cream,5)
 else:
  for i in [-1,0,1]:
   X=x+i*w*.301
   box(X,f-.04,z+h*.46,w*.193,.1,h*.64,white)
   box(X,f-.134,z+h*.454,w*.15,.11,h*.58,navy)
   for k in [-1,1]:box(X+k*w*.11,f-.19,z+h*.46,w*.058,.08,h*.61,blue)
   box(X,f-.207,z+h*.46,.05,.05,h*.59,cream)
   box(X,f-.207,z+h*.6,.15*w,.05,.053,cream)
   pole(X-.15*w,f-.94,z,h,.09,white)
   for j in range(9):
    a=j*pi/9;b=(j+1)*pi/9
    beam((X+.15*w*cos(a),f-.94,top-.7+.6*sin(a)),(X+.15*w*cos(b),f-.94,top-.7+.6*sin(b)),.084,cream,6)
  pole(x+.45*w,f-.94,z,h,.09,white)
  box(x,f-.56,z,w+.55,1.37,.27,white)
  box(x,f-.56,top-.06,w+.3,1.28,.22,brick)
  railing(x-.49*w,f-1.1,z,w)
  for i in range(7):bush(x+rnd(-.49,.49)*w,f-1.24,z-.02,.34,i%3!=0)
cottage(-15.2,34,1.38,3.27,2.52,blue,True)
cottage(-13.2,36.65,1.38,2.38,1.81,gold,True)
for args in [(-18.6,43.2,7.2,5.4,2.48,'ee9934'),(-25,48,9.8,3.5,2.5,cream),(-24,41,6.2,3.7,2.74,red),
 (22.8,43,5,5.1,2.72,'ff9f35'),(21.1,45.3,4.65,3.78,2.35,'ffc170'),(19.2,40,1.42,3.6,2.03,'e56b31'),(21.5,36.3,1.42,3.52,2.25,blue)]:
 cottage(*args)
finish('Boathouses')
def canopy(x,y,z,r,c):
 pole(x,y,z,2.68,.042,wood)
 for i in range(24):
  a=i*tau/24;b=(i+1)*tau/24
  col=c if i%2 else white
  p=V((x+r*cos(a),y+r*sin(a),z+1.97))
  q=V((x+r*cos(b),y+r*sin(b),z+1.97))
  poly([(x,y,z+2.6),p,q],col)
  poly([q,p,p-up*.16,q-up*.16],col)
  beam(p,q,.018,white,4)
  if i%2:beam((x,y,z+2.59),p,.023,white,4)
for k in (-1,1):
 for i in range(8):
  x=k*(9.6+1.6*i);y=40.8-i*1.94
  if k==1 and i<3:continue
  box(x,y+1.8,1.18,1.88,5,.27,wood)
  for j in range(8):box(x-.7+j*.2,y+1.8,1.34,.195,5,.062,pick(['cb8a4c','d99a59','e9b064']))
  box(x,y-.71,1.22,1.92,.13,.2,cream)
  for X,Y in [(x+.77*k,y-.78),(x-.77*k,y-.78),(x-.77*k,y+3.8)]:
   pole(X,Y,-.9,3.1,.136,wood)
   for z in [1.06,1.14,1.56,1.63,2.16]:pole(X,Y,z,.053,.15,cream)
  if i and (k<0 or i>3):
   strand((x-2.37*k,y+1.16,2.06),(x-.77*k,y-.78,2.06),.12,.033,cream,6)
  if i in [0,1,2,6,7] or k==1:strand((x-.77*k,y-.78,2.06),(x+.77*k,y-.78,2.06),.16,.034,cream,6)
  if i<=2 or (i==3 and k>0):
   pole(x,y,1.39,3,.049,wood)
   poly([(x,y,4.38),(x+.84,y,4.07),(x,y,3.9)],pick([gold,red,blue]))
  if i in [0,6,7]:
   for j in range(6):
    X=x+rnd(-1,1);Y=y-rnd(1,2.4)
    rock(X,Y,-.65,rnd(.5,1.34),1.08,rnd(.9,1.98))
    for l in range(6):blob(X+rnd(-1,1),Y-1,.012,.48,.27,rnd(.05,.21),'e0ffff',5)
 for i in range(6):
  if k>0 and i<2:continue
  X=k*(10.35+i*2.2);Y=40.8-i*2.2
  pole(X,Y,1.4,.5,.19,'cd5928',8,.28)
  bush(X,Y,2,.35)
for a in [(-18.7,27.25,1.4,1.44,red),(-16.97,28.7,1.4,1.31,blue),(18.6,29.85,1.4,1.28,blue),(20,28.1,1.4,1.39,gold)]:canopy(*a)
strand((-23,32,7.3),(-15,33,5.6),.97,.019,white,20,True)
strand((-15,33,5.6),(-9.7,40,4),1.13,.019,white,16,True)
pole(-15,33,1.4,4.2,.05,wood)
finish('Wharves')
for p in [(-20.4,28.2,.3,10.35,1.97),(-22,34,2,6.8,1.1),(-20,39,4,6.6,-.8),(-21,44,7,6.4,1.1),
 (-15,46,6,5.9,1.05),(-9,52,6.6,5,1.8),(-5.4,55,2.9,3.3,-1),(-11.8,41,3.1,2.94,.6),
 (21,31,1.4,9,-1.6),(23,39,4.1,6.5,-1.5),(19.85,40,2.3,5.2,-1.2),(22,45,2,6,-1.6),(28,43,5,8,1.5),
 (20,45,2,4.4,-.99),(15,77,11,3.9,-.95),(21,78,15,4,-1.1),(29,78,17,6,1.1),(37,76,20,4.5,1.5)]:
 palm(*p)
for j in range(8):
 X=pick([-1,1])*rnd(23,31)
 palm(X,47,5,rnd(4.8,8.5),rnd(-2,2))
for j in range(8):palm(13+j*3.4,78,10.9+j*1.32,rnd(2.85,4.5),rnd(-1,1))
for j in range(24):
 a=j*.131+pi
 bush(-11.4+3.27*cos(a),50.6+3.63*sin(a),8.92,.47,j%3!=1)
for x,y,z in [(-13.6,41,6.7),(-9.1,46,8.9),(-16.1,40.1,6.87),(20.4,40,4.83),(23,40.1,4.9)]:
 for j in range(4):
  for l in range(random.randint(2,6)):bush(x+.34*j,y-.06*l,z-.29*l,.24,l<3)
finish('Palms')

for x,y,z,w in [(-63,158,40,32),(-55,148,49,18),(-42,153,42,13),(-1,186,41,16),(14,172,35,14),(65,167,45,31),(85,150,50,29),(-52,165,33,19)]:
 for j in range(19):
  a=rnd(-1,1)
  blob(x+a*w,y+rnd(-7,7),z-abs(a)*w*.28+rnd(-4,2),rnd(4,9),8,rnd(5,9),'fffafa',13,.055)
 for k in range(30):
  dx=rnd(-w-4,w+4)
  blob(x+dx,y-9,z-abs(dx)*.28+rnd(-6,6),rnd(2,5),5,rnd(1.4,4.2),'fffafa',7,.11)
finish('Cumulus')
for i in range(14):
 rock(rnd(-23,24),190,-4,rnd(5,22),12,rnd(4,8))
finish('Horizon')
for x,y,z in [(11,84,29),(13,95,35),(19,98,32),(-3,100,21)]:
 for k in (-1,1):
  for l in range(5):
   a=l/5;b=(l+1)/5
   beam((x+k*a,y,z+.28*sin(a*2.8)),(x+k*b,y,z+.28*sin(b*2.8)),.061*(1-a),white,4,.064*(1-b*.99))
finish('Gulls')
# Archive editable material groups. Layout proof uses the same geometry as the game.
cam=bpy.data.cameras.new('Channel')
cam.lens=36*1300/1942;cam.shift_y=145.5/1942;cam.clip_end=900
eye=bpy.data.objects.new('Lookout',cam)
eye.location=(0,0,1.6);eye.rotation_euler=(pi/2,0,0)
scene.collection.objects.link(eye);scene.camera=eye
bpy.ops.object.light_add(type='SUN',location=(14,-12,18))
key=bpy.context.object
key.rotation_euler=V((-.92,.45,-1)).to_track_quat('-Z','Y').to_euler()
key.data.energy=4.2;key.data.angle=.068;key.data.color=(1,.86,.65)
scene.world=bpy.data.worlds.new('Marine')
scene.world.use_nodes=True
scene.world.node_tree.nodes.get('Background').inputs[0].default_value=(.33,.64,1,1)
scene.render.engine='CYCLES';scene.cycles.samples=6;scene.cycles.use_denoising=True
scene.render.resolution_x=1942;scene.render.resolution_y=809;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Sunshine.blend'),compress=True)

# Bake sunlight and short-range occlusion on the actual solid meshes.
bpy.ops.object.select_all(action='DESELECT')
batch=bpy.data.materials.new('Daylight')
batch.use_nodes=True
tree=batch.node_tree
node=tree.nodes.new('ShaderNodeVertexColor');node.layer_name='Day'
tree.links.new(node.outputs['Color'],tree.nodes['Principled BSDF'].inputs['Base Color'])
vs=[];fs=[]
for ob in parts:
 if ob.name in ['Cumulus','Horizon']:continue
 off=len(vs)
 vs.extend(v.co.copy() for v in ob.data.vertices)
 fs.extend([v+off for v in f.vertices] for f in ob.data.polygons)
bvh=BVHTree.FromPolygons(vs,fs)
sun=V((.92,-.45,1)).normalized()
print(len(vs),'points',flush=True)
for ob in parts:
 ob.select_set(True)
 mesh=ob.data
 palette=np.array([m.diffuse_color[:] for m in mesh.materials])
 colors=mesh.color_attributes.new(name='Day',type='BYTE_COLOR',domain='CORNER')
 light=[]
 for v in mesh.vertices:
  n=v.normal
  pt=v.co+.025*n
  shade=ob.name not in ['Cumulus','Horizon']
  shadow=shade and bvh.ray_cast(pt,sun,64)[0]!=None
  ao=0
  if shade:
   for d in (V((.6,.2,1)),V((-.7,-.35,.85)),V((0,-.84,.31))):
    hit=bvh.ray_cast(pt,n+d,1.6)[3]
    if hit!=None:ao+=.22*(1-hit/1.6)
  beamlight=max(0,n.dot(sun))*(.12 if shadow else 1.22)
  ambient=(.49+.19*n.z)*(1-ao)
  light.append([ambient*.79+beamlight*1.17,ambient+beamlight,ambient*1.31+beamlight*.78,1])
 idx=np.empty(len(mesh.loops),dtype='i');mesh.loops.foreach_get('vertex_index',idx)
 col=np.repeat(palette[[f.material_index for f in mesh.polygons]],[len(f.vertices) for f in mesh.polygons],axis=0)
 bulb=col[:,0]==mat('ffd143').diffuse_color[0]
 bulb &= col[:,1]==mat('ffd143').diffuse_color[1]
 col*=np.array(light)[idx]
 col[bulb]=[1,.76,.12,1]
 colors.data.foreach_set('color',np.clip(col,0,1).astype('f').ravel())
 mesh.materials.clear();mesh.materials.append(batch)
 mesh.update()
bpy.ops.export_scene.gltf(filepath=str(out/'Sunshine.glb'),use_selection=True,export_format='GLB',export_texcoords=False,export_normals=False,export_vertex_color='ACTIVE',export_animations=False)
