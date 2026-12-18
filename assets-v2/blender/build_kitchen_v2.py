#!/usr/bin/env python3
"""
build_kitchen_v2.py -- Rescue Express LOOK-V2 toy kitchen, metres (M5-02).

The third room of the house (GDD L3, "Kitchen"): widewall + surges + the
first rescue + a contract. Built on the same pipeline as the playroom:

  - 5.90 x 5.20 x 2.20 m interior diorama (metres, +Y up on export)
  - tiled ceramic floor, plaster walls with a tiled backsplash, the moon
    window on the back wall, and a warm pendant over the kitchen table
  - a real kitchen: two counter runs, sink + faucet, cooktop + oven + hood,
    fridge, upper cabinets, dining table and two chairs, counter clutter
  - PBR families shared with the room shader (MAT_<family>__<role>) plus the
    new ceramic / stone / steel families the kitchen needs
  - the L3 track (main route + both priced forks) authored as toy rails and
    sleepers, same height contract as the pilot (floor 0, sleeper 0.0125,
    rail 0.030 m)
  - self-checks before export: track heights, floor at 0, every floor prop
    keeps the 1.8 u free corridor around every centreline (main + branches),
    every prop stays inside the room.

Run:
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
    -P assets-v2/blender/build_kitchen_v2.py
"""
import bpy
import bmesh
import math
import os
import random

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "assets-v2", "rooms", "toy-kitchen-v2.glb")

# ---------------------------------------------------------------- scale
IX, IY, WH, WT = 2.95, 2.60, 2.20, 0.12   # interior half extents / wall height / thickness
FLOOR_W, FLOOR_D = 2 * IX + 2 * WT, 2 * IY + 2 * WT

# sRGB palette: natural kitchen at night, warm wood + cold stone.
PAL = {
    "wall": "C9BDA8", "wall_alt": "B7AB96",
    "tile_a": "9A8770", "tile_b": "8A7864", "grout": "6E6154",
    "backsplash": "CFC4AE",
    "floor_a": "8E7C66", "floor_b": "7C6B57",
    "oak": "7A5636", "walnut": "5C3F27", "oak_dark": "3A2617", "cabinet": "6E7C67",
    "cabinet_dark": "55604F", "cream": "D8CDB8",
    "stone": "3B3A36", "stone_alt": "555048",
    "steel": "B4BAC0", "steel_dark": "7C848C", "chrome": "D6DCE0",
    "ceramic": "E2DCCF", "clay": "9E5B3C",
    "red": "9E3B2E", "yellow": "C08B2A", "green": "4C6B45",
    "blue": "34506E", "orange": "B4682A",
    "glass": "6B94A0", "lamp": "FFB15E", "ink": "241A12",
    "paper": "EFE3C8", "towel": "C7B9A0", "mint": "9CC7B4",
}
FAMILY_ROUGH = {
    "plaster": .94, "wood_floor": .48, "wood_furniture": .52, "fabric_sheet": .93,
    "fabric_blanket": .90, "carpet": .95, "plush": .95, "plastic": .32,
    "metal_paint": .34, "metal_raw": .30, "door": .42, "emissive": .45,
    "ceramic": .22, "stone": .38, "steel": .28, "clay": .55, "paper": .82,
}
FAMILY_METAL = {"metal_raw": .90, "metal_paint": .25, "plastic": 0.0,
                "steel": 1.0, "ceramic": 0.0, "stone": 0.0}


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


