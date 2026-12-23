import bpy as b, math as m, random
from math import pi,sin,cos,sqrt
from mathutils import Vector as V, Euler as E
from pathlib import Path
from collections import defaultdict
C=b.context;O=b.ops;D=b.data
O.wm.read_factory_settings(use_empty=True);s=C.scene;random.seed(12)
C.preferences.filepaths.save_version=0
def mat(n,rgb,met=0,rough=.5,emit=0):
 a=D.materials.new(n);a.use_nodes=True;p=a.node_tree.nodes.get('Principled BSDF')
 col=tuple((i/255)**2.2 for i in bytes.fromhex(rgb))+(1,)
 p.inputs['Base Color'].default_value=col;p.inputs['Metallic'].default_value=met;p.inputs['Roughness'].default_value=rough
 if emit:p.inputs['Emission Color'].default_value=col;p.inputs['Emission Strength'].default_value=emit
 return a
steel=mat('Iron','2e3747',.66,.43); coal=mat('Rubber','12192a'); silver=mat('Chrome','a6a7ae',.81,.27)
blue=mat('Royal','123579',0,.42); navy=mat('Midnight','112345'); scarlet=mat('Scarlet leather','c01d2a',0,.34);wine=mat('Red piping','680f17')
ivory=mat('Canvas','f4ead9');yellow=mat('Medal','ffc243',.45,.31);brass=mat('Brass','c87f26',.65,.4)
ochre=mat('Ash','bb713a');grey=mat('Concrete','929191'); charcoal=mat('Slate','46454a');glow=mat('Lamp','ffd090',0,.32,6)
sky=mat('Sky light','fff1cf',0,.3,2.3)
court=mat('Indigo mat','224784',0,.56);alt=mat('Indigo mat B','224481',0,.56)
groups=defaultdict(lambda:[[],[],[]])
section='Arena'
def geo(vs,fs,a,r=0,smooth=False):
 v,f,mats=groups[(section,r,smooth)];start=len(v);v.extend(vs);f.extend([tuple(i+start for i in q) for q in fs]);mats.extend([a]*len(fs))
def box(p,sz,a,r=0,rot=None):
 x,y,z=[d*.5 for d in sz];P=V(p)
 vs=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
 if rot:
  R=E(rot).to_matrix();vs=[R@V(q) for q in vs]
 geo([P+V(q) for q in vs],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],a,r)
def pipe(p,q,r,a,n=8,r2=None):
 p=V(p);q=V(q);d=(q-p).normalized();u=d.orthogonal().normalized();v=d.cross(u);R=r if r2==None else r2
 vs=[P+rad*(u*cos(2*pi*i/n)+v*sin(2*pi*i/n)) for P,rad in ((p,r),(q,R)) for i in range(n)]
 fs=[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)];geo(vs,fs,a,0,True);geo(vs,[tuple(reversed(range(n))),tuple(range(n,2*n))],a)
def post(x,y,z1,z2,r,a,n=12,r2=None):pipe((x,y,z1),(x,y,z2),r,a,n,r2)
def chain(pts,r,a,n=6):
 for p,q in zip(pts[:-1],pts[1:]):pipe(p,q,r,a,n)
