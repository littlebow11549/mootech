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
    label='Contact29' if flat else 'Bloom29'
    def pt(i,r):
        a=i*tau/14
        return (x+w*r*cos(a),y if flat else y+h*r*sin(a),z+h*r*sin(a) if flat else z)
    rings=[.001,.19,.48,1.] if w>1 else [.001,.28,1.]
    for j,k in zip(rings,rings[1:]):
        for i in range(14):
            quad([pt(i,j),pt(i+1,j),pt(i+1,k),pt(i,k)],[np.r_[rgb(c),opacity*(1-r)**2.6] for r in (j,j,k,k)])
    label=old
def export(key):
    src=root.parent/'meow_palm_SRC024_courts'/(key+'.glb')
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

# Work in archived mesh coordinates. Leave stage origins, bounds and collision nodes intact.
def refit(g,raw,key):
    for m in g['meshes']:
        for p in m['primitives']:
            name=m['name'];mat=g['materials'][p['material']]['name']
            if name.startswith('COLLIDER'):continue
            a=g['accessors'][p['attributes']['POSITION']]
            v=np.frombuffer(raw,'<f4',count=a['count']*3,offset=g['bufferViews'][a['bufferView']].get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,3)
            x,y,z=v.T
            if key=='gym':
                if name in ('Pennants','Tailored'):
                    back=(z<-17)&(abs(x)<5)
                    x[back]-=np.sign(x[back])*2.02
                    y[back]=3.02+.65*(y[back]-3.)
                    side=(z>=-17)&(abs(x)>1.25)&(abs(x)<4)
                    x[side]+=np.sign(x[side])*.47
                    front=(z>-17)&(abs(x)<1.25)
                    x[front]*=.89
                    y[front]=3.29+.949*(y[front]-3.)
                if name in ('Pads',):
                    x-=.44
                    x+=.16*(1-y)
                    z-=.29
                if name in ('Bagskin','Bags','Shade') and mat in ['Hide','Iron','Red piping','Chrome','Shade']:
                    near=(abs(x)<5.1)&(z<-9.9)
                    x[near]+=np.sign(x[near])*.47
                if name=='SpeedBag':x+=.34
                if name=='Stereo':x-=.26
            if key=='street':
                if name in ['NightLeague','Railworks'] and mat!='tiles':
                    tank=(abs(z)>11.93)&(abs(x)>2.9)&(abs(x)<7.1)
                    x[tank]=np.sign(x[tank])*(5.97+(abs(x[tank])-4.94)*.84)
                    y[tank]*=.9
                if name=='Court':
                    # Keep the two half-court emblems, leaving an open asphalt lane up close.
                    ind=g['accessors'][p['indices']]
                    fmt={5123:'<u2',5125:'<u4'}[ind['componentType']]
                    iv=g['bufferViews'][ind['bufferView']]
                    tris=np.frombuffer(raw,fmt,count=ind['count'],offset=iv.get('byteOffset',0)+ind.get('byteOffset',0)).reshape(-1,3)
                    visible=tris[~(abs(z[tris])<2.45).all(axis=1)]
                    tris[:len(visible)]=visible
                    ind.update(count=int(visible.size),min=[int(visible.min())],max=[int(visible.max())])
                if name=='Ladders':x+=np.sign(x)*1.07;y*=.90
                if name=='Fence':y*=.89
                if name=='Hoops':x+=np.sign(x)*.84
                if name in ('Mural','MuralFrame'):x+=np.sign(x)*.52
            if key=='forest':
                if name in ('Circle','Spring'):
                    z[:]=np.where(z<0,(z+4)*.56-6.1,(z-6)*.56+6.3)
                    x*=.56
                if name in ('Gorge','Falls','Vines','Mist','Glare'):
                    x+=1.1
                    y*=.79
            a.update(min=v.min(0).tolist(),max=v.max(0).tolist())

