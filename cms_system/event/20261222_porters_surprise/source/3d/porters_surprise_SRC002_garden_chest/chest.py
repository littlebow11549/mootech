"""波特庭園寶箱：python chest.py <out> <mode> [size] [samples] [f0] [f1] [n]  mode: still=<開度> / frames / items"""
import bpy as b, math as m, sys, random
from mathutils import Vector, Matrix
out,mode=sys.argv[1:3];size=int(sys.argv[3]) if len(sys.argv)>3 else 420;smp=int(sys.argv[4]) if len(sys.argv)>4 else 40
random.seed(7);R=random.random
b.ops.wm.read_factory_settings(use_empty=True);s=b.context.scene
s.render.engine='CYCLES';s.cycles.samples=smp;s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.cycles.sample_clamp_indirect=4
s.render.resolution_x=s.render.resolution_y=size;s.render.film_transparent=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
s.view_settings.view_transform='Standard';s.view_settings.exposure=-.62
w=b.data.worlds.new('w');s.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes['Background']
# 上暖下紫的環境，讓金屬有東西可反射
tc=nt.nodes.new('ShaderNodeTexCoord');sp=nt.nodes.new('ShaderNodeSeparateXYZ');cr=nt.nodes.new('ShaderNodeValToRGB')
nt.links.new(tc.outputs['Generated'],sp.inputs[0]);nt.links.new(sp.outputs['Z'],cr.inputs[0]);nt.links.new(cr.outputs[0],bg.inputs[0])
e=cr.color_ramp.elements;e[0].position=.0;e[0].color=(.05,.025,.12,1);e[1].position=1;e[1].color=(1,.82,.6,1);k=e.new(.45);k.color=(.10,.09,.28,1);k=e.new(.62);k.color=(.75,.45,.3,1);bg.inputs[1].default_value=.8
def mat(n,c,metal=0,rough=.4,coat=0,emit=None,es=0,bump=None,trans=0,sheen=0,var=0):
    a=b.data.materials.new(n);a.use_nodes=True;t=a.node_tree;p=t.nodes['Principled BSDF'];I=p.inputs
    I['Base Color'].default_value=(*c,1);I['Metallic'].default_value=metal;I['Roughness'].default_value=rough;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.08
    I['Transmission Weight'].default_value=trans;I['Sheen Weight'].default_value=sheen
    if emit: I['Emission Color'].default_value=(*emit,1);I['Emission Strength'].default_value=es
    if bump or var:
        g=t.nodes.new('ShaderNodeTexCoord');mp=t.nodes.new('ShaderNodeMapping');no=t.nodes.new('ShaderNodeTexNoise');mp.inputs['Scale'].default_value=bump[1] if bump else (3,3,3);no.inputs['Scale'].default_value=bump[2] if bump else 2;no.inputs['Detail'].default_value=6
        t.links.new(g.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],no.inputs[0])
        if bump: q=t.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump[0];q.inputs['Distance'].default_value=.05;t.links.new(no.outputs[0],q.inputs['Height']);t.links.new(q.outputs[0],I['Normal'])
        if var:
            r=t.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.68;r.color_ramp.elements[0].color=(*[x*(1-var) for x in c],1);r.color_ramp.elements[1].color=(*[min(1,x*(1+var)) for x in c],1);t.links.new(no.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],I['Base Color'])
    return a
wood=mat('Lacquer',(.018,.06,.30),0,.32,.9,bump=(.35,(1,9,9),2.2),var=.55)
gold=mat('Gold',(1,.62,.10),1,.25,bump=(.12,(3,3,3),3));pale=mat('Pale gold',(1,.80,.30),1,.17);dark=mat('Old gold',(.55,.30,.04),1,.38)
velvet=mat('Velvet',(.13,.012,.20),0,.85,sheen=.25);amethyst=mat('Amethyst',(.13,.012,.42),0,.12,1,emit=(.3,.04,1),es=.10)
pawm=mat('Paw',(1,.78,.28),.55,.25,.6,emit=(1,.62,.12),es=.32);leaf=mat('Leaf',(.08,.27,.05),0,.45,.3,var=.5);petal=mat('Wisteria',(.27,.07,.70),0,.5,.2,emit=(.35,.1,1),es=.08);petal2=mat('Wisteria light',(.62,.38,.95),0,.5,.2);petal3=mat('Wisteria deep',(.13,.02,.45),0,.5,.2)
gems=[mat('Ruby',(.85,.0,.06),0,.05,1,emit=(1,.0,.08),es=.22),mat('Sapphire',(.01,.10,.85),0,.05,1,emit=(.0,.12,1),es=.25),mat('Emerald',(.0,.42,.12),0,.05,1,emit=(0,.6,.15),es=.2),mat('Violet',(.30,.01,.75),0,.05,1,emit=(.35,.02,1),es=.22)];pearl=mat('Pearl',(1,.93,.88),.1,.18,1)
def link(o,par=None):
    s.collection.objects.link(o)
    if par: o.parent=par
    return o
