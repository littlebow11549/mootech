# python bake-dancer.py <master.glb> <out dir> <name> <triangles near> <triangles far> <texture px> [voxel share]   (needs the bpy, scipy packages)
# A clean light copy of a high-resolution master: shape decimated from the welded master, fresh UVs, and the master's own colour, fur relief and shade baked onto them.
import bpy,sys,time,math
src,out,name,near,far,px=sys.argv[1:4]+[int(v) for v in sys.argv[4:7]]; SHADE=.55; VOX=float(sys.argv[7]) if len(sys.argv)>7 else .0032; t0=time.time(); log=lambda *a:print(f'{time.time()-t0:6.0f}s',*a,flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src); log('imported')
hi=max((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:len(o.data.polygons)); arm=next(o for o in bpy.data.objects if o.type=='ARMATURE')
arm.animation_data_clear(); [setattr(b,'matrix_basis',b.matrix_basis.Identity(4)) for b in arm.pose.bones]; hi.modifiers.clear()
for o in list(bpy.data.objects):
    if o.type=='MESH' and o is not hi: bpy.data.objects.remove(o)
def pick(*o): bpy.ops.object.select_all(action='DESELECT'); [x.select_set(True) for x in o]; bpy.context.view_layer.objects.active=o[-1]
lo=hi.copy(); lo.data=hi.data.copy(); lo.name=name; bpy.context.collection.objects.link(lo); pick(lo)
import bmesh
bm=bmesh.new(); bm.from_mesh(lo.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6); bm.to_mesh(lo.data); bm.free(); lo.data.attributes.remove(lo.data.attributes['custom_normal']) if 'custom_normal' in lo.data.attributes else None; log('welded',len(lo.data.vertices),len(lo.data.polygons))
def thin(o,n):
    tris=sum(len(p.vertices)-2 for p in o.data.polygons); m=o.modifiers.new('d','DECIMATE'); m.ratio=n/tris; m.use_collapse_triangulate=True; pick(o); bpy.ops.object.modifier_apply(modifier='d'); log(o.name,'tris',len(o.data.polygons))
# One closed skin over all the fur, so no tuft lies under another and every point sees the master.
import numpy as np
from mathutils.kdtree import KDTree
pick(lo); lo.vertex_groups.clear(); m=lo.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=max(lo.dimensions)*VOX; m.adaptivity=0; bpy.ops.object.modifier_apply(modifier='r'); log('skin',len(lo.data.polygons))
bm=bmesh.new(); bm.from_mesh(lo.data); bm.verts.ensure_lookup_table(); seen=set(); parts=[]
for v in bm.verts:
    if v.index in seen: continue
    st=[v]; seen.add(v.index); c=[]
    while st:
        x=st.pop(); c.append(x)
        for e in x.link_edges:
            y=e.other_vert(x)
            if y.index not in seen: seen.add(y.index); st.append(y)
    parts.append(c)
parts.sort(key=len,reverse=True); log('pieces',[len(p) for p in parts[:8]]); bmesh.ops.delete(bm,geom=[v for p in parts if len(p)<len(parts[0])*.002 for v in p],context='VERTS'); bm.to_mesh(lo.data); bm.free()
# inner walls of the voxel skin face inwards and are never seen
m=lo.modifiers.new('s','SMOOTH'); m.factor=.5; m.iterations=2; pick(lo); bpy.ops.object.modifier_apply(modifier='s')
thin(lo,near); bpy.ops.object.shade_smooth()
while lo.data.uv_layers: lo.data.uv_layers.remove(lo.data.uv_layers[0])
lo.data.uv_layers.new(name='UVMap'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(70),island_margin=0.003,area_weight=0.4); bpy.ops.object.mode_set(mode='OBJECT'); log('uv')
mat=bpy.data.materials.new(name+'_baked'); mat.use_nodes=True; lo.data.materials.clear(); lo.data.materials.append(mat); nt=mat.node_tree; bs=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); imgs={}
for k,srgb in (('color',True),('normal',False),('shade',False)):
    im=bpy.data.images.new(name+'_'+k,px,px,alpha=False); im.colorspace_settings.name='sRGB' if srgb else 'Non-Color'; n=nt.nodes.new('ShaderNodeTexImage'); n.image=im; imgs[k]=(im,n)
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.render.bake.use_selected_to_active=True; sc.render.bake.margin=12; h=lo.dimensions.z or 1; size=max(lo.dimensions); sc.render.bake.cage_extrusion=size*0.03; sc.render.bake.max_ray_distance=size*0.09
hm=hi.data.materials[0]; ht=hm.node_tree; hb=next(n for n in ht.nodes if n.type=='BSDF_PRINCIPLED'); hb.inputs['Metallic'].links and ht.links.remove(hb.inputs['Metallic'].links[0]); hb.inputs['Metallic'].default_value=0
w=bpy.data.worlds.new('w'); sc.world=w; w.light_settings.distance=size*0.03
for k,kind,samples in (('color','DIFFUSE',4),('normal','NORMAL',8),('shade','AO',24)):
    sc.cycles.samples=samples; nt.nodes.active=imgs[k][1]; pick(hi,lo); kw={'pass_filter':{'COLOR'}} if kind=='DIFFUSE' else {}; bpy.ops.object.bake(type=kind,**kw); im=imgs[k][0]; im.filepath_raw=f'{out}/{name}_{k}.png'; im.file_format='PNG'; im.save(); log('baked',k)