# families shared with the earlier rooms
mat("MAT_plaster__wall", "plaster", "wall", PAL["wall"])
mat("MAT_plaster__wall_alt", "plaster", "wall_alt", PAL["wall_alt"])
mat("MAT_wood_floor__a", "wood_floor", "floor_a", PAL["floor_a"])
mat("MAT_wood_floor__b", "wood_floor", "floor_b", PAL["floor_b"])
mat("MAT_wood_furniture__oak", "wood_furniture", "oak", PAL["oak"], coat=.06)
mat("MAT_wood_furniture__dark", "wood_furniture", "dark", PAL["oak_dark"], coat=.04)
mat("MAT_wood_furniture__walnut", "wood_furniture", "walnut", PAL["walnut"], coat=.05)
mat("MAT_wood_furniture__cabinet", "wood_furniture", "cabinet", PAL["cabinet"], coat=.10)
mat("MAT_wood_furniture__cabinet_dark", "wood_furniture", "cabinet_dark", PAL["cabinet_dark"], coat=.08)
mat("MAT_fabric_sheet__cream", "fabric_sheet", "cream", PAL["cream"], sheen=1.0)
mat("MAT_fabric_blanket__towel", "fabric_blanket", "towel", PAL["towel"], sheen=.9)
mat("MAT_plastic__red", "plastic", "red", PAL["red"], coat=.38)
mat("MAT_plastic__yellow", "plastic", "yellow", PAL["yellow"], coat=.38)
mat("MAT_plastic__green", "plastic", "green", PAL["green"], coat=.38)
mat("MAT_plastic__blue", "plastic", "blue", PAL["blue"], coat=.38)
mat("MAT_plastic__orange", "plastic", "orange", PAL["orange"], coat=.35)
mat("MAT_metal_paint__cream", "metal_paint", "cream", PAL["cream"], coat=.45)
mat("MAT_metal_raw__steel", "metal_raw", "steel", PAL["steel"])
mat("MAT_metal_raw__dark", "metal_raw", "dark", PAL["steel_dark"])
mat("MAT_rubber__tyre", "rubber", "tyre", "121212")
mat("MAT_frame__cream", "wood_furniture", "frame", PAL["cream"], coat=.15)
mat("MAT_emissive__lamp", "emissive", "lamp", PAL["lamp"], emission=PAL["lamp"])
# new families: ceramic (glaze), stone (counter), steel (inox)
mat("MAT_ceramic__floor", "ceramic", "floor", PAL["tile_a"], coat=.25)
mat("MAT_ceramic__back", "ceramic", "back", PAL["backsplash"], coat=.22)
mat("MAT_ceramic__sink", "ceramic", "sink", PAL["ceramic"], coat=.35)
mat("MAT_ceramic__pot", "ceramic", "pot", PAL["clay"], coat=.18)
mat("MAT_ceramic__cup", "ceramic", "cup", PAL["cream"], coat=.30)
mat("MAT_stone__counter", "stone", "counter", PAL["stone"])
mat("MAT_stone__counter_alt", "stone", "counter_alt", PAL["stone_alt"])
mat("MAT_steel_inox__body", "steel", "body", PAL["steel"])
mat("MAT_steel_inox__trim", "steel", "trim", PAL["chrome"])
mat("MAT_steel_inox__dark", "steel", "dark", PAL["steel_dark"])
mat("MAT_paper__kraft", "paper", "kraft", PAL["paper"])
mat("MAT_glass__bottle", "ceramic", "bottle", PAL["glass"], coat=.6)

# ---------------------------------------------------------------- scene
scene = bpy.context.scene
for ob in list(bpy.data.objects):
    bpy.data.objects.remove(ob, do_unlink=True)
for blk in (bpy.data.meshes, bpy.data.lights, bpy.data.cameras):
    for b in list(blk):
        if b.users == 0:
            blk.remove(b)

root = bpy.data.collections.new("ToyKitchenV2")
scene.collection.children.link(root)
OBJECTS = []


def link(obj):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    root.objects.link(obj)
    OBJECTS.append(obj)
    return obj


def log(msg):
    print("[kitchen]", msg, flush=True)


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


# ---------------------------------------------------------------- track route
# LEVELS["canyon-run"].route, engine (x, z). 1 u = 0.05 m.
ROUTE = [[-43, -26], [0, -26], [43, -26], [48, -12], [43, 3], [0, 3],
         [-43, 3], [-48, 17], [-43, 31], [0, 31], [43, 31], [48, 46],
         [43, 60], [0, 60], [-43, 60]]