def hoop(x,y,z,r,w,a,n=64):
 pts=[(x+cos(2*pi*i/n)*R,y+sin(2*pi*i/n)*R,z) for R in [r,r+w] for i in range(n)]
 geo(pts,[(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(n)],a)
def badge(x,y,z,k,flat=False):
 def pt(u,v):return (x+k*u,y+k*v,z) if flat else (x+k*u,y,z+k*v)
 ctr=[(0,.02),(.098,-.045),(.161,-.13),(.151,-.181),(.095,-.201),(0,-.184),(-.095,-.201),(-.151,-.181),(-.161,-.13),(-.098,-.045)]
 def disc(pts):geo([pt(*a) for a in pts],[tuple(range(len(pts)))],ivory)
 disc(list(reversed(ctr)))
 for t in [-1,1]:
  for u,v,w,h,rot in [(.071,.132,.055,.09,.1),(.189,.06,.05,.081,.52)]:
   disc([(t*u+w*cos(i*pi/10)*cos(rot)+h*sin(i*pi/10)*sin(rot)*t,v-w*cos(i*pi/10)*sin(rot)*t+h*sin(i*pi/10)*cos(rot)) for i in range(20)])
def mapped(n,img,rough=.56):
 a=mat(n,'ffffff',0,rough);nt=a.node_tree;node=nt.nodes.new('ShaderNodeTexImage');node.image=img;node.location=(-300,250);nt.links.new(node.outputs[0],nt.nodes.get('Principled BSDF').inputs[0]);return a
def loadtex(n):
 im=D.images.load(str(Path('source/'+n+'.png').resolve()));im.pack();return im
trim=mapped('Upholstery',loadtex('Stereo'),.44)
tex1=loadtex('Textile');tex2=loadtex('Sunset')
fabric=mapped('Cloth',tex1);leather=mapped('Hide',tex1,.33);masonry=mapped('Stone',tex2,.87);outdoor=mapped('Trees',tex2)
buckets=defaultdict(lambda:[[],[],[],[],[]])
def surface(name,a,p,q,ts,col=None):
 verts,indices,uv,shades,mats=buckets[name];st=len(verts)
 verts.extend(p);indices.append(tuple(st+j for j in q));uv.extend(ts);shades.extend(col or [(1,1,1,1)]*len(p));mats.append(a)
def quad(name,a,p,ts,col=None):
 surface(name,a,p,[0,1,2,3],ts,col)
def rect(u,v,U,V):
 return [(u,v),(U,v),(U,V),(u,V)]
def curtain(x,y,z,k,red):
 def pt(u,v):return (x+k*u,y+.034*cos(u*19)*k+.017*sin(8*v+u*5)*k,z+v*k)
 def lo(u):return -.95+abs(u)*.75
 def uv(u,v):
  un=abs(u)
  pos=.481+v*.433
  if v>.01:pos=.481+v*.422
  elif v<-.42:pos=.299+(v+.42)*.498
  return ((.125 if red else .375)+u*.236,min(.99,max(.012,pos)))
 def tint(u,v):
  w=(.949+.106*sin(20*u-1.4)+.05*u)*(.97-.09*v)
  return (w*1.15,w*1.02,w,1)
 grid=[-.5,-.44,-.39,-.32,-.24,-.16,-.08,0,.08,.16,.24,.32,.39,.44,.5]
 for i in range(14):
  l,r=grid[i],grid[i+1]
  for j in range(8):
   f=lambda u,j:lo(u)+(.91-lo(u))*j/8
   pairs=[(l,f(l,j)),(r,f(r,j)),(r,f(r,j+1)),(l,f(l,j+1))]
   uvlist=[uv(u/.78,v) for u,v in pairs] if .001+abs((l+r)/2)<.39 else [(uv(-.49 if u<0 else .49,v)[0],.12-.1*(u-l)/(r-l)) for u,v in pairs]
   quad('Tailored',fabric,[pt(*p) for p in pairs],uvlist,[tint(*p) for p in pairs])
  pipe(pt(l,lo(l)),pt(r,lo(r)),.015*k,yellow,5)
 for t in [-.5,.5]:
  for j in range(4):pipe(pt(t,lo(t)+(.91-lo(t))*j/4),pt(t,lo(t)+(.91-lo(t))*(j+1)/4),.015*k,yellow,5)
  post(x+.86*t*k,y,z+.91*k,8.6,.011,steel,5)
 pipe((x-.61*k,y,z+.93*k),(x+.61*k,y,z+.93*k),.028,brass)
 for t in [-1,1]:pipe((x+t*.6*k,y,z+.93*k),(x+t*.637*k,y,z+.93*k),.047,yellow)
def hide(x,y,z):
 n=24
 rows=[(0,.302,.01),(.041,.36,.02),(.175,.405,.062),(.231,.408,.09),(1.88,.409,.9),(2.03,.401,.944),(2.15,.377,.98),(2.206,.309,.99)]
 for i in range(n):
  for j in range(len(rows)-1):
   pp=[];tc=[];cl=[]
   for m0,k in ((i,j),(i+1,j),(i+1,j+1),(i,j+1)):
    h,r,v=rows[k];ang=2*pi*m0/n+pi/2
    pp.append((x+cos(ang)*r,y+sin(ang)*r,z+h))
    u=((m0+3)%6 or (6 if m0==i+1 else 0))/6
    tc.append((.505+.236*u,v))
    sun=max(0,cos(ang-.1))**8
    f=(.58+.4*(h/2.2)+.40*sun)*(.77 if j==0 else 1)
    cl.append((f*1.32,f*1.12,f,1.))
   quad('Bagskin',leather,pp,tc,cl)
def backpanel(a,b,y,z0,z1):
 quad('Walls',masonry,[(a,y,z0),(b,y,z0),(b,y,z1),(a,y,z1)],rect(.003,.005,.997,.497))

section='Court'
box((0,2,-.14),(24,36,.12),navy)
for i in range(-6,6):
 for j in range(-5,6):
  box((i*2+1,j*2+1,-.05),(1.9995,1.9995,.1),court if random.random()>.4 else alt)
section='Shell'
for y in [-16,20]:
 box((0,y,5),(24,.27,10),grey);box((0,y-.16,1),(24,.14,2),charcoal)
box((-12,2,5),(.2,36,10),grey);box((11.99,2,.61),(.2,36,1.22),grey)
box((12,2,9),(.2,36,2),charcoal)
box((0,2,10.06),(24.4,36.5,.18),charcoal)
for t in [-1,1]:
 for y in range(-8,21,4):
  box((11.73*t,y,4.9),(.36,.36,9.8),steel)
  pipe((11.61*t,y,7.1),(9.22*t,y,9.54),.114,steel)
 for z in [.14,1.14,7.86,9.6]:box((11.75*t,2,z),(.31,36,.16),steel)
for y in range(-20,41):
 box((11.96,y*.5,4.54),(.08,.038,6.7),steel)
for z in range(2,8):box((11.955,2,z),(.09,36,.05),steel)
for y in range(-8,21,4):
 for z in [8.61,9.63]:box((0,y,z),(24,.2,.18),steel)
 for j in range(-12,12):
  pipe((j,y,8.66+j%2*.94),(j+1,y,9.60-j%2*.94),.063,steel,6)
for x in range(-11,12,2):box((x,2,9.82),(.12,36,.18),steel)
for y in (0,5.5,11,16):
 for x in [-6.75,-2.86,2.86,6.75]:
  post(x,y,5.3,9.82,.027,coal,6);post(x,y,5.22,5.32,.116,steel)
  post(x,y,4.82,5.23,.386,steel,18,.11);post(x,y,4.79,4.83,.346,glow,18)
# mezzanine
box((-10.73,2,4.42),(2.65,36,.26),charcoal)
for z in (4.3,4.63,5.04,5.55):box((-9.41,2,z),(.095,36,.10 if z<4.7 else .05),steel)
for j in range(-20,41):box((-9.41,j/2,5),(.044,.04,1),steel)
for j in range(-14,20,4):
 box((-10.63,j,2.17),(.24,.2,4.34),steel)

for y in [-10,.03,12.03]:
 box((-11.72,y,1.4),(.29,2,2.8),steel,.04)
 for t in [-1,1]:
  box((-11.56,y+t*.46,1.9),(.026,.52,.54),coal)
  box((-11.54,y+t*.16,1.3),(.08,.045,.4),silver)
section='Grandstand'
for y in [10.1,11.3,12.5,13.7,14.9,16.1]:
 z=2.25+(y-10.1)*.36
 box((0,y,z/2),(22,1.25,z),charcoal)
 for t in (-1,1):
  for i in range(10):
   x=t*(1.35+i*.821)
   box((x,y,z+.24),(.74,.58,.14),blue if i%4 else navy)
   box((x,y+.26,z+.57),(.73,.13,.58),navy,rot=(-.13,0,0))
   quad('Trim',trim,[(x-.35,y+.13,z+.302),(x+.35,y+.13,z+.302),(x+.35,y+.197,z+.847),(x-.35,y+.197,z+.847)],rect(.02,.01,.98,.492))
  if t>0:
   for j in range(2):box((0,y-.45+.58*j,z-.195+j*.23),(1.82,.57,.08),grey)
for t in [-1,1]:
 for z in [2.51,2.97]:pipe((t*1,9.56,z),(t*10.96,9.56,z),.036,silver)
 for j in range(11):post(t*(j+1),9.56,2,3,.035,silver,6)
 pipe((t,9.56,2.97),(t,16.7,6.04),.04,silver)
 if t>0:
  for i in range(6):
   box((0,8.4+i*.19,.17+i*.36),(1.86,.2,.35),charcoal)
   box((0,8.4+i*.19,.356+i*.36),(1.86,.22,.035),silver)
section='Ring'
for t in [-1,1]:
 x=t*4.36;y=8.54
 box((x,y,.45),(6.3,5.8,.81),navy)
 box((x,y,.88),(6.36,5.84,.15),blue,.045)
 box((x,y-2.926,.84),(6.29,.04,.06),ivory)
 for u in [-2.1,0,2.1]:
  quad('Trim',trim,[(x+u-1.05,y-2.91,.041),(x+u+1.05,y-2.91,.041),(x+u+1.05,y-2.91,.817),(x+u-1.05,y-2.91,.817)],rect(.013,.014,.987,.48))
 badge(x,y-2.923,.45,1.08)
 corners=[(x+u*2.99,y+v*2.74) for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]]
 for i,(u,v) in enumerate(corners):
  a=scarlet if i in (1,3) else blue
  post(u,v,.91,2.83,.092,steel);box((u,v,1.987),(.31,.33,1.54),a,.064)
  for k in [1.41,1.63,2.44,2.639]:
   box((u,v-.168,k),(.29,.035,.026),ivory,.006)
  quad('Trim',leather,[(u-.122,v-.169,1.304),(u+.122,v-.169,1.304),(u+.122,v-.169,2.69),(u-.122,v-.169,2.69)],rect(.503 if a==scarlet else .753,.01,.746 if a==scarlet else .996,.99))
  for j,q in enumerate([scarlet,ivory,blue,ivory]):
   z=2.55-.32*j
   pipe((u,v,z),(*corners[(i+1)%4],z),.037,q)
  if i==0:
   for l in [-1,1]:
    box((x+l*1.53,y-2.74,2.063),(.069,.087,1.097),ivory)
