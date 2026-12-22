"""Import the individual GLBs as separate, reusable model collections in Blender."""
import bpy,json,os
from pathlib import Path
from mathutils import Vector
os.chdir(Path(__file__).resolve().parent)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.name='Starport • scale reference'
scene.unit_settings.system='METRIC'
scene.unit_settings.scale_length=1
placements=[(-3.4,0,0),(-2.52,0,0),(-1.57,0,0),(-.25,0,0),(.99,0,0),(2.13,0,0),(3.1,0,0),(3.73,0,0),(4.56,0,0),(5.23,0,0),(0,8.7,1.2)]
asset_list=json.load(open('catalog.json'))
for item,offset in zip(asset_list,placements):
 name=item['id']
 before=set(bpy.data.objects)
 assert 'FINISHED' in bpy.ops.import_scene.gltf(filepath=str(Path('Models',name+'.glb').resolve()))
 objects=list(set(bpy.data.objects)-before)
 meshes=[o for o in objects if o.type=='MESH']
 roots=[o for o in objects if o.parent is None]
 bpy.context.view_layer.update()
 col=bpy.data.collections.new(name)
 scene.collection.children.link(col)
 col.asset_mark()
 col.asset_data.description=item['name']+' • metres / glTF 2.0'
 lower=Vector((1e7,)*3);upper=Vector((-1e7,)*3)
 for o in objects:
  if o.type=='EMPTY':o.empty_display_size=.025
  for old in list(o.users_collection):old.objects.unlink(o)
  col.objects.link(o)
  if o.type=='MESH':
   m=o.matrix_world
   for vertex in o.data.vertices:
    p=m@vertex.co
    for k in range(3):
     if p[k]<lower[k]:lower[k]=p[k]
     if p[k]>upper[k]:upper[k]=p[k]
 dims=upper-lower
 actual=[round(dims[k],4) for k in (0,2,1)]
 assert all(abs(a-b)<.0003 for a,b in zip(actual,item['dims'])), (name,actual,item['dims'])
 print('VERIFIED',name,actual,len(meshes),len(roots))
 for o in roots:o.location+=Vector(offset)
 col.instance_offset=Vector(offset)
for c in list(bpy.data.collections):
 if len(c.all_objects)==0:bpy.data.collections.remove(c)
for a in bpy.context.screen.areas:
 if a.type=='VIEW_3D':
  v=a.spaces.active
  v.overlay.show_extras=False
  v.overlay.show_relationship_lines=False
  v.shading.type='SOLID';v.shading.color_type='MATERIAL';v.shading.show_cavity=True
  v.region_3d.view_location=Vector((0,3.6,1))
  v.region_3d.view_distance=20
  v.region_3d.view_rotation=Vector((-.21,1,-.5)).to_track_quat('-Z','Y')
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active=None
bpy.ops.wm.save_as_mainfile(filepath=str(Path('../Starport.blend').resolve()),compress=True)