root=link(b.data.objects.new('root',None));hinge=link(b.data.objects.new('hinge',None),root);HZ=1.32;HY=.98;hinge.location=(0,HY,HZ)
def put(o,p,a,par,bev=0,smooth=False,seg=3):
    o.data.materials.append(a);o.parent=par;o.location=Vector(p)-(hinge.location if par is hinge else Vector())
    if smooth:
        for f in o.data.polygons:f.use_smooth=True
    if bev:
        f=o.modifiers.new('b','BEVEL');f.width=bev;f.segments=seg
        for f in o.data.polygons:f.use_smooth=True
        o.modifiers.new('n','WEIGHTED_NORMAL')
    return o
def box(p,d,a,bev=.04,par=root,rot=None):
    b.ops.mesh.primitive_cube_add(size=1);o=b.context.object
    for v in o.data.vertices:v.co=Vector(v.co[i]*d[i] for i in range(3))
    if rot:o.rotation_euler=rot
    return put(o,p,a,par,bev)
def ball(p,d,a,par=root,seg=24,rot=None):
    b.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2);o=b.context.object;o.scale=d
    if rot:o.rotation_euler=rot
    return put(o,p,a,par,0,True)
def cyl(p,r,h,a,par=root,rot=(m.pi/2,0,0),bev=.03,n=48):
    b.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=h);o=b.context.object;o.rotation_euler=rot;return put(o,p,a,par,bev)
def torus(p,R_,r,a,par=root,rot=(m.pi/2,0,0),sc=None):
    b.ops.mesh.primitive_torus_add(major_radius=R_,minor_radius=r,major_segments=56,minor_segments=14);o=b.context.object;o.rotation_euler=rot
    if sc:o.scale=sc
    return put(o,p,a,par,0,True)
def arch(x,wd,r,th,a,par=hinge,bev=.02,zs=.86,n=40,z0=HZ+.05):
    vs=[];fs=[];N=n+1
    for X in(x-wd/2,x+wd/2):
        for q in(r,r-th):
            for j in range(N):u=m.pi*j/n;vs.append((X,-q*m.cos(u),z0+q*zs*m.sin(u)))
    for i,k in((0,2),(2,3),(3,1),(1,0)):
        for j in range(n):fs.append((i*N+j,k*N+j,k*N+j+1,i*N+j+1))
    fs+=[(0,N,3*N,2*N),(n,2*N+n,3*N+n,N+n)];d=b.data.meshes.new('arch');d.from_pydata(vs,[],fs);d.update()
    import bmesh;bm=bmesh.new();bm.from_mesh(d);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(d);bm.free()
    o=b.data.objects.new('arch',d);s.collection.objects.link(o);return put(o,(0,0,0),a,par,bev)
def half(x,r,th,a,par=hinge,zs=.86,n=40,z0=HZ+.05):  # 蓋子側面半圓板
    vs=[(X,0,z0) for X in(x-th/2,x+th/2)];fs=[]
    for X in(x-th/2,x+th/2):
        for j in range(n+1):u=m.pi*j/n;vs.append((X,-r*m.cos(u),z0+r*zs*m.sin(u)))
    A=2;B=2+n+1;fs.append(tuple(A+j for j in range(n+1)));fs.append(tuple(B+j for j in range(n,-1,-1)))
    d=b.data.meshes.new('h');d.from_pydata(vs,[],fs);o=b.data.objects.new('h',d);s.collection.objects.link(o);return put(o,(0,0,0),a,par)
W=1.62;D=1.0
# --- 箱身
for z in range(3):
    zc=.36+z*.305
    for y in(-1,1):box((0,y*(D-.08),zc),(2*W-.12,.14,.295),wood,.028)
    for x in(-1,1):box((x*(W-.08),0,zc),(.14,2*D-.12,.295),wood,.028)