section='Bags'
def bag(x,y,h=0):
 z=.36+h
 hide(x,y,z)
 post(x,y,z+.004,z+.018,.302,wine,20)
 post(x,y,z+2.197,z+2.226,.299,wine,16)
 for dz in [.18,.218,1.955,2.02]:post(x,y,z+dz,z+dz+.026,.414,wine,20)
 for t in [-1,1]:
  q=(x+t*.297,y-.276,z+2.06);p=(x+t*.047,y,z+2.79)
  box((q[0],q[1],q[2]-.063),(.094,.073,.31),wine,.017,rot=(0,0,t*.71))
  pipe(q,p,.024,silver);pipe((x+t*.297,y+.276,z+2.06),p,.023,silver)
 for j in range(13):
  post(x,y,z+2.77+j*.151,z+2.924+j*.151,.023 if j%2 else .043,silver,6)
 post(x,y,z+4.748,8.61,.038,steel,6)

for t in [-1,1]:
 for x,y in [(3.025,3.19),(6.22,1.16),(8.81,-1.99),(10.25,-5.4)]:
  bag(t*x,y,.1 if x>7 else 0)
for t in [-1,1]:
 for i in range(4):
  box((t*9.95,3.06+i*1.09,.84),(1.03,.91,1.7),blue if i%2 else scarlet,.08,rot=(0,.18*t,0))
 for x in [9.7,10.28]:box((t*x,4.4,.18),(.16,5.2,.22),ochre)
