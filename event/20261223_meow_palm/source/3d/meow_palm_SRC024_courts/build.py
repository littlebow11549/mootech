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
def export(key):
    src=root.parent/('meow_palm_SRC017_arenas' if key=='gym' else 'meow_palm_SRC023_environments')/(key+'.glb')
    buf=src.read_bytes()
    n=int.from_bytes(buf[12:16],'little')
    data=json.loads(buf[20:20+n])
    raw=bytearray(buf[28+n:])
    refit(data,raw,key)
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
        attrs=dict(POSITION=put('VEC3',p),COLOR_0=put('VEC4' if alpha else 'VEC3',np.clip(c,0,1)))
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

def refit(g,raw,key):
    for m in g['meshes']:
        for p in m['primitives']:
            name=m['name']
            mat=g['materials'][p['material']]['name']
            a=g['accessors'][p['attributes']['POSITION']]
            v=np.frombuffer(raw,'<f4',count=a['count']*3,offset=g['bufferViews'][a['bufferView']]['byteOffset']).reshape(-1,3)
            x,y,z=v.T
            if key!='gym':
                if name in ('Railworks','NightLeague') and mat!='tiles':
                    tower=(abs(z)>11.93)&(abs(x)>4.68)&(abs(x)<8.41)
                    x[tower]-=np.sign(x[tower])*1.56
                    y[tower]*=.854
                if name=='Fence':y*=.857
                if name=='Hoops':x+=np.sign(x)*.46
                if name=='Gorge':
                    x*=1.07
                if name=='Vines':
                    y[y>3]+=.19
                a.update(min=v.min(0).tolist(),max=v.max(0).tolist())
                continue
            if (name=='Bags' and mat in ['Red piping','Iron','Chrome']) or name=='Bagskin':
                front=abs(x)<4
                x[front]+=np.sign(x[front])*1.17
            if name=='Shade':
                mask=(z<-10)&(abs(x)>1.8)
                x[mask]+=np.sign(x[mask])*1.17
            if name in ['Pennants','Tailored']:
                mid=(z>-17)&(abs(x)<2)
                x[mid]*=1.21
                side=(z<-17)
                y[side]=1.16*(y[side]-4.43)+4.43
                x[side]*=.73
                y[~side]+=np.where(y[~side]>7,0,.14)
            if name in ['Grandstand','Ring'] or name=='Trim' and mat=='Hide':
                x*=.69
                if name=='Ring' or mat=='Hide':y*=.81
            if name=='Trim' and mat=='Upholstery':
                x[z<-16]*=.69
            if name=='Stereo':x+=.18
            a.update(min=v.min(0).tolist(),max=v.max(0).tolist())

def gym():
    global label
    label='Gallery'
    # Set the galleries behind the playable boundary, framing two separate rings.
    for side in [-1,1]:
        x=side*5.39
        block(x,2.3,-19.73,.32,.33,15.86,'373949')
        block(x-side*.162,2.41,-19.73,.042,.035,15.86,'cf9461')
        for i in range(9):
            z=-11.87-i*1.94
            block(x,4.46,z,.18,8.92,.159,'343442')
            block(x-side*.098,4.42,z+.068,.023,8.84,.026,'94624b')
            block(x,2.25,z,.33,.42,.265,'202333')
            if i==8:continue
            if side==1:
                label='Sunroom'
                for k in range(3):
                    y=.31+k*2.15
                    quad([(x,y,z),(x,y,z-1.94),(x,y+2.12,z-1.94),(x,y+2.12,z)],
                         [rgb(c) for c in (['654832','805537','df9251','eeaa57'] if not k else ['ffad57','e08944','ffeac6','ffefd9'])])
                label='Gallery'
                for j in (1,2,3):
                    block(x-.036,3.5,z-j*.485,.045,6.42,.035,'553e3b')
                for k in range(13):
                    block(x-.037,.29+k*.535,z-.97,.065,.034,1.94,'553b38')
            else:
                block(x-.17,3.62,z-.97,.11,7.24,1.95,'292c39')
                block(x+.06,2.49,z-.97,.76,.14,1.95,'191f2d')
                for h in (2.77,3.38):
                    block(x+.41,h,z-.97,.034,.045,1.94,'bd955f')
                for j in range(8):
                    block(x+.41,2.96,z-j*.2425,.025,.84,.03,'151929')
                block(x+.1,4.91,z-.94,.14,.42,.19,'ffd186')
                block(x+.1,5.17,z-.94,.21,.11,.25,'111629')
    # suspended training bag in the gap between the gallery and the ropes
    label='SpeedBag'
    x,z=-2.87,-13.36
    for y,r,h,c in [(.32,.235,.064,'610d21'),(.384,.245,1.91,'c7132a'),(2.294,.246,.064,'761225')]:
        rod((x,y,z),(x,y+h,z),r,c,n=32)
    for y in [.43,.5,2.16,2.22]:rod((x,y,z),(x,y+.02,z),.25,'4e1121',n=24)
    for a in range(3):
        rod((x+.2*cos(a*tau/3),2.28,z+.2*sin(a*tau/3)),(x,2.98,z),.016,'ede3cb',metal=True)
    rod((x,2.94,z),(x,8.3,z),.021,'a49787',metal=True)
    label='Pads'
    for j in range(4):
        x=-3.69+j*.335
        z=-10.75-.16*j
        for y,h,w,c in [(.28,.45,.06,'252836'),(.51,.095,.383,'1c2132'),(1.07,1.03,.312,'c11c2c' if j==3 else '254ea1'),(1.28,.05,.16,'d5c6ab')]:
            block(x,y,z+(.095 if h==.05 else 0),w,h,.192 if h!=.05 else .022,c)
    label='Motes'
    for i in range(160):
        x,y,z=random.uniform(-2,5),random.uniform(.24,5),random.uniform(-13,1)
        a=random.uniform(.003,.011)
        quad([(x-a,y,z),(x,y+a,z),(x+a,y,z),(x,y-a,z)],'ffd7a1')

