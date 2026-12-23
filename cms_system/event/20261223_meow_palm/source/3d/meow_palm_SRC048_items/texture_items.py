import bpy, os, json, math, numpy as np, struct
from mathutils import Vector
ROOT=os.path.dirname(os.path.abspath(__file__))
OUT=os.path.join(ROOT,'textured');os.makedirs(OUT,exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=os.path.join(ROOT,'models/bonus-items.blend'))
# True 512x512 per-asset UV material atlases. Deterministic material-specific microtextures.
N=512;cols=3;rows=3;TW=N//cols;TH=N//rows;pad=5
rng=np.random.default_rng(3048)
def noise(h,w,scale):
 # smooth bilinear noise with a repeatable source grid
 a=rng.random((max(2,scale+1),max(2,scale+1)))
 y=np.linspace(0,scale,h);x=np.linspace(0,scale,w)
 yi=np.floor(y).astype(int).clip(0,scale-1);xi=np.floor(x).astype(int).clip(0,scale-1)
 fy=(y-yi)[:,None];fx=(x-xi)[None,:]
 return (a[yi[:,None],xi[None,:]]*(1-fx)+a[yi[:,None],xi[None,:]+1]*fx)*(1-fy)+(a[yi[:,None]+1,xi[None,:]]*(1-fx)+a[yi[:,None]+1,xi[None,:]+1]*fx)*fy
def material_tile(m,w,h,kind):
 n=m.node_tree.nodes.get('Principled BSDF');c=np.array(n.inputs['Base Color'].default_value[:3]);metal=float(n.inputs['Metallic'].default_value);rough=float(n.inputs['Roughness'].default_value);emit=float(n.inputs['Emission Strength'].default_value)
 y,x=np.meshgrid(np.linspace(0,1,h),np.linspace(0,1,w),indexing='ij')
 fine=noise(h,w,45)-.5;mid=noise(h,w,14)-.5;low=noise(h,w,4)-.5
 radial=np.sqrt((x-.5)**2+(y-.5)**2)
 name=m.name
 if 'Metal' in name:
  brushed=np.sin((y*100+3*noise(h,w,6))*2*np.pi)*.025+np.sin((y*25+noise(h,w,3))*2*np.pi)*.022
  fine_scratches=np.maximum(0,(fine-.34))*np.maximum(0,np.sin(x*500+y*30))*.06
  broad=.14*low+.09*mid+2.3*brushed+.045*fine+2*fine_scratches
  color=np.clip(c[None,None,:]*(1+broad[:,:,None]),0,1);roughness=np.clip(rough+.13*mid+.025*fine-.13*brushed,.12,.8)
  bump=.032*brushed+.007*fine
 elif 'Lacquer' in name:
  # baked enamel fleck; fine lacquer grain with deliberate darker border rolloff.
  broad=.20*low+.06*mid+.045*fine-.06*(radial-.32)
  color=np.clip(c[None,None,:]*(1+broad[:,:,None]),0,1);roughness=np.clip(rough+.06*mid+.05*fine,.11,.55);bump=.0035*fine
 elif 'Enamel' in name:
  # Ivory enamel: very subtle concentric watch dial tooling, gentle pearl finish, no numbers.
  if kind=='time':
   rr=np.sqrt(((x-.5)*.631)**2+((y-.43)*.72)**2)/.23
   # Fine concentric engraved dial-work, geometry already carries the cardinal marks. No numerals/lettering.
   circles=-.075*np.exp(-((rr-.87)/.009)**2)-.04*np.exp(-((rr-.91)/.008)**2)+.023*np.sin(rr*2*np.pi*33)
   pearl=.055*(1-rr.clip(0,1))+.025*(x-y)
  else:
   theta=np.arctan2(y-.50,x-.50);circles=.018*np.sin(theta*48+radial*7)+.012*np.sin(radial*2*np.pi*24)
   pearl=.045*(1-radial)+.026*(x-y)
  broad=.08*low+.03*mid+.025*fine+circles+pearl
  color=np.clip(c[None,None,:]*(1+broad[:,:,None]),0,1);roughness=np.clip(rough+.08*mid+.025*fine,.16,.65);bump=.004*fine+.025*circles
 elif 'Sapphire' in name:
  # Faceted sapphire includes an etched diagonal crystal structure, bright blue inner face strata.
  waves=(np.sin((x*5+y*9+.2*noise(h,w,4))*2*np.pi)+np.sin((x*8-y*4)*2*np.pi))*.025
  # Crisp angular cut-facet planes with a specular highlight stripe and rich sapphire depth.
  uu=x*4.1;vv=y*5.6;ix=np.floor(uu).astype(int);iy=np.floor(vv).astype(int)
  tri=(uu-ix+vv-iy>1).astype(int);facetkey=(ix*13+iy*17+tri*7)%11
  facets=(facetkey/10-.5)*.46
  diagonal=np.abs((uu-ix)+(vv-iy)-1)
  edgeglint=.12*np.exp(-(diagonal/.045)**2)
  broad=facets+.12*low+.06*mid+.02*fine+waves+edgeglint
  color=np.clip(c[None,None,:]*(1+broad[:,:,None]),0,1);roughness=np.clip(rough+.10*mid+.015*fine,.09,.45);bump=.004*mid+.002*fine
 else:
  broad=.04*low+.015*fine;color=np.clip(c[None,None,:]*(1+broad[:,:,None]),0,1);roughness=np.clip(rough+.025*mid,.1,.6);bump=.001*fine
 # Normal map in tangent space from height; subtle, with strong direction on metal.
 gy,gx=np.gradient(bump);nx=-gx*12;ny=-gy*12;nz=np.ones_like(nx);l=np.sqrt(nx*nx+ny*ny+nz*nz)
 normal=np.stack([nx/l,ny/l,nz/l],axis=-1)*.5+.5
 mr=np.stack([np.ones_like(roughness),roughness,np.ones_like(roughness)*metal],axis=-1)
 em=np.clip(color*emit,0,1)
 return color,mr,normal,em
