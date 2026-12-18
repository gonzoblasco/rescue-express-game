#!/usr/bin/env python3
"""
build_playroom_v2.py -- Rescue Express LOOK-V2 toy playroom, metres (M5-01).

The second room of the house, built on the same pipeline as the pilot bedroom:
  - 5.80 x 5.80 x 2.20 m interior diorama (metres, +Y up on export)
  - bevelled furniture, real shelves/bins, toy chest, play table, bean bag,
    floor lamp and the moon window on the back wall
  - PBR material families (MAT_<family>__<role>) shared with materials.js
  - the L2 track (main route + the two forks) authored as toy rails/sleepers
  - self-checks before export: track heights match the bedroom contract,
    every prop keeps the 1.8 u free corridor around every centreline.

Run:
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
    -P assets-v2/blender/build_playroom_v2.py
"""
import bpy
import bmesh
import math
import os
import random

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "assets-v2", "rooms", "toy-playroom-v2.glb")

# ---------------------------------------------------------------- scale
IX, IY, WH, WT = 2.90, 2.90, 2.20, 0.12   # interior half extents / wall height / thickness
FLOOR_W, FLOOR_D = 2 * IX + 2 * WT, 2 * IY + 2 * WT

# sRGB palette: the bedroom's material roles, playroom tints
PAL = {
    "wall": "AEB6AC", "wall_alt": "9DA69C",
    "floor_a": "8A5E39", "floor_b": "5C3C23", "wood": "6B4A2C", "wood_dark": "3A2412",
    "rug": "3B525C", "rug_inner": "BFAE8C",
    "red": "A8402F", "yellow": "C99724", "teal": "17575A", "blue": "244C80",
    "green": "3F6B3A", "purple": "6B4A8A", "orange": "A96322",
    "plush": "C9A233", "plush_alt": "E8CE8A",
    "metal": "6E675C", "rubber": "121212",
    "frame": "E4D8C0", "lamp": "FFB05A", "ink": "2A1608",
    "fabric": "8C7E6A", "cream": "C9B997",
}
FAMILY_ROUGH = {
    "plaster": .94, "wood_floor": .48, "wood_furniture": .52, "fabric_sheet": .93,
    "fabric_blanket": .90, "carpet": .95, "plush": .95, "plastic": .32,
    "metal_paint": .34, "metal_raw": .30, "door": .42, "emissive": .45,
}
FAMILY_METAL = {"metal_raw": .90, "metal_paint": .25, "plastic": 0.0}


def hex_to_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))


MATS = {}


def mat(name, family, role, color, emission=None, sheen=0.0, coat=0.0):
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


# families shared with the bedroom + the playroom tints
mat("MAT_plaster__wall", "plaster", "wall", PAL["wall"])
mat("MAT_wood_floor__a", "wood_floor", "floor_a", PAL["floor_a"])
mat("MAT_wood_floor__b", "wood_floor", "floor_b", PAL["floor_b"])
mat("MAT_wood_furniture__warm", "wood_furniture", "warm", PAL["wood"], coat=.08)
mat("MAT_wood_furniture__dark", "wood_furniture", "dark", PAL["wood_dark"], coat=.08)
mat("MAT_carpet__blue", "carpet", "blue", PAL["rug"], sheen=1.0)
mat("MAT_carpet__sand", "carpet", "sand", PAL["rug_inner"], sheen=1.0)
mat("MAT_plastic__red", "plastic", "red", PAL["red"], coat=.38)
mat("MAT_plastic__yellow", "plastic", "yellow", PAL["yellow"], coat=.38)
mat("MAT_plastic__teal", "plastic", "teal", PAL["teal"], coat=.38)
mat("MAT_plastic__blue", "plastic", "blue", PAL["blue"], coat=.38)
mat("MAT_plastic__green", "plastic", "green", PAL["green"], coat=.38)
mat("MAT_plastic__purple", "plastic", "purple", PAL["purple"], coat=.38)
mat("MAT_plastic__orange", "plastic", "orange", PAL["orange"], coat=.35)
mat("MAT_plush__duck", "plush", "duck", PAL["plush"], sheen=1.0)
mat("MAT_plush__cream", "plush", "cream", PAL["plush_alt"], sheen=1.0)
mat("MAT_fabric_sheet__cream", "fabric_sheet", "cream", PAL["cream"], sheen=1.0)
mat("MAT_fabric_blanket__grey", "fabric_blanket", "grey", PAL["fabric"], sheen=.9)
mat("MAT_metal_paint__yellow", "metal_paint", "yellow", PAL["yellow"], coat=.5)
mat("MAT_metal_paint__teal", "metal_paint", "teal", PAL["teal"], coat=.5)
mat("MAT_metal_raw__steel", "metal_raw", "steel", PAL["metal"])
mat("MAT_rubber__tyre", "rubber", "tyre", PAL["rubber"])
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

