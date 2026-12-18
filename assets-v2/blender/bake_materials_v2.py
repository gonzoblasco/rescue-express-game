#!/usr/bin/env python3
"""
bake_materials_v2.py -- bake the Toy Bedroom PBR material families.

For every family a UV plane gets a procedural Principled material and Cycles
bakes: DIFFUSE (neutral detail), ROUGHNESS, AO (on a displaced plane) and
EMIT (height, converted to a tangent normal in post). 1K for the five hero
surfaces, 512 for the rest.  Raw passes land in textures/bedroom/raw/;
postprocess_bakes.py writes the WebP sets + ORM.

Run:
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
    -P assets-v2/blender/bake_materials_v2.py
"""
import bpy
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
RAW = os.path.join(ROOT, "assets-v2", "textures", "bedroom", "raw")
os.makedirs(RAW, exist_ok=True)

FAMILIES = {
    # family: (size, roughness range, metalness, height strength, pattern)
    "wood_floor":     (1024, (0.40, 0.58), 0.0, 0.55, "wood"),
    "plaster":        (1024, (0.86, 0.98), 0.0, 0.30, "plaster"),
    "fabric_sheet":   (1024, (0.84, 0.96), 0.0, 0.55, "weave"),
    "fabric_blanket": (1024, (0.82, 0.94), 0.0, 0.80, "weave_coarse"),
    "carpet":         (1024, (0.90, 0.99), 0.0, 0.65, "carpet"),
    "wood_furniture": (512,  (0.38, 0.56), 0.0, 0.45, "wood_fine"),
    "plush":          (512,  (0.88, 0.97), 0.0, 0.90, "plush"),
    "plastic":        (512,  (0.24, 0.36), 0.0, 0.12, "plastic"),
    "metal_paint":    (512,  (0.28, 0.38), 0.25, 0.12, "paint"),
    "metal_raw":      (512,  (0.24, 0.36), 0.90, 0.10, "metal"),
    "door":           (512,  (0.38, 0.46), 0.0, 0.35, "door"),
}

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 16
scene.cycles.use_denoising = False
scene.render.film_transparent = False


def clear():
    for ob in list(bpy.data.objects):
        bpy.data.objects.remove(ob, do_unlink=True)
    for m in list(bpy.data.meshes):
        if m.users == 0:
            bpy.data.meshes.remove(m)


def new_plane(name, size=1.0, subdiv=0):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, 0))
    o = bpy.context.active_object
    o.name = name
    if subdiv:
        m = o.modifiers.new("Sub", type="SUBSURF")
        m.subdivision_type = "SIMPLE"
        m.levels = subdiv
        bpy.ops.object.modifier_apply(modifier=m.name)
    return o