def make_image(name,arr,is_color,path):
 img=bpy.data.images.new(name,width=N,height=N,alpha=False,float_buffer=False)
 img.colorspace_settings.name='sRGB' if is_color else 'Non-Color'
 # Blender image pixels linear for sRGB textures; array passed as data and explicitly convert to sRGB for png.
 # Use PNG via Python stdlib to guarantee channels and avoid accidental double gamma. PNG rows top-down.
 import zlib
 enc=np.where(arr<=.0031308,arr*12.92,1.055*np.power(arr,1/2.4)-.055) if is_color else arr
 raw=np.uint8(np.clip(enc,0,1)*255+.5)
 def chunk(tag,b):
  return struct.pack('!I',len(b))+tag+b+struct.pack('!I',zlib.crc32(tag+b)&0xffffffff)
 # UV values use bottom origin, so invert rows.
 data=b''.join(b'\x00'+row.tobytes() for row in raw[::-1])
 encoded=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('!2I5B',N,N,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(data,9))+chunk(b'IEND',b'')
 with open(path,'wb') as f:f.write(encoded)
 bpy.data.images.remove(img);img=bpy.data.images.load(path,check_existing=False);img.colorspace_settings.name='sRGB' if is_color else 'Non-Color';img.pack();return img
def configure(o):
 k=o.name;me=o.data;ms=list(me.materials);print(k,len(ms),[m.name for m in ms],flush=True)
 assert len(ms)<=9
 color=np.zeros((N,N,3));mr=np.zeros_like(color);normal=np.zeros_like(color);normal[:,:,2]=1;normal[:,:,:2]=.5;em=np.zeros_like(color)
 tiles={}
 for i,m in enumerate(ms):
  xx=(i%cols)*TW;yy=(i//cols)*TH;tiles[i]=[xx,yy]
  a,b,c,d=material_tile(m,TW,TH,k)
  color[yy:yy+TH,xx:xx+TW]=a;mr[yy:yy+TH,xx:xx+TW]=b;normal[yy:yy+TH,xx:xx+TW]=c;em[yy:yy+TH,xx:xx+TW]=d
 # One explicit UV atlas. Planar projection per triangle along dominant normal; assign by original material index before collapsing slots.
 # This makes same-material contiguous surfaces share texture in object-local coordinates.
 while len(me.uv_layers):me.uv_layers.remove(me.uv_layers[0])
 uv=me.uv_layers.new(name='UVMap');me.uv_layers.active=uv;uv.active_render=True
 bound=np.array([v.co[:] for v in me.vertices]);lo=bound.min(axis=0);hi=bound.max(axis=0)
 for p in me.polygons:
  n=np.abs(np.array(p.normal));axis=int(n.argmax()); axes=[i for i in range(3) if i!=axis]
  # XZ front and back, YZ side, XY ends.
  tx,ty=tiles[p.material_index]
  for loop in p.loop_indices:
   v=bound[me.loops[loop].vertex_index];u=(v[axes[0]]-lo[axes[0]])/max(1e-6,hi[axes[0]]-lo[axes[0]]);vv=(v[axes[1]]-lo[axes[1]])/max(1e-6,hi[axes[1]]-lo[axes[1]])
   uv.data[loop].uv=((tx+pad+u*(TW-pad*2))/N,(ty+pad+vv*(TH-pad*2))/N)
 material=bpy.data.materials.new(k+'_PBR_512_atlas');material.use_nodes=True;ns=material.node_tree.nodes;ls=material.node_tree.links;pr=ns.get('Principled BSDF')
 def tex(n,arr,clr):
  img=make_image(k+'_'+n,arr,clr,os.path.join(OUT,k+'_'+n+'.png'));node=ns.new('ShaderNodeTexImage');node.image=img;node.label=n;node.interpolation='Linear';return node
 base=tex('BaseColor',color,True);met=tex('MetallicRoughness',mr,False);norm=tex('Normal',normal,False);glow=tex('Emissive',em,True)
 sep=ns.new('ShaderNodeSeparateColor');ls.new(met.outputs['Color'],sep.inputs['Color'])
 ls.new(base.outputs['Color'],pr.inputs['Base Color']);ls.new(sep.outputs['Green'],pr.inputs['Roughness']);ls.new(sep.outputs['Blue'],pr.inputs['Metallic'])
 nm=ns.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.65;ls.new(norm.outputs['Color'],nm.inputs['Color']);ls.new(nm.outputs['Normal'],pr.inputs['Normal'])
 # export an emissive map only for the energy item; no cost to clock/star
 if k=='mp':
  ls.new(glow.outputs['Color'],pr.inputs['Emission Color']);pr.inputs['Emission Strength'].default_value=1.0
 else: ns.remove(glow)
 me.materials.clear();me.materials.append(material)
 for p in me.polygons:p.material_index=0
 me.update()
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
 bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,k+'.glb'),export_format='GLB',use_selection=True,export_yup=True,export_animations=False,export_materials='EXPORT')
 print('EXPORTED',k,len(me.polygons),tuple(o.dimensions),flush=True)