section='Pennants'
curtain(0,6.3,4.238,1.446,True)
for t in [-1,1]:
 curtain(t*2.37,7.19,4.03,1.02,False)
 curtain(t*5.1,12.3,4.57,.84,True)
 curtain(t*8.36,6.71,5.05,1.38,False)
section='Stereo'
box((.81,2.79,.354),(1.52,.55,.692),steel,.055)
quad('Trim',trim,[(.078,2.511,.026),(1.542,2.511,.026),(1.542,2.511,.687),(.078,2.511,.687)],rect(.002,.506,.998,.998))
chain([(.45,2.76,.67),(.45,2.76,.825),(1.18,2.76,.825),(1.18,2.76,.67)],.033,steel)
section='Backdrop'
box((11.89,2,.036),(.18,34,.35),steel)
box((11.67,2,.146),(.088,34,.044),silver)
box((11.69,2,1.137),(.132,34,.104),silver)
for j in range(-9,19,2):
 box((11.876,j,.628),(.03,1.959,.86),charcoal)
 box((11.85,j,.602),(.02,1.58,.64),steel)

for i in range(3):
 a=-12+i*8.;backpanel(a,a+8.,19.41,4.56,8.58)
for i in range(3):
 y=-16+12*i
 quad('Walls',masonry,[(-11.83,y,0),(-11.83,y+12,0),(-11.83,y+12,4.3),(-11.83,y,4.3)],rect(.005,.005,.995,.495))
