import numpy as np, skel as K
from numpy.linalg import norm
pi=np.pi
def V(x,f,z):return np.array([x,-f,z],float)
def rx(a):c,s=np.cos(a),np.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a):c,s=np.cos(a),np.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a):c,s=np.cos(a),np.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]])
def ypr(y,p,r):return rz(y)@rx(p)@ry(r)
def axis(a,t):
    a=a/norm(a);C=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]);return np.eye(3)+np.sin(t)*C+(1-np.cos(t))*C@C
def fr(d,n):
    d=d/norm(d);n=n-d*(n@d);n=n/norm(n);return np.column_stack([d,n,np.cross(d,n)])
def rotvec(R):
    a=np.arccos(np.clip((np.trace(R)-1)/2,-1,1))
    if a<1e-6:return np.zeros(3)
    return a/(2*np.sin(a))*np.array([R[2,1]-R[1,2],R[0,2]-R[2,0],R[1,0]-R[0,1]])
def power(R,k):
    v=rotvec(R);a=norm(v);return np.eye(3) if a<1e-6 else axis(v,a*k)
J=K.J
def limb(root,a,b,c,target,pole,flex):
    """two bone: returns D for upper, lower. flex: rest hinge normal"""
    u=norm(J[b]-J[a]);w=norm(J[c]-J[b]);ray=target-root;d=np.clip(norm(ray),abs(u-w)+.02,(u+w)*.997);r=ray/norm(ray)
    e=(u*u-w*w+d*d)/(2*d);s=pole-r*(r@pole);s/=norm(s);el=root+r*e+s*np.sqrt(max(0,u*u-e*e));wr=root+r*d
    n=np.cross(el-root,wr-el);
    if norm(n)<1e-5:n=np.cross(s,r)
    A=fr(el-root,n)@fr(J[b]-J[a],flex).T;B=fr(wr-el,n)@fr(J[c]-J[b],flex).T
    return A,B,el,wr