for k in ('time','mp','score'):configure(bpy.data.objects[k])
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT,'bonus-items-textured.blend'),compress=True)
# studio preview showing refined exported texture materials. No lights in exports.
scene=bpy.context.scene
for j,k in enumerate(('time','mp','score')):
 o=bpy.data.objects[k];o.location.x=(j-1)*1.04;o.rotation_euler[2]=math.radians(14)
world=scene.world;world.use_nodes=True;world.node_tree.nodes.get('Background').inputs[0].default_value=(.15,.18,.23,1);world.node_tree.nodes.get('Background').inputs[1].default_value=.38
def point(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(.60,-6.5,1.5));cam=bpy.context.object;point(cam,(0,0,0));cam.data.type='ORTHO';cam.data.ortho_scale=3.10;scene.camera=cam
for xyz,power,size,color in [((-3,-4,5),520,3,(1,.84,.67)),((3,-2,2),300,3,(.58,.78,1)),((0,3,4),600,2.4,(1,.89,.74))]:
 bpy.ops.object.light_add(type='AREA',location=xyz);l=bpy.context.object;l.data.energy=power;l.data.shape='DISK';l.data.size=size;l.data.color=color;point(l,(0,0,0))
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.362));m=bpy.data.materials.new('studio');m.diffuse_color=(.06,.075,.10,1);bpy.context.object.data.materials.append(m)
scene.render.engine='CYCLES';scene.cycles.samples=52;scene.cycles.use_denoising=False;scene.render.resolution_x=1500;scene.render.resolution_y=700;scene.render.resolution_percentage=100;scene.view_settings.view_transform='AgX';scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.join(OUT,'textured-preview.png');bpy.ops.render.render(write_still=True)
