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
    label='Shade' if flat else 'Radiance'
    def pt(i,r):
        a=i*tau/14
        return (x+w*r*cos(a),y if flat else y+h*r*sin(a),z+h*r*sin(a) if flat else z)
    for j,k in zip([.001,.19,.48],[.19,.48,1.]):
        for i in range(14):
            quad([pt(i,j),pt(i+1,j),pt(i+1,k),pt(i,k)],[np.r_[rgb(c),opacity*(1-r)**2.6] for r in (j,j,k,k)])
    label=old
def crest(x,y,z,size):
    for a,b,w,h in [(0,-.17,.35,.26),(-.42,.11,.115,.155),(-.16,.32,.13,.171),(.16,.32,.13,.171),(.42,.11,.115,.155)]:
        orb(x+a*size,y+b*size,z,w*size,h*size,.09*size,'ffbe43')
def gym():
    global label
    label='ReturnMat'
    for i in range(-6,6):
        for j in range(1,4):
            p=[(2*i+x,.001,2*j+z) for x,z in [(0,0),(2,0),(2,2),(0,2)]]
            quad(p,'c6c8e0',[((x+12)/24,1-(z-2)/22) for x,y,z in p])
    label='Champions'
    block(0,2.69,7.48,10.12,5.38,.37,'101830')
    for y in [.22,.34,1.12,4.89,5.14]:
        block(0,y,7.21,10,.048,.17,'ffb64b')
    for i in [-1,1]:
        for j in range(7):
            x=i*(5.48+j*.82)
            block(x,1.46,7.3,.802,2.9,.84,'142033')
            block(x,1.45,6.865,.736,2.73,.066,'973348' if j%3==0 else '314c76')
            for y in [.37,.48,.59,2.43,2.54]:block(x,y,6.817,.49,.053,.042,'0c172c')
            block(x+.18,1.33,6.796,.1,.32,.096,'b1b8cd')
        for x in (1.62,3.29,4.92):
            block(i*x,3,7.022,.105,3.78,.53,'735037')
            block(i*x,3,6.75,.049,3.78,.04,'ffcd66')
        for j in range(2):
            for k in range(2):
                x=i*(2.46+1.64*j);y=1.24+1.86*k;z=7
                block(x,y-.065,z,1.58,.121,.63,'af6341')
                block(x,y+1.66,z,1.26,.05,.3,'fff3a8')
                halo(x,y+1.55,z-.19,1.08,1.32,'ffb457',.47)
                gold='ffbd4a' if k!=j else 'cdf2ff'
                block(x,y+.11,z,.73,.22,.48,'54252a')
                block(x,y+.11,z-.25,.49,.107,.023,gold)
                for h,H,r,R in [(.22,.31,.34,.24),(.31,.54,.18,.077),(.54,.64,.09,.23),(.64,.89,.23,.393),(.89,1.24,.393,.43),(1.24,1.3,.45,.45)]:
                    rod((x,y+h,z),(x,y+H,z),r,gold,R,20,True)
                for s in [-1,1]:
                    pts=[(x+s*u,y+v,z) for u,v in [(.35,1.13),(.58,1.18),(.61,1.02),(.5,.84),(.22,.65)]]
                    for a,b in zip(pts,pts[1:]):rod(a,b,.045,gold)
    block(0,2.97,7.17,3.1,3.66,.11,'801f32')
    for r,col in [(1.42,'f9a433'),(1.28,'ffdb8e'),(1.22,'151d3b'),(1.05,'ac723a'),(1.01,'182648')]:
        for j in range(48):
            def pt(k,t):return (cos(k*tau/48)*t,3+sin(k*tau/48)*t,6.8+r*.17)
            quad([pt(j,.01),pt(j+1,.01),pt(j+1,r),pt(j,r)],rgb(col)*(.76+.24*sin(j*.38)))
    crest(0,3,6.78,1.58)
    label='Ringside'
    for i in range(72):
        a=i*tau/72
        def pt(t,r):return (sin(t)*r,.009,-7.68+r*cos(t))
        r=2.42 if i%6==0 else 2.32
        quad([pt(a-.014,2.22),pt(a+.014,2.22),pt(a+.014,r),pt(a-.014,r)],'ffd183')
    for i in (-1,1):
        for j in range(3):
            x=i*(2.86+.82*j)
            block(x,.34,5.81,.12,.68,.55,'172337')
        for j in range(3):block(i*3.68,.68,5.55+j*.24,2.63,.103,.208,'c46c39')
        halo(i*3.68,.008,5.86,2.28,1.05,'020819',.87,True)
        halo(i*3,.012,-11.2,.99,.61,'030820',.76,True)
    halo(0,.012,-11,1.86,.84,'050719',.8,True)