for j in [-1,0,1]:
 u=-9+24*j
 quad('Beyond',outdoor,[(17,u+24,-2.45),(17,u,-2.45),(17,u,10.15),(17,u+24,10.15)],rect(.006,.504,.994,.996))
# steel ribs and roof cross rails
for y in [-12,-8,-4,0,4,8,12,16]:
 for x in [-11.715,11.715]:
  box((x,y-.17,4.66),(.49,.052,9.32),steel)
  box((x,y-.21,4.21),(.54,.076,.16),silver)
for j in [-1,1]:
 for i in range(7):
  p=(j*(1.5+i*.67),9.08,2.18)
  box(p,(.58,.075,.055),brass)
for x in [-7,-4,-1,1,4,7]:
 pipe((x,18,7.85),(x,19,8.83),.11,steel)

section='Equipment'
for t in [-1,1]:
 for z in (.37,.52):box((t*9.39,4.7,z),(.104,4.56,.13),ochre)
 for y in [2.5,4.41,6.9]:
  box((t*9.4,y,.31),(.12,.14,.62),steel)
 for y in [2.12,6.72]:
  for j in range(4):
   z=.15+j*.22
   pipe((t*8.96,y,z),(t*8.96,y+.72,z),.096,scarlet if j%2 else navy,10)
   pipe((t*8.96,y-.02,z),(t*8.96,y+.03,z),.074,ivory,10)
 for j in range(5):
  u=6.8+j*.596
  box((t*u,1.52,.17),(.235,.56,.31),steel,.04)
  box((t*u,1.1,.68),(.45,1.19,.164),ochre,.021)
  box((t*u,1.05,.833),(.444,.89,.14),navy,.029)
  box((t*u,1.58,1.255),(.452,.173,.864),scarlet if j>2 else blue,.043,(-.156,0,0))

