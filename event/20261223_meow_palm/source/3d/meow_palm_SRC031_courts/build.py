"""SRC031. Generate the scenery from the archived stages, in metres.
The walking areas, cameras and collider nodes remain those of the art trial.
"""
import importlib.util
from pathlib import Path
import random
from math import cos,sin,pi,tau
from numpy import array as v
root=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('base',root.parent/'meow_palm_SRC029_light/build.py')
b=importlib.util.module_from_spec(spec)
spec.loader.exec_module(b)
b.root=root
box,bar,quad,ball,glow=b.block,b.rod,b.quad,b.orb,b.halo
steel='364355'
bronze='c08248'
gold='ecbb6d'
def print_pad(x,y,z,r):
    for a in range(5):
        u=a-1.5
        if a<4:
            ball(x+u*r*.39,y+r*(.42-.126*u*u),z,.166*r,.208*r,.024,gold,9,4)
        else:
            for d in [-1,1]:
                ball(x+d*r*.181,y-.314*r,z,.303*r,.294*r,.024,gold,10,5)
            ball(x,y-.198*r,z,.327*r,.289*r,.024,gold,10,5)
def gym():
    # Brick rear gallery, timber soffit and backlit clerestory.
    b.label='Kiln'
    box(0,4.72,7.91,24,9.44,.094,'985340')
    for sign in [-1,1]:
        box(sign*11.83,4.72,5.49,.086,9.44,5.05,'764537')
    b.label='Vault31'
    for h in [.14,2.81,4.87,8.04]:
        box(0,h,7.72,24,.12,.19,steel)
        box(0,h+.063,7.60,24,.019,.024,bronze)
    for i in range(9):
        x=(i-4)*2.82
        box(x,4.52,7.71,.171,9,.23,steel)
        box(x,4.52,7.575,.054,9,.042,'626e86')
        for y in [2.78,4.97,7.95]:
            box(x,y,7.52,.32,.31,.054,'303340')
            for s in [-1,1]:
                bar((x+s*.101,y,7.45),(x+s*.101,y,7.5),.024,bronze,n=6)
        if i==8:continue
        x+=1.41
        b.label='Skylight31'
        box(x,6.47,7.79,2.65,2.84,.047,'ffc47b')
        b.label='Vault31'
        for j in [-1,0,1]:
            box(x+j*.665,6.47,7.69,.044,2.86,.047,'352d31')
            box(x,6.47+j*.715,7.69,2.69,.043,.047,'352d31')
        for s in [-1,1]:
            bar((x+s*1.31,5.08,7.57),(x-s*1.31,7.83,7.57),.045,'313847',n=5)
    # Overhead light troughs, service balcony and rails.
    for s in [-1,1]:
        box(s*7.58,3.16,7.22,8.68,.18,1.14,'272735')
        box(s*7.58,3.07,6.65,8.68,.08,.09,bronze)
        box(s*7.58,3.025,6.73,8.48,.031,.058,'ffe5a1')
        for y in [3.36,3.68,4.01]:
            box(s*7.58,y,6.72,8.65,.045,.055,steel)
        for j in range(15):
            x=s*(3.32+j*.60)
            box(x,3.62,6.72,.032,.82,.041,steel)
            if j%3==0:
                bar((x,2.48,7.73),(x,3.13,6.68),.054,steel,n=5)
        for x in [4.61,7.58,10.42]:
            x*=s
            box(x,2.63,7.51,1.01,.117,.24,'2a2537')
            box(x,2.57,7.49,.91,.055,.127,'fff1bd')
            glow(x,2.56,7.29,1.35,.54,'ffa13f',.79)
            glow(x,.036,6.21,2.28,1.4,'090b20',.91,True)
        # Curved, suspended team pennants and embroidered paws.
        for j,x in enumerate([2.87,8.48]):
            x*=s
            z=6.38
            bar((x-.73,6.51,z),(x+.73,6.51,z),.031,bronze,metal=True)
            for d in [-1,1]:
                bar((x+d*.51,6.51,z),(x+d*.51,9.4,z),.012,steel,n=5)
            b.label='Felt31'
            for k in range(16):
                l=k/8-1
                points=lambda u,h:(x+u*.605,6.45-h*(2.16-.46*abs(u)),z+.034*cos(u*7.5))
                for a,c,col in [(0,.945,'ad1a29' if j==0 else '183767'),(.945,.966,gold),(.966,1,'7e2027')]:
                    quad([points(l,a),points(l+.125,a),points(l+.125,c),points(l,c)],col)
            b.label='Vault31'
            print_pad(x,5.56,z-.078,.54)
        # Side wall impact pads and resistance equipment.
        for j in range(7):
            box(s*(7.93+.47*j),.82,7.61,.449,1.55,.34,'1d3855' if j%4 else '902431')
        for j in range(3):
            box(s*9.52,.22+j*.266,6.44,2.83,.065,.32,'30334a')
            for k in range(7):
                x=s*(8.35+k*.38)
                bar((x,.34+j*.266,6.36),(x,.34+j*.266,6.58),.106,'323147',n=10,metal=True)
                bar((x,.34+j*.266,6.33),(x,.34+j*.266,6.36),.059,bronze,n=10)
        for x in [8.19,10.86]: box(x*s,.44,6.54,.08,.87,.12,steel)
    # Contact shadows, wall kicks and cables leading over the rear door.
    for x,z in [(0,6.78),(-10.2,-2.54),(10.2,-2.54),(-10.2,-6.01),(10.2,-6.01)]:
        glow(x,.025,z,3.82 if not x else 1.46,1.1,'030413',.88,True)
    for z in [3.41,.08,-3.21,-6.53]:
        box(-11.26,3.36,z,1.45,.122,.14,steel)
        bar((-11.77,2.08,z),(-10.61,3.38,z),.062,steel,n=4)
        box(-11.91,1.53,z,.11,3.07,.14,'242c40')
        for h in [1.84,1.94]:
            box(-11.84,h,z,.08,.044,.15,bronze)
    for j in range(3):
        box(-11.85,2.94+.085*j,-2.3,.067,.044,13.5,bronze if j==1 else steel)
    # Thin line lights make the ring apron read separately from the gallery.
    for s in [-1,1]:
        box(s*3.04,.648,-13.56,4.2,.022,.038,'fff1bf')
        glow(s*2.68,.66,-13.45,2.3,.24,'ff8e31',.28)
    for z in [-7.0,-2.4,2.2,6.2]:
        for s in [-1,1]:
            x=s*3.02
            bar((x,5.81,z),(x,9.9,z),.024,'141826',n=5)
            bar((x,5.46,z),(x,5.89,z),.47,'26283a',.09,20,True)
            bar((x,5.42,z),(x,5.47,z),.449,'ffdfa0',.461,20)
            ball(x,5.42,z,.432,.051,.432,'fff2d4',12,4)
            glow(x,5.42,z-.11,1.62,1.04,'ffc16a',.42)