def export(key):
    src=root.parent/('meow_palm_SRC010_fit/Gym.glb' if key=='gym' else 'meow_palm_SRC011_arenas/'+key+'.glb')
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
        attrs=dict(POSITION=put('VEC3',p),COLOR_0=put('VEC4' if alpha else 'VEC3',np.clip(c,0,1)))
        if t:
            attrs['TEXCOORD_0']=put('VEC2',t)
            base=next(m for m in data['materials'] if m['name']=='Indigo mat')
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
def street():
    global label
    label='NightLeague'
    for s in (-1,1):
        x,z=s*2.12,s*10.86
        halo(x,.019,z,1,.56,'080a22',.85,True)
        halo(-2*s,.017,z,1.93,.68,'080a22',.95,True)
        halo(4.27*s,5.7,-11.2,2.14,1.78,'ffb354',.58)
        for u in (-1,1):
            rod((10.35*s,0,u*10.46),(10.35*s,6.47,u*10.46),.068,'35283c')
        for j in range(3):
            x=9.66*s
            z=-1.72+j*1.62
            halo(x,.012,z,1.05,2,'191022',.72,True)
            if j==1:continue
            orb(x,.816,z,.21,.21,.21,'f7731c',16,10)
            for a in (0,pi/2,pi/4):
                def seam(i):
                    t=i*tau/20
                    return (x+.212*sin(t)*cos(a),.816+.212*cos(t),z+.212*sin(t)*sin(a))
                for i in range(20):rod(seam(i),seam(i+1),.009,'2b1325',n=4)
        for u in (-1,1):
            x=s*6.5;z=u*13.45
            for j in range(16):
                a=tau*j/16
                rod((x+1.59*sin(a),4,z+1.59*cos(a)),(x+1.59*sin(a),6.61,z+1.59*cos(a)),.019,'934838',n=4)
            rod((x,7.6,z),(x,8,z),.034,'442235')
            orb(x,8,z,.085,.09,.085,'ff3d22',6,4)
    for side in [-1,1]:
        for k in range(4):
            x=side*(2.83+k*2.825)
            block(x,1.24,-11.23,.167,1.62,.16,'aa4439')
            block(x,2.05,-11.2,.18,.052,.18,'ffb150')
        for i in range(4):
            x=side*(1.27+i*.75)
            y=5.13+(x/4.27)**2*.42
            rod((x,y,-11.42),(x+side*.75,5.13+((x+side*.75)/4.27)**2*.42,-11.42),.018,'301c33',n=4)
            quad([(x,y,-11.42),(x+side*.6,y+.038,-11.42),(x+side*.34,y-.47,-11.38),(x+side*.3,y-.47,-11.38)],['f5562c','26387a','ffc456'][i%3])
    rod((-1.27,5.167,-11.42),(1.27,5.167,-11.42),.018,'301c33',n=4)
    for k in range(3):
        def sag(i):
            t=i/32;u=10.35*(2*t-1);y=6.39-2.18*sin(pi*t)
            return V([u,y,10.46] if k==0 else [10.35*(1 if k==1 else -1),y,u])
        for j in range(32):
            rod(sag(j),sag(j+1),.022,'281c34',n=4)
            if j%2==0:continue
            x,y,z=sag(j)
            rod((x,y,z),(x,y-.16,z),.04,'302335',n=6)
            orb(x,y-.21,z,.073,.09,.073,'fff399',7,4)
            if k==0:halo(x,y-.21,z-.08,.72,.72,'ffad36',.72)
    # Open neon gantry at the back of the rooftop court.
    for s in (-1,1):
        rod((s*1.28,0,13),(s*1.28,5.15,13),.083,'392739')
        for y in (1.36,3.63):block(s*.78,y,12.98,1.63,.098,.1,'271e36')
    for r,col,thick in [(1.38,'311732',.14),(1.4,'ff6039',.062),(1.26,'ffda75',.028)]:
        for i in range(48):
            def at(j):return (r*cos(j*tau/48),2.54+r*sin(j*tau/48),12.59+r*.04+thick)
            rod(at(i),at(i+1),thick,col,n=6)
    orb(0,2.54,12.82,1.4,1.4,.17,'331e46',28,14)
    crest(0,2.48,12.41,1.75)
    halo(0,2.58,12.22,2.32,2.32,'ff6d34',.34)