def gym():
    global label
    label='Steelwork29'
    for s in (-1,1):
        # Raked high gallery with truss work, illuminated lower edge and genuine depth.
        for j in range(6):
            z=-12.1-2.28*j
            for h in ([6.91,7.61] if s<0 else []):
                block(0,h,z,10.7,.065,.074,'252837')
                block(0,h-.041,z+.023,10.7,.018,.045,'8d7567')
            for l in range(10 if s<0 else 0):
                rod((-5.3+1.06*l,6.94+.63*(l%2),z),(-4.24+1.06*l,7.57-.63*(l%2),z),.041,'444451',n=4)
            for i in range(3):
                block(s*5.19,2.54,z-i*.76,.16,.24,.18,'3c3542')
                block(s*5.09,2.54,z-i*.76,.05,.13,.095,'eab669')
        for h in ((2.62,3.26) if s<0 else ()):
            block(-5.01,h,-19.75,.045,.061,15.6,'ffb357')
        # Twin ring aprons, satin turnbuckles and tension ties.
        for k in range(3):
            h=1.15+k*.343
            block(3*s,h,-13.515,4.12,.047,.047,['3a66c1','f2e4c6','e82f2e'][k])
            block(3*s,h+.02,-13.486,4.12,.009,.009,'ffce96')
        for x in [1.14,4.88]:
            block(s*x,1.52,-13.48,.092,1.03,.09,'b61922' if s<0 else '284591')
            for y in [1.13,1.48,1.85]:block(s*x,y,-13.427,.094,.03,.02,'fff4ce')
        for y in [.14,.694]:block(s*3,y,-13.602,4.13,.026,.027,'c88b56')
        for k in range(3):
            block(s*(2.6+k*.37),.43,-13.58,.134,.29,.025,'344872')
        # Slim wall lamps in the aisles and a pair of front pendant lights.
        for x in [1.02,3.98]:
            rod((s*x,4.24,-17.8),(s*x,7.66,-17.8),.016,'50493c',n=5)
            rod((s*x,4.16,-17.8),(s*x,4.42,-17.8),.32,'392f31',.074,n=16)
            rod((s*x,4.135,-17.8),(s*x,4.16,-17.8),.31,'fff4e7',n=16)
            halo(s*x,4.11,-17.38,.75,.52,'ffb353',.58)
        for z in [-8,-13.5,-19]:
            halo(s*2.86,4.88,z+.42,1.01,.72,'ffad57',.24)
        # Paired plated seams and elliptical links on the forward heavy bags.
        x=s*4.665;z=-11.19
        for i in range(17):
            y=3.22+i*.148
            for j in range(8):
                def point(a):
                    return (x+.054*cos(a)*(.45 if i%2 else 1),y+.094*sin(a),z+.052*cos(a)*(.95 if i%2 else .15))
                rod(point(j*pi/4),point((j+1)*pi/4),.011,'c1b39d',n=4,metal=True)
        for y in [.51,.57,2.41,2.47]:
            rod((x,y,z),(x,y+.013,z),.42,'8a2a21',n=32)
        halo(x,.091,z,.89,.56,'0b0b24',.95,True)
        for j in range(7):
            y=.19+j*.3
            for side in [s]:
                block(.635*side,y,-16.31-j*.115,.037,.137,.155,'ffd782')
    halo(.77,.092,-10.82,1.38,.73,'080c20',.96,True)
    halo(-3.59,.092,-11.23,1.57,.85,'080c20',.86,True)
    halo(-2.53,.092,-13.36,.59,.49,'0a0c19',.92,True)

def street():
    global label
    # Setback towers sit inside the skyline cylinder. Far layers recede into sunset haze.
    rng=random.Random(9217)
    for sign in (-1,1):
        for level in range(2):
            for i in range(13):
                x=(i-6)*1.91+level*.91
                z=sign*(19.6-2.61*level+rng.uniform(-.57,.57))
                h=rng.uniform(4,6.36)-1.43*level
                w=rng.uniform(1.13,1.84)
                label='CopperCity29'
                if i==7 and not level and sign==-1:
                    h=6.38
                    for k in range(4):
                        width=w*(.85-k*.164)
                        block(x,h+.19+.36*k,z,width,.377,width,'566183')
                    rod((x,h+1.4,z),(x,h+2.43,z),.063,'ffe4a3',.018,n=6)
                    halo(x,h+2.43,z+.06,.248,.248,'ffaa66',1)
                c=rng.choice(['586085','80768e','625873','996561','414771','545976'])
                block(x,(h-1)*.5,z,w,h+1,1.2,c)
                label='RoofTrim29'
                block(x,h,z,w+.076,.074,1.27,'ffcb9e')
                for j in range(rng.randrange(1,4)):
                    block(x+rng.uniform(-.34,.34),h+.08,z,.33,.158,.56,'674968')
                if i%3==0:
                    rod((x,h,z),(x,h+.73,z),.027,'693f47',n=5)
                    for j in range(3):block(x,h+.36+.12*j,z,.36-j*.067,.023,.021,'50344d')
        # Low container crates beyond the play boundary with raised ribs, locks and brass corner castings.
        for side in (-1,1):
            x=side*2.99;z=sign*12.83
            col='336b7a' if side<0 else 'b34b23'
            block(x,.87,z,2.16,1.74,1.64,col)
            for j in range(13):
                block(x+(j-6)*.156,.83,z-sign*.842,.09,1.48,.06,col)
            for j in [-1,1]:
                block(x,j*.81+.86,z-sign*.85,2.18,.09,.07,'594658')
                block(x+j*.985,.85,z-sign*.88,.048,1.57,.06,'f5c989')
                for top in (-1,1):block(x+j*.994,.89+top*.76,z-sign*.911,.135,.103,.11,'c89d68')
            block(x+.57,1.29,z-sign*.94,.345,.196,.02,'fcce85')
            for h in [1.25,1.32]:block(x+.57,h,z-sign*.958,.27,.025,.02,'51364b')
            # Tie wires below the tank and diamond net clipped to 11.3 m fence.
            for k in range(2):
                for j in [-1,1]:
                    rod((side*5.97+j*1.08,.04,sign*(12.46+2*k)),(side*5.97-j*1.08,2.98,sign*(12.46+2*k)),.036,'3b3451',n=5)
        for k in range(55):
            x=(k-27)*.202
            for j in (-1,1):
                z=11.33*sign
                p=(x,.15,z);q=(x+j*1.67,2.59,z)
                quad([p,(x+.012,.15,z),(q[0]+.012,q[1],z),q],'3e2d43')
        for h in [.19,2.56]:block(0,h,sign*11.33,17.3,.049,.063,'5c4041')
        for i in range(6):
            x=(i-2.5)*2.84
            block(x,1.32,11.32*sign,.049,2.66,.064,'4c3c4b')
            block(x,2.6,11.32*sign,.091,.073,.096,'efa76a')
        halo(-2.97,.027,z-sign*1.21,1.27,.65,'131024',.93,True)
    halo(5.04,3.65,-13.78,4.4,4.4,'ffac4b',.69)
    halo(5.04,3.65,-13.78,1.13,1.13,'fffcc2',.97)