BRANCHES = [
    # shortcut: shorter and poorer; detour: longer and richer (GDD §6.j).
    ([[28.5, 3.7], [6.2, 15.1], [-21.1, 12.7], [-47.9, 5.7]],
     [{"type": "charge", "s": 60}]),
    ([[36.5, 30.3], [32.2, 46.1], [22.3, 56.1], [10.7, 60.7]],
     [{"type": "repair", "s": 70}, {"type": "boost", "s": 120}]),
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
    finish(o, "MAT_wood_furniture__oak")
    return o, idx


log("floor start")
# ---------------------------------------------------------------- floor (tiles)
box("floor_base", (FLOOR_W, FLOOR_D, 0.06), (0, 0, -0.05),
    "MAT_wood_furniture__dark", bevel=0.004)
rnd = random.Random(23)
TILE, GAP, TTH = 0.34, 0.0045, 0.022
tiles = []
row = 0
yy = -FLOOR_D / 2
while yy < FLOOR_D / 2 - 1e-6:
    h = min(TILE - GAP, FLOOR_D / 2 - yy)
    xx = -FLOOR_W / 2 + (0.0 if row % 2 == 0 else (TILE - GAP) / 2) - (TILE - GAP)
    col = 0
    while xx < FLOOR_W / 2 - 1e-6:
        w = min(TILE - GAP, FLOOR_W / 2 - xx)
        if w > 0.02:
            cx, cy = xx + w / 2, yy + h / 2
            mn = "MAT_ceramic__floor" if (row + col) % 2 == 0 else "MAT_ceramic__floor"
            tiles.append(box(f"plank_tile_r{row}_c{col}", (w, h, TTH),
                             (cx, cy, -TTH / 2), mn))
        xx += TILE - GAP
        col += 1
    yy += TILE - GAP
    row += 1
join(tiles, "plank_floor", "MAT_ceramic__floor")
print(f"[kitchen] floor tiles joined: {len(tiles)}")

log("walls start")
# ---------------------------------------------------------------- walls
# back wall (Blender -Y, the room's +z local) carries the moon window
WX0, WX1, WZ0, WZ1 = 0.30, 1.50, 1.05, 1.85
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
box("window_sill", (WX1 - WX0 + 0.20, 0.24, 0.05), ((WX0 + WX1) / 2, -IY + 0.02, WZ0 - 0.025),
    "MAT_frame__cream", bevel=0.006)
box("window_top", (WX1 - WX0 + 0.12, 0.12, 0.06), ((WX0 + WX1) / 2, -IY - 0.02, WZ1 + 0.03),
    "MAT_frame__cream", bevel=0.005)
box("window_left", (0.06, 0.12, WZ1 - WZ0 + 0.12), (WX0 - 0.03, -IY - 0.02, (WZ0 + WZ1) / 2),
    "MAT_frame__cream", bevel=0.005)
box("window_right", (0.06, 0.12, WZ1 - WZ0 + 0.12), (WX1 + 0.03, -IY - 0.02, (WZ0 + WZ1) / 2),
    "MAT_frame__cream", bevel=0.005)
box("window_muntin_v", (0.030, 0.06, WZ1 - WZ0), ((WX0 + WX1) / 2, -IY - 0.015, (WZ0 + WZ1) / 2),
    "MAT_frame__cream", bevel=0.003)
box("window_muntin_h", (WX1 - WX0, 0.06, 0.030), ((WX0 + WX1) / 2, -IY - 0.015, (WZ0 + WZ1) / 2 + 0.03),
    "MAT_frame__cream", bevel=0.003)

# skirting on the three non-cut walls
box("skirt_back", (2 * IX, 0.06, 0.14), (0, -IY + 0.015, 0.07), "MAT_wood_furniture__dark", bevel=0.004)
box("skirt_left", (0.06, 2 * IY, 0.14), (-IX + 0.015, 0, 0.07), "MAT_wood_furniture__dark", bevel=0.004)
box("skirt_right", (0.06, 2 * IY, 0.14), (IX - 0.015, 0, 0.07), "MAT_wood_furniture__dark", bevel=0.004)

log("walls done")
# ---------------------------------------------------------------- counters
# A real kitchen: 0.42 m deep base runs (the 1.8 u corridor forces the
# shallow depth), stone tops, painted cabinet fronts, steel pulls.
CH = 0.92          # counter height
CT = 0.045         # top thickness
CD = 0.42          # cabinet depth
FRONT_R = IX - CD  # 2.53, front face of the right run

log("right counter")
# The right wall carries the second U-turn: the curve bulges to x 2.45 at
# y 1.45, so the run lives in the free band between the two turns.
rc_y0, rc_y1 = -0.95, 0.95
rc_c = (rc_y0 + rc_y1) / 2
rcL = rc_y1 - rc_y0
# body + toe kick
box("counter_right_body", (CD - 0.03, rcL, CH - 0.10), (IX - CD / 2 - 0.015, rc_c, (CH - 0.10) / 2 + 0.02),
    "MAT_wood_furniture__cabinet", bevel=0.004)
box("counter_right_toe", (CD - 0.07, rcL - 0.02, 0.10), (IX - CD / 2 - 0.035, rc_c, 0.05),
    "MAT_wood_furniture__cabinet_dark")
# stone top
box("counter_right_top", (CD + 0.02, rcL + 0.01, CT), (IX - CD / 2 - 0.01, rc_c, CH + CT / 2),
    "MAT_stone__counter", bevel=0.006, seg=2)
# doors (3) + pulls
for i in range(2):
    dy = rc_y0 + 0.03 + (i + 0.5) * (rcL - 0.06) / 2
    box(f"counter_right_door_{i}", (0.018, (rcL - 0.06) / 2 - 0.014, CH - 0.20),
        (FRONT_R + 0.020, dy, (CH - 0.16) / 2 + 0.06), "MAT_wood_furniture__cabinet", bevel=0.006, seg=2)
    box(f"counter_right_pull_{i}", (0.012, 0.09, 0.012), (FRONT_R + 0.033, dy, 0.70),
        "MAT_steel_inox__trim", bevel=0.003)

log("left counter")
# The left wall is where the first U-turn hugs the wall (the curve reaches
# x -2.43), so the run is split in two with a walkway at the turn: a solid
# counter there would be clipped by the truck's own racing line.
sink_y = -1.55
cook_y = 0.95
LEFT_RUNS = [(-2.05, -0.55), (0.55, 1.90)]
door_spans = {0: [(-2.03, -1.76), (-1.34, -0.58)], 1: [(0.58, 1.10), (1.12, 1.88)]}
for ri, (lc_y0, lc_y1) in enumerate(LEFT_RUNS):
    lc_c = (lc_y0 + lc_y1) / 2
    lcL = lc_y1 - lc_y0
    box(f"counter_left_{ri}_body", (CD - 0.03, lcL, CH - 0.10),
        (-IX + CD / 2 + 0.015, lc_c, (CH - 0.10) / 2 + 0.02),
        "MAT_wood_furniture__cabinet", bevel=0.004)
    box(f"counter_left_{ri}_toe", (CD - 0.07, lcL - 0.02, 0.10),
        (-IX + CD / 2 + 0.035, lc_c, 0.05), "MAT_wood_furniture__cabinet_dark")
    box(f"counter_left_{ri}_top", (CD + 0.02, lcL + 0.01, CT),
        (-IX + CD / 2 + 0.01, lc_c, CH + CT / 2), "MAT_stone__counter_alt", bevel=0.006, seg=2)
    for i, (a, b) in enumerate(door_spans[ri]):
        dy = (a + b) / 2
        box(f"counter_left_door_{ri}_{i}", (0.018, b - a - 0.02, CH - 0.20),
            (-IX + CD + 0.020, dy, (CH - 0.16) / 2 + 0.06),
            "MAT_wood_furniture__cabinet", bevel=0.006, seg=2)
        box(f"counter_left_pull_{ri}_{i}", (0.012, 0.09, 0.012), (-IX + CD + 0.033, dy, 0.70),
            "MAT_steel_inox__trim", bevel=0.003)
# sink cabinet doors close around the basin
box("counter_left_sink_panel", (0.018, 0.40, CH - 0.20), (-IX + CD + 0.020, sink_y, (CH - 0.16) / 2 + 0.06),
    "MAT_wood_furniture__cabinet", bevel=0.006, seg=2)

# ---------------------------------------------------------------- sink
box("sink_basin", (0.34, 0.44, 0.03), (-IX + 0.20, sink_y, CH + 0.015), "MAT_ceramic__sink", bevel=0.006, seg=2)
box("sink_cut", (0.27, 0.36, 0.15), (-IX + 0.20, sink_y, CH - 0.05), "MAT_steel_inox__dark")
cyl("sink_faucet", 0.016, 0.24, (-IX + 0.075, sink_y, CH + 0.15), "MAT_steel_inox__trim", verts=12)
bpy.ops.mesh.primitive_torus_add(major_segments=18, minor_segments=8, major_radius=0.075,
                                 minor_radius=0.014, location=(-IX + 0.075, sink_y, CH + 0.265))
_sp = bpy.context.active_object
_sp.name = "sink_spout"
_sp.rotation_euler = (math.radians(90), 0, 0)
bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
link(finish(_sp, "MAT_steel_inox__trim"))

# ---------------------------------------------------------------- cooktop + oven + hood
box("stove_top", (CD - 0.02, 0.62, 0.018), (-IX + CD / 2, cook_y, CH + CT + 0.009),
    "MAT_steel_inox__dark", bevel=0.004, seg=2)
for i, (dx, dy) in enumerate(((-0.09, -0.13), (0.09, -0.13), (-0.09, 0.13), (0.09, 0.13))):
    cyl(f"stove_burner_{i}", 0.075, 0.012, (-IX + CD / 2 + dx, cook_y + dy, CH + CT + 0.020),
        "MAT_steel_inox__dark", verts=20)
    cyl(f"stove_ring_{i}", 0.050, 0.014, (-IX + CD / 2 + dx, cook_y + dy, CH + CT + 0.022),
        "MAT_steel_inox__trim", verts=18)
# oven window + handle on the front
box("oven_window", (0.014, 0.46, 0.30), (-IX + CD + 0.006, cook_y, 0.50),
    "MAT_glass__bottle", bevel=0.006, seg=2)
box("oven_handle", (0.030, 0.50, 0.024), (-IX + CD + 0.026, cook_y, 0.72),
    "MAT_steel_inox__trim", bevel=0.006, seg=2)
# hood above (overhead)
box("hood_canopy", (0.50, 0.66, 0.16), (-IX + 0.27, cook_y, 1.72), "MAT_steel_inox__body", bevel=0.008, seg=2)
box("hood_chimney", (0.24, 0.30, 0.36), (-IX + 0.13, cook_y, 1.98), "MAT_steel_inox__body", bevel=0.006, seg=2)
box("hood_lip", (0.52, 0.68, 0.02), (-IX + 0.27, cook_y, 1.635), "MAT_steel_inox__trim", bevel=0.004)

# ---------------------------------------------------------------- backsplash tiles
# two thin tile bands on the wall over the runs (decor, wall-mounted)
box("backsplash_right", (0.012, rcL + 0.02, 0.56), (IX - 0.006, rc_c, CH + CT + 0.28),
    "MAT_ceramic__back")
box("backsplash_left", (0.012, 3.95, 0.56), (-IX + 0.006, -0.075, CH + CT + 0.28),
    "MAT_ceramic__back")

log("fridge")
# ---------------------------------------------------------------- fridge (back-right corner)
FR = (2.675, -2.36)
box("fridge_body", (0.51, 0.40, 1.94), (FR[0], FR[1], 0.97), "MAT_steel_inox__body", bevel=0.012, seg=3)
box("fridge_door_top", (0.53, 0.018, 0.72), (FR[0], FR[1] + 0.209, 1.50), "MAT_steel_inox__body", bevel=0.008, seg=2)
box("fridge_door_bot", (0.53, 0.018, 0.78), (FR[0], FR[1] + 0.209, 0.44), "MAT_steel_inox__body", bevel=0.008, seg=2)
box("fridge_handle_top", (0.020, 0.020, 0.34), (FR[0] + 0.18, FR[1] + 0.226, 1.55),
    "MAT_steel_inox__trim", bevel=0.006)
box("fridge_handle_bot", (0.020, 0.020, 0.34), (FR[0] + 0.18, FR[1] + 0.226, 0.50),
    "MAT_steel_inox__trim", bevel=0.006)
box("fridge_vent", (0.40, 0.010, 0.02), (FR[0], FR[1] + 0.212, 1.10), "MAT_steel_inox__dark")

log("upper cabinets")
# ---------------------------------------------------------------- upper cabinets (far wall)
UC_Y = -IY + 0.17
for i, (a, b) in enumerate([(-2.28, -1.48), (-1.44, -0.64), (-0.60, 0.16)]):
    cx = (a + b) / 2
    box(f"upper_cabinet_{i}", (b - a, 0.34, 0.62), (cx, UC_Y, 1.82),
        "MAT_wood_furniture__oak", bevel=0.006, seg=2)
    box(f"upper_cabinet_door_{i}", (b - a - 0.04, 0.016, 0.56), (cx, UC_Y + 0.178, 1.82),
        "MAT_wood_furniture__oak", bevel=0.004, seg=2)
    box(f"upper_cabinet_pull_{i}", (0.012, 0.012, 0.10), (cx + (b - a) / 2 - 0.06, UC_Y + 0.192, 1.82),
        "MAT_steel_inox__trim", bevel=0.003)
# a small shelf over the window? no: keep the window clean.

log("table + chairs")
# ---------------------------------------------------------------- dining table (pocket between the first two passes)
TB = (1.55, 1.40)
box("table_top", (1.02, 0.70, 0.045), (TB[0], TB[1], 0.745), "MAT_wood_furniture__walnut", bevel=0.010, seg=3)
box("table_apron", (0.90, 0.58, 0.07), (TB[0], TB[1], 0.695), "MAT_wood_furniture__walnut", bevel=0.004)
for i, (dx, dy) in enumerate(((-0.43, -0.26), (-0.43, 0.26), (0.43, -0.26), (0.43, 0.26))):
    box(f"table_leg_{i}", (0.055, 0.055, 0.69), (TB[0] + dx, TB[1] + dy, 0.345),
        "MAT_wood_furniture__walnut", bevel=0.006)
# two chairs at the short ends
for ci, cx in enumerate((0.84, 2.05)):
    box(f"chair_{ci}_seat", (0.34, 0.36, 0.04), (cx, TB[1], 0.44), "MAT_wood_furniture__walnut", bevel=0.008, seg=2)
    box(f"chair_{ci}_back", (0.04, 0.36, 0.40), (cx + (0.15 if ci == 0 else -0.15), TB[1], 0.66),
        "MAT_wood_furniture__walnut", bevel=0.008, seg=2)
    for li, (dx, dy) in enumerate(((-0.13, -0.14), (-0.13, 0.14), (0.13, -0.14), (0.13, 0.14))):
        box(f"chair_{ci}_leg_{li}", (0.035, 0.035, 0.43), (cx + dx, TB[1] + dy, 0.215),
            "MAT_wood_furniture__dark", bevel=0.004)

log("pendant lamp")
# ---------------------------------------------------------------- pendant over the table
LAMP = TB
cyl("lamp_cord", 0.006, 0.32, (LAMP[0], LAMP[1], 2.04), "MAT_rubber__tyre", verts=8)
cyl("lamp_cord_canopy", 0.038, 0.02, (LAMP[0], LAMP[1], 2.19), "MAT_metal_paint__cream", verts=14)
bpy.ops.mesh.primitive_cone_add(vertices=28, radius1=0.19, radius2=0.07, depth=0.17,
                                location=(LAMP[0], LAMP[1], 1.80))
_shade = bpy.context.active_object
_shade.name = "lamp_shade"
finish(_shade, "MAT_emissive__lamp")
sphere("lamp_bulb", 0.046, (LAMP[0], LAMP[1], 1.75), "MAT_emissive__lamp", seg=14, rings=8)

log("counter clutter")
# ---------------------------------------------------------------- counter clutter + decor
# fruit bowl on the table
cyl("fruit_bowl", 0.13, 0.055, (TB[0] - 0.10, TB[1] + 0.10, 0.795), "MAT_ceramic__cup", verts=22, bevel=0.006)
for i, (dx, dy, r) in enumerate(((-0.045, 0.02, 0.038), (0.035, 0.01, 0.036), (0.0, -0.045, 0.034))):
    sphere(f"fruit_{i}", r, (TB[0] - 0.10 + dx, TB[1] + 0.10 + dy, 0.842), "MAT_plastic__orange",
           seg=14, rings=10)
# kettle on the cooktop-adjacent counter
cyl("kettle_body", 0.10, 0.17, (-IX + 0.24, 1.55, CH + CT + 0.095), "MAT_steel_inox__body",
    verts=22, bevel=0.008)
cyl("kettle_lid", 0.055, 0.025, (-IX + 0.24, 1.55, CH + CT + 0.19), "MAT_steel_inox__trim", verts=16)
bpy.ops.mesh.primitive_torus_add(major_segments=16, minor_segments=6, major_radius=0.055,
                                 minor_radius=0.012, location=(-IX + 0.24, 1.47, CH + CT + 0.155))
_kh = bpy.context.active_object
_kh.name = "kettle_handle"
_kh.rotation_euler = (math.radians(90), 0, 0)
bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
link(finish(_kh, "MAT_steel_inox__dark"))
# jars on the right counter
for i, (jy, hh, rr) in enumerate(((-0.60, 0.20, 0.055), (-0.42, 0.16, 0.048), (0.72, 0.18, 0.052))):
    cyl(f"jar_{i}", rr, hh, (IX - 0.24, jy, CH + CT + hh / 2), "MAT_glass__bottle", verts=16, bevel=0.004)
    cyl(f"jar_lid_{i}", rr * 0.92, 0.022, (IX - 0.24, jy, CH + CT + hh + 0.011), "MAT_ceramic__pot", verts=16)
# cutting board leaning on the backsplash
box("cutting_board", (0.025, 0.34, 0.44), (IX - 0.09, 0.20, CH + 0.26),
    "MAT_wood_furniture__oak", rot=(0, math.radians(-8), 0), bevel=0.008, seg=2)
# towel on the oven handle
box("towel", (0.018, 0.22, 0.26), (-IX + CD + 0.045, cook_y - 0.10, 0.62),
    "MAT_fabric_blanket__towel", bevel=0.006, seg=2)
# wall clock over the right counter
cyl("clock", 0.11, 0.035, (IX - 0.02, 1.72, 1.62), "MAT_frame__cream", verts=26,
    rot=(0, math.radians(90), 0), bevel=0.004)
cyl("clock_face", 0.092, 0.010, (IX - 0.038, 1.72, 1.62), "MAT_ceramic__cup", verts=26,
    rot=(0, math.radians(90), 0))
box("clock_hand_h", (0.008, 0.012, 0.058), (IX - 0.045, 1.72, 1.64), "MAT_wood_furniture__dark")
box("clock_hand_m", (0.008, 0.054, 0.010), (IX - 0.045, 1.72, 1.62), "MAT_wood_furniture__dark")
# a couple of food boxes on the right counter top
box("food_box_0", (0.16, 0.10, 0.20), (-2.72, 1.62, CH + CT + 0.10), "MAT_paper__kraft",
    rot=(0, 0, 0.2), bevel=0.006, seg=2)
box("food_box_1", (0.13, 0.09, 0.16), (-2.72, 1.45, CH + CT + 0.08), "MAT_plastic__red",
    rot=(0, 0, -0.15), bevel=0.005, seg=2)

log("track start")
# ---------------------------------------------------------------- track
stations = []
s = -0.4
while s < RLEN:
    stations.append(s)
    s += 0.22
stations.append(RLEN)
rail_ribbon("rail_1", 1.05, 0.16, 0.50, 0.60, "MAT_metal_raw__steel", RT, stations)
rail_ribbon("rail_-1", -1.05, 0.16, 0.50, 0.60, "MAT_metal_raw__steel", RT, stations)
sleeper_obj, sleeper_count = sleeper_mesh("sleeper_kitchen", RT, -0.4 + 0.03, step=0.40)
print(f"[kitchen] sleepers {sleeper_count}", flush=True)

for bi, (table, pts, pk) in enumerate(BRT):
    bstations = []
    s = 0.0
    total = table[-1][2]
    while s < total:
        bstations.append(s)
        s += 0.22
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
link(finish(arch, "MAT_metal_paint__cream"))
log("track done")

# ---------------------------------------------------------------- UVs / normals / stats
tris = 0
for o in OBJECTS:
    if o.type == "MESH":
        tris += sum(len(p.vertices) - 2 for p in o.data.polygons)
        for poly in o.data.polygons:
            poly.use_smooth = False if o.name.startswith(
                ("plank_", "sleeper", "wall_", "floor_", "counter_")) else True
print(f"[kitchen] objects {len(OBJECTS)} triangles {tris}")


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
sleeper_top = z_range("sleeper_kitchen")[1]
floor_top = max(z_range(o.name)[1] for o in MESHES if o.name.startswith("plank_"))
if abs(rail_top - 0.03) > 0.001 or abs(sleeper_top - 0.0125) > 0.001:
    raise SystemExit(f"[kitchen] track heights: rail {rail_top:.4f} sleeper {sleeper_top:.4f}")
if abs(floor_top) > 0.001:
    raise SystemExit(f"[kitchen] floor top {floor_top:.4f} m (must be 0, the truck rides it)")
assert WX0 > -IX and WX1 < IX

# corridor: floor props (not architecture/track/overhead) must keep 1.8 u
# (0.09 m) from every centreline (main + branches), in engine space.
PROP_RE = ("counter_left", "counter_right", "fridge", "stove", "oven", "hood",
           "table_", "chair_", "fruit_", "kettle", "jar_", "cutting_board",
           "towel", "food_box", "clock")
OVERHEAD_RE = ("hood", "upper_cabinet", "lamp_", "window_", "clock")
CENTERLINES = [ROUTE] + [pts for _, pts, _ in BRT]


def polyline_m(points):
    table, _ = route_table(points)
    return [(x * 0.05, (17.0 - z) * 0.05) for x, z, _ in table]


LINES = [polyline_m(p) for p in CENTERLINES]

viol = []
for o in MESHES:
    if not o.name.startswith(PROP_RE):
        continue
    if o.name.startswith(OVERHEAD_RE):
        z0, z1 = z_range(o.name)
        if z0 < 1.30:
            print(f"[kitchen] WARN overhead prop low: {o.name} z0 {z0:.3f}")
        continue
    (x0, x1), (y0, y1), (z0, z1) = world_aabb(o)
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
    raise SystemExit(f"[kitchen] corridor violations (<1.8 u): {viol}")
print(f"[kitchen] corridor OK: {len([o for o in MESHES if o.name.startswith(PROP_RE)])} props >= 1.8 u")

# props stay inside the room
for o in MESHES:
    if not o.name.startswith(PROP_RE):
        continue
    (x0, x1), (y0, y1), (z0, z1) = world_aabb(o)
    if not o.name.startswith(OVERHEAD_RE):
        if x0 < -IX - 0.002 or x1 > IX + 0.002 or y0 < -IY - 0.002 or y1 > IY + 0.002:
            raise SystemExit(f"[kitchen] prop outside room: {o.name} x[{x0:.3f},{x1:.3f}] y[{y0:.3f},{y1:.3f}]")

log("export start")
MESHES = [o for o in bpy.data.objects if o.type == "MESH"]
print("[kitchen] nodes:", len(MESHES), "meshes", flush=True)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_apply=True,
                          export_animations=False, export_materials="EXPORT",
                          export_cameras=False, export_extras=True, export_yup=True,
                          export_texcoords=True, export_normals=False)
print(f"[kitchen] GLB {OUT} ({os.path.getsize(OUT)} bytes)")