def solve(p):
    D={};X={}
    hip=J['Hips']+V(*p['hip']);H=ypr(*p['hipR']);D['Hips']=H;X['Hips']=hip
    loc=p.get('local');tf=(lambda q:hip+H@(q-J['Hips'])) if loc else (lambda q:q)
    dr=(lambda v:H@v) if loc else (lambda v:v)
    ty,tp,tr=p['tor']
    acc=H
    for k,w in(('Spine',.25),('Spine1',.35),('Spine2',.4)):
        pr=K.PAR[k];X[k]=X[pr]+D[pr]@(J[k]-J[pr]);acc=acc@ypr(ty*w,tp*w,tr*w);D[k]=acc
    HD=(H if loc else np.eye(3))@ypr(*p['head'])
    X['Neck']=X['Spine2']+D['Spine2']@(J['Neck']-J['Spine2']);D['Neck']=power(HD@D['Spine2'].T,.45)@D['Spine2']
    X['Head']=X['Neck']+D['Neck']@(J['Head']-J['Neck']);D['Head']=HD
    X['HeadTop_End']=X['Head']+HD@(J['HeadTop_End']-J['Head']);D['HeadTop_End']=HD
    for S,s,h,e,o,g,ft in(('Left',1,'lh','le','lo','lg','lf'),('Right',-1,'rh','re','ro','rg','rf')):
        C=D['Spine2'];k=S+'Shoulder';X[k]=X['Spine2']+C@(J[k]-J['Spine2'])
        t=tf(V(*p[h]));up=X[k]+C@(J[S+'Arm']-J[k]);v=C.T@(t-up);v/=norm(v)
        lift=np.clip(v[2],-1,1);fwd=np.clip(-v[1],-1,1)
        sh=C@rz(-s*.32*max(fwd,-.4))@ry(-s*(.42*max(lift,0)+.16*min(lift,0)))
        D[k]=sh;X[S+'Arm']=X[k]+sh@(J[S+'Arm']-J[k])
        A,B,el,wr=limb(X[S+'Arm'],S+'Arm',S+'ForeArm',S+'Hand',t,dr(V(*p[e])),np.array([0,0,-1.*s]))
        X[S+'ForeArm']=el;X[S+'Hand']=wr
        fd,bk=[dr(V(*q)) for q in p[o]];rest=fr(np.array([s,0,0.]),np.array([0,0,1.]))
        HR=fr(fd,bk)@rest.T
        # share the wrist twist along both arm segments
        rel=HR@B.T;ax=(wr-el)/norm(wr-el);q=rotvec(rel);tw=q@ax
        B2=axis(ax,tw*.6)@B;ax2=(el-X[S+'Arm'])/norm(el-X[S+'Arm'])
        D[S+'Arm']=axis(ax2,np.clip(tw,-1.4,1.4)*.15)@A;D[S+'ForeArm']=B2;D[S+'Hand']=HR
        G=p[g];curl=fr(fd,bk);side=-curl[:,2]*s*s
        for f in('Index','Middle','Ring','Pinky'):
            c=HR;pr=S+'Hand'
            for j,a in enumerate((1.25,1.5,.95,0)):
                n=f'{S}Hand{f}{j+1}';X[n]=X[pr]+c@(J[n]-J[pr])
                # curl towards the palm: rotate finger dir to -back
                axw=np.cross(c@np.array([s,0,0.]),-(c@np.array([0,0,1.])));c=axis(axw,a*G)@c;D[n]=c;pr=n
        c=HR;pr=S+'Hand'
        for j,a in enumerate((.35,.55,.6,0)):
            n=f'{S}HandThumb{j+1}';X[n]=X[pr]+c@(J[n]-J[pr])
            t0=c@(J[S+'HandThumb3']-J[S+'HandThumb1']);goal=HR@np.array([s*.6,.75,-.55]);axw=np.cross(t0,goal);c=axis(axw,a*G)@c;D[n]=c;pr=n
        # legs: ball of the foot is the anchor
        x,f,z,yaw,pit=p[ft];an,ba=J[S+'Foot'],J[S+'ToeBase'];F=rz(yaw)@rx(pit);ball=V(x,f,z+ba[2]);an_t=ball+F@(an-ba)
        if loc:an_t=tf(an_t);F=H@F
        k=S+'UpLeg';X[k]=hip+H@(J[k]-J['Hips'])
        kp=dr(V(*p.get('lk' if s>0 else 'rk',(s*.22+np.sin(yaw)*.8,1,0))))
        A,B,el,wr=limb(X[k],k,S+'Leg',S+'Foot',an_t,kp,np.array([1.,0,0]))
        D[k]=A;D[S+'Leg']=B;X[S+'Leg']=el;X[S+'Foot']=wr;D[S+'Foot']=F
        X[S+'ToeBase']=wr+F@(ba-an);flat=np.clip(1-z/.06,0,1) if pit>0 and not loc else 0
        T=F@rx(-pit*flat);D[S+'ToeBase']=T;D[S+'Toe_End']=T;X[S+'Toe_End']=X[S+'ToeBase']+T@(J[S+'Toe_End']-ba)
    return D,X
E={'s':lambda x:x*x*(3-2*x),'o':lambda x:1-(1-x)**3,'i':lambda x:x**2.4,'l':lambda x:x}
def key(t,pts):
    if t<=pts[0][0]:return np.array(pts[0][1],float)
    for a,b in zip(pts,pts[1:]):
        if t<=b[0]:
            u=E[b[2] if len(b)>2 else 's']((t-a[0])/(b[0]-a[0]));return np.array(a[1],float)*(1-u)+np.array(b[1],float)*u
    return np.array(pts[-1][1],float)
LFIST=((.1,.75,-.45),(.75,.15,.5));RFIST=((-.1,.75,-.45),(-.75,.15,.5))
def base():
    return dict(hip=(0,-.01,-.075),hipR=(-.16,.03,0),tor=(-.10,.13,0),head=(.0,.04,0),
      lh=(.40,.30,1.07),rh=(-.43,.14,1.02),le=(.9,-.55,-.25),re=(-.9,-.55,-.25),lo=LFIST,ro=RFIST,lg=.92,rg=.92,
      lf=(.28,.25,0,.24,0),rf=(-.295,-.05,0,-.48,0))
