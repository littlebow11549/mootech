import bpy,sys,time,bmesh,math
import numpy as np
k,target,texsz,nsz=sys.argv[-4],int(sys.argv[-3]),int(sys.argv[-2]),int(sys.argv[-1])
t0=time.time();bpy.ops.wm.open_mainfile(filepath=f'{k}_mid.blend')
hi=[x for x in bpy.data.objects if x.type=='MESH'][0];hi.name='hi'
C=bpy.context
def act(o):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);C.view_layer.objects.active=o
act(hi);bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
lo=hi.copy();lo.data=hi.data.copy();lo.name='lo';C.collection.objects.link(lo);act(lo)
# loose crumbs
bm=bmesh.new();bm.from_mesh(lo.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
seen=set();isl=[]
bm.verts.ensure_lookup_table()
for v in bm.verts:
    if v.index in seen: continue
    st=[v];seen.add(v.index);c=[]
    while st:
        a=st.pop();c.append(a)
        for e in a.link_edges:
            b=e.other_vert(a)
            if b.index not in seen: seen.add(b.index);st.append(b)
    isl.append(c)
isl.sort(key=len,reverse=True);print(k,'islands',len(isl),[len(i) for i in isl[:14]])
small=[]
for c in isl[1:]:
    p=np.array([v.co for v in c]);
    if np.ptp(p,axis=0).max()<.012: small+=c
print('crumb verts',len(small));bmesh.ops.delete(bm,geom=small,context='VERTS')
bm.to_mesh(lo.data);bm.free()
P=np.array([v.co for v in lo.data.vertices]);w=np.zeros(len(P))
if k=='body':
    ax=np.abs(P[:,0]);z=P[:,2];y=P[:,1]
    face=(z>.865)&(z<.945)&(ax<.05)&(y<-.0);hair=(z>.86)&(ax<.08)
    w[:]=.0;w[hair]=.35;w[face]=1.;w[ax>.375]=.75;w[(ax>.13)&(ax<=.375)&(z>.7)]=.25;w[z<.06]=.0
def dec(o,n):
    act(o);m=o.modifiers.new('d','DECIMATE');m.ratio=n/len(o.data.polygons);m.use_collapse_triangulate=True
    if 'keep' in o.vertex_groups: m.vertex_group='keep';m.invert_vertex_group=True;m.vertex_group_factor=1.
    bpy.ops.object.modifier_apply(modifier='d')
def weights(o,wf,wh,wn):
    if 'keep' in o.vertex_groups:o.vertex_groups.remove(o.vertex_groups['keep'])
    g=o.vertex_groups.new(name='keep');P=np.array([v.co for v in o.data.vertices]);ax=np.abs(P[:,0]);z=P[:,2];y=P[:,1]
    w=np.zeros(len(P));w[(z>.86)&(ax<.085)]=wh;w[(z>.865)&(z<.945)&(ax<.045)&(y<-.01)]=wf;w[ax>.375]=wn
    for q in np.unique(w):g.add(np.nonzero(w==q)[0].tolist(),float(q),'REPLACE')
if k=='body':
    dec(lo,60000);wf,wh,wn=1.,.014,.019;base=lo.data
    for r in range(14):
        t=lo.copy();t.data=base.copy();C.collection.objects.link(t);weights(t,wf,wh,wn);dec(t,target)
        c=[p.center for p in t.data.polygons];fc=sum(p.z>.865 and p.z<.945 and abs(p.x)<.045 and p.y<-.01 for p in c);hd=sum(p.z>.86 for p in c)-fc;hn=sum(abs(p.x)>.375 for p in c)
        print('tune',r,round(wf,3),round(wh,3),round(wn,3),fc,hd,hn,flush=True)
        ok=fc>550 and abs(hd-1650)<200 and abs(hn-1700)<200
        if ok or r==13: break
        bpy.data.objects.remove(t);wf*=(1000/max(fc,1))**.8;wh*=(1650/max(hd,1))**.8;wn*=(1700/max(hn,1))**.8;wf=min(wf,1)
    lo.data=t.data;bpy.data.objects.remove(t);act(lo)
else: dec(lo,30000);dec(lo,target)
if k=='body':
    P=np.array([v.co for v in lo.data.vertices]);print('faces: head',sum(p.center.z>.86 for p in lo.data.polygons),'hands',sum(abs(p.center.x)>.375 for p in lo.data.polygons))
# clean
bm=bmesh.new();bm.from_mesh(lo.data);bmesh.ops.dissolve_degenerate(bm,dist=1e-5,edges=bm.edges);bmesh.ops.triangulate(bm,faces=bm.faces)
bmesh.ops.recalc_face_normals(bm,faces=bm.faces) if False else None
bm.to_mesh(lo.data);bm.free()
for uv in list(lo.data.uv_layers): lo.data.uv_layers.remove(uv)
lo.data.uv_layers.new(name='UVMap')
for p in lo.data.polygons:p.use_smooth=True
import xatlas
V=np.array([v.co for v in lo.data.vertices],np.float32);F=np.array([p.vertices[:] for p in lo.data.polygons],np.uint32)
nr=np.array([v.normal for v in lo.data.vertices],np.float32)
at=xatlas.Atlas();at.add_mesh(V,F,nr)
co=xatlas.ChartOptions();co.max_iterations=4;co.max_cost=9.;co.normal_deviation_weight=1.1;co.roundness_weight=.01;co.straightness_weight=3.;co.normal_seam_weight=.5
po=xatlas.PackOptions();po.resolution=texsz;po.padding=4;po.bilinear=True;po.bruteForce=False
at.generate(co,po);vm,ix,uv=at[0];print('charts',at.chart_count,'util',round(float(np.ravel(at.utilization)[0]),3),'uvverts',len(vm),at.width,at.height,'atlases',at.atlas_count)
uv=np.asarray(uv);L=lo.data.uv_layers[0].data
fl=ix.reshape(-1)
for pi,p in enumerate(lo.data.polygons):
    for j,li in enumerate(p.loop_indices): L[li].uv=uv[ix[pi][j]].tolist()
lo.data.materials.clear();mat=bpy.data.materials.new(k+'_low');mat.use_nodes=True;lo.data.materials.append(mat);N=mat.node_tree
hm=hi.data.materials[0];H=hm.node_tree;bs=[n for n in H.nodes if n.type=='BSDF_PRINCIPLED'][0];outn=[n for n in H.nodes if n.type=='OUTPUT_MATERIAL'][0]
S=C.scene;S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=1
bk=S.render.bake;bk.use_selected_to_active=True;bk.cage_extrusion=.02;bk.max_ray_distance=.06;bk.margin=10
def bake(name,size,type,nc):
    im=bpy.data.images.new(name,size,size,alpha=False,float_buffer=False);im.colorspace_settings.name='Non-Color' if nc else 'sRGB'
    n=N.nodes.new('ShaderNodeTexImage');n.image=im;N.nodes.active=n
    bpy.ops.object.select_all(action='DESELECT');hi.select_set(True);lo.select_set(True);C.view_layer.objects.active=lo
    bpy.ops.object.bake(type=type);im.filepath_raw=f'{bpy.path.abspath("//")}{name}.png';im.file_format='PNG';im.save();print('baked',name,round(time.time()-t0),flush=True);return im,n
from PIL import Image
D=bpy.path.abspath('//');bk.margin=0;out=None
for e in (.004,.009,.016):
    bk.cage_extrusion=e;bk.max_ray_distance=e*2.2;S.cycles.samples=4;bake(k+'_t',nsz,'NORMAL',True);B=np.array(Image.open(D+k+'_t.png').convert('RGB')).astype(int)
    if out is None: out=np.zeros_like(B)
    m=(out[...,2]<175)&(B[...,2]>=175);out[m]=B[m]
from scipy.ndimage import distance_transform_edt
bad=out[...,2]<175;print('normal ok',round(1-bad.mean(),3))
i=distance_transform_edt(bad,return_distances=False,return_indices=True);Z=out[tuple(i)].astype(np.uint8);Image.fromarray(Z).save(D+k+'_n.png')
src=bs.inputs['Base Color'].links[0].from_socket;em=H.nodes.new('ShaderNodeEmission');H.links.new(src,em.inputs[0]);H.links.new(em.outputs[0],outn.inputs[0])
from PIL import Image
from scipy.ndimage import distance_transform_edt
D=bpy.path.abspath('//');bk.margin=0;out=None
for e in (.004,.009,.016,.026):
    bk.cage_extrusion=e;bk.max_ray_distance=e*2.2;S.cycles.samples=4;bake(k+'_t',texsz,'EMIT',False);B=np.array(Image.open(D+k+'_t.png').convert('RGB'))
    if out is None: out=np.zeros_like(B)
    m=(out.max(2)<9)&(B.max(2)>=9);out[m]=B[m]
i=distance_transform_edt(out.max(2)<9,return_distances=False,return_indices=True);print('filled',round(float((out.max(2)>=9).mean()),3));Image.fromarray(out[tuple(i)]).save(D+k+'_c.png')
bpy.data.objects.remove(hi);bpy.ops.wm.save_as_mainfile(filepath=bpy.path.abspath('//')+f'{k}_low.blend');print('done',len(lo.data.polygons),round(time.time()-t0))