def street():
    # Side streets with staggered brick lofts, iron fire escapes, parapets and roof tanks.
    rng=random.Random(31)
    for sign in [-1,1]:
        for i in range(5):
            z=-12+i*6.22
            x=sign*rng.uniform(15.4,16.8)
            h=rng.uniform(3.2,6.37)
            b.label='Foundry31'
            box(x+sign*1.37,(h-3)*.5,z,2.74,h+3,5.78,rng.choice(['9c5540','805354','5e4650','995948']))
            b.label='Roofs31'
            for dy,w in [(0,.27),(-.19,.156),(.19,.11)]:
                box(x,h+dy,z,w,.111,5.94,'594653')
            for side in [-1,1]:
                z0=z+side*2.72
                bar((x-sign*.12,-1,z0),(x-sign*.12,h,z0),.052,steel,n=6)
                for y in [.2,2.2,4.2]:
                    if y<h:box(x-sign*.122,y,z0,.16,.036,.14,bronze)
            if i in (1,3):
                for y in [.28,1.98,3.68]:
                    if y>h:continue
                    box(x-sign*.47,y,z,.91,.095,2.67,'332c3a')
                    for u in range(14):
                        box(x-sign*.93,y+.34,z-1.3+u*.2,.031,.67,.031,steel)
                    box(x-sign*.93,y+.69,z,.043,.038,2.71,steel)
                    if y<1:continue
                    for s in [.26,.82]:
                        bar((x-sign*s,y,z+1.13),(x-sign*s,y-1.65,z-.9),.049,steel,n=4)
                    for k in range(9):
                        box(x-sign*.54,y-.18*k,z+1.13-.223*k,.6,.037,.217,steel)
            if i in (0,2,3):
                for s in [-1,1]:
                    box(x,h+.33,z+s*.45,.09,.71,.09,steel)
                bar((x,h+.6,z),(x,h+2.1,z),.735,'885343',n=20)
                for k in range(4):
                    bar((x,h+.73+.41*k,z),(x,h+.783+.41*k,z),.753,'544257',n=20,metal=True)
                bar((x,h+2.11,z),(x,h+2.6,z),.835,'513749',.045,20)
        # Rooftop air units, vent slots, fence base and a low brick coping.
        for z in [-8.13,8.13]:
            x=sign*12.31
            box(x,.55,z,1.05,1.21,2.69,'584f61')
            for j in range(14):
                box(x-sign*.55,.12+j*.065,z,.095,.031,2.42,'302f45')
        for side in [-1,1]:
            box(sign*11.61,.115,side*6.48,.31,.24,9.93,'533242')
            box(sign*11.61,.246,side*6.48,.34,.04,9.93,'b96f48')
    # Two hanging pairs of cable runs with a soft catenary curve.
    for x in [-13.31,13.48]:
        for y in (3.81,4.08):
            def p(k):return (x,y+.74*(k/13-1)**2,-13+k)
            for k in range(26):bar(p(k),p(k+1),.013,'2a2338',n=4)
    for x,z in [(-3.6,-10.82),(3.6,10.82),(-10.51,0),(10.51,0)]:
        glow(x,.022,z,1.69,.64,'110926',.85,True)

