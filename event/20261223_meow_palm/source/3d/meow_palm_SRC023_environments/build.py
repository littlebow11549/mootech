"""Add hand-authored stage extensions in metres to the approved base GLBs."""
from pathlib import Path
from math import sin,cos,tau,pi,exp
import json,struct,random
import numpy as np
root=Path(__file__).resolve().parent
V=np.array
def rgb(c):
    if isinstance(c,str):return V([int(c[i:i+2],16)/255 for i in (0,2,4)])**2.2
    return c
def quad(points,c,uv=None):
    p,k,t,i=layers.setdefault(label,([],[],[],[]))
    n=len(p)
    p.extend(points)
    k.extend(c if isinstance(c,list) else [rgb(c)]*4)
    if uv:t.extend(uv)
    i.extend(n+x for x in (0,1,2,0,2,3))
def block(x,y,z,w,h,d,c):
    for s in (-1,1):
        for a,b,e,t in [(0,1,2,.85),(2,1,0,.56),(0,2,1,1.15 if s>0 else .28)]:
            uv=V([[-1,-1,s],[1,-1,s],[1,1,s],[-1,1,s]])
            quad(uv[:,np.argsort([a,b,e])]*[w/2,h/2,d/2]+[x,y,z],rgb(c)*t)
def rod(a,b,r,c,end=None,n=8,metal=False):
    a,b=V(a),V(b)
    axis=(b-a)/np.linalg.norm(b-a)
    u=np.cross(axis,[0,0,1] if abs(axis[2])<.9 else [1,0,0])
    u/=np.linalg.norm(u)
    v=np.cross(axis,u)
    for j in range(n):
        def ray(k):return u*cos(tau*k/n)+v*sin(tau*k/n)
        f,g=ray(j),ray(j+1)
        s=.64+.35*np.dot((f+g)*.5,[-.73,.62,-.25])
        if metal:s+=.63*cos(tau*(j+.5)/n*3+.4)**8
        col=rgb(c)*s
        q=r if end is None else end
        quad([a+f*r,a+g*r,b+g*q,b+f*q],[col*.74,col*.74,col,col])
def orb(x,y,z,w,h,d,c,n=12,m=7):
    for j in range(n):
        for k in range(m):
            p=[];colors=[]
            for u,v in [(j,k),(j+1,k),(j+1,k+1),(j,k+1)]:
                a,b=tau*u/n,pi*((v/m-.5)*.999)
                N=V([cos(a)*cos(b),sin(b),sin(a)*cos(b)])
                p.append(N*[w,h,d]+[x,y,z])
                colors.append(rgb(c)*(.53+.47*np.dot(N,[-.6,.66,-.42]))+max(0,np.dot(N,[-.48,.56,-.67]))**18*.74)
            quad(p,colors)
def halo(x,y,z,w,h,c,opacity,flat=False):
    global label
    old=label
    label='Occlusion' if flat else 'Glare'
    def pt(i,r):
        a=i*tau/14
        return (x+w*r*cos(a),y if flat else y+h*r*sin(a),z+h*r*sin(a) if flat else z)
    rings=[.001,.19,.48,1.] if w>1 else [.001,.28,1.]
    for j,k in zip(rings,rings[1:]):
        for i in range(14):
            quad([pt(i,j),pt(i+1,j),pt(i+1,k),pt(i,k)],[np.r_[rgb(c),opacity*(1-r)**2.6] for r in (j,j,k,k)])
    label=old