section='Detail'
for i in range(6):
 box((0,8.287+i*.19,.29+i*.36),(1.83,.045,.034),brass)
for t in (-1,1):
 pipe((t*.942,8.17,.984),(t*.942,9.61,3.02),.043,silver)
 for j in [0,2,4,6]:
  post(t*.942,8.32+j*.195,.172+j*.36,1.22+j*.303,.025,steel)
 for j in range(6):
  x=t*(1.73+j*.87)
  box((x,9.421,1.07),(.84,.132,2.09),steel)
  box((x,9.343,1.379),(.68,.043,1.09),navy)
  for z in (1.17,1.32,1.47):box((x,9.288,z),(.45,.046,.046),charcoal)
 for x in [1.87,4.05,6.05,8.38]:
  box((x*t,9.23,1.95),(.594,.126,.024),glow)
for j in range(9):
 y=-8+j*2.5
 box((-10.81,y,5.14),(.12,2.388,.98),navy)

for x,y in [(-3.025,3.19),(3.025,3.19),(-6.22,1.16),(6.22,1.16),(-8.81,-1.99),(8.81,-1.99)]:
 z=.36+(.1 if abs(x)>7 else 0)
 for k in range(9):
  ang=-pi/2+(k-4)*.235
  for h in [.24,1.928]:
   pipe((x+.412*cos(ang),y+.412*sin(ang),z+h),(x+.412*cos(ang+.09),y+.412*sin(ang+.09),z+h),.006,brass,4)

# structural details
for y in [-10,.03,12.03]:
 for k in [-1,1]:
  box((-11.508,y+k*.99,1.404),(.12,.053,2.808),silver)
  for z in [1.66,2.18]:box((-11.521,y+k*.46,z),(.047,.59,.035),silver)
  for z in [.186,.25,.311,.377]:box((-11.526,y+k*.46,z),(.049,.473,.035),steel)
 box((-11.5,y,2.805),(.133,2.012,.068),silver)
 box((-11.53,y,1.4),(.116,.047,2.8),steel)
# rails for balcony
for i in range(64):
 y=-7.84+i*.3
 for sign in (-1,1):
  p1=V((-9.413,y,4.65));p2=V((-9.413,y+sign*.84,5.515))
  geo([p1,p1+V((0,.013,0)),p2+V((0,.013,0)),p2],[(0,1,2,3)],steel)
for t in [-1,1]:
 for j in range(5):
  x=t*(6.8+j*.596)
  quad('Trim',trim,[(x-.214,1.404,.863),(x+.214,1.404,.863),(x+.214,1.532,1.663),(x-.214,1.532,1.663)],rect(.02,.012,.98,.492))
  box((x,1.17,.39),(.1,.13,.458),steel)
  box((x,1.382,1.26),(.1,.022,.10),brass)
 for y in (2.5,4.41,6.9):
  box((t*9.4,y,.962),(.059,.09,1.18),steel)
 box((t*9.4,4.74,1.48),(.089,4.55,.1),steel)
for t in [-1,1]:
 for i in range(6):
  x=i*.96+.76
  y=9.24
  post(t*x,y,2.25,3.07,.026,silver,5)
 pipe((t*.75,9.24,3.07),(t*6.48,9.24,3.07),.038,silver)
# assemble named batches
for (name,r,smooth),(v,f,mats) in groups.items():
 d=D.meshes.new(name);d.from_pydata([(a,c+8,z) for a,c,z in v],[],f);d.update()
 o=D.objects.new(name,d);C.collection.objects.link(o)
 palette=list(dict.fromkeys(mats))
 for a in palette:d.materials.append(a)
 for poly,a in zip(d.polygons,mats):poly.material_index=palette.index(a);poly.use_smooth=smooth
 if r:
  mod=o.modifiers.new('Rounded','BEVEL');mod.width=r;mod.segments=2;mod.harden_normals=True
  o.modifiers.new('Weighted','WEIGHTED_NORMAL').keep_sharp=True
