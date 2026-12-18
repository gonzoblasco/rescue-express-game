#!/usr/bin/env python3
"""
build_heroes_v2.py -- Rescue Express LOOK-V2 hero props, metres.

LV-05 art deliverable. Builds the toy-scale PBR heroes of the pilot:
  truck (demolition vehicle, articulated arm + ball)
  train locomotive + wagon (one GLB, tinted per car, cargo node)
  obstacle kits: roadblock (toy blocks), barrier (story book),
                 widewall (book row), blockade (block tower), drums (kit)
  rescue toy (plush duck + beacon + ring)

Style: stylised chunky toy in a photoreal room. Bevels, closed shells,
painted metal / rubber / chrome / paper / plush. Vertex colours carry the
livery; a handful of PBR families carry metallic/roughness so each static
part is 2-4 draw calls.

Axes: game local (x right, y up, z forward) -> glTF (x, y, z).
Authoring helper `g(x,y,z)` maps to Blender (x*S, -z*S, y*S), S=0.05.
The exporter is Y-up, so the GLB lands exactly in the engine's local frame.

Run:
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
    -P assets-v2/blender/build_heroes_v2.py [-- --render]
"""
import bpy
import bmesh
import math
import os
import sys
import json
import hashlib
import random
from mathutils import Vector, Euler

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "assets-v2", "heroes")
SHOTS = os.path.join(ROOT, "shots", "look-v2", "LV-05", "blender")
S = 0.05

# ------------------------------------------------------------------ palette
def srgb(hexv):
    h = hexv.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    def lin(x):
        return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4
    return tuple(lin(x) for x in c) + (1.0,)

PAL = {
    "teal": "1F7A7A", "teal_dark": "17575A", "cyan": "1FC5DC", "cyan_dark": "17A0B0",
    "rust": "8A2E14", "amber": "FFD23E", "cream": "FFF1D6", "ink": "241A12",
    "steel": "7A8794", "chrome": "C9D2DA", "rubber": "161616",
    "blue": "2B6FD6", "blue_dark": "1E4FA0", "red": "E85D4D", "red_dark": "B83A2E",
    "green": "2E9E6B", "green_dark": "1F6E4A", "pink": "F06A8A", "purple": "9B7ED9",
    "yellow": "F2B233", "yellow_hot": "FFC21A", "wood": "9A6535", "wood_dark": "5C3C23",
    "paper": "F4E8CE", "white": "FFFFFF", "mint": "A9F5D8", "orange": "F28B30",
    "glass": "5F97A8", "black": "0D0D0D", "brass": "C9A227",
}

# ------------------------------------------------------------------ materials
MATS = {}

def vcol_material(name, metallic, roughness, sheen=0.0, clearcoat=0.0, alpha=None,
                  emission=None, emission_strength=0.0, fixed_color=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes.get("Principled BSDF")
    if fixed_color is not None:
        b.inputs["Base Color"].default_value = srgb(fixed_color)
    else:
        attr = nt.nodes.new("ShaderNodeVertexColor")
        attr.layer_name = "Col"
        nt.links.new(attr.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Roughness"].default_value = roughness
    if "Sheen Weight" in b.inputs:
        b.inputs["Sheen Weight"].default_value = sheen
        b.inputs["Sheen Roughness"].default_value = 0.4
    if "Coat Weight" in b.inputs:
        b.inputs["Coat Weight"].default_value = clearcoat
        b.inputs["Coat Roughness"].default_value = 0.12
    if emission is not None:
        b.inputs["Emission Color"].default_value = srgb(emission)
        b.inputs["Emission Strength"].default_value = emission_strength
    if alpha is not None:
        b.inputs["Alpha"].default_value = alpha
        m.blend_method = 'BLEND'
    m["family"] = name.split("__")[0]
    MATS[name] = m
    return m


def make_materials():
    vcol_material("MAT_hero_paint__metal", 0.28, 0.30, clearcoat=0.55)
    vcol_material("MAT_hero_body__tint", 0.18, 0.34, clearcoat=0.45)
    vcol_material("MAT_hero_metal__raw", 0.92, 0.30)
    vcol_material("MAT_hero_chrome__trim", 1.0, 0.10, clearcoat=0.3)
    vcol_material("MAT_hero_rubber__tyre", 0.0, 0.88)
    vcol_material("MAT_hero_wood__painted", 0.0, 0.55, clearcoat=0.2)
    vcol_material("MAT_hero_paper__page", 0.0, 0.84)
    vcol_material("MAT_hero_plastic__toy", 0.0, 0.26, clearcoat=0.55)
    vcol_material("MAT_hero_plush__toy", 0.0, 0.94, sheen=0.65)
    vcol_material("MAT_hero_glass__lens", 0.08, 0.10, clearcoat=0.7,
                  emission="5F97A8", emission_strength=0.06)
    vcol_material("MAT_hero_emissive__warm", 0.0, 0.4, fixed_color=PAL["amber"],
                  emission="FFD9A0", emission_strength=4.0)
    vcol_material("MAT_hero_emissive__mint", 0.0, 0.4, fixed_color=PAL["mint"],
                  emission="8FFFD6", emission_strength=3.0)


# ------------------------------------------------------------------ primitives
ALL = []


def _apply(ob):
    bpy.ops.object.select_all(action='DESELECT')
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)


def _finish(ob, mat, color, bevel, segments, smooth_angle=35.0):
    _apply(ob)
    if bevel > 0:
        mod = ob.modifiers.new("bev", 'BEVEL')
        mod.width = bevel
        mod.segments = segments
        mod.limit_method = 'ANGLE'
        mod.angle_limit = math.radians(40)
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.modifier_apply(modifier=mod.name)
    me = ob.data
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    if not me.color_attributes.get("Col"):
        me.color_attributes.new(name="Col", type='FLOAT_COLOR', domain='POINT')
    ca = me.color_attributes["Col"]
    rgba = srgb(color) if isinstance(color, str) else color
    for d in ca.data:
        d.color = rgba
    me.materials.clear()
    me.materials.append(mat)
    for p in me.polygons:
        p.use_smooth = True
    # smooth-by-angle keeps bevel highlights crisp and flats flat
    try:
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth_angle))
    except Exception:
        pass
    ALL.append(ob)
    return ob


def gbox(name, size, pos, mat, color, bevel=0.0012, segments=2, rot=(0, 0, 0),
         smooth_angle=35.0):
    """size = (x,y,z) game units; pos = game (x,y,z)."""
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(pos[0] * S, -pos[2] * S, pos[1] * S))
    ob = bpy.context.object
    ob.name = name
    ob.scale = (size[0] * S, size[2] * S, size[1] * S)
    ob.rotation_mode = 'XYZ'
    ob.rotation_euler = Euler((math.radians(rot[0]), math.radians(rot[1]),
                               math.radians(rot[2])), 'XYZ')
    return _finish(ob, mat, color, bevel * S, segments, smooth_angle)


def gcyl(name, r, depth, pos, mat, color, axis='Y', verts=12, bevel=0.0008,
         segments=2, rot=(0, 0, 0), smooth_angle=35.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r * S, depth=depth * S,
                                        location=(pos[0] * S, -pos[2] * S, pos[1] * S))
    ob = bpy.context.object
    ob.name = name
    ob.rotation_mode = 'XYZ'
    if axis == 'Y':
        ob.rotation_euler = (0, 0, 0)
    elif axis == 'Z':
        ob.rotation_euler = (math.radians(90), 0, 0)
    elif axis == 'X':
        ob.rotation_euler = (0, math.radians(90), 0)
    if rot != (0, 0, 0):
        er = Euler((math.radians(rot[0]), math.radians(rot[1]), math.radians(rot[2])), 'XYZ')
        ob.rotation_euler.rotate(er)
    return _finish(ob, mat, color, bevel * S, segments, smooth_angle)


def gsphere(name, r, pos, mat, color, seg=12, rings=6, scale=(1, 1, 1),
            smooth_angle=60.0, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, radius=r * S,
                                         location=(pos[0] * S, -pos[2] * S, pos[1] * S))
    ob = bpy.context.object
    ob.name = name
    ob.scale = (scale[0], scale[2], scale[1])
    ob.rotation_mode = 'XYZ'
    ob.rotation_euler = Euler((math.radians(rot[0]), math.radians(rot[1]),
                               math.radians(rot[2])), 'XYZ')
    return _finish(ob, mat, color, 0.0, 1, smooth_angle)


def gtorus(name, major, minor, pos, mat, color, axis='Y', seg=24, minor_seg=10,
           rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=major * S, minor_radius=minor * S,
                                     major_segments=seg, minor_segments=minor_seg,
                                     location=(pos[0] * S, -pos[2] * S, pos[1] * S))
    ob = bpy.context.object
    ob.name = name
    ob.rotation_mode = 'XYZ'
    if axis == 'Z':
        ob.rotation_euler = (math.radians(90), 0, 0)
    elif axis == 'X':
        ob.rotation_euler = (0, math.radians(90), 0)
    er = Euler((math.radians(rot[0]), math.radians(rot[1]), math.radians(rot[2])), 'XYZ')
    ob.rotation_euler.rotate(er)
    return _finish(ob, mat, color, 0.0, 1, 55)