def forest():
    global label
    rng=random.Random(531)
    label='Tree29'
    for side in [-1,1]:
        # Buttressed deciduous trunks straddle the waterfall, with tapered spreading roots.
        x=side*5.44;z=-11.66
        for i in range(22):
            def knot(j,k):
                angle=tau*j/22
                r=(1.19+.11*cos(8*angle)+.084*sin(5*angle))*(1.81 if k==0 else 1+.25*exp(-k*.67)-.038*k)
                return [x+side*.39*sin(k*.7)+r*cos(angle),k*1.32-.11,z+r*sin(angle)]
            for k in range(8):
                pts=[knot(i,k),knot(i+1,k),knot(i+1,k+1),knot(i,k+1)]
                quad(pts,[rgb(c)*(.75+.33*cos(i*2.3)) for c in (['395326','718028','604125','3b2719'] if k==0 else ['512b14','7d4922','935c2f','60321c'])])
        for i in range(9):
            a=tau*i/9
            def pos(j):return (x+cos(a+j*.16)*(.92+j*.52),.97*exp(-j*.89)-.035,z+sin(a+j*.16)*(.92+j*.52))
            for j in range(4):
                rod(pos(j),pos(j+1),.49-j*.116,'6e471a' if i%2 else '6a741e',.38-j*.116,n=9)
        halo(x,.041,z,3.64,2.61,'111509',1.,True)
        for j in range(8):
            x1=side*(3.43+.49*j)
            z1=-8.31+1.08*j
            halo(x1,.025,z1,1.04,.69,'172307',.86,True)
            label='Canopy29'
            # A pointed leaf with a bright centre vein, naturally arched over the ground.
            for n in range(27):
                a=tau*rng.random();l=.26+rng.random()*.57
                A=V([x1+rng.uniform(-.28,.28),.02,z1+rng.uniform(-.38,.38)])
                end=A+V([cos(a)*l,l*rng.uniform(.32,1.08),sin(a)*l])
                mid=(A+end)/2+V([0,l*.27,0])
                w=V([-.12*l*sin(a),-.068*l,.12*l*cos(a)])
                for s in [-1,1]:
                    t=mid+w*s
                    quad([A,mid,end,t],[rgb(c) for c in ['132819','b6cc33','acc636','417715' if s>0 else '678b22']])
            if j%2:continue
            for off in [-.27,.19]:
                x2=x1+off; z2=z1+.64
                h=(.61 if off<0 else .39)*rng.uniform(.75,1.29)
                rod((x2,.01,z2),(x2,h,z2),.147*h,'ffe6c2',.088*h,n=9)
                orb(x2,h,z2,.51*h,.32*h,.51*h,'fe3410',12,5)
                for k in range(6):
                    a=tau*k/6
                    orb(x2+cos(a)*.365*h,h*1.215,z2+sin(a)*.365*h,.048*h,.037*h,.047*h,'fff5ae',6,3)
        label='Tree29'
    # A family of mossy stepping stones and grass tufts around the playable clearing.
    label='Banks29'
    for i in range(128):
        x,z=rng.uniform(-8.5,8.5),rng.uniform(-9,8)
        if abs(x)<2.81 and -8.5<z<7.5:continue
        a=rng.uniform(.067,.38)
        orb(x,.012,z,a,a*.34,a*.81,rng.choice(['6b6f34','614d29','866735','a29f5e']),7,3)
        halo(x,.016,z,a*1.9,a*1.41,'191404',.71,True)
    label='Falls29'
    for k in range(110):
        x=rng.uniform(.02,2.11)
        y=rng.uniform(.42,6.51);z=-11.29-rng.random()*.43
        size=.022+rng.random()*.038
        quad([(x,y,z),(x+size,y,z),(x+size,y+.45,z),(x,y+.51,z)], [np.r_[rgb('c2faff'),f] for f in [0.,0.,.39,.33]])
    for i in range(12):
        x=-.77+.34*i
        halo(x,.26,-10.91,.77,.67,'eafffa',.73)
if __name__=='__main__':
    for key,fn in [('gym',gym),('street',street),('forest',forest)]:
        random.seed(290)
        layers={}
        fn()
        export(key)