box((0,0,.2),(2*W-.2,2*D-.2,.1),dark)
box((0,0,.14),(2*W+.16,2*D+.16,.2),gold,.07);torus_=None
for y in(-1,1):
    box((0,y*(D+.0),1.24),(2*W+.06,.17,.15),gold,.045);box((0,y*(D+.055),1.24),(2*W-.3,.09,.035),pale,.015)
    box((0,y*(D+.035),.30),(2*W-.3,.07,.05),pale,.02)
for x in(-1,1):box((x*W,0,1.24),(.17,2*D+.06,.15),gold,.045)
for x in(-1,1):
    for y in(-1,1):
        box((x*(W-.02),y*(D-.02),.72),(.27,.27,1.0),gold,.06);box((x*(W+.0),y*(D+.0),.16),(.46,.46,.34),pale,.10)
        for z in(.46,.72,.98):ball((x*(W-.02),y*(D+.125),z),(.052,.03,.052),pale);ball((x*(W+.125),y*(D-.02),z),(.03,.052,.052),pale)
        ball((x*(W+.02),y*(D+.02),-.03),(.17,.17,.12),gold)
    torus((x*(W+.12),0,.70),.24,.04,pale,rot=(0,m.pi/2,0));cyl((x*(W+.06),0,.94),.10,.12,gold,rot=(0,m.pi/2,0))
for x in(-.93,.93):
    box((x,-D-.02,.72),(.17,.10,1.0),gold,.035)
    for z in(.42,.72,1.02):ball((x,-D-.075,z),(.045,.03,.045),pale)
# 浮雕卷草
def scroll(cx,cz,sx,sg,par,y,r=.024,a=pale):
    c=b.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4;sp_=c.splines.new('POLY');pts=[]
    for i in range(56):
        t=i/55;an=t*m.pi*3.1;q=.23*(1-t)**.8+.015;pts.append((cx+sx*(q*m.cos(an)-.05),y,cz+sg*q*m.sin(an)))
    sp_.points.add(len(pts)-1)
    for i,p in enumerate(pts):sp_.points[i].co=(*p,1);sp_.points[i].radius=1.2-.7*i/55
    o=b.data.objects.new('c',c);s.collection.objects.link(o);o.data.materials.append(a);o.parent=par
for x in(-1,1):scroll(x*1.30,.72,x*.62,1,root,-D-.0);
# 掌印徽章（跨箱蓋與箱身，掛在箱身）
MZ=.80;MY=-D-.10
cyl((0,MY,MZ),.60,.12,gold,bev=.05,n=64);torus((0,MY-.07,MZ),.545,.055,pale);cyl((0,MY-.05,MZ),.50,.07,amethyst,bev=.02,n=64)
for i in range(20):u=i/20*2*m.pi;ball((.545*m.cos(u),MY-.125,MZ+.545*m.sin(u)),(.024,)*3,pale)
ball((0,MY-.10,MZ-.13),(.225,.10,.175),pawm)
for x,z,q in((-.275,.06,.35),(-.10,.215,.12),(.10,.215,-.12),(.275,.06,-.35)):ball((x,MY-.10,MZ+z),(.092,.08,.125),pawm,rot=(0,-q,0))
# --- 內部：絨布與財寶
box((0,0,.62),(2*W-.3,2*D-.3,.7),velvet,.05)
treasure=[]
def coin(p,rot,par=root,r=.17):
    o=cyl(p,r,.045,gold if R()>.35 else pale,par,rot,.012,28);t=torus(p,r*.72,.012,dark if R()>.5 else pale,par,rot);t.scale=(1,1,1.6);treasure.extend((o,t))
def gem(p,r,a,par=root,rot=None):
    n=8;vs=[];fs=[]
    for rr,z in((.56,.34),(1,.0),(.0,-.78)):
        if rr==0:vs.append((0,0,z*r));continue
        for j in range(n):u=(j+(.5 if z else 0))*2*m.pi/n;vs.append((rr*r*m.cos(u),rr*r*m.sin(u),z*r))
    fs.append(tuple(range(n)))
    for j in range(n):
        k=(j+1)%n;fs+=[(j,n+j,n+k) if 0 else (j,n+k,k),(j,n+j,n+k),(n+j,2*n,n+k)]
    d=b.data.meshes.new('g');d.from_pydata(vs,[],fs);d.update();import bmesh;bm=bmesh.new();bm.from_mesh(d);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(d);bm.free()
    o=b.data.objects.new('g',d);s.collection.objects.link(o);o.rotation_euler=rot or (.5*R()-.25,.5*R()-.25,R()*3);treasure.append(put(o,p,a,par,.008*r/.2));return o
