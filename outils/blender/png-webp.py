# blender -b --factory-startup -P png-webp.py -- <dossier-png> <dossier-webp> : convertit les PNG en WebP légers.
import bpy, os, sys
e, s = sys.argv[sys.argv.index('--') + 1:]
r = bpy.context.scene.render.image_settings; r.file_format = 'WEBP'; r.color_mode = 'RGB'; r.quality = 82
bpy.context.scene.view_settings.view_transform = 'Standard'
for f in os.listdir(e):
    if f.endswith('.png'): bpy.data.images.load(os.path.abspath(os.path.join(e, f))).save_render(os.path.abspath(os.path.join(s, f[:-4] + '.webp')))
