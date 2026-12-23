import bpy, numpy as np
m=bpy.data.objects['Miao_Body']
xyz=np.array([v.co for v in m.data.vertices])
print(m.matrix_world)
a=bpy.data.objects['Miao_Rig']
for b in a.data.bones:
 if b.name.endswith('.L') and any(k in b.name for k in ['thigh','shin','foot']):print(b.name,b.head_local,b.tail_local)
for t in np.arange(.0,.28,.01):
 p=xyz[(xyz[:,2]>=t)&(xyz[:,2]<(t+.01))&(xyz[:,0]>0)&(xyz[:,1]<.15)]
 if len(p):print(round(t,3),p.shape[0],p.min(axis=0).round(3),p.max(axis=0).round(3))
print(m.material_slots[0].name,m.data.uv_layers.keys())