def gtext(name, body, size, pos, mat, color, rot=(0, 0, 0), extrude=0.03):
    """Extruded lettering in game units, lying on +Z face by default."""
    bpy.ops.object.text_add(location=(0, 0, 0))
    ob = bpy.context.object
    ob.name = name
    ob.data.body = body
    ob.data.size = size * S
    ob.data.extrude = extrude * S
    ob.data.bevel_depth = 0.0
    ob.data.align_x = 'CENTER'
    ob.data.align_y = 'CENTER'
    ob.rotation_mode = 'XYZ'
    # text is authored in XY plane facing +Z (Blender). Rotate into +Z game
    # (Blender -Y), then apply the extra rotation.
    ob.rotation_euler = (math.radians(90), 0, 0)
    er = Euler((math.radians(rot[0]), math.radians(rot[1]), math.radians(rot[2])), 'XYZ')
    ob.rotation_euler.rotate(er)
    ob.location = (pos[0] * S, -pos[2] * S, pos[1] * S)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.convert(target='MESH')
    # Extruded glyphs arrive with duplicate verts and open caps; close them so
    # every hero shell is manifold (outline experiment requirement).
    me = ob.data
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.00001)
    bmesh.ops.holes_fill(bm, edges=bm.edges)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    return _finish(ob, mat, color, 0.0, 1, 40)


def join(objs, name):
    objs = [o for o in objs if o is not None]
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    ob = bpy.context.object
    ob.name = name
    return ob