# Where no ray met the master, take the nearest colour that was found and a flat normal. Then the shade between the tufts goes into the colour.
from scipy.ndimage import distance_transform_edt,binary_erosion,gaussian_filter
def get(k): a=np.empty(px*px*4,np.float32); imgs[k][0].pixels.foreach_get(a); return a.reshape(px,px,4)
C,N,A=get('color'),get('normal'),get('shade'); hit=N[...,:3].max(-1)>.02; len_=np.linalg.norm(N[...,:3]*2-1,axis=-1); hit&=abs(len_-1)<.35; hit&=(N[...,2]>.35); hit=binary_erosion(hit,iterations=1,border_value=1)
log('missed %.2f%%'%(100*(1-hit.mean()))); at=distance_transform_edt(~hit,return_distances=False,return_indices=True); C[...,:3]=C[at[0],at[1],:3]; N[~hit]=(.5,.5,1,1)
sh=A[at[0],at[1],0]; sh=np.clip(sh,0,1); med=np.median(sh[hit]); k=np.clip(1-(1-np.clip(sh/max(med,.2),0,1))*SHADE,0,1); C[...,:3]*=k[...,None]; C[...,3]=1
for k_,v in (('color',C),('normal',N)): imgs[k_][0].pixels.foreach_set(v.ravel()); imgs[k_][0].update(); imgs[k_][0].save()
nt.links.new(imgs['color'][1].outputs[0],bs.inputs['Base Color']); nm=nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(imgs['normal'][1].outputs[0],nm.inputs['Color']); nt.links.new(nm.outputs[0],bs.inputs['Normal']); bs.inputs['Roughness'].default_value=.86; bs.inputs['Metallic'].default_value=0
n=len(hi.data.vertices); co=np.empty(n*3,np.float32); hi.data.vertices.foreach_get('co',co); co=co.reshape(-1,3)[::4]; kd=KDTree(len(co))
for i,c in enumerate(co): kd.insert(c,i*4)
kd.balance(); names=[g.name for g in hi.vertex_groups]; [lo.vertex_groups.new(name=k) for k in names]
for v in lo.data.vertices:
    w={}
    for c,i,d in kd.find_n(v.co,6):
        for g in hi.data.vertices[i].groups: w[g.group]=w.get(g.group,0)+g.weight/(d+1e-4)
    top=sorted(w.items(),key=lambda x:-x[1])[:4]; t=sum(x for _,x in top) or 1
    for g,x in top: lo.vertex_groups[g].add([v.index],x/t,'REPLACE')
log('weights'); dist=lo.copy(); dist.data=lo.data.copy(); dist.name=name+'_far'; bpy.context.collection.objects.link(dist); thin(dist,far)
for o,f in ((lo,name),(dist,name+'_far')):
    m=o.modifiers.new('Armature','ARMATURE'); m.object=arm; pick(arm,o); bpy.ops.export_scene.gltf(filepath=f'{out}/{f}.glb',use_selection=True,export_animations=False,export_tangents=False,export_image_format='AUTO'); log('wrote',f)