def nodes_for(pattern, rough_lo, rough_hi, metal):
    """Returns (material, height_socket, albedo_socket, roughness_socket)."""
    m = bpy.data.materials.new("M_" + pattern)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes.get("Principled BSDF")
    b.inputs["Metallic"].default_value = metal
    N = nt.nodes

    coord = N.new("ShaderNodeTexCoord")
    mapping = N.new("ShaderNodeMapping")
    nt.links.new(coord.outputs["UV"], mapping.inputs["Vector"])
    if pattern.startswith("wood") or pattern == "door":
        mapping.inputs["Scale"].default_value = (1.0, 14.0 if pattern == "door" else 7.0, 1.0)

    # base detail: two noises + a wave where wood is wanted
    n1 = N.new("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = 9.0
    n1.inputs["Detail"].default_value = 7.0; n1.inputs["Roughness"].default_value = 0.55
    n2 = N.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 70.0
    n2.inputs["Detail"].default_value = 4.0
    nt.links.new(mapping.outputs["Vector"], n1.inputs["Vector"])
    nt.links.new(mapping.outputs["Vector"], n2.inputs["Vector"])

    height = None
    if pattern in ("wood", "wood_fine", "door"):
        wave = N.new("ShaderNodeTexWave")
        wave.wave_type = "BANDS"; wave.bands_direction = "X"
        wave.inputs["Scale"].default_value = 1.6 if pattern != "door" else 6.0
        wave.inputs["Distortion"].default_value = 7.0
        wave.inputs["Detail"].default_value = 3.0
        nt.links.new(mapping.outputs["Vector"], wave.inputs["Vector"])
        mix = N.new("ShaderNodeMixRGB"); mix.blend_type = "MULTIPLY"; mix.inputs[0].default_value = 0.55
        nt.links.new(wave.outputs["Color"], mix.inputs[1])
        nt.links.new(n1.outputs["Fac"], mix.inputs[2])
        height = mix.outputs["Color"]
    elif pattern == "weave":
        wave = N.new("ShaderNodeTexWave")
        wave.wave_type = "BANDS"; wave.bands_direction = "DIAGONAL"
        wave.inputs["Scale"].default_value = 34.0; wave.inputs["Distortion"].default_value = 2.0
        nt.links.new(mapping.outputs["Vector"], wave.inputs["Vector"])
        mix = N.new("ShaderNodeMixRGB"); mix.blend_type = "MIX"; mix.inputs[0].default_value = 0.4
        nt.links.new(wave.outputs["Color"], mix.inputs[1]); nt.links.new(n1.outputs["Fac"], mix.inputs[2])
        height = mix.outputs["Color"]
    elif pattern == "weave_coarse":
        wave = N.new("ShaderNodeTexWave")
        wave.wave_type = "BANDS"; wave.bands_direction = "DIAGONAL"
        wave.inputs["Scale"].default_value = 18.0; wave.inputs["Distortion"].default_value = 4.0
        nt.links.new(mapping.outputs["Vector"], wave.inputs["Vector"])
        mix = N.new("ShaderNodeMixRGB"); mix.blend_type = "MIX"; mix.inputs[0].default_value = 0.5
        nt.links.new(wave.outputs["Color"], mix.inputs[1]); nt.links.new(n1.outputs["Fac"], mix.inputs[2])
        height = mix.outputs["Color"]
    elif pattern == "plaster":
        vor = N.new("ShaderNodeTexVoronoi"); vor.feature = "DISTANCE_TO_EDGE"
        vor.inputs["Scale"].default_value = 12.0
        nt.links.new(mapping.outputs["Vector"], vor.inputs["Vector"])
        mix = N.new("ShaderNodeMixRGB"); mix.blend_type = "MULTIPLY"; mix.inputs[0].default_value = 0.35
        nt.links.new(vor.outputs["Distance"], mix.inputs[1]); nt.links.new(n1.outputs["Fac"], mix.inputs[2])
        height = mix.outputs["Color"]
    elif pattern == "carpet":
        checker = N.new("ShaderNodeTexChecker")
        checker.inputs["Scale"].default_value = 90.0
        nt.links.new(mapping.outputs["Vector"], checker.inputs["Vector"])
        mix = N.new("ShaderNodeMixRGB"); mix.blend_type = "MULTIPLY"; mix.inputs[0].default_value = 0.5
        nt.links.new(checker.outputs["Color"], mix.inputs[1]); nt.links.new(n1.outputs["Fac"], mix.inputs[2])
        height = mix.outputs["Color"]
    else:
        height = n1.outputs["Fac"]

    # albedo: neutral grey detail 0.70..0.94 (three tints with baseColor)
    ramp = N.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (0.68, 0.68, 0.68, 1)
    ramp.color_ramp.elements[1].position = 0.80
    ramp.color_ramp.elements[1].color = (0.93, 0.93, 0.93, 1)
    nt.links.new(height, ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])

    # roughness range
    mr = N.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = 0.0
    mr.inputs["From Max"].default_value = 1.0
    mr.inputs["To Min"].default_value = rough_lo
    mr.inputs["To Max"].default_value = rough_hi
    nt.links.new(n2.outputs["Fac"], mr.inputs["Value"])
    nt.links.new(mr.outputs["Result"], b.inputs["Roughness"])

    bump = N.new("ShaderNodeBump")
    strength = {"wood": 0.45, "wood_fine": 0.35, "door": 0.4, "weave": 0.5,
                "weave_coarse": 0.7, "plaster": 0.25, "carpet": 0.6,
                "plush": 0.9, "plastic": 0.08, "paint": 0.10, "metal": 0.08}.get(pattern, 0.35)
    bump.inputs["Strength"].default_value = strength
    nt.links.new(height, bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m, height, ramp.outputs["Color"], mr.outputs["Result"]


def bake_family(family, size, rough, metal, strength, pattern):
    clear()
    low = new_plane("bake_plane")
    hi = new_plane("ao_plane", subdiv=6)
    m, height, albedo, rough_sock = nodes_for(pattern, rough[0], rough[1], metal)
    low.data.materials.append(m)
    hi.data.materials.append(m)
    # displace the AO plane with the same height for cavity shadowing
    tex = bpy.data.textures.new("aoTex", type="CLOUDS")
    tex.noise_scale = 0.08 if pattern != "plush" else 0.04
    disp = hi.modifiers.new("Disp", type="DISPLACE")
    disp.texture = tex
    disp.strength = 0.02 if pattern not in ("plush", "weave_coarse") else 0.035
    bpy.context.view_layer.objects.active = hi
    hi.select_set(True)
    bpy.ops.object.modifier_apply(modifier=disp.name)
    hi.select_set(False)

    img = bpy.data.images.new("bake_" + family, size, size, alpha=False)
    node = m.node_tree.nodes.new("ShaderNodeTexImage")
    node.image = img
    m.node_tree.nodes.active = node
    node.select = True

    bpy.ops.object.select_all(action="DESELECT")
    low.select_set(True)
    bpy.context.view_layer.objects.active = low

    def do(kind, suffix, **kw):
        bpy.ops.object.bake(type=kind, margin=12, use_clear=True, **kw)
        img.filepath_raw = os.path.join(RAW, f"{family}_{suffix}.png")
        img.file_format = "PNG"
        img.save()
        print("baked", family, suffix, flush=True)

    do("DIFFUSE", "albedo", pass_filter={"COLOR"})
    do("ROUGHNESS", "rough")
    do("AO", "ao") if False else None
    # AO on the displaced hi mesh, then save the same image
    bpy.ops.object.select_all(action="DESELECT")
    hi.select_set(True)
    bpy.context.view_layer.objects.active = hi
    bpy.ops.object.bake(type="AO", margin=12, use_clear=True)
    img.filepath_raw = os.path.join(RAW, f"{family}_ao.png"); img.save()
    print("baked", family, "ao", flush=True)
    # height via emission
    nt = m.node_tree
    em = nt.nodes.new("ShaderNodeEmission")
    out = nt.nodes.get("Material Output")
    nt.links.new(height, em.inputs["Color"])
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    bpy.ops.object.select_all(action="DESELECT")
    low.select_set(True)
    bpy.context.view_layer.objects.active = low
    bpy.ops.object.bake(type="EMIT", margin=12, use_clear=True)
    img.filepath_raw = os.path.join(RAW, f"{family}_height.png"); img.save()
    print("baked", family, "height", flush=True)


for family, (size, rough, metal, strength, pattern) in FAMILIES.items():
    bake_family(family, size, rough, metal, strength, pattern)
print("BAKE DONE", flush=True)