O.object.select_all(action='SELECT');C.view_layer.objects.active=C.selected_objects[0]
O.object.convert(target='MESH')
for n in set(q.name.split('.')[0] for q in s.objects):
 O.object.select_all(action='DESELECT');q=[o for o in s.objects if o.name.split('.')[0]==n]
 for o in q:o.select_set(True)
 C.view_layer.objects.active=q[0]
 if len(q)>1:O.object.join()
 q[0].name=n;q[0].data.name=n
from mathutils.bvhtree import BVHTree
verts=[];faces=[]
for obj in s.objects:
 d=obj.data;n=len(verts);verts.extend([v.co.copy() for v in d.vertices]);faces.extend([tuple(n+i for i in f.vertices) for f in d.polygons])
tree=BVHTree.FromPolygons(verts,faces)
dirs=[V((cos(i*2.4)*sqrt(1-z*z),sin(i*2.4)*sqrt(1-z*z),z)) for i in range(12) for z in [sqrt((i+.5)/12)]]
for obj in s.objects:
 if obj.name in ('Court','Windows'):continue
 d=obj.data;c=d.color_attributes.new(name='Light',type='FLOAT_COLOR',domain='CORNER')
 cache={}
 for f in d.polygons:
  a=d.materials[f.material_index]
  for idx in f.loop_indices:
   pos=d.vertices[d.loops[idx].vertex_index].co
   normal=d.corner_normals[idx].vector
   key=tuple(pos)+tuple(round(x,3) for x in normal)
   if key not in cache:
    rot=normal.to_track_quat('Z','Y');orig=pos+normal*.014
    shade=0.
    for dr in dirs:
     hit=tree.ray_cast(orig,rot@dr,1.16)[3]
     if hit is not None:shade+=(1-hit/1.16)
    x,y,z=pos;v=max(.17,1.-shade/13)
    if obj.name in ('Grandstand','Shell'):v*=.53
    if obj.name=='Bags':
     v*=.68+.32*abs(sin(z*1.4))
    if obj.name=='Pennants':v*=.66+.34*(.5+.5*sin(11*x))
    if obj.name=='Shell' and z>7.5:v*=.84
    if obj.name=='Ring' and z<1:v*=.55
    cache[key]=(v*.94,v*.98,v,1.)
   c.data[idx].color=cache[key]

for name,(v,f,uv,cols,mats) in buckets.items():
 d=D.meshes.new(name);d.from_pydata([(x,y+8,z) for x,y,z in v],[],f);d.update()
 o=D.objects.new(name,d);C.collection.objects.link(o);palette=list(dict.fromkeys(mats))
 for a in palette:d.materials.append(a)
 for poly,a in zip(d.polygons,mats):poly.material_index=palette.index(a)
 t=d.uv_layers.new(name='Atlas')
 c=d.color_attributes.new(name='Light',type='FLOAT_COLOR',domain='CORNER')
 t=d.uv_layers.active
 for i,l in enumerate(d.loops):
  t.data[i].uv=uv[l.vertex_index];c.data[i].color=tuple(min(1.0,x) for x in cols[l.vertex_index])
 if name=='Bagskin':
  import bmesh
  bm=bmesh.new();bm.from_mesh(d);bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.0001);bm.to_mesh(d);bm.free()
  for poly in d.polygons:poly.use_smooth=True

o=D.objects['Court'];d=o.data;uv=d.uv_layers.new(name='CourtUV')
for l in d.loops:
 p=d.vertices[l.vertex_index].co;uv.data[l.index].uv=((p.x+12)/24,(p.y+2)/22)
tex=D.images.load(str(Path('source/Canvas.jpg').resolve()));tex.pack()
for a in [court,alt]:
 nt=a.node_tree;n=nt.nodes.new('ShaderNodeTexImage');n.image=tex;n.location=(-320,240);nt.links.new(n.outputs[0],nt.nodes.get('Principled BSDF').inputs[0])
