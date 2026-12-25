import numpy as np
H=1.95
J={'Hips':(0,0,.55),'Spine':(0,0,.595),'Spine1':(0,.002,.655),'Spine2':(0,.012,.72),'Neck':(0,.035,.835),'Head':(0,.028,.872),'HeadTop_End':(0,.02,1.)}
PAR={'Spine':'Hips','Spine1':'Spine','Spine2':'Spine1','Neck':'Spine2','Head':'Neck','HeadTop_End':'Head'}
L={'Shoulder':(.022,.03,.80),'Arm':(.108,.04,.795),'ForeArm':(.245,.053,.772),'Hand':(.372,.053,.761),
 'UpLeg':(.062,0,.525),'Leg':(.092,-.005,.325),'Foot':(.11,.025,.078),'ToeBase':(.121,-.06,.022),'Toe_End':(.121,-.112,.022)}
LP={'Shoulder':'Spine2','Arm':'*Shoulder','ForeArm':'*Arm','Hand':'*ForeArm','UpLeg':'Hips','Leg':'*UpLeg','Foot':'*Leg','ToeBase':'*Foot','Toe_End':'*ToeBase'}
for i,(f,y) in enumerate((('Index',.027),('Middle',.045),('Ring',.063),('Pinky',.081))):
    s=1. if f!='Pinky' else .9
    for j,x in enumerate((.416,.436,.452,.468)): L[f'Hand{f}{j+1}']=(.416+(x-.416)*s,y,.7605-.001*j);LP[f'Hand{f}{j+1}']='*Hand' if j==0 else f'*Hand{f}{j}'
for j,p in enumerate(((.382,.034,.752),(.395,.017,.744),(.409,.009,.738),(.424,.006,.733))): L[f'HandThumb{j+1}']=p;LP[f'HandThumb{j+1}']='*Hand' if j==0 else f'*HandThumb{j}'
for S,s in(('Left',1),('Right',-1)):
    for k,p in L.items(): J[S+k]=(p[0]*s,p[1],p[2]);PAR[S+k]=LP[k].replace('*',S)
J={k:np.array(v)*H for k,v in J.items()}
ORDER=[]
def _add(k):
    ORDER.append(k)
    for c in J:
        if PAR.get(c)==k:_add(c)
_add('Hips')
MAIN={'Hips':'Spine','Spine2':'Neck','LeftHand':'LeftHandMiddle1','RightHand':'RightHandMiddle1'}
def child(k):
    if k in MAIN:return MAIN[k]
    c=[x for x in J if PAR.get(x)==k];return c[0] if c else None
assert len(J)==65