def forest():
    global label
    label='Undergrowth'
    rng=random.Random(66)
    for j in range(51):
        a=j*tau/51
        x,z=sin(a),cos(a)
        D=10.44/max(abs(x),abs(z))
        x*=D;z*=D
        if z< -10 and abs(x)<3.05:continue
        for t in range(9):
            b=t*2.4+a
            v=V([cos(b),0,sin(b)])
            u=V([-sin(b),0,cos(b)])*rng.uniform(.08,.19)
            stem=V([x,0,z])
            mid=stem+v*.32+[0,rng.uniform(.26,.62),0]
            end=mid+v*.34+[0,rng.uniform(-.12,.35),0]
            c=rgb(rng.choice(['75942e','42ad60','17816a','b0cd46']))
            for s in (-1,1):
                quad([stem,mid+u*s,end,mid+[0,.08,0]],[c*.13,c*.56,c*1.3,c])
        if j%3==1:continue
        halo(x,.024,z,1.08,.67,'041b28',.79,True)
        for k in range(3):
            w=rng.uniform(.085,.23)
            h=w*2.12
            X=x+.34*k-.34;Z=z+rng.uniform(-.27,.27)
            rod((X,.012,Z),(X,h,Z),w*.43,'ffdc95',w*.31,6)
            orb(X,h,Z,w,w*.68,w,'ff6823' if j%2 else 'ec3931',8,4)
            for l in range(3):
                t=l*2.09
                orb(X+.64*w*cos(t),h+.49*w,Z+.64*w*sin(t),.16*w,.11*w,.16*w,'fff1b3',5,3)
    # Bracket fungi along the bark on the far trunk.
    for j in range(9):
        a=j*2.4
        x=.52+.53*cos(a)
        z=12.61+.095*sin(a)
        y=.67+j*.307
        orb(x,y,z,.51,.126,.55,'c0531c',12,5)
        orb(x,y-.06,z,.48,.101,.54,'ffbe55',12,4)
        halo(x,y-.07,z-.49,.83,.43,'ffac34',.54)
    label='Spring'
    for j in range(33):
        x=rng.uniform(-3.32,3.32)
        z=rng.uniform(-12.14,-11.19)
        halo(x,rng.uniform(.09,.6),z,rng.uniform(.63,1.62),rng.uniform(.58,1.6),'cdfaff',.51)
    for z in (-4,6):
        for j in range(48):
            a=j*tau/48
            for inner,outer,col in [(2.91,2.96,'e7b761'),(2.65 if j%4==0 else 2.79,2.87,'e1af68')]:
                def at(t,r):return (r*cos(t),.019,z+r*sin(t))
                d=.058 if outer>2.9 else .015
                quad([at(a-d,inner),at(a+d,inner),at(a+d,outer),at(a-d,outer)],col)
for key,fn in [('gym',gym),('street',street),('forest',forest)]:
    layers={}
    random.seed(144)
    fn()
    if key=="gym":
        for name in ("Champions","Radiance"):
            p=layers[name][0]
            p[:]=[(x*.66,y*.76,z) for x,y,z in p]
    export(key)
