"""Assemble a metric Blender stage and sequence each actor's five clips."""
from pathlib import Path
import bpy
from mathutils import Vector
home=Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
scene=bpy.context.scene
scene.name="Beacon Run  |  Crew"
scene.unit_settings.system="METRIC"
scene.render.fps=24
scene.frame_start=1
scene.frame_end=311
cues={"Idle":(1,1),"Walk":(84,4),"Signal":(160,1),"Action":(199,2),"Pilot":(254,1)}
for cue,(frame,_) in cues.items():
 scene.timeline_markers.new(cue,frame=frame)
places={"Kestrel":(0,0,0),"Jax":(-1.08,0,0),"Mira":(1.07,0,0),"Luma":(-2.12,0,0),"Slate":(2.17,0,0),
        "Bit":(-3.12,0,0),"Coil":(-4.24,0,0),"Pip":(3.17,0,.83),"Orin":(4.08,0,0),
        "Hover-Pram":(3.17,0,.54),"Lightsaber":(4.72,0,0),"X-Wing-T65B":(0,8.58,1.25)}
for actor,pos in places.items():
 before=set(bpy.data.objects)
 assert 'FINISHED' in bpy.ops.import_scene.gltf(filepath=str(home/'Models'/(actor+'.glb')))
 col=bpy.data.collections.new(actor)
 scene.collection.children.link(col)
 col.asset_mark()
 col.instance_offset=Vector(pos)
 tracks=0
 for node in set(bpy.data.objects)-before:
  if node.parent is None:node.location+=Vector(pos)
  if node.type=='EMPTY':node.empty_display_size=.022
  for old in list(node.users_collection):old.objects.unlink(node)
  col.objects.link(node)
  a=node.animation_data
  if not a:continue
  a.action=None
  for track in a.nla_tracks:
   start,reps=cues[track.name]
   track.mute=False
   for strip in track.strips:
    strip.extrapolation='NOTHING'
    strip.repeat=reps
    strip.frame_start_ui=start
    assert strip.frame_end>strip.frame_start,(actor,track.name)
    tracks+=1
 print('CHECKED',actor,tracks)
 if actor not in ('Hover-Pram','Lightsaber','X-Wing-T65B'):assert tracks>=5
for c in list(bpy.data.collections):
 if not len(c.all_objects):bpy.data.collections.remove(c)
for area in bpy.context.screen.areas:
 if area.type!='VIEW_3D':continue
 view=area.spaces.active
 view.overlay.show_extras=False
 view.shading.color_type='VERTEX'
 view.shading.show_cavity=True
 view.region_3d.view_location=Vector((0,0,1))
 view.region_3d.view_distance=8.5
bpy.ops.object.select_all(action='DESELECT')
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(home.parent/'Beacon-Crew.blend'),compress=True)