def lerp(a,b,u):
    o={}
    for k in a:
        if k in('lo','ro'):o[k]=tuple(tuple(np.array(x)*(1-u)+np.array(y)*u) for x,y in zip(a[k],b[k]))
        elif isinstance(a[k],(int,float)):o[k]=a[k]*(1-u)+b[k]*u
        elif isinstance(a[k],bool):o[k]=a[k]
        else:o[k]=tuple(np.array(a[k],float)*(1-u)+np.array(b[k],float)*u)
    return o
def track(t,ks):
    if t<=ks[0][0]:return ks[0][1]
    for a,b in zip(ks,ks[1:]):
        if t<=b[0]:return lerp(a[1],b[1],E[b[2] if len(b)>2 else 's']((t-a[0])/(b[0]-a[0])))
    return ks[-1][1]
def P(**k):p=base();p.update(k);return p
def idle(t,T=4.):
    a=2*pi*t/T;b=np.sin(2*a);s=np.sin(a);p=base()
    p['hip']=(.022*s,-.01,-.075-.008*b);p['hipR']=(-.16+.03*s,.03,.02*s);p['tor']=(-.10-.03*s,.13-.028*b,-.028*s);p['head']=(.16*np.sin(a-.5)**3,.04+.02*b,0)
    p['lh']=(.40+.012*b,.30+.01*s,1.07+.014*b);p['rh']=(-.43-.012*b,.14-.012*s,1.02+.014*b);return p
RT=.68;ST=.37;VEL=3.41
def stride(u):
    front=.36;trav=VEL*RT*ST
    if u<ST:
        q=u/ST;f=front-trav*q;return f,0.,(-.0 if q<.5 else .95*((q-.5)/.5)**1.8)
    q=(u-ST)/(1-ST);e=q*q*(3-2*q);f=front-trav+trav*(-.12*np.sin(2*pi*q)*(1-q)+e)
    z=.235*np.sin(pi*q**.85)**1.3;pit=key(q,[(0,.95),(.28,1.25),(.72,.1),(.9,-.16),(1,0)]);return f,z,float(pit)
def run(t):
    u=(t/RT)%1;p=base();c=np.cos(2*pi*(u-.06));bob=np.cos(4*pi*(u-.185))
    lf=stride(u);rf=stride((u+.5)%1)
    p['lf']=(.145,lf[0]+.06,lf[1],.05,lf[2]);p['rf']=(-.145,rf[0]+.06,rf[1],-.05,rf[2])
    p['hip']=(.02*np.sin(2*pi*(u+.07)),0,-.115-.032*bob);p['hipR']=(-.16*c,.16,.04*np.sin(2*pi*(u+.07)));p['tor']=(.42*c,.20,-.05*np.sin(2*pi*(u+.07)));p['head']=(0,.06,0)
    for h,o,e,s in(('lh','lo','le',1),('rh','ro','re',-1)):
        g=-s*c;x=s*(.36-.07*max(g,0)+.05*max(-g,0));p[h]=(x,.16+.30*g,1.10+.13*g+.04*abs(g));p[e]=(s*.75,-1,-.35)
        p[o]=((-s*.12*max(g,0),.9,.25*g+.1),(s*.8,-.1*g,.5))
    p['lk']=(.12,1,0);p['rk']=(-.12,1,0);return p
