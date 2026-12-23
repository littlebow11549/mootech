"""blender -b ../meow_palm_SRC035_stride/Miao_V10.blend -P leg.py -- ."""
import bpy, bmesh, sys, math
from mathutils import Vector
from pathlib import Path
dest=Path(sys.argv[-1]).resolve()
m=bpy.data.objects['Miao_Body']
bm=bmesh.new()
bm.from_mesh(m.data)
# Separate the connected foot. The belly folds around the ankle but does not belong to it.
tip=min((v for v in bm.verts if v.co.x>.07),key=lambda v:v.co.z)
seen={tip};stack=[tip]
while stack:
    for e in stack.pop().link_edges:
        v=e.verts[0] if e.verts[1] in seen else e.verts[1]
        if v not in seen and v.co.z<.233 and v.co.x>0:
            stack.append(v);seen.add(v)
bmesh.ops.delete(bm,geom=[v for v in bm.verts if v not in seen],context='VERTS')
bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(0,0,.165),plane_no=(0,0,1),clear_outer=True,dist=.00001)
rim=[e for e in bm.edges if e.is_boundary]
print('Rim',len(rim),min(v.co.z for e in rim for v in e.verts))
assert all(abs(v.co.z-.165)<.0001 for e in rim for v in e.verts)
# Keep the ankle and the entire toe surface. Lengthen only the proximal shank for a close lens.
for v in bm.verts:
    x,y,z=v.co
    s=max(0,min(1,(z-.098)/.067))
    v.co=(x-.112,-(z-.065+ .080*s*s),y+.050)
# Carry the edge texture up the shank, then close its hidden end.
for i in range(1,10):
    t=i/9
    geo=bmesh.ops.extrude_edge_only(bm,edges=rim)['geom']
    verts=set(v for v in geo if isinstance(v,bmesh.types.BMVert))
    rim=[e for e in geo if isinstance(e,bmesh.types.BMEdge) and all(v in verts for v in e.verts)]
    for v in verts:
        v.co.y=-.18-.82*t
        v.co.x*=1.006;v.co.z*=1.006
    for f in geo:
        if isinstance(f,bmesh.types.BMFace):f.smooth=True
bmesh.ops.holes_fill(bm,edges=rim,sides=0)
bmesh.ops.triangulate(bm,faces=list(bm.faces))
bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
dat=bpy.data.meshes.new('MP01_HindLeg_L')
bm.to_mesh(dat);bm.free()
dat.materials.append(m.material_slots[0].material)
for f in dat.polygons:f.material_index=0;f.use_smooth=True
o=bpy.data.objects.new('MP01_HindLeg_L',dat)
bpy.context.scene.collection.objects.link(o)
# The model's medial arch is bare. Add a three-lobed metatarsal pad and four soft digital pads.
pad=bpy.data.materials.new("Maple pads")
pad.diffuse_color=(.86,.143,.085,1)
pad.roughness=.53
pads=[]
for idx,(x,y,rx,ry,rz) in enumerate([(-.053,-.128,.016,.020,.013),(-.020,-.148,.018,.022,.013),(.020,-.15,.018,.022,.013),(.054,-.134,.016,.020,.013),(0,-.072,.047,.036,.016)]):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=(x+.014,.061 if idx<4 else .058,y+.05))
    obj=bpy.context.object;obj.name='Digital pad '+str(idx+1) if idx<4 else 'Metatarsal pad'
    for v in obj.data.vertices:
        u,a,b=v.co
        if idx==4:
            u*=.86+.19*b
            b=b-.16*math.cos(u*5)
        v.co=(rx*u,rz*a,ry*b)
    obj.data.materials.append(pad)
    for face in obj.data.polygons:face.use_smooth=True
    pads.append(obj)
bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
for obj in list(bpy.data.objects):
    if obj!=o and obj not in pads:bpy.data.objects.remove(obj,do_unlink=True)
for obj in pads:obj.select_set(True)
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(dest/'kickFoot.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=str(dest/'kickFoot.glb'),export_format='GLB',use_selection=True,export_animations=False,export_tangents=True,export_image_format='JPEG',export_jpeg_quality=94)
