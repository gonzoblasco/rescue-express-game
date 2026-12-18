#!/usr/bin/env python3
"""
build_bedroom_v2.py -- Rescue Express LOOK-V2 toy bedroom, metres.

LV-02 art deliverable:
  - 4.64 x 3.84 x 2.20 m diorama (interior 4.40 x 3.60)
  - bevelled furniture, real fold proxy sheets/blanket, curved interlocking track,
    volumed plush, window + frame/muntins for the moon key.
  - PBR material families (MAT_<family>__<role>) for baked maps in three.
  - exports assets-v2/rooms/toy-bedroom-v2.glb (Y-up, apply, metres).

Run:
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
    -P assets-v2/blender/build_bedroom_v2.py
"""
import bpy
import bmesh
import math
import os
import sys
import random

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "assets-v2", "rooms", "toy-bedroom-v2.glb")

# ---------------------------------------------------------------- scale
IX, IY, WH, WT = 2.20, 1.80, 2.20, 0.12   # interior half extents / wall height / thickness
FLOOR_W, FLOOR_D = 2 * IX + 2 * WT, 2 * IY + 2 * WT

# sRGB palette (MATERIALS-BREAKDOWN)
PAL = {
    "cream": "C9B997", "plaster": "BBA98E", "plaster_dark": "A8957C",
    "floor_a": "8A5E39", "floor_b": "5C3C23", "wood": "5E3E22", "wood_dark": "3A2412",
    "blanket": "263F63", "carpet": "144A4C", "carpet_alt": "9C8B6E",
    "yellow": "C99724", "teal": "17575A", "blue": "244C80", "orange": "A96322",
    "plush": "C9A233", "plush_alt": "E8CE8A", "metal": "6E675C", "rubber": "121212",
    "truck_teal": "195E66", "truck_yellow": "D6A428", "door": "241A12",
    "frame": "E4D8C0", "lamp": "FFB05A", "ink": "2A1608", "sand": "CBAE86",
}
FAMILY_ROUGH = {
    "plaster": .94, "wood_floor": .48, "wood_furniture": .50, "fabric_sheet": .93,
    "fabric_blanket": .90, "carpet": .95, "plush": .95, "plastic": .30,
    "metal_paint": .33, "metal_raw": .30, "door": .42, "emissive": .45,
}
FAMILY_METAL = {"metal_raw": .90, "metal_paint": .25, "plastic": 0.0}


def hex_to_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))


MATS = {}