def forest():
    rng=random.Random(943)
    # Stream apron inside the existing waterfall basin, hemmed by wet stones.
    b.label='Water31'
    for i in range(26):
        def bank(j,t):
            x=-2.46+j*.26
            z=-9.98-.22*cos(x*1.51)-.15*(x-.76)**2
            return (x,.039,-12.9+(z+12.9)*t)
        quad([bank(i,0),bank(i+1,0),bank(i+1,1),bank(i,1)],'53abad')
    b.label='Rim31'
    for j in range(60):
        x=rng.uniform(-2.49,4.)
        z=bank((x+2.46)/.26,1)[2]+rng.uniform(-.17,.18)
        w=rng.uniform(.064,.32)
        ball(x,.05,z,w,w*.58,w*.76,rng.choice(['58705b','36534c','87934e','485740']),7,3)
    # Fallen oak in the far clearing. End-grain rings face the trail.
    for s in [-1,1]:
        a=v([s*2.28,.46,10.34])
        c=v([s*6.75,.94,11.15])
        b.label='Bark31'
        bar(a,c,.467,'673418',.39,14)
        for j in range(18):
            angle=tau*j/18
            d=v([0,sin(angle),cos(angle)])
            bar(a+d*.451,c+d*.38,.036,'564026' if j>8 else '788332',.062,5)
        b.label='Rim31'
        for k in range(7):
            d=a-v([s*.01*(k+1),0,0])
            bar(d,d-v([s*.005,0,0]),.379-k*.054,'d99146' if k%2 else 'a75929',.001,14)
        glow(a[0]+s*1.5,.028,10.25,2.78,.91,'090e13',.97,True)
    # Swaying flowers rooted outside the playing surface. Pointed petal pairs.
    b.label='Bell31'
    for cluster in range(47):
        a=rng.uniform(0,tau)
        r=rng.uniform(8.03,10.11)
        x,z=cos(a)*r,sin(a)*r
        col=rng.choice(['fff2af','ffc23f','f36646','e6cefc'])
        for j in range(7):
            u,w=x+rng.uniform(-.45,.45),z+rng.uniform(-.41,.41)
            h=rng.uniform(.17,.52)
            base=v([u,h,w])
            bar((u-.047,0,w),base,.009,'79943a',.005,3)
            for k in range(5):
                t=k*tau/5
                d=v([cos(t),.42+.28*sin(t+j),sin(t)])*.082
                e=v([sin(t),.06,-cos(t)])*.032
                quad([base,base+.65*d-e,base+d,base+.65*d+e],col)
            quad([base+[.029,.018,0],base+[0,.018,.029],base+[-.029,.018,0],base+[0,.018,-.029]],'ff9322')
if __name__=='__main__':
    for key in ['gym','street','forest']:
        random.seed(290)
        b.layers={}
        getattr(b,key)()
        globals()[key]()
        b.export(key)