if mode!='items':
    for i in range(190):
        x=(R()*2-1)*(W-.26);y=(R()*2-1)*(D-.26);h=.40*(1-(x/W)**2)*(1-(y/D)**2)
        coin((x,y,1.0+h+.05*R()),((R()-.5)*1.1,(R()-.5)*1.1,R()*3))
    for i,(x,y,r) in enumerate([(-.62,-.38,.24),(.10,-.42,.27),(.78,-.30,.23),(-.15,.15,.26),(.5,.25,.23),(-.95,.12,.2),(1.12,.2,.19),(-.5,.45,.2)]):
        gem((x,y,1.22+.40*(1-(x/W)**2)*(1-(y/D)**2)),r,gems[i%4],rot=(-.55+.4*R(),.4*R()-.2,R()*3))
    for i in range(16):x=-1.25+i*.095;treasure.append(ball((x,-.60-.06*m.sin(i*.8),1.27+.05*m.sin(i*.55)),(.055,)*3,pearl,seg=16))
# --- 箱蓋
arch(0,2*W-.1,D-.03,.09,wood,bev=.01);arch(0,2*W-.14,D-.125,.03,velvet,bev=0)
for x in(-1,1):half(x*(W-.09),D-.06,.10,wood);half(x*(W-.16),D-.12,.02,velvet)
for x in(-1,1):arch(x*(W-.06),.24,D+.05,.12,gold,bev=.035);arch(x*(W+.05),.05,D+.07,.10,pale,bev=.015)
for x in(-.93,.93):arch(x,.18,D+.03,.08,gold,bev=.03)
arch(0,.34,D+.035,.08,gold,bev=.03);arch(0,.2,D+.05,.05,amethyst,bev=.02)
for x,ofs in((-W+.06,.055),(W-.06,.055),(-.93,.035),(.93,.035)):
    for j in range(1,10):u=m.pi*j/10;q=D+ofs;ball((x,-q*m.cos(u),HZ+.05+q*.86*m.sin(u)),(.045,)*3,pale,hinge,16)
for y in(-1,1):box((0,y*(D-.0),HZ+.05),(2*W+.06,.17,.14),gold,.045,hinge);box((0,y*(D+.06),HZ+.05),(2*W-.3,.07,.035),pale,.015,hinge)
for x in(-1,1):box((x*(W),0,HZ+.05),(.17,2*D+.06,.14),gold,.045,hinge)
# 扣環：從蓋沿垂到徽章上緣
box((0,-D-.12,HZ+.02),(.30,.12,.30),pale,.05,hinge);gem((0,-D-.2,HZ+.03),.10,gems[0],hinge,(m.pi/2,0,0))
for i in range(-3,4):
    for j in range(1,7):u=m.pi*j/7;q=D-.165;ball((i*.42+(.21 if j%2 else 0)-.1,-q*m.cos(u),HZ+.05+q*.86*m.sin(u)),(.036,)*3,pale,hinge,12)
# --- 紫藤與葉（箱蓋左上、箱身右下）
def leafm(p,l,rot,par):
    vs=[(0,0,0)];n=7
    for i in range(1,n):t=i/n;q=.36*l*m.sin(m.pi*t**.8);vs+=[(-q,t*l,.10*l*m.sin(m.pi*t)+.12*q),(0,t*l,.10*l*m.sin(m.pi*t)),(q,t*l,.10*l*m.sin(m.pi*t)+.12*q)]
    vs.append((0,l,0));fs=[(0,2,1),(0,3,2)]
    for i in range(n-2):a=1+3*i;fs+=[(a,a+1,a+4,a+3),(a+1,a+2,a+5,a+4)]
    a=1+3*(n-2);z=len(vs)-1;fs+=[(a,a+1,z),(a+1,a+2,z)];d=b.data.meshes.new('l');d.from_pydata(vs,[],fs);o=b.data.objects.new('l',d);s.collection.objects.link(o);o.rotation_euler=rot;put(o,p,leaf,par,0,True);f=o.modifiers.new('s','SOLIDIFY');f.thickness=.012;return o
