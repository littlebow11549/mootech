"""Render the leaderboard's original glossy miniatures with Blender 4.3.
Run blender -b -P render_buddies.py. PNG masters are saved next to this file.
"""
from pathlib import Path
from math import cos, sin, tau, radians
import bpy
from mathutils import Vector

OUTPUT = Path(__file__).resolve().parent
# Slug, head enamel, shoulder enamel, turn, head offset, lean in degrees.
STYLES = [
    ('lime',     'A0DF49', '4AAB2B', -16, -.07, -10),
    ('cobalt',   '65B8FE', '2366CF',  19,  .05,   5),
    ('apricot',  'FFB267', 'EA713A', -22, -.03,  -4),
    ('violet',   'C097FF', '8257D7',  14,  .08,   9),
    ('aqua',     '65DFEB', '13A1BA', -12,  .00,  -2),
    ('rose',     'FF97B8', 'D84B79',  21, -.06,  -9),
    ('gold',     'FFE986', 'DCA728', -15,  .06,   7),
    ('slate',    'A4B6D2', '526582',  10, -.02,   2),
    ('pearl',    'FFF4DA', 'BFB9AB', -21,  .04,  -6),
    ('jade',     '69E4AF', '13916A',  18, -.05,   8),
]

def linear_rgb(color):
    rgb = [int(color[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in rgb] + [1]

def enamel(name):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    surface = material.node_tree.nodes.get('Principled BSDF')
    surface.inputs['Roughness'].default_value = .255
    surface.inputs['Coat Weight'].default_value = .28
    surface.inputs['Coat Roughness'].default_value = .19
    return material, surface.inputs['Base Color']

def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat('-Z', 'Y').to_euler()

def softbox(name, position, power, width, height, color):
    lamp = bpy.data.lights.new(name, 'AREA')
    lamp.energy = power
    lamp.shape = 'RECTANGLE'
    lamp.size, lamp.size_y, lamp.color = width, height, color
    obj = bpy.data.objects.new(name, lamp)
    scene.collection.objects.link(obj)
    obj.location = position
    aim(obj, (0, 0, 1))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 96
scene.cycles.use_denoising = False
scene.render.resolution_x = scene.render.resolution_y = 384
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'AgX'
scene.world = bpy.data.worlds.new('Studio ambient')
scene.world.use_nodes = True
scene.world.node_tree.nodes.get('Background').inputs[0].default_value = (.55,.62,.70,1)
scene.world.node_tree.nodes.get('Background').inputs[1].default_value = .30

head_mat, head_color = enamel('Head lacquer')
body_mat, body_color = enamel('Shoulder lacquer')
bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=48)
head = bpy.context.object
head.name = 'Smooth oval head'
head.scale = (.485, .445, .535)
head.data.materials.append(head_mat)
for f in head.data.polygons:
    f.use_smooth = True

# Rounded, flared shoulder shell with a shallow convex base.
rings = [(.16,.04),(.56,.052),(.77,.12),(.82,.21),(.80,.32),
         (.72,.52),(.59,.70),(.40,.85),(.23,.92),(.09,.94)]
count = 64
vertices = [(r*cos(tau*j/count), r*.72*sin(tau*j/count), z)
            for r,z in rings for j in range(count)]
faces = [(i*count+j,i*count+(j+1)%count,(i+1)*count+(j+1)%count,(i+1)*count+j)
         for i in range(len(rings)-1) for j in range(count)]
faces.extend([tuple(reversed(range(count))),tuple(range((len(rings)-1)*count,len(rings)*count))])
mesh = bpy.data.meshes.new('Shoulder profile')
mesh.from_pydata(vertices, [], faces)
body = bpy.data.objects.new('Rounded shoulders', mesh)
scene.collection.objects.link(body)
body.data.materials.append(body_mat)
for f in mesh.polygons:
    f.use_smooth = True
body.modifiers.new('Rounded edges','SUBSURF').levels = 2

bpy.ops.object.camera_add(location=(0,-6,2.7))
scene.camera = bpy.context.object
aim(scene.camera, (0,0,.94))
scene.camera.data.type = 'ORTHO'
scene.camera.data.ortho_scale = 2.22
softbox('Softbox left',(-3,-4,5),410,2.7,1.5,(1,.97,.93))
softbox('Front fill',(3,-4,2),110,3,4,(.86,.93,1))
softbox('Rim',(1.6,2.6,4),360,2.5,3,(.90,.95,1))
for index,(slug,hue,shade,turn,offset,tilt) in enumerate(STYLES):
    head_color.default_value = linear_rgb(hue)
    body_color.default_value = linear_rgb(shade)
    head.location = (offset,-.04,1.40)
    head.rotation_euler.y = radians(tilt)
    body.rotation_euler.z = radians(turn)
    scene.render.filepath = str(OUTPUT / f'cms_v7_IMG{1501+index}_player-{slug}.png')
    bpy.ops.render.render(write_still=True)