def export(key):
    src=root.parent/'meow_palm_SRC017_arenas'/(key+'.glb')
    buf=src.read_bytes()
    n=int.from_bytes(buf[12:16],'little')
    data=json.loads(buf[20:20+n])
    raw=bytearray(buf[28+n:])
    def put(t,d):
        idx=t=='SCALAR'
        ar=np.asarray(d,dtype='<u2' if idx else '<f4')
        assert idx or len(ar)<65536
        node=dict(bufferView=len(data['bufferViews']),componentType=5123 if idx else 5126,count=len(ar),type=t)
        if not idx:node.update(min=ar.min(0).tolist(),max=ar.max(0).tolist())
        data['accessors'].append(node)
        data['bufferViews'].append(dict(buffer=0,byteOffset=len(raw),byteLength=ar.nbytes,target=34963 if idx else 34962))
        raw.extend(ar.tobytes());raw.extend(bytes(-len(raw)%4))
        return len(data['accessors'])-1
    for name,(p,c,t,i) in layers.items():
        alpha=len(c[0])==4
        mat=dict(name=name,doubleSided=True,extensions={'KHR_materials_unlit':{}})
        if alpha:mat.update(alphaMode='BLEND')
        if name=='Vines':mat.update(alphaMode='MASK',alphaCutoff=.45)
        attrs=dict(POSITION=put('VEC3',p),COLOR_0=put('VEC4' if alpha else 'VEC3',np.clip(c,0,1)))
        if t:
            attrs['TEXCOORD_0']=put('VEC2',t)
            base=next(m for m in data['materials'] if m['name']==('leaves' if name=='Vines' else 'tiles'))
            mat['pbrMetallicRoughness']=dict(baseColorTexture=base['pbrMetallicRoughness']['baseColorTexture'])
        prim=dict(attributes=attrs,material=len(data['materials']),indices=put('SCALAR',i))
        data['materials'].append(mat)
        data['scenes'][0]['nodes'].append(len(data['nodes']))
        data['nodes'].append(dict(name=name,mesh=len(data['meshes'])))
        data['meshes'].append(dict(name=name,primitives=[prim]))
        print(key,name,len(i)//3)
    data['buffers'][0]['byteLength']=len(raw)
    h=json.dumps(data,separators=(',',':')).encode()
    h+=b' '*(-len(h)%4)
    (root/(key+'.glb')).write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(h)+len(raw),len(h),b'JSON')+h+struct.pack('<I4s',len(raw),b'BIN\0')+raw)

def gym():
    global label
    label='Catwalk'
    for z in (-13.4,-4.8,3.9):
        for y in (6.6,7.2):
            rod((-11.96,y,z),(11.96,y,z),.052,'57647b',metal=True)
        for i in range(-16,16):
            rod((i*.75,6.6+.6*(i%2),z),((i+1)*.75,6.6+.6*((i+1)%2),z),.034,'465368',metal=True)
        for x in (-7.3,-3.75,3.75,7.3):
            rod((x,6.6,z),(x,6.16,z),.041,'293145')
            block(x,6.04,z,1.24,.43,.32,'20273a')
            for i in range(-2,3):
                xx=x+i*.23
                rod((xx,6.04,z-.19),(xx,6.04,z+.19),.112,'b09e83',n=12,metal=True)
                for s in [-1,1]:
                    for k in range(12):
                        def ray(j):return (xx+.09*cos(j*tau/12),6.04+.09*sin(j*tau/12),z+s*.192)
                        quad([(xx,6.04,z+s*.192),ray(k),ray(k+1),(xx,6.04,z+s*.192)],'fff7d8')
                    halo(xx,6.04,z+s*.2,.42,.44,'ffbc61',.48)
    label='Dust'
    for i in range(320):
        x,y,z=random.uniform(-4,10),random.uniform(.3,6),random.uniform(-14,4)
        a=random.uniform(.004,.014)
        quad([(x-a,y,z),(x,y+a,z),(x+a,y,z),(x,y-a,z)],'ffd79b')