def cluster(p,n,l,par,sw=1):  # 一串紫藤：上淺下深的小花瓣，越往下越細
    for i in range(n):
        t=i/n;q=(.20*(1-t)**.75*min(1,.45+t*5)+.012)*sw;u=i*2.4+R()*.5;g=(.085*(1-.5*t))*sw
        a=petal2 if t<.25 and i%2 or i%7==0 else petal if t<.75 else petal3
        for d in(-1,1):ball((p[0]+q*m.cos(u)+d*g*.38,p[1]+q*m.sin(u)*.6-(.03 if m.sin(u)<0 else 0),p[2]-t*l+R()*.03),(g*.62,g*.34,g*.85),a,par,10,(R()*.8-.4,d*.55,R()*2))
def spray(cx,cy,cz,par,fl,sc=1):
    for i in range(13):
        u=i*2*m.pi/13+.3;leafm((cx+.06*m.cos(u),cy-.05-.05*R(),cz+.06*m.sin(u)),(.50+.20*R())*sc,(-1.15+.5*R(),.3*R(),u-m.pi/2),par)
    for dx,dz,n,l in((-.30*fl,-.02,40,.72),(.0,.04,54,1.02),(.27*fl,.0,34,.58)):cluster((cx+dx*sc,cy-.17,cz+dz),n,l*sc,par,sc)
if mode!='items':
    spray(-1.40,-D-.14,1.26,root,1,.80);spray(1.42,-D-.12,.62,root,-1,.60)
# --- 鏡頭與燈
cam=b.data.cameras.new('c');co=link(b.data.objects.new('c',cam));cam.lens=62;tgt=Vector((0,0,1.50));az=.34;el=.42;dist=8.95
co.location=tgt+dist*Vector((m.sin(az)*m.cos(el),-m.cos(az)*m.cos(el),m.sin(el)));co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler();s.camera=co
def area(p,sz,e_,c,t=(0,0,1)):
    l=b.data.lights.new('a','AREA');l.size=sz;l.energy=e_;l.color=c;o=link(b.data.objects.new('a',l));o.location=p;o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();return l
area((-4.5,-6,6.5),2.6,1150,(1,.86,.66));area((6,-3.5,2.5),3,330,(.55,.5,1));area((3,6,5),2.5,900,(.55,.75,1));area((-5,4,3),2,450,(1,.45,.85));area((0,-7,.4),3,120,(1,.7,.45))
inner=b.data.lights.new('i','POINT');inner.color=(1,.68,.2);inner.shadow_soft_size=.5;io=link(b.data.objects.new('i',inner),root);io.location=(0,.1,2.0)
def pose(k):  # k 0 關、1 開
    hinge.rotation_euler=(-1.92*k if False else 0,0,0);hinge.rotation_euler.x=-1.86*k;inner.energy=420*min(1,max(0,k*1.6))
def render(f):s.render.filepath=f;b.ops.render.render(write_still=True)
if mode.startswith('still='):pose(float(mode[6:]));render(out)

if mode=='frames':
    f0,f1,n=map(int,sys.argv[5:8])
    for i in range(f0,f1):pose(1.06*(i/(n-1))**1.15);render(f'{out}/f{i:02d}.png')
if mode=='items':
    for o in list(s.collection.objects):
        if o.type in('MESH','CURVE'):b.data.objects.remove(o)
    inner.energy=0;co.location=(0,-6,1.3);co.rotation_euler=(m.pi/2,0,0);cam.lens=62
    def one(n):
        render(f'{out}/i_{n}.png')
        for o in list(s.collection.objects):
            if o.type in('MESH','CURVE'):b.data.objects.remove(o)
    for i,n in enumerate(('ruby','sapphire','emerald','violet')):
        gem((0,0,1.36),1.18,gems[i],root,(1.02,.12*(i-1.5),.3+i));one(n)
    q=(m.pi/2-.12,0,.28);cyl((0,0,1.3),1.22,.24,gold,root,q,.07,72);e_=link(b.data.objects.new('e',None),root);e_.location=(0,0,1.3);e_.rotation_euler=q
    def on(o):
        o.parent=e_;return o
    on(torus((0,0,.13),1.06,.10,pale,root,(0,0,0)));on(ball((0,-.27,.12),(.44,.35,.16),pawm,root))
    for x,z,a in((-.55,.12,.35),(-.2,.42,.12),(.2,.42,-.12),(.55,.12,-.35)):on(ball((x,z,.12),(.18,.25,.14),pawm,root,24,(0,0,a)))
    render(f'{out}/i_coin.png')