F0=((.0,1,.02),(.25,.0,1));F0R=((0,1,.02),(-.25,0,1))
def punch(s):
    """s=-1 right, +1 left. contact at .085s of .36"""
    A,B=('lh','lo','le'),('rh','ro','re')
    hit,oth=(A,B) if s>0 else (B,A)
    feet=dict(lf=(.25,.30,0,.18,0),rf=(-.29,-.12,0,-.45,.28)) if s<0 else dict(lf=(.27,-.10,0,.45,.28),rf=(-.25,.30,0,-.18,0))
    def mk(hy,ty,hp,hf,wr,g,dz,f):
        q=P(**{hit[0]:hp,hit[1]:F0 if s>0 else F0R,hit[2]:(s*.8,-.4,-.55),oth[0]:hf,oth[1]:LFIST if s<0 else RFIST},hip=(0,f,dz),hipR=(hy,.07,0),tor=(ty,.17,0),head=(0,.05,0),lg=1.,rg=1.,**feet);return q
    w=mk(s*.10,s*.30,(s*.36,-.02,1.18),(-s*.22,.36,1.22),0,1,-.10,-.02)
    c=mk(-s*.42,-s*.55,(s*.05,.74,1.30),(-s*.36,.04,1.12),0,1,-.13,.12)
    o=mk(-s*.46,-s*.62,(s*.01,.76,1.29),(-s*.37,.01,1.12),0,1,-.135,.13)
    e=lerp(o,mk(0,-s*.1,(s*.36,.28,1.12),(-s*.36,.24,1.10),0,1,-.09,.02),.8)
    return lambda t:track(t,[(0,w),(.085,c,'o'),(.17,o),(.36,e)])
def heavy(t):
    """two-fisted ground hammer; contact .12 of .62"""
    fe=dict(lf=(.34,.16,0,.35,0),rf=(-.34,.14,0,-.35,0));dn=((0,.35,-1),(.3,.9,.2));dr=((0,.35,-1),(-.3,.9,.2))
    w=P(hip=(0,-.02,-.05),hipR=(0,-.10,0),tor=(0,-.24,0),head=(0,-.05,0),lh=(.13,.12,2.08),rh=(-.13,.12,2.08),lo=((0,.2,1),(.4,.9,0)),ro=((0,.2,1),(-.4,.9,0)),le=(1,.2,0),re=(-1,.2,0),lg=1.,rg=1.,**fe)
    c=P(hip=(0,-.22,-.665),hipR=(0,.74,0),tor=(0,.80,0),head=(0,.50,0),lh=(.11,.40,.125),rh=(-.11,.40,.125),lo=dn,ro=dr,le=(1,-.2,.3),re=(-1,-.2,.3),lg=1.,rg=1.,**fe)
    h=lerp(c,w,.06)
    return track(t,[(0,w),(.12,c,'i'),(.22,h),(.30,c),(.62,P(**fe))])
GF=dict(lf=(.28,.25,0,.24,0),rf=(-.295,-.05,0,-.48,0))
GUARD=lambda f=0.,z=0.,pit=.10:P(hip=(0,.02+f*.5,-.17),hipR=(-.12,pit,0),tor=(-.08,.10,0),head=(0,.06,0),lh=(-.10,.42+f,1.13+z),le=(1,-.05,-.12),lo=((-1,.12,.0),(0,1,.1)),rh=(-.17,.36+f,.93+z),re=(-1,-.3,-.4),ro=((.5,.8,.2),(-.5,.3,-.8)),lg=1.,rg=.7,**GF)
def guard_up(t):return track(t,[(0,base()),(.10,lerp(base(),GUARD(-.06,.05),.7)),(.22,GUARD(.05),'o'),(.32,GUARD())])
def guard_hold(t):
    s=np.sin(2*pi*t/1.6);p=GUARD(0,.008*s);h=list(p['hip']);h[2]+=.008*s;p['hip']=tuple(h);return p
def bash(t):
    """end slam: drive the shell forward and down; contact .14 of .5"""
    a=GUARD(-.10,.12,-.02);c=GUARD(.13,-.16,.34);c['hip']=(0,.16,-.30)
    return track(t,[(0,GUARD()),(.07,a),(.14,c,'i'),(.26,c),(.5,base())])