def street():
    global label
    label='SoundDeck'
    for s in [-1,1]:
        def panel(x,y,d,w,h,c):
            block(s*(2+x),y,s*(-10.35+d),w,h,.014,c)
        panel(0,.43,0,1.62,.81,'101627')
        for y in (.05,.80):panel(0,y,.012,1.62,.023,'ffb552')
        for i in range(15):
            panel((i-7)*.026,.62,.02,.018,.087,'eb9e32' if i<10 else 'ef3d33')
        panel(0,.35,.02,.405,.29,'81858d')
        panel(0,.35,.04,.373,.26,'13172a')
        panel(0,.38,.06,.30,.094,'705241')
        for sign in [-1,1]:
            for j in range(3):
                orb(s*(2+sign*(.055+j*.062)),.51,-10.29*s,.023,.023,.016,'d9d2c2',8,4)
            x=s*(2+.515*sign)
            for j,(r,d,c) in enumerate([(.281,.02,'040918'),(.269,.033,'ffd096'),(.248,.045,'202337'),(.219,.06,'090b11'),(.192,.055,'464754'),(.109,.023,'151428'),(.081,.04,'d6934a'),(.066,.06,'171721'),(.001,.08,'787476')]):
                if j:
                    for i in range(28):
                        def point(a,b,t):return (x+b*cos(a*tau/28),.4+b*sin(a*tau/28),s*(-10.35+t))
                        l=.65+.3*cos(tau*i/28)+.34*sin(tau*i/28)**8
                        quad([point(i,R,D),point(i+1,R,D),point(i+1,r,d),point(i,r,d)],[rgb(C)*l]*2+[rgb(c)*l]*2)
                R,D,C=r,d,c
        halo(2*s,.018,-10.36*s,1.8,.88,'050513',.98,True)
        # industrial perimeter floodlight masts
        label='RoofLights'
        for x in [-4.65,4.65]:
            z=-11.72*s
            rod((x,-.1,z),(x,5.45,z),.067,'433854',.038,metal=True)
            block(x,5.41,z,1.39,.63,.21,'191932')
            for i in range(5):
                for j in range(2):
                    xx=x+(i-2)*.268
                    y=5.27+j*.277
                    block(xx,y,z+.13*s,.214,.2,.06,'fff6cb')
                    halo(xx,y,z+.19*s,.61,.58,'ff9952',.56)
        label='SoundDeck'

def forest():
    global label
    label='Gorge'
    for x,y,z,w,h,d in [(-3,5,-15,2,4,1.8),(3.4,4,-14.8,2.21,4.5,1.86),(-.52,7.8,-16,2.4,1.45,1.38),(1.74,8,-15.8,1.6,2.16,1.49)]+[(random.choice([-1,1])*random.uniform(1.2,4),random.uniform(.4,6),random.uniform(-14,-12.7),random.uniform(.44,1.13),random.uniform(.64,1.47),.72) for _ in range(18)]:
        grid={}
        for j in range(7):
            for i in range(13):
                u,v=i/12,j/6
                a,b=u*tau,pi*(v-.5)
                r=random.uniform(.83,1.11) if i<12 else grid[0,j][-1]
                n=V([cos(a)*cos(b),sin(b),sin(a)*cos(b)])
                grid[i,j]=([x,y,z]+V([w,h,d])*np.sign(n)*abs(n)**.63*r,((1.023+.953*u)/3,(1.98-.956*v)/3),V([.51,.72,.66])*(.43+.76*v+.27*n[0]),r)
                if i and j:
                    pts,uv,col,_=zip(*(grid[k] for k in [(i-1,j-1),(i,j-1),(i,j),(i-1,j)]))
                    quad(pts,list(col),uv)
    label='Vines'
    for i in range(36):
        x=random.uniform(-4.3,4.3)
        y,z=random.uniform(6.8,8.8),random.uniform(-14.44,-13.4)
        w,h=random.uniform(.53,1.16),random.uniform(1,2.6)
        quad([(x-w,y,z),(x+w,y,z),(x+w,y-h,z+.37),(x-w,y-h,z+.37)],V([.67,.86,.59]),[(.01,.51),(.49,.51),(.49,.99),(.01,.99)])
    label='Mist'
    for i in range(128):
        x=random.uniform(-3.1,3.1)
        y=random.uniform(.1,.88)
        z=random.uniform(-12.9,-11.31)
        a=random.uniform(.006,.03)
        quad([(x-a,y,z),(x,y+a,z),(x+a,y,z),(x,y-a,z)],'ccfcff')
    for j in range(18):
        halo(random.uniform(-3,3),.23,random.uniform(-12.2,-11.34),1.9,random.uniform(.51,1.32),'c8ffff',.36)