root = bpy.data.collections.new("ToyPlayroomV2")
scene.collection.children.link(root)
OBJECTS = []


def link(obj):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    root.objects.link(obj)
    OBJECTS.append(obj)
    return obj


def log(msg):
    print("[playroom]", msg, flush=True)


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
    for old in objs:
        if old is not o and old in OBJECTS:
            OBJECTS.remove(old)
    if o not in OBJECTS:
        OBJECTS.append(o)
    if matname:
        o.data.materials.clear()
        o.data.materials.append(MATS[matname])
    if bevel > 0:
        finish(o, matname or o.data.materials[0].name, bevel)
    return o


def arc_points(name, cx, cy, r0, r1, a0, a1, z0, z1, matname, seg=24, thick=0.02):
    """Flat ring/arc segment (rug, bean-bag seam)."""
    verts, faces = [], []
    for i in range(seg + 1):
        a = a0 + (a1 - a0) * i / seg
        ca, sa = math.cos(a), math.sin(a)
        base = len(verts)
        verts += [(cx + ca * r0, cy + sa * r0, z0), (cx + ca * r1, cy + sa * r1, z0),
                  (cx + ca * r1, cy + sa * r1, z1), (cx + ca * r0, cy + sa * r0, z1)]
        if base:
            q = base - 4
            faces += [(q, base, base + 3, q + 3), (q + 1, q + 2, base + 2, base + 1),
                      (q + 3, base + 3, base + 2, q + 2), (q, q + 1, base + 1, base)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    me.uv_layers.new(name="UVMap")
    o = bpy.data.objects.new(name, me)
    link(o)
    return finish(o, matname)


# ---------------------------------------------------------------- track route
# LEVELS["dust-crossing"].route, engine (x, z). 1 u = 0.05 m.
ROUTE = [[-46, -30], [0, -30], [46, -30], [51, -6], [46, 17], [0, 17],
         [-46, 17], [-51, 40], [-46, 64], [0, 64], [46, 64]]
BRANCHES = [
    # shortcut: short and poor (one charge, no repair); detour: long and rich.
    ([[45.1, 17.5], [18.6, 31.3], [-6.2, 27.5], [-32.2, 15.3]],
     [{"type": "charge", "s": 95}]),
    ([[45.1, 17.5], [24.8, 5.2], [0, 8.9], [-32.2, 15.3]],
     [{"type": "repair", "s": 80}, {"type": "boost", "s": 150}]),
]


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
BRT = [(route_table(pts)[0], pts, pk) for pts, pk in BRANCHES]


def route_at_s(table, s):
    s = min(max(s, 0.0), table[-1][2])
    lo, hi = 0, len(table) - 1
    while lo < hi:
        mid = (lo + hi) >> 1
        if table[mid][2] < s:
            lo = mid + 1
        else:
            hi = mid
    b, a = table[lo], table[max(0, lo - 1)]
    t = min(max((s - a[2]) / ((b[2] - a[2]) or 1.0), 0.0), 1.0)
    x = a[0] + (b[0] - a[0]) * t
    z = a[1] + (b[1] - a[1]) * t
    c = table[min(len(table) - 1, lo + 1)]
    dx, dz = c[0] - a[0], c[1] - a[1]
    il = 1.0 / (math.hypot(dx, dz) or 1.0)
    return {"x": x, "z": z, "fx": dx * il, "fz": dz * il,
            "h": math.atan2(dx * il, dz * il)}


def route_at(s):
    return route_at_s(RT, s)


def route_ext(s):
    if s >= 0:
        return route_at(s)
    p = route_at(0)
    return {"x": p["x"] + p["fx"] * s, "z": p["z"] + p["fz"] * s,
            "fx": p["fx"], "fz": p["fz"], "h": p["h"]}


def eng_to_m(x, z):
    """engine (x,z) -> Blender metres (x, y). Origin: engine z 17 = 0."""
    return (x * 0.05, (17.0 - z) * 0.05)


def rail_ribbon(name, offset_u, halfw_u, z0_u, z1_u, matname, table, stations):
    verts, faces, uvs = [], [], []
    for k, s in enumerate(stations):
        p = route_at_s(table, s)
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
    faces += [(0, 1, 2, 3), (len(verts) - 4 + 3, len(verts) - 4 + 2,
                             len(verts) - 4 + 1, len(verts) - 4)]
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


def sleeper_mesh(name, table, s_start, step=0.30):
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
    total = table[-1][2]
    while s < total + 0.01:
        p = route_at_s(table, s)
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


log("floor start")
# ---------------------------------------------------------------- floor
box("floor_base", (FLOOR_W, FLOOR_D, 0.06), (0, 0, -0.05),
    "MAT_wood_furniture__dark", bevel=0.004)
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
        planks.append(box(f"plank_r{row}_x{int(cx*1000)}", (w, h, thick),
                          (cx, cy, -thick / 2), mn, bevel=0.0015, seg=1))
        xx += seg
    yy += row_h
    row += 1
join(planks, "plank_floor", None)
print(f"[playroom] floor planks joined: {len(planks)}")

log("walls start")
# ---------------------------------------------------------------- walls
# back wall (Blender -Y) carries the window: x -1.25..-0.05, z 1.05..1.85
WX0, WX1, WZ0, WZ1 = -1.35, 0.05, 1.05, 1.88
back_parts = [
    box("wall_back_l", ((WX0 + FLOOR_W / 2), WT, WH),
        ((-FLOOR_W / 2 + WX0) / 2, -IY - WT / 2, WH / 2), "MAT_plaster__wall"),
    box("wall_back_r", ((FLOOR_W / 2 - WX1), WT, WH),
        ((WX1 + FLOOR_W / 2) / 2, -IY - WT / 2, WH / 2), "MAT_plaster__wall"),
    box("wall_back_b", ((WX1 - WX0), WT, WZ0), ((WX0 + WX1) / 2, -IY - WT / 2, WZ0 / 2),
        "MAT_plaster__wall"),
    box("wall_back_t", ((WX1 - WX0), WT, WH - WZ1), ((WX0 + WX1) / 2, -IY - WT / 2, (WZ1 + WH) / 2),
        "MAT_plaster__wall"),
]
join(back_parts, "wall_back", "MAT_plaster__wall")
box("wall_front", (FLOOR_W, WT, WH), (0, IY + WT / 2, WH / 2), "MAT_plaster__wall")
box("wall_left", (WT, 2 * IY + 2 * WT, WH), (-IX - WT / 2, 0, WH / 2), "MAT_plaster__wall")
box("wall_right", (WT, 2 * IY + 2 * WT, WH), (IX + WT / 2, 0, WH / 2), "MAT_plaster__wall")

# window frame, sill and muntins (node names LifeAmbient reads)
box("window_sill", (WX1 - WX0 + 0.16, 0.20, 0.05), ((WX0 + WX1) / 2, -IY + 0.02, WZ0 - 0.025),
    "MAT_frame__cream", bevel=0.006)
box("window_top", (WX1 - WX0 + 0.10, 0.10, 0.06), ((WX0 + WX1) / 2, -IY - 0.02, WZ1 + 0.03),
    "MAT_frame__cream", bevel=0.005)
box("window_left", (0.06, 0.10, WZ1 - WZ0 + 0.12), (WX0 - 0.03, -IY - 0.02, (WZ0 + WZ1) / 2),
    "MAT_frame__cream", bevel=0.005)
box("window_right", (0.06, 0.10, WZ1 - WZ0 + 0.12), (WX1 + 0.03, -IY - 0.02, (WZ0 + WZ1) / 2),
    "MAT_frame__cream", bevel=0.005)
box("window_muntin_v", (0.028, 0.05, WZ1 - WZ0), ((WX0 + WX1) / 2, -IY - 0.015, (WZ0 + WZ1) / 2),
    "MAT_frame__cream", bevel=0.003)
box("window_muntin_h", (WX1 - WX0, 0.05, 0.028), ((WX0 + WX1) / 2, -IY - 0.015, (WZ0 + WZ1) / 2 + 0.03),
    "MAT_frame__cream", bevel=0.003)

# skirting on the three non-cut walls
box("skirt_back", (2 * IX, 0.06, 0.14), (0, -IY + 0.015, 0.07), "MAT_wood_furniture__dark", bevel=0.004)
box("skirt_left", (0.06, 2 * IY, 0.14), (-IX + 0.015, 0, 0.07), "MAT_wood_furniture__dark", bevel=0.004)
box("skirt_right", (0.06, 2 * IY, 0.14), (IX - 0.015, 0, 0.07), "MAT_wood_furniture__dark", bevel=0.004)

log("walls done")
# ---------------------------------------------------------------- rug
cyl("rug", 1.0, 0.012, (0.0, 0.0, 0.008), "MAT_carpet__blue", verts=64, scale=(0.96, 0.88))
cyl("rug_inner", 1.0, 0.014, (0.0, 0.0, 0.013), "MAT_carpet__sand", verts=64, scale=(0.64, 0.57))

log("furniture start")
# ---------------------------------------------------------------- toy shelf (back wall)
SHY = -IY + 0.16           # centre depth, front face -2.60
SH_W, SH_D, SH_H = 1.00, 0.28, 1.28
# open-front case: two sides, a back, a bottom and a top (joined = one solid)
SX = 1.02
shelf_case = [
    box("shelf_side_0", (0.03, SH_D, SH_H), (SX - SH_W / 2 + 0.015, SHY, SH_H / 2),
        "MAT_wood_furniture__warm", bevel=0.004),
    box("shelf_side_1", (0.03, SH_D, SH_H), (SX + SH_W / 2 - 0.015, SHY, SH_H / 2),
        "MAT_wood_furniture__warm", bevel=0.004),
    box("shelf_back_panel", (SH_W - 0.06, 0.02, SH_H - 0.02), (SX, SHY - SH_D / 2 + 0.01, SH_H / 2),
        "MAT_wood_furniture__warm"),
    box("shelf_bottom", (SH_W - 0.06, SH_D - 0.02, 0.022), (SX, SHY, 0.011),
        "MAT_wood_furniture__warm", bevel=0.003),
    box("shelf_top", (SH_W, SH_D, 0.026), (SX, SHY, SH_H - 0.013),
        "MAT_wood_furniture__warm", bevel=0.004),
]
join(shelf_case, "toy_shelf", "MAT_wood_furniture__warm", bevel=0.006)
for lvl, zc in enumerate((0.34, 0.68, 1.02)):
    box(f"toy_shelf_board_{lvl}", (SH_W - 0.06, SH_D - 0.03, 0.022), (SX, SHY - 0.005, zc),
        "MAT_wood_furniture__warm", bevel=0.003)
# three plastic bins, one per board (solid group follows the shelf AABB)
BIN_COL = ["MAT_plastic__red", "MAT_plastic__yellow", "MAT_plastic__blue"]
for i, zc in enumerate((0.34, 0.68, 1.02)):
    box(f"toy_bin_{i}", (0.28, 0.20, 0.16), (SX - 0.30 + i * 0.30, SHY - 0.02, zc + 0.09),
        BIN_COL[i], bevel=0.008, seg=2)
# a toy train displayed on the top board (decor)
box("toy_train_engine", (0.20, 0.10, 0.10), (0.96, SHY, SH_H + 0.055), "MAT_metal_paint__teal",
    bevel=0.006)
cyl("toy_train_wheel_0", 0.026, 0.02, (0.90, SHY - 0.05, SH_H + 0.03), "MAT_plastic__red",
    verts=12, rot=(math.radians(90), 0, 0))
cyl("toy_train_wheel_1", 0.026, 0.02, (0.90, SHY + 0.05, SH_H + 0.03), "MAT_plastic__red",
    verts=12, rot=(math.radians(90), 0, 0))

# ---------------------------------------------------------------- toy chest (band 0..-2.35)
CH = (-1.55, -1.18)
box("toy_chest", (0.56, 0.40, 0.34), (CH[0], CH[1], 0.17), "MAT_wood_furniture__warm",
    bevel=0.010, seg=3)
box("toy_chest_lid", (0.59, 0.43, 0.055), (CH[0], CH[1], 0.37), "MAT_wood_furniture__warm",
    bevel=0.008, seg=2)
box("toy_chest_handle", (0.16, 0.03, 0.05), (CH[0], CH[1] + 0.215, 0.33), "MAT_metal_raw__steel",
    bevel=0.004)
box("toy_chest_panel", (0.34, 0.012, 0.20), (CH[0], CH[1] + 0.205, 0.19), "MAT_plastic__red",
    bevel=0.004)

# ---------------------------------------------------------------- play table (band 0..2.35)
TB = (1.45, 1.20)
box("play_table_top", (0.80, 0.52, 0.05), (TB[0], TB[1], 0.44), "MAT_wood_furniture__warm",
    bevel=0.008, seg=3)
for i, (dx, dy) in enumerate([(-0.32, -0.18), (-0.32, 0.18), (0.32, -0.18), (0.32, 0.18)]):
    box(f"play_table_leg_{i}", (0.05, 0.05, 0.42), (TB[0] + dx, TB[1] + dy, 0.21),
        "MAT_wood_furniture__warm")
# building blocks on the table
for i, (bx, by, col) in enumerate(((-0.18, -0.06, "MAT_plastic__red"),
                                   (0.02, 0.04, "MAT_plastic__green"),
                                   (0.20, -0.08, "MAT_plastic__yellow"))):
    box(f"block_{i}", (0.085, 0.085, 0.085), (TB[0] + bx, TB[1] + by, 0.505), col,
        bevel=0.004, seg=2)
box("block_3", (0.085, 0.085, 0.085), (TB[0] + 0.02, TB[1] + 0.04, 0.592),
    "MAT_plastic__blue", bevel=0.004, seg=2)

# ---------------------------------------------------------------- big toy bin (left wall)
BB = (-2.66, 1.55)
box("toy_bin_big", (0.34, 0.34, 0.30), (BB[0], BB[1], 0.15), "MAT_plastic__green",
    bevel=0.010, seg=3)
box("toy_bin_big_lid", (0.37, 0.37, 0.05), (BB[0], BB[1], 0.325), "MAT_plastic__purple",
    bevel=0.008, seg=2)
# a few toys sticking out
sphere("teddy_head", 0.070, (-2.63, 1.52, 0.38), "MAT_plush__cream", seg=18, rings=10,
       jitter=0.0015, seed=41)
sphere("teddy_body", 0.085, (-2.60, 1.60, 0.30), "MAT_plush__cream", seg=16, rings=10,
       jitter=0.0015, seed=42)

# ---------------------------------------------------------------- bean bag (right wall)
sphere("bean_bag", 0.34, (2.52, -1.72, 0.20), "MAT_fabric_blanket__grey", seg=28, rings=18,
       scale=(1.0, 1.0, 0.62), jitter=0.004, seed=51)

# ---------------------------------------------------------------- pendant lamp over the play table
# The practical lives in the middle of the room (the corner version left 70 %
# of a 5.8 m room unlit): a cord from the ceiling to a warm shade, so the lamp
# pool lands on the play table / middle pass and the moon owns the back wall.
LAMP = (1.45, 1.20)
cyl("lamp_cord", 0.006, 0.46, (LAMP[0], LAMP[1], 1.97), "MAT_rubber__tyre", verts=8)
cyl("lamp_cord_canopy", 0.035, 0.02, (LAMP[0], LAMP[1], 2.19), "MAT_metal_paint__yellow", verts=14)
bpy.ops.mesh.primitive_cone_add(vertices=28, radius1=0.17, radius2=0.065, depth=0.16,
                                location=(LAMP[0], LAMP[1], 1.68))
_shade = bpy.context.active_object
_shade.name = "lamp_shade"
finish(_shade, "MAT_emissive__lamp")
sphere("lamp_bulb", 0.045, (LAMP[0], LAMP[1], 1.63), "MAT_emissive__lamp", seg=14, rings=8)

# ---------------------------------------------------------------- wall art + toy cars
box("art_frame", (0.72, 0.03, 0.52), (-2.10, IY - 0.035, 1.45), "MAT_frame__cream",
    bevel=0.005)
box("art_sky", (0.62, 0.01, 0.42), (-2.10, IY - 0.052, 1.45), "MAT_plastic__blue")
sphere("art_sun", 0.09, (-1.92, IY - 0.060, 1.56), "MAT_plastic__yellow", seg=16, rings=10,
       scale=(1, 0.18, 1))

for i, (x, y, ry) in enumerate(((1.72, 1.86, 0.4), (-0.62, 1.90, -0.9), (-0.30, -1.32, 1.2))):
    box(f"toy_car_{i}", (0.20, 0.10, 0.08), (x, y, 0.055), "MAT_plastic__red" if i % 2 else "MAT_plastic__blue",
        rot=(0, 0, ry), bevel=0.006)
    for k, (wx, wy) in enumerate(((-0.06, -0.045), (-0.06, 0.045), (0.06, -0.045), (0.06, 0.045))):
        cyl(f"toy_car_{i}_wheel_{k}", 0.026, 0.02, (x + wx, y + wy, 0.028), "MAT_rubber__tyre",
            verts=10, rot=(math.radians(90), 0, 0))

# scattered crayons + a ball in the open band
for i, (x, y, a, col) in enumerate(((1.02, 1.88, 0.4, "MAT_plastic__red"),
                                    (0.86, 1.92, -0.2, "MAT_plastic__green"),
                                    (-1.02, 0.92, 1.1, "MAT_plastic__yellow"),
                                    (0.62, -1.02, -0.7, "MAT_plastic__purple"))):
    cyl(f"crayon_{i}", 0.012, 0.09, (x, y, 0.012), col, verts=8,
        rot=(math.radians(90), 0, a))

BALL = (0.40, -1.72)
sphere("ball", 0.115, (BALL[0], BALL[1], 0.115), "MAT_plastic__orange", seg=22, rings=14,
       jitter=0.0004, seed=61)
cyl("ball_cap", 0.035, 0.014, (BALL[0], BALL[1], 0.228), "MAT_plastic__teal", verts=14)

# ---------------------------------------------------------------- track
log("track start")
stations = []
s = -0.4
while s < RLEN:
    stations.append(s)
    s += 0.15
stations.append(RLEN)
rail_ribbon("rail_1", 1.05, 0.16, 0.50, 0.60, "MAT_metal_raw__steel", RT, stations)
rail_ribbon("rail_-1", -1.05, 0.16, 0.50, 0.60, "MAT_metal_raw__steel", RT, stations)
sleeper_obj, sleeper_count = sleeper_mesh("sleeper_play", RT, -0.4 + 0.03)
print(f"[playroom] sleepers {sleeper_count}", flush=True)

# branch rails: the two forks are toy track too (fork S 235 -> rejoin 360)
for bi, (table, pts, pk) in enumerate(BRT):
    bstations = []
    s = 0.0
    total = table[-1][2]
    while s < total:
        bstations.append(s)
        s += 0.15
    bstations.append(total)
    rail_ribbon(f"rail_1_b{bi}", 1.05, 0.16, 0.50, 0.60, "MAT_metal_raw__steel", table, bstations)
    rail_ribbon(f"rail_-1_b{bi}", -1.05, 0.16, 0.50, 0.60, "MAT_metal_raw__steel", table, bstations)
    sleeper_mesh(f"sleeper_b{bi}", table, 0.03)

# bumper at the end of the main route
p = route_at(RLEN)
bx, by = eng_to_m(p["x"] + p["fx"] * 3.6, p["z"] + p["fz"] * 3.6)
box("track_bumper", (0.13, 0.025, 0.06), (bx, by, 0.03), "MAT_plastic__orange",
    rot=(0, 0, p["h"]), bevel=0.002)

# depot arch at s=0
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

# ---------------------------------------------------------------- UVs / normals / stats
tris = 0
for o in OBJECTS:
    if o.type == "MESH":
        tris += sum(len(p.vertices) - 2 for p in o.data.polygons)
        for poly in o.data.polygons:
            poly.use_smooth = False if o.name.startswith(
                ("plank_", "sleeper", "wall_", "floor_")) else True
print(f"[playroom] objects {len(OBJECTS)} triangles {tris}")


# ---------------------------------------------------------------- self-checks
MESHES = [o for o in bpy.data.objects if o.type == "MESH"]


def z_range(name):
    ob = bpy.data.objects[name]
    zs = [(ob.matrix_world @ v.co).z for v in ob.data.vertices]
    return min(zs), max(zs)


def world_aabb(ob):
    xs, ys, zs = [], [], []
    for v in ob.data.vertices:
        w = ob.matrix_world @ v.co
        xs.append(w.x); ys.append(w.y); zs.append(w.z)
    return (min(xs), max(xs)), (min(ys), max(ys)), (min(zs), max(zs))


rail_top = max(z_range("rail_1")[1], z_range("rail_-1")[1])
sleeper_top = z_range("sleeper_play")[1]
floor_top = max(z_range(o.name)[1] for o in MESHES if o.name.startswith("plank_"))
if abs(rail_top - 0.03) > 0.001 or abs(sleeper_top - 0.0125) > 0.001:
    raise SystemExit(f"[playroom] track heights: rail {rail_top:.4f} sleeper {sleeper_top:.4f}")
if abs(floor_top) > 0.001:
    raise SystemExit(f"[playroom] floor top {floor_top:.4f} m (must be 0, the truck rides it)")
# every wall's inner face must sit outside the outer rail line
assert WX0 > -IX and WX1 < IX

# corridor: props (not architecture/track) must keep 1.8 u (0.09 m) from every
# centreline (main + branches), in engine space (x = m/0.05, z = 17 - y/0.05).
PROP_RE = ("toy_shelf", "toy_bin_", "toy_chest", "play_table", "bean_bag",
           "lamp_", "art_", "teddy_", "block_", "toy_car_", "crayon_", "ball",
           "toy_train_")
CENTERLINES = [ROUTE] + [pts for _, pts, _ in BRT]


def polyline_m(points):
    table, _ = route_table(points)
    return [(x * 0.05, (17.0 - z) * 0.05) for x, z, _ in table]


LINES = [polyline_m(p) for p in CENTERLINES]


def dist_to_lines(px, py):
    best = 1e9
    for line in LINES:
        for (lx, ly) in line:
            dx, dy = lx - px, ly - py
            d = dx * dx + dy * dy
            if d < best:
                best = d
    return math.sqrt(best)


viol = []
for o in MESHES:
    if not o.name.startswith(PROP_RE):
        continue
    (x0, x1), (y0, y1), _ = world_aabb(o)
    # distance from the centreline samples to the AABB (not the centre)
    d = 1e9
    for line in LINES:
        for (lx, ly) in line:
            dx = max(x0 - lx, 0, lx - x1)
            dy = max(y0 - ly, 0, ly - y1)
            d = min(d, math.hypot(dx, dy))
    if d < 0.09:
        viol.append((o.name, round(d / 0.05, 2)))
if viol:
    raise SystemExit(f"[playroom] corridor violations (<1.8 u): {viol}")
print(f"[playroom] corridor OK: {len([o for o in MESHES if o.name.startswith(PROP_RE)])} props >= 1.8 u")

# props stay inside the room
for o in MESHES:
    if not o.name.startswith(PROP_RE):
        continue
    (x0, x1), (y0, y1), _ = world_aabb(o)
    if x0 < -IX or x1 > IX or y0 < -IY or y1 > IY:
        raise SystemExit(f"[playroom] prop outside room: {o.name} x[{x0:.3f},{x1:.3f}] y[{y0:.3f},{y1:.3f}]")

log("export start")
MESHES = [o for o in bpy.data.objects if o.type == "MESH"]
print("[playroom] nodes:", len(MESHES), "meshes", flush=True)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_apply=True,
                          export_animations=False, export_materials="EXPORT",
                          export_cameras=False, export_extras=True, export_yup=True,
                          export_texcoords=True, export_normals=False)
print(f"[playroom] GLB {OUT} ({os.path.getsize(OUT)} bytes)")