def quake(t):
    """right fist into the ground, kneeling; contact .18 of .7"""
    fe=dict(lf=(.28,.27,0,.25,0),rf=(-.24,-.34,0,-.15,.85))
    w=P(hip=(0,-.02,-.06),hipR=(-.35,-.05,0),tor=(-.45,-.16,0),head=(0,.05,0),lh=(.28,.42,1.35),lo=((0,.7,.7),(.5,-.5,.5)),lg=.25,rh=(-.36,-.16,1.86),ro=((0,.2,1),(-.6,.6,0)),re=(-1,-.5,.1),rg=1.,lf=(.28,.27,0,.25,0),rf=(-.26,-.24,.09,-.3,.4))
    c=P(hip=(.02,-.02,-.675),hipR=(.25,.52,0),tor=(.42,.70,0),head=(0,.36,0),lh=(.42,.14,.62),lo=((.2,.6,-.6),(.8,.2,.4)),lg=.9,rh=(-.08,.42,.125),ro=((0,.25,-1),(-.2,.95,.2)),re=(-1,-.1,.4),rg=1.,**fe)
    return track(t,[(0,base()),(.10,w,'o'),(.18,c,'i'),(.42,c),(.70,base())])
def land(t):
    """tag in: drops behind the shell; contact .16 of .55. shell is on the arm"""
    a=GUARD(-.05,.12,.0);a['hip']=(0,0,.42);a['lf']=(.25,.12,.42,.2,.55);a['rf']=(-.26,-.16,.5,-.3,.8)
    c=GUARD(.06,-.60,.30);c['hip']=(0,.0,-.58);c['tor']=(-.05,.34,0);c['head']=(0,.02,0)
    return track(t,[(0,a),(.16,c,'i'),(.30,lerp(c,GUARD(),.12)),(.55,GUARD())])
def ult(t):
    """raise the shell overhead (.45), plant it at .80, then hold behind it"""
    up=P(hip=(0,-.03,-.03),hipR=(0,-.12,0),tor=(0,-.22,0),head=(0,-.42,0),lh=(-.06,.10,2.06),le=(1,.35,.0),lo=((-1,.05,.05),(0,.25,1)),rh=(-.30,.14,2.06),re=(-1,.2,.1),ro=((.2,.2,1),(-.5,.8,0)),lg=1.,rg=.35,**GF)
    c=GUARD(.06,-.62,.30);c['hip']=(0,-.02,-.60);c['tor']=(0,.36,0);c['head']=(0,.02,0)
    return track(t,[(0,base()),(.18,lerp(base(),GUARD(),.7)),(.46,up),(.62,up),(.80,c,'i'),(1.05,c),(1.35,GUARD())])
def roll(t,T=.34):
    a=t/T;cu=float(key(a,[(0,.55),(.16,1),(.80,1),(1,.35)]))
    ball=dict(hip=(0,0,-.55),hipR=(0,0,0),tor=(0,1.15,0),head=(0,1.35,0),lh=(.17,.42,.86),rh=(-.17,.42,.86),le=(1,-.1,-.2),re=(-1,-.1,-.2),lo=((-.6,.3,-.6),(.5,.8,0)),ro=((.6,.3,-.6),(-.5,.8,0)),lg=.8,rg=.8,lf=(.15,.33,.62,.05,.5),rf=(-.15,.33,.62,-.05,.5))
    st=dict(base(),tor=(0,.5,0),head=(0,.3,0));st['lf']=(.18,.18,.12,.1,.2);st['rf']=(-.18,.05,.12,-.1,.2);st['hip']=(0,0,-.3)
    p=lerp(st,ball,cu);p['hipR']=(0,2*pi*float(key(a,[(0,0),(1,1,'l')])),0);p['local']=True;p['lk']=(.3,1,.4);p['rk']=(-.3,1,.4);p['ground']=True;return p
CLIPS={'idle':(idle,4.,30,True),'run':(run,RT,60,True),'punch_right':(punch(-1),.36,60,False),'punch_left':(punch(1),.36,60,False),'punch_finish':(heavy,.62,60,False),
 'guard_up':(guard_up,.32,60,False),'guard_hold':(guard_hold,1.6,30,True),'guard_bash':(bash,.5,60,False),'quake':(quake,.7,60,False),'arrival':(land,.55,60,False),'invoke':(ult,1.35,60,False),'roll':(roll,.34,60,False)}