def frame(key):
    global label
    if key=='gym':
        label='Skylight'
        # A suspended bank of sun-facing clerestory windows above the ring.
        for j in range(9):
            z=-13.95-j*1.19
            x=5.08+.29*j
            if j%2==0:
                rod((x,7.25,z),(x,9.87,z),.061,'404154',metal=True)
                rod((x,4.04,z),(x+2.96,7.55,z),.06,'404154',metal=True)
            for k in range(4):
                y=4.43+.78*k
                c=rgb(['ffba6e','ffce8f','ffe8b7','ffecd3'][k])
                quad([(x-.13,y-.36,z+.567),(x+.13,y-.36,z-.567),(x+.13,y+.36,z-.567),(x-.13,y+.36,z+.567)],[c*.68,c*.61,c,c])
                rod((x,y-.36,z),(x,y+.36,z),.013,'61414a',n=4)
            rod((x-.145,3.96,z+.595),(x-.145,7.31,z+.595),.075,'474256',metal=True)
            for y in [3.97,7.28]:
                rod((x-.145,y,z+.595),(x+.145,y,z-.595),.086,'493d40',metal=True)
            halo(x-.18,5.33,z+.61,2.44,3.2,'ffc470',.19)
        return
    for s in [-1,1]:
        if key=='street':
            label='Mural'
            x=s*4.49
            z=-10.79
            def stripe(t):return [x+s*t,z-.31*t]
            a,b=stripe(-1.04),stripe(1.04)
            quad([(a[0],.12,a[1]),(b[0],.12,b[1]),(b[0],2.33,b[1]),(a[0],2.33,a[1])],
                 [V([.4,.27,.33]),V([.33,.28,.41]),V([1.,.68,.61]),V([1.,.9,.88])],[(.01,.987),(.32,.987),(.32,.678),(.01,.678)])
            label='MuralFrame'
            for h in [.11,2.35]:
                rod((a[0],h,a[1]),(b[0],h,b[1]),.062,'a95735',metal=True)
            for u,v in (a,b):
                rod((u,0,v),(u,2.42,v),.069,'433142',metal=True)
                orb(u,2.42,v,.085,.08,.085,'ffae53',8,4)
            halo(x,.014,z,1.96,1.08,'17142d',.92,True)
        else:
            label='Elders'
            for j in range(6):
                a=j*pi/5
                grid={}
                for k in range(13):
                    t=k/12
                    r=.14+1.58*(1-t)**2
                    x=s*(5.62-.82*cos(a)-t*2.26*cos(a))
                    z=-13.1+sin(a)*t*2.91
                    y=5.6*(1-t)**4
                    for l in range(9):
                        angle=l*tau/8
                        pt=(x+r*cos(angle)*sin(a),y+r*sin(angle),z+s*r*cos(angle)*cos(a))
                        grid[k,l]=(pt,((.04+.91*l/8)/3,(1.04+.91*t)/3),V([.92,.83,.48])*(.66+.33*sin(angle)))
                        if k*l:
                            pt,uv,c=zip(*(grid[u] for u in [(k-1,l-1),(k-1,l),(k,l),(k,l-1)]))
                            quad(pt,list(c),uv)
            label='Vines'
            for j in range(13):
                x=s*random.uniform(2.6,5.5)
                z=random.uniform(-11,-9.74)
                w=random.uniform(.32,.89)
                quad([(x-w,.02,z),(x+w,.02,z),(x+w,1.61*w,z-.31),(x-w,1.61*w,z-.31)],V([.98,.94,.76]),[(.51,.49),(.99,.49),(.99,.01),(.51,.01)])

for key,build in [('gym',gym),('street',street),('forest',forest)]:
    random.seed(230)
    layers={}
    build()
    frame(key)
    export(key)