random.seed(24)
layers={}
gym()
export('gym')

def roofs():
    global label
    label='Ladders'
    for sx in [-1,1]:
        for sz in [-1,1]:
            x,z=sx*4.94,13.45*sz
            for j in range(2):
                rod((x-.37+j*.5,1.03,z-sz*1.66),(x-.37+j*.5,5.87,z-sz*1.66),.03,'372b43',n=5)
            for i in range(14):
                y=1.11+i*.35
                rod((x-.37,y,z-sz*1.66),(x+.13,y,z-sz*1.66),.022,'624b48',n=5)
    label='Aerial'
    for i in range(21):
        x,z=random.uniform(-11,11),random.choice([-1,1])*random.uniform(17,21)
        h=random.uniform(1.4,4.2)
        block(x,h*.5,z,1.13,h,1.39,'422e47')
        for j in range(4):
            block(x,h-.21-j*.34,z-np.sign(z)*.7,.8,.084, .042,random.choice(['ffa352','f08049','764555']))
        rod((x,h,z),(x,h+random.uniform(.26,1.5),z),.019,'5e3742',n=4)

def glade():
    global label
    label='Orchids'
    for k in range(48):
        a=random.random()*tau
        x,z=cos(a)*10.33,sin(a)*10.33
        if abs(x)<2.7 and z<0:continue
        for _ in range(4):
            u=x+random.uniform(-.35,.35)
            v=z+random.uniform(-.32,.32)
            h=random.uniform(.12,.56)
            rod((u,0,v),(u,h,v),.012,'779436',.005,4)
            c=random.choice(['fff3d3','ff8ba2','ffb428','fdedbe'])
            for i in range(5):
                t=i*tau/5
                def pt(r,b,l):return (u+r*cos(b),h+l,v+r*sin(b))
                quad([pt(.005,t,0),pt(.058,t-.62,.034),pt(.09,t,.05),pt(.058,t+.62,.034)],c)
    label='LeafLitter'
    for k in range(190):
        x,z=random.uniform(-10,10),random.uniform(-10,10)
        if min(x*x+(z-q)**2 for q in [-4,6])<11:continue
        a=random.random()*tau
        c=rgb(random.choice(['96b548','d67720','c69535','8d9436','f4ca5d']))
        def pt(r,l,h):return (x+cos(a)*r-l*sin(a),h,z+sin(a)*r+l*cos(a))
        for s in [-1,1]:
            quad([pt(-.098,0,.012),pt(-.018,.046*s,.024),pt(.1,0,.052),pt(0,0,.034)],[c*.39,c*.78,c,c*1.12])

for key,make in [('street',roofs),('forest',glade)]:
    layers={}
    make()
    export(key)
