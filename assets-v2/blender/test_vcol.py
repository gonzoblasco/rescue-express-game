import bpy, json, struct, os
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.mesh.primitive_cube_add(size=1)
ob=bpy.context.object
ob.name='CubeA'
me=ob.data
me.color_attributes.new(name='Col', type='FLOAT_COLOR', domain='POINT')
col=me.color_attributes['Col']
for i in range(len(me.vertices)):
    col.data[i].color=(1.0,0.2,0.1,1.0)
mat=bpy.data.materials.new('MAT_hero_paint')
mat.use_nodes=True
nt=mat.node_tree
bsdf=nt.nodes.get('Principled BSDF')
attr=nt.nodes.new('ShaderNodeVertexColor'); attr.layer_name='Col'
nt.links.new(attr.outputs['Color'], bsdf.inputs['Base Color'])
bsdf.inputs['Metallic'].default_value=0.35
bsdf.inputs['Roughness'].default_value=0.3
me.materials.append(mat)
out='/tmp/test_vcol.glb'
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_apply=True,
    export_animations=False, export_materials='EXPORT', export_cameras=False,
    export_yup=True, export_texcoords=True, export_normals=True,
    export_vertex_color='ACTIVE', export_all_vertex_colors=True,
    export_vertex_color_name='Col')
data=open(out,'rb').read()
ln=struct.unpack('<I', data[12:16])[0]
j=json.loads(data[20:20+ln])
print('MATERIALS', json.dumps(j['materials'], indent=1))
print('ATTRS', j['meshes'][0]['primitives'][0]['attributes'])
print('ACCESSOR', j['accessors'][j['meshes'][0]['primitives'][0]['attributes']['COLOR_0']])