# Warm haze and lens bloom modeled as translucent vertex-coloured light volumes.
v=[];f=[];vc=[]
def glowpatch(x,y,z,width,height,col,amp,roll=0,power=2.2):
 u=V((y+8,-x,0)).normalized();p=V((x,y+8,z));axis=V((0,0,1));right=u*cos(roll)+axis*sin(roll);up=axis*cos(roll)-u*sin(roll)
 st=len(v);n=10
 for j,frac in enumerate([.0,.08,.21,.41,.69,1.]):
  weight=(1-frac)**power
  for i in range(n):
   a=i*2*pi/n;v.append(p+(cos(a)*width*right+sin(a)*height*up)*frac)
   vc.append((*col,min(.98,amp*weight)))
   if j:
    p1=st+(j-1)*n+i;p2=st+(j-1)*n+(i+1)%n
    if j==1:f.append([p1,p2+n,p1+n])
    else:f.append([p1,p2,p2+n,p1+n])
for y in [0,5.5,11,16]:
 for x in [-6.75,-2.86,2.86,6.75]:
  glowpatch(x,y-.228,4.78,1.35,1.31,(1,.46,.103),.52,0,3)
for x in [-8,-5.2,-2.8,0,2.8,5.2,8]:
 glowpatch(x,18.95,7.65,2,2,(1,.52,.16),.26)
glowpatch(4.32,5.,3.52,7.3,5.2,(1,.57,.23),.55,.37,1.85)
glowpatch(7,8,4.15,6.8,3.5,(1,.6,.29),.31,.45,1.7)
for i in range(5):
 glowpatch(3.53-.31*i,5.18+.1*i,3.02+.23*i,6.3,[.29,.11,.48,.17,.1][i],(1,.66,.32),.241,.63,1.8)
glowpatch(10.1,-.18,3.98,7.2,5.7,(1,.54,.21),.42)
glowpatch(10.8,.1,4.15,3.95,3.83,(1,.8,.46),.71,0,3.3)
glowpatch(-6.6,5.69,3.25,3.4,3.1,(.79,.58,.34),.16)
for t in [-1,1]:
 for j in range(2):
  glowpatch(1.92*t+j*.75,9.29,2.08,.84,.54,(1,.46,.13),.36)
glowpatch(3.67,6.1,4.49,3.1,2.71,(1,.73,.46),.52)
glowpatch(3.02,5.18,3.6,2.21,1.52,(1,.81,.52),.34)
glowpatch(0,6.53,3.6,7.3,3.4,(.43,.51,.69),.077)
a=mat('Sun mist','ffffff');d=D.meshes.new('Glow');d.from_pydata(v,[],f);d.update();d.materials.append(a)
c=d.color_attributes.new(name='Color',type='FLOAT_COLOR',domain='CORNER')
for i,l in enumerate(d.loops):c.data[i].color=vc[l.vertex_index]
o=D.objects.new('Atmosphere',d);C.collection.objects.link(o)

for name,dir,en,col in [('Sky',(-.53,-.6,.73),1.87,(.68,.77,1)),('Sunbeam',(1,.39,.47),3.86,(1,.76,.49)),('Softbox',(.28,-1,.56),1.74,(1,.94,.87))]:
 O.object.light_add(type='SUN',location=(0,0,8));o=C.object;o.name=name;o.data.energy=en;o.data.color=col;o.rotation_euler=(-V(dir)).to_track_quat('-Z','Y').to_euler()

O.wm.save_as_mainfile(filepath=str(Path('source/Gym.blend').resolve()),compress=True)
O.export_scene.gltf(filepath=str(Path('models/Gym.glb').resolve()),export_format='GLB',export_animations=False,export_lights=True,export_image_format='JPEG',export_jpeg_quality=86,export_import_convert_lighting_mode='RAW',export_vertex_color='ACTIVE',export_yup=True)