def mat(name, family, role, color, emission=None, sheen=0.0, coat=0.0):
    """Create one named glTF material. Albedo map is neutral; baseColor tints."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Base Color"].default_value = (*hex_to_rgb(color), 1.0)
    b.inputs["Roughness"].default_value = FAMILY_ROUGH.get(family, .8)
    b.inputs["Metallic"].default_value = FAMILY_METAL.get(family, 0.0)
    if "Sheen Weight" in b.inputs:
        b.inputs["Sheen Weight"].default_value = sheen
        b.inputs["Sheen Roughness"].default_value = .35
    if "Coat Weight" in b.inputs:
        b.inputs["Coat Weight"].default_value = coat
    if emission:
        b.inputs["Emission Color"].default_value = (*hex_to_rgb(emission), 1.0)
        b.inputs["Emission Strength"].default_value = 2.2
    m["family"] = family
    m["role"] = role
    MATS[name] = m
    return m


# families, roles/colors
mat("MAT_plaster__wall", "plaster", "wall", PAL["plaster"])
mat("MAT_wood_floor__a", "wood_floor", "floor_a", PAL["floor_a"])
mat("MAT_wood_floor__b", "wood_floor", "floor_b", PAL["floor_b"])
mat("MAT_wood_furniture__warm", "wood_furniture", "warm", PAL["wood"], coat=.08)
mat("MAT_wood_furniture__dark", "wood_furniture", "dark", PAL["wood_dark"], coat=.08)
mat("MAT_fabric_sheet__cream", "fabric_sheet", "cream", PAL["cream"], sheen=1.0)
mat("MAT_fabric_blanket__blue", "fabric_blanket", "blue", PAL["blanket"], sheen=.9)
mat("MAT_carpet__teal", "carpet", "teal", PAL["carpet"], sheen=1.0)
mat("MAT_carpet__sand", "carpet", "sand", PAL["carpet_alt"], sheen=1.0)
mat("MAT_plush__duck", "plush", "duck", PAL["plush"], sheen=1.0)
mat("MAT_plastic__yellow", "plastic", "yellow", PAL["yellow"], coat=.38)
mat("MAT_plastic__teal", "plastic", "teal", PAL["teal"], coat=.38)
mat("MAT_plastic__blue", "plastic", "blue", PAL["blue"], coat=.38)
mat("MAT_plastic__orange", "plastic", "orange", PAL["orange"], coat=.35)
mat("MAT_metal_paint__teal", "metal_paint", "teal", PAL["truck_teal"], coat=.5)
mat("MAT_metal_paint__yellow", "metal_paint", "yellow", PAL["truck_yellow"], coat=.5)
mat("MAT_metal_raw__steel", "metal_raw", "steel", PAL["metal"])
mat("MAT_rubber__tyre", "rubber", "tyre", PAL["rubber"])
mat("MAT_door__storage", "door", "storage", PAL["door"], coat=.2)
mat("MAT_frame__cream", "wood_furniture", "frame", PAL["frame"], coat=.15)
mat("MAT_emissive__lamp", "emissive", "lamp", PAL["lamp"], emission=PAL["lamp"])

# ---------------------------------------------------------------- scene
scene = bpy.context.scene
for ob in list(bpy.data.objects):
    bpy.data.objects.remove(ob, do_unlink=True)
for blk in (bpy.data.meshes, bpy.data.lights, bpy.data.cameras):
    for b in list(blk):
        if b.users == 0:
            blk.remove(b)

root = bpy.data.collections.new("ToyBedroomV2")
scene.collection.children.link(root)
OBJECTS = []


def link(obj):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    root.objects.link(obj)
    OBJECTS.append(obj)
    return obj


def log(msg):
    print("[v2]",msg,flush=True)

def finish(obj, matname, bevel=0.0, segments=2):
    obj.data.materials.clear()
    obj.data.materials.append(MATS[matname])
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", type="BEVEL")
        mod.width = bevel
        mod.segments = segments
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(35)
        mod.harden_normals = False
        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        bpy.ops.object.modifier_apply(modifier=mod.name)
        obj.select_set(False)
    return obj


def box(name, size, loc, matname, rot=None, bevel=0.0, seg=2):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    if rot:
        o.rotation_euler = rot
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return finish(o, matname, bevel, seg)


def cyl(name, r, h, loc, matname, verts=24, scale=None, rot=None, bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=1.0, depth=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = (r, r, h)
    if scale:
        o.scale = (scale[0], scale[1], h)
    if rot:
        o.rotation_euler = rot
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return finish(o, matname, bevel)


def sphere(name, r, loc, matname, seg=24, rings=14, scale=None, jitter=0.0, seed=1):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, radius=r, location=loc)
    o = bpy.context.active_object
    o.name = name
    if scale:
        o.scale = scale
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if jitter > 0:
        rnd = random.Random(seed)
        for v in o.data.vertices:
            v.co += v.normal * (rnd.uniform(-jitter, jitter))
        o.data.update()
    return finish(o, matname)


def join(objs, name, matname=None, bevel=0.0):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = name
    if matname:
        o.data.materials.clear()
        o.data.materials.append(MATS[matname])
    if bevel > 0:
        finish(o, matname or o.data.materials[0].name, bevel)
    return o


def grid_sheet(name, x0, x1, y0, y1, z, matname, nx=34, ny=24, fold=0.012,
               drape=0.0, seed=3, solidify=0.006):
    """Subdivided cloth proxy: sine + seeded noise folds, optional drop at y1."""
    rnd = random.Random(seed)
    verts, faces, uvs = [], [], []
    for j in range(ny + 1):
        ty = j / ny
        for i in range(nx + 1):
            tx = i / nx
            x = x0 + (x1 - x0) * tx
            y = y0 + (y1 - y0) * ty
            f = (math.sin(x * 26.0 + 0.7) * math.cos(y * 18.0) * 0.55
                 + math.sin(x * 9.0 - y * 13.0) * 0.45
                 + rnd.uniform(-1, 1) * 0.25)
            zz = z + f * fold
            if drape > 0 and (tx < 0.04 or tx > 0.96 or ty > 0.96):
                edge = min(tx, 1 - tx, (1 - ty) * 0.5)
                zz -= max(0.0, 0.045 - edge) / 0.045 * drape
            verts.append((x, y, zz))
            uvs.append((tx, ty))
            if i < nx and j < ny:
                a = j * (nx + 1) + i
                faces.append((a, a + 1, a + nx + 2, a + nx + 1))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    uv = me.uv_layers.new(name="UVMap")
    for li, loop in enumerate(me.loops):
        uv.data[li].uv = uvs[loop.vertex_index]
    o = bpy.data.objects.new(name, me)
    link(o)
    finish(o, matname)
    if solidify:
        m = o.modifiers.new("Solidify", type="SOLIDIFY")
        m.thickness = solidify
        m.offset = 0
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier=m.name)
    return o


# ---------------------------------------------------------------- track route
# Same Catmull route as the v1 level, engine units (x, z). 1 u = 0.05 m.
ROUTE = [[-34, -15.5], [0, -15.5], [34, -15.5], [37, -4], [34, 7.5],
         [0, 7.5], [-34, 7.5], [-37, 17.5], [-34, 26], [0, 26], [10, 26]]


def catmull(p0, p1, p2, p3, t):
    t2, t3 = t * t, t * t * t
    return [.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t
                  + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2
                  + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
            .5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t
                  + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2
                  + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]


def route_table(pts):
    dense = []
    P = [pts[0]] + list(pts) + [pts[-1]]
    for i in range(1, len(P) - 2):
        for j in range(28):
            dense.append(catmull(P[i - 1], P[i], P[i + 1], P[i + 2], j / 28.0))
    dense.append(pts[-1])
    table, acc = [], 0.0
    for i, p in enumerate(dense):
        if i:
            acc += math.hypot(p[0] - dense[i - 1][0], p[1] - dense[i - 1][1])
        table.append((p[0], p[1], acc))
    return table, acc


RT, RLEN = route_table(ROUTE)


def route_at(s):
    s = min(max(s, 0.0), RLEN)
    lo, hi = 0, len(RT) - 1
    while lo < hi:
        mid = (lo + hi) >> 1
        if RT[mid][2] < s:
            lo = mid + 1
        else:
            hi = mid
    b, a = RT[lo], RT[max(0, lo - 1)]
    t = min(max((s - a[2]) / ((b[2] - a[2]) or 1.0), 0.0), 1.0)
    x = a[0] + (b[0] - a[0]) * t
    z = a[1] + (b[1] - a[1]) * t
    c = RT[min(len(RT) - 1, lo + 1)]
    dx, dz = c[0] - a[0], c[1] - a[1]
    il = 1.0 / (math.hypot(dx, dz) or 1.0)
    return {"x": x, "z": z, "fx": dx * il, "fz": dz * il,
            "h": math.atan2(dx * il, dz * il)}


def route_ext(s):
    if s >= 0:
        return route_at(s)
    p = route_at(0)
    return {"x": p["x"] + p["fx"] * s, "z": p["z"] + p["fz"] * s,
            "fx": p["fx"], "fz": p["fz"], "h": p["h"]}


def eng_to_m(x, z):
    """engine (x,z) -> Blender metres (x, y). Origin: engine z 17 = 0."""
    return (x * 0.05, (17.0 - z) * 0.05)


def v1(x, y, z):
    """v1 authoring (decimetres, +Y = front wall) -> v2 Blender metres.

    v1's furniture sits on NEGATIVE Blender Y (the scattered blocks/duck
    use +Y); Blender's glTF exporter maps +Y to -Z, so the furniture lands
    at POSITIVE glTF Z (the bed / chest / shelf side of the room).  Copying
    only the magnitude and negating every sign mirrors the room in Z and
    puts the chest on the L1 route.  Port shared props through this helper
    and keep v1's signs.
    """
    return (x * 0.1, y * 0.1, z * 0.1)


def rail_ribbon(name, offset_u, halfw_u, z0_u, z1_u, matname, stations):
    verts, faces, uvs = [], [], []
    for k, s in enumerate(stations):
        p = route_ext(s)
        h = p["h"]
        cx = p["x"] + math.cos(h) * offset_u
        cz = p["z"] - math.sin(h) * offset_u
        bx, by = eng_to_m(cx, cz)
        ax, ay = math.cos(h), math.sin(h)
        hw = halfw_u * 0.05
        z0, z1 = z0_u * 0.05, z1_u * 0.05
        base = len(verts)
        verts += [(bx - ax * hw, by - ay * hw, z0), (bx + ax * hw, by + ay * hw, z0),
                  (bx + ax * hw, by + ay * hw, z1), (bx - ax * hw, by - ay * hw, z1)]
        u = s / 4.0
        uvs += [(u, 0), (u, 1), (u, 1), (u, 0)]
        if base:
            a = base - 4
            faces += [(a, base, base + 3, a + 3), (a + 1, a + 2, base + 2, base + 1),
                      (a + 3, base + 3, base + 2, a + 2), (a, a + 1, base + 1, base)]
    faces += [(0, 1, 2, 3), (len(verts) - 4 + 3, len(verts) - 4 + 2, len(verts) - 4 + 1, len(verts) - 4)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    uv = me.uv_layers.new(name="UVMap")
    for li, loop in enumerate(me.loops):
        uv.data[li].uv = uvs[loop.vertex_index]
    o = bpy.data.objects.new(name, me)
    link(o)
    finish(o, matname)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me)
    me.update()
    bm.free()
    return o


log("floor start")
# ---------------------------------------------------------------- floor
box("floor_base", (FLOOR_W, FLOOR_D, 0.06), (0, 0, -0.05), "MAT_wood_furniture__dark", bevel=0.004)
rnd = random.Random(11)
row_h, gap, thick = 0.275, 0.007, 0.024
planks = []
yy = -FLOOR_D / 2
row = 0
while yy < FLOOR_D / 2 - 1e-6:
    h = min(row_h - gap, FLOOR_D / 2 - yy)
    xx = max(-FLOOR_W / 2, -FLOOR_W / 2 + (row % 3) * 0.53 - rnd.uniform(0, 0.6))
    while xx < FLOOR_W / 2 - 1e-6:
        seg = min(rnd.uniform(1.0, 1.6), FLOOR_W / 2 - xx)
        w = min(max(seg - gap, 0.10), FLOOR_W / 2 - xx)
        if w < 0.02:
            break
        cx, cy = xx + w / 2, yy + h / 2
        mn = "MAT_wood_floor__a" if rnd.random() < .62 else "MAT_wood_floor__b"
        planks.append(box(f"plank_r{row}_x{int(cx*1000)}", (w, h, thick), (cx, cy, -thick / 2),
                          mn, bevel=0.0015, seg=1))
        xx += seg
    yy += row_h
    row += 1
log("floor planks built")
join(planks, "plank_floor", None)
log("floor joined")
print(f"[v2] floor planks joined: {len(planks)}")

log("walls start")
# ---------------------------------------------------------------- walls
WALLS = [
    ("wall_back", (FLOOR_W, WT, WH), (0, -IY - WT / 2, WH / 2)),
    ("wall_front", (FLOOR_W, WT, WH), (0, IY + WT / 2, WH / 2)),
    ("wall_left", (WT, 2 * IY + 2 * WT, WH), (-IX - WT / 2, 0, WH / 2)),
    ("wall_right", (WT, 2 * IY + 2 * WT, WH), (IX + WT / 2, 0, WH / 2)),
]
# back wall gets a window opening (x -1.55..-0.35, z 1.02..1.82)
WX0, WX1, WZ0, WZ1 = -1.55, -0.35, 1.02, 1.82
back_parts = [
    box("wall_back_l", ((WX0 + FLOOR_W / 2), WT, WH), ((-FLOOR_W / 2 + WX0) / 2, -IY - WT / 2, WH / 2), "MAT_plaster__wall"),
    box("wall_back_r", ((FLOOR_W / 2 - WX1), WT, WH), ((WX1 + FLOOR_W / 2) / 2, -IY - WT / 2, WH / 2), "MAT_plaster__wall"),
    box("wall_back_b", ((WX1 - WX0), WT, WZ0), ((WX0 + WX1) / 2, -IY - WT / 2, WZ0 / 2), "MAT_plaster__wall"),
    box("wall_back_t", ((WX1 - WX0), WT, WH - WZ1), ((WX0 + WX1) / 2, -IY - WT / 2, (WZ1 + WH) / 2), "MAT_plaster__wall"),
]
join(back_parts, "wall_back", "MAT_plaster__wall")
for nm, sz, lc in WALLS[1:]:
    box(nm, sz, lc, "MAT_plaster__wall")
# window frame + sill + muntins
fy = -IY - WT / 2
box("window_sill", (WX1 - WX0 + 0.16, 0.20, 0.05), ((WX0 + WX1) / 2, -IY + 0.02, WZ0 - 0.025), "MAT_frame__cream", bevel=0.006)
box("window_top", (WX1 - WX0 + 0.10, 0.10, 0.06), ((WX0 + WX1) / 2, -IY - 0.02, WZ1 + 0.03), "MAT_frame__cream", bevel=0.005)
box("window_left", (0.06, 0.10, WZ1 - WZ0 + 0.12), (WX0 - 0.03, -IY - 0.02, (WZ0 + WZ1) / 2), "MAT_frame__cream", bevel=0.005)
box("window_right", (0.06, 0.10, WZ1 - WZ0 + 0.12), (WX1 + 0.03, -IY - 0.02, (WZ0 + WZ1) / 2), "MAT_frame__cream", bevel=0.005)
box("window_muntin_v", (0.028, 0.05, WZ1 - WZ0), ((WX0 + WX1) / 2, -IY - 0.015, (WZ0 + WZ1) / 2), "MAT_frame__cream", bevel=0.003)
box("window_muntin_h", (WX1 - WX0, 0.05, 0.028), ((WX0 + WX1) / 2, -IY - 0.015, (WZ0 + WZ1) / 2 + 0.03), "MAT_frame__cream", bevel=0.003)
# skirts on the 3 visible walls
box("skirt_back", (2 * IX, 0.06, 0.14), (0, -IY + 0.015, 0.07), "MAT_wood_furniture__dark", bevel=0.004)
box("skirt_left", (0.06, 2 * IY, 0.14), (-IX + 0.015, 0, 0.07), "MAT_wood_furniture__dark", bevel=0.004)
box("skirt_right", (0.06, 2 * IY, 0.14), (IX - 0.015, 0, 0.07), "MAT_wood_furniture__dark", bevel=0.004)

log("walls done")
# ---------------------------------------------------------------- rug
rug_x, rug_y, rug_z = v1(0, 2, 0.06)
cyl("rug", 1.0, 0.012, (rug_x, rug_y, rug_z), "MAT_carpet__teal", verts=48, scale=(0.90, 0.70))
cyl("rug_inner", 1.0, 0.014, (0, rug_y, 0.008), "MAT_carpet__sand", verts=48, scale=(0.62, 0.46))

log("bed start")
# ---------------------------------------------------------------- bed (engine x -30..-10, z -25.8..-2.8)
BED_CX, BED_CY = v1(-10.0, -12.8, 0)[:2]
BED_L, BED_W = 2.0, 1.00
box("bed_frame", (BED_L, BED_W, 0.18), (BED_CX, BED_CY, 0.09), "MAT_wood_furniture__warm", bevel=0.012, seg=3)
box("bed_headboard", (0.08, BED_W, 0.65), (BED_CX - BED_L / 2 + 0.03, BED_CY, 0.30), "MAT_wood_furniture__warm", bevel=0.010, seg=3)
box("mattress", (BED_L - 0.14, BED_W - 0.16, 0.24), (BED_CX + 0.04, BED_CY, 0.30), "MAT_fabric_sheet__cream", bevel=0.016, seg=3)
# fitted sheet: top + drape over the two long sides
grid_sheet("sheet", BED_CX - BED_L / 2 + 0.025, BED_CX + BED_L / 2 - 0.05,
           BED_CY - BED_W / 2 + 0.03, BED_CY + BED_W / 2 - 0.03, 0.43,
           "MAT_fabric_sheet__cream", nx=32, ny=20, fold=0.006, drape=0.045, seed=5, solidify=0.004)
# blanket on the lower 60 % with real folds.  v1 blanket centre x -0.59 m.
bx0, bx1 = BED_CX - 0.115, BED_CX + BED_L / 2 - 0.065
grid_sheet("blanket", bx0, bx1, BED_CY - BED_W / 2 + 0.01, BED_CY + BED_W / 2 - 0.01, 0.47,
           "MAT_fabric_blanket__blue", nx=36, ny=24, fold=0.014, drape=0.10, seed=9, solidify=0.008)
# pillows: subdivided boxes with rounded bevel + seeded jitter
for k, py in enumerate((-0.25, 0.25)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(BED_CX - 0.72, BED_CY + py, 0.46))
    p = bpy.context.active_object
    p.name = f"pillow_{'ab'[k]}"
    p.scale = (0.34, 0.36, 0.15)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    sub = p.modifiers.new("Sub", type="SUBSURF")
    sub.levels = 3
    bpy.ops.object.modifier_apply(modifier=sub.name)
    rr = random.Random(20 + k)
    for v in p.data.vertices:
        v.co += v.normal * rr.uniform(-0.008, 0.008)
    finish(p, "MAT_fabric_sheet__cream", 0.012, 3)

log("bed done")
# ---------------------------------------------------------------- toy chest / desk / lamp / shelf
CHEST = v1(11.5, -3.5, 0)
box("toy_chest", (0.36, 0.62, 0.32), (CHEST[0], CHEST[1], 0.16), "MAT_wood_furniture__warm", bevel=0.012, seg=3)
box("toy_chest_lid", (0.39, 0.65, 0.06), (CHEST[0], CHEST[1], 0.35), "MAT_wood_furniture__warm", bevel=0.010, seg=3)
DESK = v1(14.5, -15.9, 0)[:2]
box("desk_top", (0.80, 0.42, 0.06), (DESK[0], DESK[1], 0.56), "MAT_wood_furniture__warm", bevel=0.008, seg=3)
for i, (dx, dy) in enumerate([(-0.23, -0.145), (-0.23, 0.145), (0.23, -0.145), (0.23, 0.145)]):
    box(f"desk_leg_{i}", (0.06, 0.06, 0.53), (DESK[0] + dx, DESK[1] + dy, 0.265), "MAT_wood_furniture__warm")
LAMP = (DESK[0] - 0.26, DESK[1] + 0.05)
cyl("lamp_base", 0.09, 0.035, (LAMP[0], LAMP[1], 0.595), "MAT_metal_paint__yellow", verts=20)
box("lamp_arm", (0.022, 0.022, 0.26), (LAMP[0] - 0.03, LAMP[1] + 0.04, 0.72), "MAT_metal_paint__yellow",
    rot=(math.radians(-18), 0, 0))
cyl("lamp_shade", 0.104, 0.11, (LAMP[0] - 0.06, LAMP[1] + 0.07, 0.85), "MAT_emissive__lamp", verts=24)
# pencil cup at the right end of the desk (v1 kept one; it was missing in v2)
cup_x, cup_y, cup_z = v1(16.9, -16.4, 6.35)
cyl("pencil_cup", 0.045, 0.09, (cup_x, cup_y, cup_z), "MAT_plastic__teal", verts=12)
# shelf + books
SHY = v1(0, -17.45, 0)[1]
SHELF_Z = (v1(0, 0, 10.5)[2], v1(0, 0, 14.5)[2])
for lvl, zc in enumerate(SHELF_Z):
    box(f"shelf_board_{lvl}", (1.10, 0.30, 0.044), (1.15, SHY, zc), "MAT_wood_furniture__warm", bevel=0.004)
    x0 = 0.68
    for i in range(7):
        w = 0.105 + (i % 3) * 0.025
        h = 0.30 + (i % 4) * 0.05
        c = ["MAT_plastic__blue", "MAT_plastic__yellow", "MAT_plastic__teal", "MAT_plastic__orange",
             "MAT_fabric_sheet__cream", "MAT_carpet__sand"][i % 6]
        box(f"book_{lvl}_{i}", (w, 0.20, h), (x0 + w / 2 + (i * 3.7 % 2.2) * 0.1, SHY, zc + 0.0225 + h / 2),
            c, bevel=0.003)
        x0 += w + 0.012
box("shelf_box", (0.24, 0.22, 0.20), (0.62, SHY, 1.146), "MAT_plastic__yellow", bevel=0.008)
# depot door on left wall
DEPY = v1(0, -4.5, 0)[1]
DEPH = v1(0, 0, 10.0)[2]
DEPW = v1(0, 0, 10.4)[2]
box("depot_recess", (0.06, DEPW - 0.10, DEPH), (-IX + 0.03, DEPY, DEPH / 2), "MAT_door__storage")
box("depot_frame_top", (0.10, DEPW + 0.12, 0.10), (-IX + 0.015, DEPY, DEPH + 0.05), "MAT_frame__cream")
for s in (-1, 1):
    box(f"depot_frame_side_{s}", (0.10, 0.10, DEPH + 0.10), (-IX + 0.015, DEPY + s * (DEPW / 2 + 0.05), DEPH / 2), "MAT_frame__cream")

log("furniture done")
# ---------------------------------------------------------------- track
stations = []
s = -0.4
while s < RLEN:
    stations.append(s)
    s += 0.15
stations.append(RLEN)
rail_ribbon("rail_1", 1.05, 0.16, 0.50, 0.60, "MAT_metal_raw__steel", stations)
rail_ribbon("rail_-1", -1.05, 0.16, 0.50, 0.60, "MAT_metal_raw__steel", stations)


def sleeper_mesh(name, s_start=-0.4 + 0.03, step=0.22):
    """One mesh: sleepers + interlocking end tabs (fast, no per-box ops)."""
    verts, faces, uvs = [], [], []

    def add_rect(cx, cy, h, sx, sy, sz, z0=0.0):
        ax, ay = math.cos(h) * sx / 2, math.sin(h) * sx / 2
        bx_, by_ = -math.sin(h) * sy / 2, math.cos(h) * sy / 2
        base = len(verts)
        for zz in (z0, z0 + sz):
            for ox, oy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                verts.append((cx + ox * ax + oy * bx_, cy + ox * ay + oy * by_, zz))
        uvs.extend([(0, 0), (1, 0), (1, 1), (0, 1)] * 2)
        q = [base, base + 1, base + 2, base + 3]
        t = [base + 4, base + 5, base + 6, base + 7]
        faces.extend([(q[0], q[1], q[2], q[3]), (t[3], t[2], t[1], t[0]),
                      (q[0], q[1], t[1], t[0]), (q[1], q[2], t[2], t[1]),
                      (q[2], q[3], t[3], t[2]), (q[3], q[0], t[0], t[3])])

    idx = 0
    s = s_start
    while s < RLEN + 0.01:
        p = route_ext(s)
        bx, by = eng_to_m(p["x"], p["z"])
        top = 0.0125 if idx % 2 == 0 else 0.0123
        add_rect(bx, by, p["h"], 0.09, 0.0388, top)
        if idx % 2 == 0:
            for sgn in (-1, 1):
                ox = bx + sgn * 0.056 * math.cos(p["h"])
                oy = by + sgn * 0.056 * math.sin(p["h"])
                add_rect(ox, oy, p["h"], 0.018, 0.020, 0.011)
        idx += 1
        s += step
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    uv = me.uv_layers.new(name="UVMap")
    for li, loop in enumerate(me.loops):
        uv.data[li].uv = uvs[loop.vertex_index]
    o = bpy.data.objects.new(name, me)
    link(o)
    finish(o, "MAT_wood_furniture__warm")
    return o, idx


sleeper_obj, sleeper_count = sleeper_mesh("sleeper_bed")
print(f"[v2] sleepers {sleeper_count}", flush=True)
p = route_at(RLEN)
bx, by = eng_to_m(p["x"] + p["fx"] * 3.6, p["z"] + p["fz"] * 3.6)
box("track_bumper", (0.13, 0.025, 0.06), (bx, by, 0.03), "MAT_plastic__orange", rot=(0, 0, p["h"]), bevel=0.002)
# station arch at s=0
p = route_at(0)
bx, by = eng_to_m(p["x"], p["z"])
h = p["h"]
for i, sgn in enumerate((-1, 1)):
    box(f"depot_post_{i}", (0.025, 0.025, 0.14),
        (bx + sgn * 0.095 * math.cos(h), by + sgn * 0.095 * math.sin(h), 0.07),
        "MAT_frame__cream", rot=(0, 0, h), bevel=0.0015)
bpy.ops.mesh.primitive_torus_add(major_segments=28, minor_segments=10, major_radius=0.095,
                                 minor_radius=0.010, location=(0, 0, 0))
arch = bpy.context.active_object
arch.name = "depot_arch"
bm = bmesh.new()
bm.from_mesh(arch.data)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y < -1e-5], context="VERTS")
bmesh.ops.holes_fill(bm, edges=bm.edges[:], sides=0)
bm.to_mesh(arch.data)
bm.free()
arch.rotation_euler = (math.radians(90), 0, h)
bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
arch.location = (bx, by, 0.14)
link(finish(arch, "MAT_metal_paint__yellow"))

log("track done")
# ---------------------------------------------------------------- truck + toys
# v1 parked the display truck at -0.70 m (glTF +0.70).  At that depth its
# front wheels sit 0.06 m from the L1 third pass, inside the +/-1.8 u
# corridor.  Park it 0.05 m deeper; wheels stay on the v2 floor (z=0).
TRK = v1(4.0, -7.5, 0)[:2]
box("truck_body", (0.50, 0.24, 0.14), (TRK[0], TRK[1], 0.125), "MAT_metal_paint__teal", bevel=0.008, seg=3)
box("truck_cab", (0.20, 0.24, 0.15), (TRK[0] - 0.24, TRK[1], 0.27), "MAT_metal_paint__yellow", bevel=0.008, seg=3)
for wi, (wx, wy) in enumerate(((-0.26, -0.115), (-0.26, 0.115), (0.18, -0.115), (0.18, 0.115))):
    cyl(f"truck_wheel_{wi}", 0.075, 0.055, (TRK[0] + wx, TRK[1] + wy, 0.075), "MAT_rubber__tyre",
        verts=16, rot=(0, math.radians(90), 0))
# v1 block centres / 10 (RE-03 gate 6 kept them >= 1.8 u off the route).
blocks = [v1(2.0, 6.9, 0.0), v1(4.6, 1.6, 0.0), v1(1.2, 6.9, 1.75),
          v1(-2.0, 6.8, 0.0), v1(-19.0, 8.0, 0.0), v1(-17.4, 9.3, 0.0),
          v1(12.5, -9.0, 0.0)]
for i, (bx, by, bz) in enumerate(blocks):
    s = 0.155
    box(f"block_{i}", (s, s, s), (bx, by, bz + s / 2), "MAT_plastic__yellow", bevel=0.006, seg=2)
ball_x, ball_y, ball_z = v1(7.5, 0.5, 1.3)
sphere("ball", 0.130, (ball_x, ball_y, ball_z), "MAT_plastic__teal", seg=20, rings=12, jitter=0.0004)
sphere("ball_cap", 0.045, (ball_x, ball_y, ball_z + 0.125), "MAT_plastic__orange", seg=14, rings=8)
# plush duck: volume + fuzz jitter
DX, DY = v1(-5.5, 8.6, 0)[:2]
ua, va = math.cos(math.radians(35)), math.sin(math.radians(35))
sphere("duck_body", 0.10, (DX, DY, 0.115), "MAT_plush__duck", seg=26, rings=16,
       scale=(1.9, 1.35, 1.1), jitter=0.0022, seed=31)
sphere("duck_head", 0.078, (DX + 0.135 * ua, DY + 0.135 * va, 0.275), "MAT_plush__duck",
       seg=22, rings=14, jitter=0.0018, seed=32)
box("duck_beak", (0.105, 0.115, 0.042), (DX + 0.26 * ua, DY + 0.26 * va, 0.255),
    "MAT_plastic__orange", rot=(0, 0, math.radians(35)), bevel=0.004)
box("duck_tail", (0.10, 0.11, 0.055), (DX - 0.15 * ua, DY - 0.15 * va, 0.19),
    "MAT_plush__duck", rot=(math.radians(-28), 0, math.radians(35)), bevel=0.006)
for s in (-1, 1):
    ex = DX + 0.195 * ua + s * 0.05 * (-va)
    ey = DY + 0.195 * va + s * 0.05 * ua
    sphere(f"duck_eye_{s}", 0.024, (ex, ey, 0.305), "MAT_rubber__tyre", seg=10, rings=6)
ring_x, ring_y, ring_z = v1(-9.0, -1.5, 0.45)
bpy.ops.mesh.primitive_torus_add(major_radius=0.14, minor_radius=0.032, location=(ring_x, ring_y, ring_z))
ring = bpy.context.active_object
ring.name = "Torus.001"  # keep v1's node name for the orientation table
link(finish(ring, "MAT_plastic__teal"))

log("toys done")
# ---------------------------------------------------------------- UVs / normals / stats
# Primitives carry UVs; ribbon and sheets built theirs. Boxes have 0..1 per face.
tris = 0
for o in OBJECTS:
    if o.type == "MESH":
        tris += sum(len(p.vertices) - 2 for p in o.data.polygons)
        for poly in o.data.polygons:
            poly.use_smooth = False if o.name.startswith(("plank_", "sleeper", "wall_", "floor_")) else True
print(f"[v2] objects {len(OBJECTS)} triangles {tris}")

# ---------------------------------------------------------------- orientation / height self-check
# glTF Y-up export maps Blender +Y to glTF -Z.  These are the signed glTF
# Z values from v1 (decimetres / 10); the build must never flip them again.
EXPECTED_GLTF_Z = {
    "bed_frame": 1.28, "bed_headboard": 1.28, "mattress": 1.28,
    "toy_chest": 0.35, "toy_chest_lid": 0.35,
    "desk_top": 1.59, "desk_leg_0": 1.735, "desk_leg_1": 1.445,
    "desk_leg_2": 1.735, "desk_leg_3": 1.445,
    "lamp_base": 1.54, "lamp_arm": 1.50, "lamp_shade": 1.47,
    "pencil_cup": 1.64,
    "shelf_board_0": 1.745, "shelf_board_1": 1.745, "shelf_box": 1.745,
    "rug": -0.20, "rug_inner": -0.20,
    "depot_recess": 0.45, "depot_frame_top": 0.45,
    "truck_body": 0.75, "truck_cab": 0.75,
    "ball": -0.05, "ball_cap": -0.05,
    "duck_body": -0.86, "Torus.001": 0.15,
    "block_0": -0.69, "block_1": -0.16, "block_2": -0.69,
    "block_3": -0.68, "block_4": -0.80, "block_5": -0.93, "block_6": 0.90,
    "track_bumper": 0.45, "depot_arch": -1.625,
    "depot_post_0": -1.53, "depot_post_1": -1.72,
}
for name, want in EXPECTED_GLTF_Z.items():
    ob = bpy.data.objects.get(name)
    if ob is None:
        raise SystemExit(f"[v2] orientation check: missing object {name}")
    got = -ob.location.y
    if abs(got - want) > 1e-6:
        raise SystemExit(f"[v2] orientation check: {name} glTF z={got:.4f} expected {want:.4f}")
print(f"[v2] orientation check OK ({len(EXPECTED_GLTF_Z)} nodes on v1's side)")


def z_range(name):
    ob = bpy.data.objects[name]
    zs = [(ob.matrix_world @ v.co).z for v in ob.data.vertices]
    return min(zs), max(zs)


wheel_bottom = min(z_range(f"truck_wheel_{i}")[0] for i in range(4))
rail_top = max(z_range("rail_1")[1], z_range("rail_-1")[1])
sleeper_top = z_range("sleeper_bed")[1]
if abs(wheel_bottom) > 0.002:
    raise SystemExit(f"[v2] height check: truck wheel bottom {wheel_bottom:.4f} m (floor is 0)")
if abs(rail_top - 0.03) > 0.001 or abs(sleeper_top - 0.0125) > 0.001:
    raise SystemExit(f"[v2] height check: rail {rail_top:.4f} sleeper {sleeper_top:.4f}")
print(f"[v2] height check OK: wheels {wheel_bottom:.4f} floor 0.0000, "
      f"railTop {rail_top:.4f}, sleeperTop {sleeper_top:.4f}")

log("export start")
os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_apply=True,
                          export_animations=False, export_materials="EXPORT",
                          export_cameras=False, export_extras=True, export_yup=True,
                          export_texcoords=True, export_normals=False)
print(f"[v2] GLB {OUT} ({os.path.getsize(OUT)} bytes)")