def gtri(name, pts, z, thick, mat, color, bevel=0.001, segments=1):
    """Flat triangular prism facing +Z game at depth z (game units)."""
    z0, z1 = z, z + thick
    verts = [(p[0] * S, -z0 * S, p[1] * S) for p in pts]
    verts += [(p[0] * S, -z1 * S, p[1] * S) for p in pts]
    faces = [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return _finish(ob, mat, color, bevel * S, segments, 40)


def gwedge_x(name, pts_zy, x0, x1, mat, color, bevel=0.001, segments=1):
    """Prism extruded along game X; pts_zy = triangle in the (z, y) plane.

    Used for the plate teeth so the blade tapers in side view instead of
    reading as a row of cubes.
    """
    verts = []
    for xx in (x0, x1):
        for (pz, py) in pts_zy:
            verts.append((xx * S, -pz * S, py * S))
    faces = [(0, 1, 2), (5, 4, 3),
             (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return _finish(ob, mat, color, bevel * S, segments, 40)


def empt(name, parent=None):
    e = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(e)
    e.empty_display_size = 0.01
    if parent:
        e.parent = parent
    return e


def empt_at(name, pos, parent=None):
    e = empt(name, parent)
    # game (x,y,z) -> Blender (x, -z, y)
    e.location = (pos[0] * S, -pos[2] * S, pos[1] * S)
    return e


def parent_keep(ob, parent):
    ob.parent = parent
    ob.matrix_parent_inverse.identity()


# ------------------------------------------------------------------ truck
def wheel(name, x, z, r=0.62, width=0.52):
    parts = []
    tyre = gcyl(name + "_tyre", r, width, (x, r, z), MATS["MAT_hero_rubber__tyre"],
                PAL["rubber"], axis='X', verts=24, bevel=0.11, segments=3)
    parts.append(tyre)
    # shoulder ring + sidewall ring: chunky toy tyre
    parts.append(gtorus(name + "_sidewall", r * 0.78, width * 0.12, (x, r, z),
                        MATS["MAT_hero_rubber__tyre"], PAL["black"], axis='X',
                        seg=24, minor_seg=8))
    parts.append(gtorus(name + "_shoulder", r * 0.97, width * 0.07, (x, r, z),
                        MATS["MAT_hero_rubber__tyre"], PAL["black"], axis='X',
                        seg=24, minor_seg=6))
    # tread lugs: a real pattern, not a smooth cylinder. Two staggered rows
    # read as rubber at gameplay distance and break the tyre silhouette.
    for k in range(12):
        a = k / 12 * math.tau + (0.13 if k % 2 else 0.0)
        rr = r * 1.0
        parts.append(gbox(
            name + f"_tread{k}", (width * 0.88, .09, .26),
            (x, r + math.cos(a) * rr, z + math.sin(a) * rr),
            MATS["MAT_hero_rubber__tyre"], PAL["black"],
            bevel=.028, segments=1, rot=(math.degrees(a), 0, 0)))
    hub = gcyl(name + "_hub", r * 0.46, width * 1.04, (x, r, z),
               MATS["MAT_hero_metal__raw"], PAL["steel"], axis='X', verts=16,
               bevel=0.06, segments=2)
    parts.append(hub)
    parts.append(gtorus(name + "_hubring", r * 0.47, width * 0.035,
                        (x, r, z), MATS["MAT_hero_chrome__trim"], PAL["chrome"],
                        axis='X', seg=18, minor_seg=5))
    parts.append(gcyl(name + "_cap", r * 0.22, width * 1.12, (x, r, z),
                      MATS["MAT_hero_chrome__trim"], PAL["chrome"], axis='X',
                      verts=12, bevel=0.03, segments=2))
    for k in range(6):
        a = k / 6 * math.tau
        parts.append(gcyl(name + f"_lug{k}", r * 0.055, width * 1.14,
                          (x + 0, r + math.sin(a) * r * 0.36, z + math.cos(a) * r * 0.36),
                          MATS["MAT_hero_chrome__trim"], PAL["chrome"], axis='X',
                          verts=8, bevel=0.0, segments=1))
    return parts


def build_truck():
    root = empt("truck_root")
    body = empt("body", root)
    parts = []
    paint = MATS["MAT_hero_paint__metal"]
    chrome = MATS["MAT_hero_chrome__trim"]
    metal = MATS["MAT_hero_metal__raw"]
    glass = MATS["MAT_hero_glass__lens"]
    wood = MATS["MAT_hero_wood__painted"]

    # chassis: rounded slab with a slight wedge nose
    parts.append(gbox("chassis", (2.34, .72, 4.55), (0, .92, 0), paint, PAL["teal"],
                      bevel=.17, segments=3))
    parts.append(gbox("chassis_skirt", (2.16, .28, 4.3), (0, .58, 0), paint,
                      PAL["teal_dark"], bevel=.09, segments=3))
    # side rails / fenders: rounded pods over the wheels
    for sx in (-1, 1):
        for z in (1.55, -1.55):
            parts.append(gbox(f"fender_{sx}_{z}", (.5, .46, 1.36),
                              (sx * 1.2, .88, z), paint, PAL["teal_dark"],
                              bevel=.19, segments=3))
        # running board with diamond-tread ribs
        parts.append(gbox(f"board_{sx}", (.22, .1, 2.7), (sx * 1.24, .52, 0),
                          metal, PAL["steel"], bevel=.02, segments=1))
        for i in range(7):
            parts.append(gbox(f"tread_{sx}_{i}", (.16, .035, .2),
                              (sx * 1.245, .585, -1.15 + i * .38), metal,
                              PAL["chrome"], bevel=.006, segments=1))
    # cab: lower shell + rounded greenhouse, so the silhouette is a toy cab
    # and not a box on a slab.
    parts.append(gbox("cab", (2.02, .74, 1.62), (0, 1.76, .58), paint, PAL["cyan"],
                      bevel=.14, segments=3))
    parts.append(gbox("cab_shoulder", (1.94, .40, 1.52), (0, 2.28, .60), paint,
                      PAL["cyan"], bevel=.19, segments=3))
    # A-pillars lean the greenhouse back over the windscreen
    for sx in (-1, 1):
        parts.append(gbox(f"apillar_{sx}", (.14, .46, .16), (sx * .95, 2.30, 1.30),
                          paint, PAL["cyan_dark"], bevel=.05, segments=2,
                          rot=(-.42, 0, 0)))
    parts.append(gbox("cab_back", (1.9, .62, .5), (0, 2.02, -.15), paint,
                      PAL["cyan_dark"], bevel=.08, segments=2))
    parts.append(gbox("windscreen", (1.70, .46, .10), (0, 2.10, 1.405), glass,
                      PAL["glass"], bevel=.04, segments=2, rot=(-.16, 0, 0)))
    # window frame: four cream bars that never sit over the glass
    for nm, sz, off in (("top", (1.86, .09, .10), (0, .24, -.02)),
                        ("bot", (1.86, .09, .10), (0, -.24, .02)),
                        ("l", (.10, .56, .10), (-.88, 0, 0)),
                        ("r", (.10, .56, .10), (.88, 0, 0))):
        parts.append(gbox("wsframe_" + nm, sz,
                          (off[0], 2.10 + off[1], 1.405 + off[2]),
                          paint, PAL["cream"], bevel=.025, segments=2,
                          rot=(-.16, 0, 0)))
    # sun visor over the glass
    parts.append(gbox("visor", (1.86, .12, .22), (0, 2.36, 1.47), paint,
                      PAL["cyan_dark"], bevel=.05, segments=2, rot=(-.16, 0, 0)))
    # door seam + chrome handle on each side
    for sx in (-1, 1):
        parts.append(gbox(f"doorseam_{sx}", (.05, .62, .05),
                          (sx * 1.01, 1.80, .02), paint, PAL["teal_dark"],
                          bevel=.012))
        parts.append(gcyl(f"doorhandle_{sx}", .045, .24, (sx * 1.04, 1.96, .44),
                          MATS["MAT_hero_chrome__trim"], PAL["chrome"],
                          axis='Y', verts=8))
    for sx in (-1, 1):
        parts.append(gbox(f"sidewin_{sx}", (.10, .42, 1.12),
                          (sx * 1.02, 2.06, .52), glass, PAL["glass"],
                          bevel=.03, segments=2))
        for nm, sz, off in (("top", (.12, .08, 1.22), (0, .23, 0)),
                            ("bot", (.12, .08, 1.22), (0, -.23, 0)),
                            ("f", (.12, .5, .08), (0, 0, .58)),
                            ("b", (.12, .5, .08), (0, 0, -.58))):
            parts.append(gbox(f"sideframe_{sx}_{nm}", sz,
                              (sx * 1.03, 2.06 + off[1], .52 + off[2]),
                              paint, PAL["cream"], bevel=.015, segments=2))
        parts.append(gbox(f"mirror_arm_{sx}", (.05, .05, .3),
                          (sx * 1.16, 2.26, 1.4), metal, PAL["steel"], bevel=.01))
        parts.append(gbox(f"mirror_{sx}", (.24, .16, .1),
                          (sx * 1.3, 2.33, 1.46), chrome, PAL["chrome"],
                          bevel=.02, segments=2))
    # grille: dark backing with chrome slats, under the windscreen
    parts.append(gbox("grille_back", (.8, .3, .1), (0, 1.62, 1.40), paint,
                      PAL["teal_dark"], bevel=.03, segments=2))
    for i in range(3):
        parts.append(gbox(f"grille_slat{i}", (.68, .045, .07),
                          (0, 1.60 + (i - 1) * .1, 1.415), chrome, PAL["chrome"],
                          bevel=.018, segments=2))
    # cab roof lip + beacon
    parts.append(gbox("roof_lip", (2.12, .12, 1.66), (0, 2.4, .58), paint,
                      PAL["teal_dark"], bevel=.04, segments=2))
    parts.append(gtorus("roof_rail", 1.02, .035, (0, 2.47, .58), chrome,
                        PAL["chrome"], axis='Y', seg=28, minor_seg=5))
    parts.append(gcyl("beacon_base", .17, .1, (0, 2.49, .3), chrome, PAL["chrome"],
                      axis='Y', verts=14, bevel=.02))
    parts.append(gcyl("beacon_lens", .13, .18, (0, 2.6, .3), MATS["MAT_hero_emissive__warm"],
                      PAL["amber"], axis='Y', verts=14, bevel=.0))
    # front plate: angled hazard blade with teeth
    parts.append(gbox("plate", (3.0, 1.2, .26), (0, .82, 2.62), paint, PAL["amber"],
                      bevel=.06, segments=2, rot=(-.24, 0, 0)))
    for i in range(-2, 3):
        # wedge blades: tapered in side view (not cubes), chrome tip
        parts.append(gwedge_x(f"tooth_{i}", [(2.54, .56), (3.04, .32), (2.54, .10)],
                              i * .62 - .17, i * .62 + .17,
                              metal, PAL["ink"], bevel=.02, segments=1))
        parts.append(gwedge_x(f"tooth_tip_{i}", [(3.00, .34), (3.07, .31), (3.00, .28)],
                              i * .62 - .16, i * .62 + .16,
                              MATS["MAT_hero_chrome__trim"], PAL["chrome"],
                              bevel=.008, segments=1))
    parts.append(gbox("plate_edge", (3.02, .1, .12), (0, .24, 2.79),
                      MATS["MAT_hero_chrome__trim"], PAL["chrome"],
                      bevel=.03, segments=2, rot=(-.24, 0, 0)))
    parts.append(gbox("plate_back", (2.2, .2, .4), (0, .95, 2.4), paint,
                      PAL["rust"], bevel=.05, segments=2))
    # headlights + bumper
    for sx in (-1, 1):
        parts.append(gcyl(f"lamp_ring_{sx}", .2, .12, (sx * .78, 1.28, 2.28), chrome,
                          PAL["chrome"], axis='Z', verts=12, bevel=.02))
        parts.append(gcyl(f"lamp_{sx}", .15, .14, (sx * .78, 1.28, 2.31),
                          MATS["MAT_hero_emissive__warm"], PAL["cream"],
                          axis='Z', verts=12, bevel=.0))
    parts.append(gbox("bumper", (2.3, .26, .22), (0, .68, 2.32), metal,
                      PAL["steel"], bevel=.05, segments=2))
    # bed / toolbox
    parts.append(gbox("bed", (2.2, .5, 1.66), (0, 1.4, -1.55), wood, PAL["wood"],
                      bevel=.08, segments=2))
    for i in range(4):
        parts.append(gbox(f"bed_rib{i}", (.14, .1, 1.62), (-.84 + i * .56, 1.68, -1.55),
                          metal, PAL["steel"], bevel=.02))
    parts.append(gbox("crate", (.86, .6, .86), (-.5, 1.98, -1.62), wood, PAL["wood_dark"],
                      bevel=.05, segments=2))
    parts.append(gbox("crate_lid", (.9, .1, .9), (-.5, 2.31, -1.62), paint, PAL["rust"],
                      bevel=.03, segments=2))
    # fuel tank + exhaust stack
    parts.append(gcyl("tank", .34, 1.24, (-.84, 1.02, -.72), chrome, PAL["chrome"],
                      axis='Z', verts=14, bevel=.05, segments=2))
    for sx in (-1, 1):
        parts.append(gcyl(f"tank_band_{sx}", .355, .07, (-.84, 1.02, -.72 + sx * .38),
                          metal, PAL["steel"], axis='Z', verts=14))
    parts.append(gcyl("stack", .14, 1.3, (.86, 2.02, -.55), metal, PAL["ink"],
                      axis='Y', verts=14, bevel=.02))
    parts.append(gcyl("stack_tip", .2, .18, (.86, 2.7, -.55), chrome, PAL["chrome"],
                      axis='Y', verts=14, bevel=.03))
    # rear: bumper, lamps, tow hook, mud flaps
    parts.append(gbox("rear_bumper", (2.26, .24, .22), (0, .62, -2.36), metal,
                      PAL["steel"], bevel=.06, segments=2))
    for sx in (-1, 1):
        parts.append(gcyl(f"taillamp_ring_{sx}", .17, .1, (sx * .8, 1.0, -2.34),
                          chrome, PAL["chrome"], axis='Z', verts=12, bevel=.02))
        parts.append(gcyl(f"taillamp_{sx}", .12, .12, (sx * .8, 1.0, -2.37),
                          MATS["MAT_hero_emissive__warm"], PAL["amber"],
                          axis='Z', verts=12, bevel=.0))
        parts.append(gbox(f"mudflap_{sx}", (.5, .52, .05), (sx * 1.22, .52, -2.02),
                          MATS["MAT_hero_rubber__tyre"], PAL["black"],
                          bevel=.03, segments=2))
    parts.append(gbox("tow_hook", (.3, .16, .5), (0, .5, -2.58), metal, PAL["ink"],
                      bevel=.05, segments=2))
    parts.append(gtorus("tow_ring", .17, .05, (0, .5, -2.82), chrome, PAL["chrome"],
                        axis='Y', seg=16, minor_seg=6))
    # rescue emblem: door discs + roof disc (cross-in-circle)
    for sx in (-1, 1):
        parts.append(gcyl(f"emblem_{sx}", .4, .05, (sx * 1.03, 1.55, .42), paint,
                          PAL["cream"], axis='X', verts=14, bevel=.01))
        parts.append(gbox(f"emblem_v_{sx}", (.04, .42, .1), (sx * 1.06, 1.55, .42),
                          paint, PAL["teal"], bevel=.005))
        parts.append(gbox(f"emblem_h_{sx}", (.04, .1, .42), (sx * 1.06, 1.55, .42),
                          paint, PAL["teal"], bevel=.005))
    parts.append(gcyl("emblem_roof", .34, .05, (0, 2.46, -.6), paint, PAL["cream"],
                      axis='Y', verts=14, bevel=.01))
    parts.append(gbox("emblem_roof_h", (.42, .05, .1), (0, 2.49, -.6), paint,
                      PAL["teal"], bevel=.005))
    parts.append(gbox("emblem_roof_v", (.1, .05, .42), (0, 2.49, -.6), paint,
                      PAL["teal"], bevel=.005))
    # hazard stripe on the plate face
    for i in range(-2, 3):
        parts.append(gbox(f"hazard_{i}", (.38, .05, .7), (i * .56, 1.02, 2.74), paint,
                          PAL["ink"] if i % 2 else PAL["amber"], bevel=.006,
                          rot=(-.24, 0, .5)))
    body_mesh = join(parts, "body_mesh")
    parent_keep(body_mesh, body)

    # wheels: one merged static mesh (toy scale loses spin anyway)
    wparts = []
    for i, (x, z) in enumerate(((-1.25, 1.55), (1.25, 1.55), (-1.25, -1.55), (1.25, -1.55))):
        wparts += wheel(f"wheel{i}", x, z)
    wheels = join(wparts, "wheels")
    parent_keep(wheels, root)

    # arm: yaw -> pitch -> chain/ball, local transforms copied from v1
    yaw = empt_at("arm_yaw", (0, 2.75, -.35), body)
    yparts = []
    yparts.append(gcyl("pedestal", .72, .55, (0, -.62, 0), paint, PAL["rust"],
                       axis='Y', verts=14, bevel=.06, segments=2))
    yparts.append(gcyl("turret_ring", .66, .5, (0, -.05, 0), metal, PAL["steel"],
                       axis='Y', verts=12, bevel=.05, segments=2))
    yparts.append(gcyl("turret_ring2", .56, .18, (0, .2, 0), chrome, PAL["chrome"],
                       axis='Y', verts=12, bevel=.02))
    yparts.append(gbox("pivot_house", (1.0, .62, 1.0), (0, .28, -.15), paint,
                       PAL["cyan_dark"], bevel=.1, segments=2))
    for k in range(8):
        a = k / 8 * math.tau
        yparts.append(gcyl(f"ring_bolt{k}", .05, .08,
                           (math.sin(a) * .62, .19, math.cos(a) * .62), chrome,
                           PAL["chrome"], axis='Y', verts=8))
    ymesh = join(yparts, "arm_yaw_mesh")
    parent_keep(ymesh, yaw)

    pitch = empt_at("arm_pitch", (0, .34, .1), yaw)
    pparts = []
    R = 6.2
    pparts.append(gbox("boom_main", (.64, .74, R * .52), (0, 0, R * .26), paint,
                       PAL["cyan"], bevel=.08, segments=2))
    pparts.append(gbox("boom_fore", (.54, .58, R * .55), (0, .06, R * .72), paint,
                       PAL["cyan_dark"], bevel=.07, segments=2))
    pparts.append(gbox("counterweight", (.92, .52, .8), (0, 0, -.6), paint,
                       PAL["rust"], bevel=.1, segments=2))
    pparts.append(gcyl("hinge", .18, .9, (0, .28, R * .3), metal, PAL["ink"],
                       axis='X', verts=14, bevel=.02))
    # hydraulic ram
    pparts.append(gcyl("ram_barrel", .12, 1.0, (-.34, -.14, R * .35), paint,
                       PAL["rust"], axis='Z', verts=12, bevel=.02))
    pparts.append(gcyl("ram_rod", .07, .9, (-.34, -.14, R * .6), chrome, PAL["chrome"],
                       axis='Z', verts=10, bevel=.0))
    # warning chevrons on the boom sides
    for sx in (-1, 1):
        for i in range(3):
            pparts.append(gbox(f"chev_{sx}_{i}", (.03, .18, .34),
                               (sx * .345, .02, R * .18 + i * .5), paint, PAL["amber"],
                               bevel=.005, rot=(0, 0, 0)))
    pmesh = join(pparts, "arm_pitch_mesh")
    parent_keep(pmesh, pitch)

    chain = empt_at("chain", (0, -.12, R), pitch)
    cparts = []
    cparts.append(gcyl("chain_collar", .09, .18, (0, -.2, 0), metal, PAL["steel"],
                       axis='Y', verts=12, bevel=.015))
    for i in range(5):
        y = -.34 - i * .12
        cparts.append(gtorus(f"link{i}", .075, .022, (0, y, 0), chrome, PAL["chrome"],
                             axis='Y' if i % 2 == 0 else 'Z', seg=12, minor_seg=6))
    cparts.append(gbox("collar", (.56, .26, .56), (0, -.72, 0), paint, PAL["cyan_dark"],
                       bevel=.05, segments=2))
    # wrecking ball: radius .74, centre local (0,-1.5,0)
    cparts.append(gsphere("ball", .74, (0, -1.5, 0), metal, PAL["steel"],
                          seg=24, rings=16, smooth_angle=80))
    cparts.append(gtorus("ball_seam", .735, .018, (0, -1.5, 0), chrome, PAL["chrome"],
                         axis='Y', seg=32, minor_seg=6))
    cparts.append(gcyl("ball_neck", .16, .18, (0, -.78, 0), chrome, PAL["chrome"],
                       axis='Y', verts=14, bevel=.02))
    cmesh = join(cparts, "chain_mesh")
    parent_keep(cmesh, chain)

    return root


# ------------------------------------------------------------------ train
def emblem_parts(prefix, r, pos, axis, parts, paint):
    """Cross-in-circle relief, authored facing +Z for axis 'Z'."""
    if axis == 'Z':
        parts.append(gcyl(prefix + "_disc", r, .04, (pos[0], pos[1], pos[2]), paint,
                          PAL["cream"], axis='Z', verts=14, bevel=.01))
        parts.append(gbox(prefix + "_v", (.1, r * 1.5, .05), pos, paint, PAL["teal"],
                          bevel=.005))
        parts.append(gbox(prefix + "_h", (r * 1.5, .1, .05), pos, paint, PAL["teal"],
                          bevel=.005))
    elif axis == 'X':
        parts.append(gcyl(prefix + "_disc", r, .04, pos, paint, PAL["cream"],
                          axis='X', verts=14, bevel=.01))
        parts.append(gbox(prefix + "_v", (.05, r * 1.5, .1), pos, paint, PAL["teal"],
                          bevel=.005))
        parts.append(gbox(prefix + "_h", (.05, .1, r * 1.5), pos, paint, PAL["teal"],
                          bevel=.005))
    else:  # roof: flat cross lying on the horizontal plane
        parts.append(gcyl(prefix + "_disc", r, .04, pos, paint, PAL["cream"],
                          axis='Y', verts=14, bevel=.01))
        parts.append(gbox(prefix + "_v", (.1, .05, r * 1.5), pos, paint, PAL["teal"],
                          bevel=.005))
        parts.append(gbox(prefix + "_h", (r * 1.5, .05, .1), pos, paint, PAL["teal"],
                          bevel=.005))


def loco_wheel(x, z, r=.5, width=.36):
    parts = []
    parts.append(gcyl(f"lw_tyre_{x}_{z}", r, width, (x, r, z),
                      MATS["MAT_hero_metal__raw"], PAL["ink"], axis='X', verts=18,
                      bevel=.08, segments=2))
    parts.append(gtorus(f"lw_flange_{x}_{z}", r * .82, .05, (x, r, z),
                        MATS["MAT_hero_metal__raw"], PAL["steel"], axis='X',
                        seg=22, minor_seg=6))
    # white tyre wall (toy train wheel) so the wheel reads at 720p
    parts.append(gtorus(f"lw_wall_{x}_{z}", r * .62, .045, (x, r, z),
                        MATS["MAT_hero_paint__metal"], PAL["cream"], axis='X',
                        seg=24, minor_seg=6))
    parts.append(gcyl(f"lw_hub_{x}_{z}", r * .40, width * 1.08, (x, r, z),
                      MATS["MAT_hero_paint__metal"], PAL["red"], axis='X', verts=14,
                      bevel=.03, segments=2))
    parts.append(gcyl(f"lw_cap_{x}_{z}", r * .16, width * 1.2, (x, r, z),
                      MATS["MAT_hero_chrome__trim"], PAL["chrome"], axis='X', verts=12))
    # five spokes + a chrome rim: reads as a wheel, not a disc
    for k in range(5):
        a = k / 5 * math.tau
        parts.append(gbox(f"lw_spoke_{x}_{z}_{k}", (.055, r * .68, .09),
                          (x, r + math.cos(a) * r * .31, z + math.sin(a) * r * .31),
                          MATS["MAT_hero_paint__metal"], PAL["cream"], bevel=.012,
                          rot=(math.degrees(a), 0, 0)))
    parts.append(gtorus(f"lw_rim_{x}_{z}", r * .40, .035, (x, r, z),
                        MATS["MAT_hero_chrome__trim"], PAL["chrome"], axis='X',
                        seg=20, minor_seg=5))
    return parts


def build_loco():
    root = empt("loco_root")
    body = empt("body", root)
    parts = []
    paint = MATS["MAT_hero_paint__metal"]
    chrome = MATS["MAT_hero_chrome__trim"]
    metal = MATS["MAT_hero_metal__raw"]
    glass = MATS["MAT_hero_glass__lens"]
    brass = MATS["MAT_hero_paint__metal"]
    wood = MATS["MAT_hero_wood__painted"]

    # footplate + buffer beams
    parts.append(gbox("footplate", (2.5, .62, 5.6), (0, .86, 0), paint, PAL["red"],
                      bevel=.1, segments=2))
    parts.append(gbox("footplate_trim", (2.56, .16, 5.3), (0, .58, 0), paint,
                      PAL["red_dark"], bevel=.04, segments=2))
    for z, nm in ((2.86, "buffer_f"), (-2.92, "buffer_b")):
        parts.append(gbox(nm, (2.2, .3, .18), (0, .82, z), metal, PAL["steel"],
                          bevel=.04, segments=2))
        for sx in (-1, 1):
            parts.append(gcyl(nm + f"_{sx}", .14, .16, (sx * .7, .82, z), chrome,
                              PAL["chrome"], axis='Z', verts=12, bevel=.02))
    # boiler, smokebox, bands
    parts.append(gcyl("boiler", .95, 2.9, (0, 1.95, 1.0), paint, PAL["blue"],
                      axis='Z', verts=24, bevel=.04, segments=2))
    for i, z in enumerate((.25, .9, 1.55)):
        parts.append(gtorus(f"band{i}", .958, .055, (0, 1.95, z), chrome, PAL["brass"],
                            axis='Z', seg=28, minor_seg=6))
    parts.append(gcyl("smokebox", 1.0, .35, (0, 1.95, 2.55), paint, PAL["blue_dark"],
                      axis='Z', verts=24, bevel=.05, segments=2))
    parts.append(gcyl("smokebox_door", .88, .1, (0, 1.95, 2.74), paint, PAL["red_dark"],
                      axis='Z', verts=22, bevel=.04, segments=2))
    parts.append(gcyl("door_handle", .08, .5, (0, 1.95, 2.8), chrome, PAL["chrome"],
                      axis='X', verts=10))
    parts.append(gbox("door_hinge", (.16, .5, .1), (-.6, 1.95, 2.78), metal, PAL["steel"],
                      bevel=.02))
    # chimney with flared cap
    parts.append(gcyl("funnel", .42, .95, (0, 3.25, 2.1), paint, PAL["ink"],
                      axis='Y', verts=18, bevel=.03, segments=2))
    parts.append(gcyl("funnel_cap", .56, .28, (0, 3.78, 2.1), paint, PAL["ink"],
                      axis='Y', verts=18, bevel=.05, segments=2))
    parts.append(gcyl("funnel_lip", .62, .1, (0, 3.94, 2.1), chrome, PAL["chrome"],
                      axis='Y', verts=18, bevel=.02))
    # headlamp
    parts.append(gcyl("lamp_box", .34, .38, (0, 2.18, 2.76), paint, PAL["blue_dark"],
                      axis='Z', verts=12, bevel=.03))
    parts.append(gcyl("lamp_lens", .26, .1, (0, 2.18, 2.98), MATS["MAT_hero_emissive__warm"],
                      PAL["cream"], axis='Z', verts=12, bevel=.01))
    parts.append(gtorus("lamp_ring", .3, .035, (0, 2.18, 2.96), chrome, PAL["chrome"],
                        axis='Z', seg=18, minor_seg=5))
    # dome + whistle + safety valves
    parts.append(gsphere("dome", .36, (0, 3.0, .55), brass, PAL["brass"], seg=18,
                         rings=10, scale=(1, 1.15, 1)))
    parts.append(gcyl("bell_bracket", .06, .22, (0, 3.1, -.2), metal, PAL["steel"],
                      axis='Y', verts=8, bevel=.01))
    parts.append(gsphere("bell", .19, (0, 3.2, -.2), brass, PAL["brass"], seg=16,
                         rings=8, scale=(1, 1.25, 1)))
    parts.append(gcyl("whistle", .08, .3, (0, 3.28, .9), chrome, PAL["chrome"],
                      axis='Y', verts=10, bevel=.01))
    parts.append(gcyl("valve", .1, .22, (.3, 3.05, 1.5), chrome, PAL["chrome"],
                      axis='Y', verts=10, bevel=.01))
    # cab: walls, roof, windows with frames
    parts.append(gbox("cab", (2.5, 2.0, 1.85), (0, 2.32, -1.85), paint, PAL["red"],
                      bevel=.1, segments=2))
    parts.append(gbox("cab_inner", (2.28, 1.72, 1.66), (0, 2.38, -1.85), paint,
                      PAL["red_dark"], bevel=.04, segments=2))
    for sx in (-1, 1):
        parts.append(gbox(f"cabwin_{sx}", (.1, .66, 1.02), (sx * 1.27, 2.62, -1.78),
                          glass, PAL["glass"], bevel=.03, segments=2))
        # four thin frame bars around the glass, never covering it
        for nm, sz, off in (
                ("top", (.12, .1, 1.18), (0, .42, 0)),
                ("bot", (.12, .1, 1.18), (0, -.42, 0)),
                ("front", (.12, .82, .1), (0, 0, .46)),
                ("back", (.12, .82, .1), (0, 0, -.46))):
            parts.append(gbox(f"cabframe_{sx}_{nm}", sz,
                              (sx * 1.29, 2.62 + off[1], -1.78 + off[2]),
                              paint, PAL["cream"], bevel=.02, segments=2))
    parts.append(gbox("cab_front", (1.5, .9, .1), (0, 2.55, -1.05), paint,
                      PAL["red_dark"], bevel=.02))
    parts.append(gbox("roof", (2.7, .32, 2.0), (0, 3.5, -1.85), paint, PAL["blue_dark"],
                      bevel=.14, segments=3))
    # domed toy roof: a flattened sphere caps the box so the cab silhouette
    # is curved from every angle instead of a slab.
    parts.append(gsphere("roof_cap", .35, (0, 3.55, -1.85), paint, PAL["blue_dark"],
                         seg=28, rings=12, scale=(3.86, .44, 3.0)))
    # roof + door emblems
    emblem_parts("emblem_roof", .5, (0, 3.755, -1.85), 'Y', parts, paint)
    for sx in (-1, 1):
        emblem_parts(f"emblem_door{sx}", .4, (sx * 1.26, 2.25, -1.85), 'X', parts, paint)
    # running boards + handrails + steps
    for sx in (-1, 1):
        parts.append(gbox(f"runboard_{sx}", (.26, .12, 3.7), (sx * 1.3, 1.3, .45),
                          paint, PAL["cream"], bevel=.03, segments=2))
        for z in (1.4, .4, -.6):
            parts.append(gcyl(f"handrail_{sx}_{z}", .035, .9, (sx * 1.36, 1.7, z),
                              chrome, PAL["chrome"], axis='Y', verts=8))
        for k in range(3):
            parts.append(gbox(f"step_{sx}_{k}", (.44, .1, .5), (sx * 1.38, .48 - k * .16,
                                                                 1.9 - k * .25), metal,
                              PAL["steel"], bevel=.02))
    # cowcatcher: wedge with slats
    parts.append(gbox("cowcatcher", (2.4, .5, .7), (0, .42, 2.95), metal, PAL["steel"],
                      bevel=.03, segments=2, rot=(-.5, 0, 0)))
    for i in range(5):
        parts.append(gbox(f"cow_slat{i}", (.1, .5, .7), (-.9 + i * .45, .38, 3.05),
                          metal, PAL["ink"], bevel=.01, rot=(-.5, 0, 0)))
    # side rods / motion (static, merged wheels)
    for sx in (-1, 1):
        parts.append(gbox(f"rod_{sx}", (.08, .16, 2.9), (sx * 1.18, .52, .0), chrome,
                          PAL["chrome"], bevel=.02))
    # small coal bunker behind cab
    parts.append(gbox("bunker", (1.8, .9, .7), (0, 1.5, -2.55), paint, PAL["red_dark"],
                      bevel=.06, segments=2))
    for i, (bx, bz, br) in enumerate(((-.45, -2.5, .22), (.1, -2.62, .18),
                                      (.5, -2.45, .2), (.25, -2.3, .15))):
        parts.append(gsphere(f"coal{i}", br, (bx, 2.0, bz), metal, PAL["ink"],
                             seg=10, rings=6))
    body_mesh = join(parts, "body_mesh")
    parent_keep(body_mesh, body)

    wparts = []
    for x in (-1.05, 1.05):
        for z in (1.5, -1.5):
            wparts += loco_wheel(x, z)
    wheels = join(wparts, "wheels")
    parent_keep(wheels, root)
    return root


def build_wagon():
    root = empt("wagon_root")
    body = empt("body", root)
    parts = []
    paint = MATS["MAT_hero_paint__metal"]
    bodytint = MATS["MAT_hero_body__tint"]
    chrome = MATS["MAT_hero_chrome__trim"]
    metal = MATS["MAT_hero_metal__raw"]
    glass = MATS["MAT_hero_glass__lens"]
    wood = MATS["MAT_hero_wood__painted"]

    # wooden wagon floor: plank deck with visible seams and iron straps, so
    # the floor is real material and not a painted slab.
    parts.append(gbox("floor_beam", (1.7, .26, 5.02), (0, 1.02, 0), wood,
                      PAL["wood_dark"], bevel=.04, segments=2))
    for i in range(6):
        z = -2.05 + i * .82
        parts.append(gbox(f"floor_plank{i}", (2.56, .2, .74), (0, 1.10, z), wood,
                          PAL["wood"], bevel=.03, segments=2))
        for sx in (-1, 1):
            parts.append(gbox(f"floor_seam{i}_{sx}", (.02, .16, .045),
                              (sx * 1.285, 1.10, z + .41), wood,
                              PAL["wood_dark"], bevel=.006))
    for sx in (-1, 1):
        parts.append(gbox(f"floor_strap_{sx}", (.1, .24, 4.9), (sx * .78, 1.11, 0),
                          metal, PAL["steel"], bevel=.02, segments=2))
    for z in (-2.44, 2.44):
        parts.append(gbox(f"floor_end_{z}", (2.56, .3, .16), (0, 1.08, z),
                          wood, PAL["wood_dark"], bevel=.04, segments=2))
    # body: separate tintable material, white vertex colour
    parts.append(gbox("body", (2.5, 1.5, 4.9), (0, 1.95, 0), bodytint, "#FFFFFF",
                      bevel=.1, segments=2))
    parts.append(gbox("body_skirt", (2.54, .26, 4.96), (0, 1.34, 0), paint, PAL["cream"],
                      bevel=.04, segments=2))
    # rivet line along the skirt: painted sheet, not a flat band
    for sx in (-1, 1):
        for i in range(7):
            parts.append(gcyl(f"rivet_{sx}_{i}", .045, .05, (sx * 1.29, 1.36,
                            -1.95 + i * .65), metal, PAL["steel"], axis='X',
                            verts=8, bevel=.006))
    parts.append(gbox("roof", (2.6, .3, 5.05), (0, 2.78, 0), paint, PAL["cream"],
                      bevel=.1, segments=2))
    parts.append(gbox("roof_ridge", (2.66, .1, 5.12), (0, 2.94, 0), paint,
                      PAL["cream"], bevel=.03, segments=2))
    # corner posts
    for sx in (-1, 1):
        for z in (-2.38, 2.38):
            parts.append(gbox(f"post_{sx}_{z}", (.18, 1.55, .18), (sx * 1.26, 1.98, z),
                              paint, PAL["cream"], bevel=.03, segments=2))
    # windows with frames (3 per side)
    for sx in (-1, 1):
        for i in range(3):
            z = -1.5 + i * 1.5
            parts.append(gbox(f"win_{sx}_{i}", (.14, .56, .84), (sx * 1.29, 2.08, z),
                              glass, PAL["glass"], bevel=.03, segments=2))
            parts.append(gbox(f"winbar_{sx}_{i}", (.16, .5, .06), (sx * 1.3, 2.08, z),
                              paint, PAL["cream"], bevel=.01))
            for nm, sz, off in (
                    ("top", (.1, .08, 1.0), (0, .36, 0)),
                    ("bot", (.1, .08, 1.0), (0, -.36, 0)),
                    ("f", (.1, .72, .08), (0, 0, .46)),
                    ("b", (.1, .72, .08), (0, 0, -.46))):
                parts.append(gbox(f"winframe_{sx}_{i}_{nm}", sz,
                                  (sx * 1.28, 2.08 + off[1], z + off[2]),
                                  paint, PAL["cream"], bevel=.015, segments=2))
    # doors: seams + handles + hinges
    for sx in (-1, 1):
        for z in (-2.35, 2.35):
            parts.append(gbox(f"door_{sx}_{z}", (.06, 1.4, .1), (sx * 1.3, 1.95, z),
                              paint, PAL["cream"], bevel=.01))
            parts.append(gcyl(f"handle_{sx}_{z}", .05, .22, (sx * 1.35, 1.9, z + .3),
                              chrome, PAL["chrome"], axis='Y', verts=8))
    # underframe: battery boxes, brake gear, couplers
    for sx in (-1, 1):
        parts.append(gbox(f"under_{sx}", (.5, .4, 1.4), (sx * .75, .62, 0), metal,
                          PAL["steel"], bevel=.03, segments=2))
    for z, nm in ((-3.05, "coupler_b"), (3.05, "coupler_f")):
        parts.append(gbox(nm, (.34, .24, .9), (0, .82, z), metal, PAL["ink"],
                          bevel=.03, segments=2))
        parts.append(gsphere(nm + "_knob", .22, (0, .82, z + (0.5 if z > 0 else -0.5)),
                             chrome, PAL["chrome"], seg=12, rings=8))
    # end handrails
    for z in (-2.5, 2.5):
        parts.append(gcyl(f"grabrail_{z}", .035, .9, (.8, 1.9, z), chrome, PAL["chrome"],
                          axis='Y', verts=8))
        parts.append(gcyl(f"grabrail2_{z}", .035, .9, (-.8, 1.9, z), chrome,
                          PAL["chrome"], axis='Y', verts=8))

    # cargo node (hidden per instance; shown on the last wagon)
    cargo = empt("cargo", body)
    cparts = []
    cparts.append(gbox("gift_a", (1.3, 1.15, 1.3), (-.45, 3.28, -.9), paint,
                       PAL["orange"], bevel=.08, segments=2))
    cparts.append(gbox("gift_a_rib", (.28, 1.2, 1.34), (-.45, 3.28, -.9), paint,
                       PAL["cream"], bevel=.02))
    cparts.append(gbox("gift_a_rib2", (1.34, 1.2, .28), (-.45, 3.28, -.9), paint,
                       PAL["cream"], bevel=.02))
    cparts.append(gsphere("gift_ball", .48, (.55, 3.18, .9), paint, PAL["teal"],
                          seg=12, rings=6))
    cparts.append(gcyl("gift_ball_band", .5, .12, (.55, 3.18, .9), paint, PAL["cream"],
                       axis='Z', verts=14))
    cparts.append(gbox("gift_b", (.9, .85, .9), (.55, 3.05, -.95), paint, PAL["green"],
                       bevel=.06, segments=2))
    cparts.append(gbox("gift_b_rib", (.2, .9, .94), (.55, 3.05, -.95), paint,
                       PAL["cream"], bevel=.015))
    cmesh = join(cparts, "cargo_mesh")
    parent_keep(cmesh, cargo)

    body_mesh = join(parts, "body_mesh")
    parent_keep(body_mesh, body)

    wparts = []
    for i, (x, z) in enumerate(((-1.05, 1.5), (1.05, 1.5), (-1.05, -1.5), (1.05, -1.5))):
        wparts += loco_wheel(x, z, r=.5, width=.34)
    wheels = join(wparts, "wheels")
    parent_keep(wheels, root)
    return root


# ------------------------------------------------------------------ obstacles
def toy_block(prefix, x, y, z, size, color, letter="", ry=0.0, parts=None, zfront=None):
    parts = parts if parts is not None else []
    parts.append(gbox(prefix, (size, size, size), (x, y, z),
                      MATS["MAT_hero_plastic__toy"], color, bevel=size * .09,
                      segments=2, rot=(0, ry, 0)))
    # inset face panel
    parts.append(gbox(prefix + "_face", (size * .56, size * .56, .04),
                      (x, y, z + size * .5 + .005), MATS["MAT_hero_paper__page"],
                      PAL["paper"], bevel=.006, rot=(0, ry, 0)))
    if letter:
        parts.append(gtext(prefix + "_letter", letter, size * .34,
                           (x, y, z + size * .54), MATS["MAT_hero_plastic__toy"],
                           PAL["ink"], rot=(0, 0, 0)))
    return parts


def build_roadblock():
    root = empt("roadblock_root")
    body = empt("body", root)
    parts = []
    paint = MATS["MAT_hero_plastic__toy"]
    # yellow base slab
    parts.append(gbox("base", (3.9, .3, 1.5), (0, .16, .45), paint, PAL["yellow_hot"],
                      bevel=.08, segments=2))
    rng = random.Random(17)
    cols = [PAL["blue"], PAL["red"], PAL["green"], PAL["pink"], PAL["teal"]]
    letters = ["A", "B", "C", "D", "E"]
    stacks = [(-1.7, .2, 2, 0), (.15, -.2, 2, 1), (1.8, .25, 1, 2)]
    for si, (x, z, n, ci) in enumerate(stacks):
        for i in range(n):
            y = .31 + i * 1.38
            rot = (rng.random() - .5) * 18
            toy_block(f"block_{si}_{i}", x, y, z, 1.32,
                      PAL["yellow_hot"] if i == 0 else cols[(ci + i) % 5],
                      letters[(si + i) % 5], ry=math.radians(rot), parts=parts)
    # ball with a seam + star decal
    parts.append(gsphere("ball", 1.0, (.15, .95, .55), paint, PAL["yellow_hot"],
                         seg=12, rings=6))
    parts.append(gtorus("ball_seam", .99, .035, (.15, .95, .55), paint, PAL["orange"],
                        axis='Z', seg=24, minor_seg=6))
    parts.append(gsphere("ball2", .46, (-.55, .48, .9), paint, PAL["pink"], seg=16,
                         rings=10))
    # side toy block
    toy_block("block_side", 2.55, .95, -.2, 1.1, PAL["green"], "F", ry=.3, parts=parts)
    mesh = join(parts, "body_mesh")
    parent_keep(mesh, body)
    return root


def build_barrier():
    root = empt("barrier_root")
    body = empt("body", root)
    parts = []
    paint = MATS["MAT_hero_plastic__toy"]
    paper = MATS["MAT_hero_paper__page"]
    wood = MATS["MAT_hero_wood__painted"]

    # main story book, standing on its bottom edge (front faces +Z)
    parts.append(gbox("cover_back", (4.7, 3.1, .34), (0, 1.62, -.22), paint,
                      PAL["red"], bevel=.07, segments=2))
    # page block: stacked leaves
    for i in range(6):
        parts.append(gbox(f"pages{i}", (4.34, 2.86 - i * .015, .06),
                          (.05, 1.62, -.02 + i * .055), paper,
                          PAL["paper"] if i % 2 else "#EDE0C4", bevel=.006,
                          segments=1))
    parts.append(gbox("cover_front", (4.7, 3.1, .16), (0, 1.62, .36), paint,
                      PAL["yellow_hot"], bevel=.05, segments=2))
    # picture window with a little sun + hill
    parts.append(gbox("pic_frame", (2.35, 1.55, .08), (-.45, 1.92, .46), paint,
                      PAL["cream"], bevel=.04, segments=2))
    parts.append(gbox("pic", (2.1, 1.3, .06), (-.45, 1.92, .5), paint,
                      PAL["blue"], bevel=.03, segments=2))
    parts.append(gsphere("pic_sun", .32, (-1.1, 2.3, .54), paint, PAL["yellow"],
                         seg=12, rings=6))
    parts.append(gsphere("pic_hill", .7, (-.5, 1.55, .53), paint, PAL["green"],
                         seg=12, rings=8, scale=(1.4, .7, .3)))
    # title bar + spine
    parts.append(gbox("title", (2.1, .34, .06), (-.45, .92, .48), paint,
                      PAL["teal_dark"], bevel=.02, segments=2))
    parts.append(gtext("title_text", "RESCUE", .28, (-.45, .92, .53), paint,
                       PAL["cream"]))
    parts.append(gcyl("spine", .28, 3.1, (-2.48, 1.62, 0), paint, PAL["red_dark"],
                      axis='Y', verts=12, bevel=.04, segments=2))
    # bookmark ribbon
    parts.append(gbox("ribbon", (.18, .9, .04), (1.7, 3.2, .47), paint, PAL["red"],
                      bevel=.01, rot=(0, 0, .12)))
    # two leaning books
    for k, (x, col, lean) in enumerate(((-3.0, PAL["blue"], -.2), (3.0, PAL["purple"], .2))):
        parts.append(gbox(f"lean{k}", (1.6, 2.1, .4), (x, 1.12, .1), paint, col,
                          bevel=.06, segments=2, rot=(0, 0, math.degrees(lean))))
        parts.append(gbox(f"lean_pages{k}", (1.42, 1.88, .3), (x, 1.14, .32), paper,
                          PAL["paper"], bevel=.02, segments=1,
                          rot=(0, 0, math.degrees(lean))))
        # coloured cover border in front of the page block
        for nm, sz, off in (
                ("t", (1.62, .12, .12), (0, .8, 0)),
                ("b", (1.62, .12, .12), (0, -.8, 0)),
                ("l", (.12, 1.62, .12), (-.75, 0, 0)),
                ("r", (.12, 1.62, .12), (.75, 0, 0))):
            parts.append(gbox(f"lean_frame{k}_{nm}", sz,
                              (x + off[0], 1.14 + off[1], .47), paint, col,
                              bevel=.015, segments=2,
                              rot=(0, 0, math.degrees(lean))))
        parts.append(gbox(f"lean_title{k}", (1.0, .22, .04),
                          (x, .85, .49), paint, PAL["ink"], bevel=.01,
                          rot=(0, 0, math.degrees(lean))))
    # base slab
    parts.append(gbox("base", (6.2, .38, 1.5), (0, .19, .45), paint, PAL["yellow_hot"],
                      bevel=.08, segments=2))
    mesh = join(parts, "body_mesh")
    parent_keep(mesh, body)
    return root


def build_widewall():
    root = empt("widewall_root")
    parts = []
    paint = MATS["MAT_hero_plastic__toy"]
    paper = MATS["MAT_hero_paper__page"]
    cols = [PAL["blue"], PAL["red"], PAL["green"], PAL["pink"], PAL["purple"],
            PAL["teal"], PAL["orange"], PAL["yellow"]]
    # three sections; each section node gets absolute coordinates so hiding
    # one section never moves the others
    for si, cx in enumerate((-3.4, 0, 3.4)):
        sec = empt(f"section_{si}", root)
        sparts = []
        for bi, bx in enumerate((-.95, .95)):
            col = PAL["yellow_hot"] if si == 1 else cols[(si * 2 + bi) % len(cols)]
            x = cx + bx
            sparts.append(gbox(f"s{si}_b{bi}", (1.5, 2.8, .7), (x, 1.42, 0), paint,
                               col, bevel=.09, segments=2, rot=(0, (bi - .5) * 3, 0)))
            sparts.append(gbox(f"s{si}_pages{bi}", (1.22, 2.55, .1),
                               (x, 1.44, .38), paper, PAL["paper"], bevel=.02,
                               segments=1))
            sparts.append(gbox(f"s{si}_spine{bi}", (.22, 2.8, .78),
                               (x + (-.7 if bx < 0 else .7), 1.42, 0), paint,
                               PAL["teal_dark"], bevel=.04, segments=2))
            sparts.append(gbox(f"s{si}_title{bi}", (1.0, .28, .06),
                               (x, 1.05, .45), paint, PAL["ink"], bevel=.01))
        sparts.append(gbox(f"s{si}_base", (3.7, .42, 1.0), (cx, .22, .42), paint,
                           PAL["yellow_hot"], bevel=.07, segments=2))
        mesh = join(sparts, f"section_{si}_mesh")
        parent_keep(mesh, sec)
    return root


def build_blockade():
    root = empt("blockade_root")
    paint = MATS["MAT_hero_plastic__toy"]
    cols = [PAL["blue"], PAL["red"], PAL["green"], PAL["pink"], PAL["teal"],
            PAL["purple"], PAL["orange"]]
    letters = ["A", "B", "C", "D", "E", "F", "G"]
    # layer nodes: geometry in root coordinates, nodes at identity
    base = empt("layer_base", root)
    mid = empt("layer_mid", root)
    top = empt("layer_top", root)
    rng = random.Random(31)

    bparts = []
    for i, bx in enumerate((-2.1, -.7, .7, 2.1)):
        toy_block(f"base_{i}", bx, .68, (rng.random() - .5) * .2, 1.32,
                  PAL["yellow_hot"] if i % 2 else cols[i], letters[i],
                  ry=(rng.random() - .5) * .2, parts=bparts)
    bparts.append(gbox("base_slab", (6.2, .4, 1.5), (0, .2, .45), paint,
                       PAL["yellow_hot"], bevel=.08, segments=2))
    bmesh_ = join(bparts, "layer_base_mesh")
    parent_keep(bmesh_, base)

    mparts = []
    for i, (bx, ci) in enumerate(((-1.75, 0), (-.35, 1), (1.05, 2), (2.15, 3))):
        toy_block(f"mid_{i}", bx, 2.05, (rng.random() - .5) * .3, 1.32,
                  cols[ci] if i < 3 else PAL["yellow_hot"], letters[(i + 3) % 7],
                  ry=(rng.random() - .5) * .2, parts=mparts)
    mparts.append(gbox("mid_slab", (5.2, .28, 1.2), (0, 1.42, .4), paint,
                       PAL["yellow_hot"], bevel=.06, segments=2))
    mmesh = join(mparts, "layer_mid_mesh")
    parent_keep(mmesh, mid)

    tparts = []
    for i, (bx, ci) in enumerate(((-1.4, 4), (-.05, 5), (1.3, 6))):
        toy_block(f"top_{i}", bx, 3.4, (rng.random() - .5) * .3, 1.32,
                  cols[ci] if i < 2 else PAL["yellow_hot"], letters[(i + 5) % 7],
                  ry=(rng.random() - .5) * .2, parts=tparts)
    tparts.append(gsphere("top_ball", .75, (0, 4.65, 0), paint, PAL["pink"],
                          seg=12, rings=6))
    tparts.append(gbox("top_slab", (4.6, .26, 1.1), (0, 2.78, .35), paint,
                       PAL["yellow_hot"], bevel=.06, segments=2))
    tmesh = join(tparts, "layer_top_mesh")
    parent_keep(tmesh, top)
    return root


def drum(prefix, x, z, rad, h, shell, base_y, parts):
    paint = MATS["MAT_hero_paint__metal"]
    paper = MATS["MAT_hero_paper__page"]
    chrome = MATS["MAT_hero_chrome__trim"]
    # shell
    parts.append(gcyl(prefix + "_shell", rad, h, (x, base_y + h / 2, z), paint,
                      shell, axis='Y', verts=22, bevel=.04, segments=2))
    # heads + rims
    for i, yy in enumerate((base_y + .07, base_y + h - .07)):
        parts.append(gcyl(prefix + f"_rim{i}", rad * 1.06, .1, (x, yy, z), paint,
                          PAL["yellow_hot"], axis='Y', verts=22, bevel=.03))
        parts.append(gcyl(prefix + f"_head{i}", rad, .06,
                          (x, yy + (.03 if i == 0 else -.03), z), paper,
                          PAL["cream"], axis='Y', verts=22, bevel=.01))
    # lugs
    for k in range(8):
        a = k / 8 * math.tau
        parts.append(gcyl(prefix + f"_lug{k}", .05, .12,
                          (x + math.sin(a) * rad * 1.02, base_y + h * .5,
                           z + math.cos(a) * rad * 1.02), chrome, PAL["chrome"],
                          axis='Y', verts=8))
    # band
    parts.append(gcyl(prefix + "_band", rad * 1.015, .08, (x, base_y + h * .55, z),
                      paint, PAL["ink"], axis='Y', verts=14))
    # flame emblem: flat triangle prism on the front shell + cream inner flame
    y0 = base_y + h * .38
    zf = z + rad * .99
    parts.append(gtri(prefix + "_flame",
                      ((x - .42, y0 - .48), (x + .42, y0 - .48), (x, y0 + .52)),
                      zf, .05, paint, PAL["orange"], bevel=.006))
    parts.append(gtri(prefix + "_flame_inner",
                      ((x - .18, y0 - .33), (x + .18, y0 - .33), (x, y0 + .2)),
                      zf + .05, .03, paper, PAL["cream"], bevel=.003))
    return parts


def build_drums():
    root = empt("drums_root")
    body = empt("body", root)
    parts = []
    paint = MATS["MAT_hero_paint__metal"]
    wood = MATS["MAT_hero_wood__painted"]
    chrome = MATS["MAT_hero_chrome__trim"]
    # bass drum + snare + tom
    drum("bass", -1.0, .15, 1.05, 1.85, PAL["red"], .06, parts)
    drum("snare", .95, .42, .78, 1.25, PAL["blue"], .06, parts)
    drum("tom", -1.0, .05, .6, .9, PAL["green"], 1.98, parts)
    # cymbal on a stand
    parts.append(gcyl("stand_base", .4, .08, (1.05, .08, -.7), chrome, PAL["chrome"],
                      axis='Y', verts=12))
    parts.append(gcyl("stand_pole", .05, 2.4, (1.05, 1.25, -.7), chrome, PAL["chrome"],
                      axis='Y', verts=10))
    parts.append(gcyl("cymbal", .8, .06, (1.05, 2.5, -.7), paint, PAL["brass"],
                      axis='Y', verts=22, bevel=.02, rot=(.12, 0, 0)))
    # crossed sticks
    parts.append(gcyl("stick1", .06, 2.4, (-1.0, 3.2, .15), wood, PAL["wood"],
                      axis='Y', verts=8, rot=(0, 0, 28)))
    parts.append(gcyl("stick2", .06, 2.2, (-.85, 3.15, .3), wood, PAL["wood"],
                      axis='Y', verts=8, rot=(10, 0, -22)))
    # pedal
    parts.append(gbox("pedal", (.5, .12, .7), (-1.0, .12, 1.15), chrome, PAL["chrome"],
                      bevel=.04, segments=2))
    # yellow base
    parts.append(gbox("base", (4.6, .38, 1.9), (0, .19, .2), paint, PAL["yellow_hot"],
                      bevel=.08, segments=2))
    mesh = join(parts, "body_mesh")
    parent_keep(mesh, body)
    return root


# ------------------------------------------------------------------ rescue
def build_rescue():
    root = empt("rescue_root")
    toy = empt("toy", root)
    parts = []
    plush = MATS["MAT_hero_plush__toy"]
    plastic = MATS["MAT_hero_plastic__toy"]
    paint = MATS["MAT_hero_paint__metal"]
    mint = MATS["MAT_hero_emissive__mint"]
    # duck body (egg-shaped), head, beak, eyes, wings, feet, tail
    parts.append(gsphere("body", .82, (0, .88, 0), plush, PAL["yellow_hot"],
                         seg=22, rings=14, scale=(1.0, 1.16, .92)))
    parts.append(gsphere("chest", .58, (0, 1.1, .35), plush, PAL["yellow"],
                         seg=12, rings=6, scale=(1.05, .9, .6)))
    parts.append(gsphere("head", .54, (0, 1.74, .02), plush, PAL["yellow_hot"],
                         seg=12, rings=6))
    parts.append(gsphere("beak", .18, (0, 1.66, .5), plastic, PAL["orange"],
                         seg=12, rings=6, scale=(1.25, .7, 1.5)))
    parts.append(gsphere("beak_low", .13, (0, 1.58, .46), plastic, PAL["orange"],
                         seg=12, rings=8, scale=(1.2, .5, 1.2)))
    for sx in (-1, 1):
        parts.append(gsphere(f"eye{sx}", .085, (sx * .21, 1.86, .43), plastic,
                             PAL["ink"], seg=12, rings=8))
        parts.append(gsphere(f"glint{sx}", .028, (sx * .19 + .03, 1.9, .49), plastic,
                             PAL["white"], seg=10, rings=6))
        # wing: rounded flattened ellipsoid, visibly proud of the body
        parts.append(gsphere(f"wing{sx}", .46, (sx * .78, .95, -.05), plush,
                             PAL["blue"], seg=12, rings=6, scale=(.42, 1.0, .72)))
        parts.append(gsphere(f"foot{sx}", .26, (sx * .32, .2, .28), plastic,
                             PAL["orange"], seg=12, rings=8, scale=(1.2, .42, 1.4)))
        parts.append(gsphere(f"toe{sx}", .12, (sx * .32, .18, .46), plastic,
                             PAL["orange"], seg=12, rings=6, scale=(1.0, .5, 1.0)))
    parts.append(gsphere("tail", .22, (0, 1.05, -.62), plush, PAL["yellow"],
                         seg=12, rings=6, scale=(1, .8, .5)))
    # little rescue harness: teal collar + tag
    parts.append(gtorus("collar", .35, .05, (0, 1.48, 0), paint, PAL["teal"],
                        axis='Z', seg=20, minor_seg=6))
    parts.append(gcyl("tag", .12, .05, (0, 1.36, .38), paint, PAL["teal"],
                      axis='Z', verts=14))
    # floating rescue beacon: octahedron + glow ring
    parts.append(gsphere("beacon", .22, (0, 2.72, 0), mint, PAL["mint"], seg=4,
                         rings=2, rot=(0, 45, 0)))
    parts.append(gtorus("beacon_ring", .3, .02, (0, 2.72, 0), mint, PAL["mint"],
                        axis='Y', seg=20, minor_seg=5))
    meshes = []
    for ob in parts:
        meshes.append(ob)
    mesh = join(meshes, "toy_mesh")
    parent_keep(mesh, toy)

    ring = gtorus("floor_ring", .9, .06, (0, -1.01, 0), mint, PAL["mint"],
                  axis='Y', seg=32, minor_seg=8)
    return root


# ------------------------------------------------------------------ export
def stats_of(objs):
    tris = 0
    for o in objs:
        if o.type != 'MESH':
            continue
        me = o.data
        me.calc_loop_triangles()
        tris += len(me.loop_triangles)
    return tris


def manifold_report(objs):
    open_edges = 0
    shells = 0
    for o in objs:
        if o.type != 'MESH':
            continue
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bm.edges.ensure_lookup_table()
        for e in bm.edges:
            if len(e.link_faces) != 2:
                open_edges += 1
        seen = set()
        for f in bm.faces:
            if f in seen:
                continue
            shells += 1
            stack = [f]
            seen.add(f)
            while stack:
                cur = stack.pop()
                for e in cur.edges:
                    for nf in e.link_faces:
                        if nf not in seen:
                            seen.add(nf)
                            stack.append(nf)
        bm.free()
    return open_edges, shells


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ALL.clear()
    MATS.clear()
    make_materials()


def export(name, root):
    bpy.ops.object.select_all(action='DESELECT')
    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    tris = stats_of(meshes)
    open_edges, shells = manifold_report(meshes)
    out = os.path.join(OUT, name + ".glb")
    os.makedirs(OUT, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB',
                              export_apply=True, export_animations=False,
                              export_materials='EXPORT', export_cameras=False,
                              export_yup=True, export_texcoords=False,
                              export_normals=True, export_vertex_color='ACTIVE',
                              export_all_vertex_colors=True,
                              export_vertex_color_name='Col',
                              export_extras=True)
    size = os.path.getsize(out)
    h = hashlib.sha256(open(out, 'rb').read()).hexdigest()
    # object count / material families for the evidence
    mats = sorted({m.name for o in meshes for m in o.data.materials if m})
    print(f"[hero] {name}: tris={tris} shells={shells} openEdges={open_edges} "
          f"bytes={size} mats={len(mats)}")
    return {"file": name + ".glb", "triangles": tris, "shells": shells,
            "openEdges": open_edges, "bytes": size, "sha256": h,
            "materials": mats}


def render_sheet(name):
    """Quick look-dev render of the current scene (EEVEE, three-point)."""
    os.makedirs(SHOTS, exist_ok=True)
    scn = bpy.context.scene
    try:
        scn.render.engine = 'BLENDER_EEVEE_NEXT'
    except Exception:
        scn.render.engine = 'BLENDER_EEVEE'
    scn.render.resolution_x = 800
    scn.render.resolution_y = 600
    scn.render.film_transparent = False
    world = bpy.data.worlds.new("W")
    scn.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = (0.02, 0.03, 0.05, 1)
    bg.inputs[1].default_value = 1.0
    # floor
    # bounds first (before the floor is added) so the camera frames the hero
    xs, ys, zs = [], [], []
    for o in bpy.context.scene.objects:
        if o.type != 'MESH':
            continue
        for c in o.bound_box:
            p = o.matrix_world @ Vector(c)
            xs.append(p.x); ys.append(p.y); zs.append(p.z)
    bpy.ops.mesh.primitive_plane_add(size=4, location=(0, 0, 0))
    floor = bpy.context.object
    fm = bpy.data.materials.new("floor")
    fm.use_nodes = True
    fb = fm.node_tree.nodes.get("Principled BSDF")
    fb.inputs["Base Color"].default_value = (0.16, 0.1, 0.06, 1)
    fb.inputs["Roughness"].default_value = .7
    floor.data.materials.append(fm)
    # lights
    bpy.ops.object.light_add(type='AREA', location=(-1.2, -1.6, 1.6))
    key = bpy.context.object
    key.data.energy = 220
    key.data.size = 1.2
    key.data.color = (1.0, .8, .58)
    key.rotation_euler = (math.radians(50), 0, math.radians(-35))
    bpy.ops.object.light_add(type='AREA', location=(1.5, -.6, 1.2))
    fill = bpy.context.object
    fill.data.energy = 80
    fill.data.size = 1.6
    fill.data.color = (.6, .75, 1.0)
    fill.rotation_euler = (math.radians(65), 0, math.radians(50))
    bpy.ops.object.light_add(type='AREA', location=(0, 1.4, 1.0))
    rim = bpy.context.object
    rim.data.energy = 140
    rim.data.size = .8
    rim.data.color = (.55, .7, 1.0)
    rim.rotation_euler = (math.radians(-60), 0, 0)
    # camera framing the hero (floor excluded above)
    if not xs:
        return
    cx, cy, cz = (min(xs)+max(xs))/2, (min(ys)+max(ys))/2, (min(zs)+max(zs))/2
    span = max(max(xs)-min(xs), max(ys)-min(ys), max(zs)-min(zs), .08)
    bpy.ops.object.camera_add(location=(cx + span*0.95, cy - span*1.35, cz + span*0.62))
    cam = bpy.context.object
    cam.data.lens = 50
    scn.camera = cam
    d = Vector((cx, cy, cz)) - cam.location
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    scn.render.filepath = os.path.join(SHOTS, name + ".png")
    bpy.ops.render.render(write_still=True)


def run_one(name, fn, render=False):
    clear_scene()
    root = fn()
    info = export(name, root)
    if render:
        render_sheet(name)
    return info


def main():
    """Build the hero kit.

    --only a,b,c     build just those assets (the others stay untouched)
    --fresh          rewrite manifest.json from the built set instead of
                     merging into what is already on disk. LV-05a ships the
                     truck and the train; LV-05b adds the obstacles and toys,
                     so 05a must not advertise assets it does not commit.
    --render         also write the EEVEE look-dev sheet per asset.
    """
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    render = "--render" in args
    fresh = "--fresh" in args
    only = None
    if "--only" in args:
        only = {x.strip() for x in args[args.index("--only") + 1].split(",") if x.strip()}
    os.makedirs(OUT, exist_ok=True)
    manifest = {"version": 1, "scale": "metres (1 unit = 0.05 m, baked)",
                "assets": {}}
    if not fresh:
        mf = os.path.join(OUT, "manifest.json")
        if os.path.exists(mf):
            try:
                manifest = json.load(open(mf))
                manifest.setdefault("assets", {})
            except Exception:
                pass
    jobs = [
        ("truck", build_truck), ("train-loco", build_loco),
        ("train-wagon", build_wagon),
        ("obstacle-roadblock", build_roadblock),
        ("obstacle-barrier", build_barrier),
        ("obstacle-widewall", build_widewall),
        ("obstacle-blockade", build_blockade),
        ("obstacle-drums", build_drums),
        ("rescue-toy", build_rescue),
    ]
    # Obstacles are modelled with their readable face on +Z, but the sim's
    # node.rot maps +Z to the travel direction (away from the player). The
    # runtime spins the content by `yaw`; the truck/train/duck keep 0.
    YAW = {"obstacle-roadblock": 180, "obstacle-barrier": 180,
           "obstacle-widewall": 180, "obstacle-blockade": 180,
           "obstacle-drums": 180}
    if only:
        jobs = [(n, f) for (n, f) in jobs if n in only]
    for name, fn in jobs:
        prev = manifest["assets"].get(name, {})
        info = run_one(name, fn, render)
        if prev.get("yaw"):
            info["yaw"] = prev["yaw"]
        elif YAW.get(name):
            info["yaw"] = YAW[name]
        manifest["assets"][name] = info
    total = sum(a["bytes"] for a in manifest["assets"].values())
    manifest["totalBytes"] = total
    manifest["totalTriangles"] = sum(a["triangles"] for a in manifest["assets"].values())
    with open(os.path.join(OUT, "manifest.json"), "w") as f:
        json.dump(manifest, f, indent=2)
    print(f"[hero] TOTAL bytes={total} tris={manifest['totalTriangles']}")


if __name__ == "__main__":
    main()
