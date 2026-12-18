#!/usr/bin/env python3
"""
build_kitchen_props_v2.py -- kitchen-specific PBR obstacle skins (M5-02).

The LOOK-V2 obstacle kit is shared by class; the kitchen needs its own
vocabulary on the same colliders (GDD §9, L3):

  barrier   -> obstacle-kitchen-pot      a big enamel stock pot
  blockade  -> obstacle-kitchen-cups     a tower of ceramic cups (3 layers)
  roadblock -> obstacle-kitchen-foodbox  a pile of pantry boxes
  widewall  -> obstacle-kitchen-potwall  three sections of stacked pots

All four reuse the hero kit's helper functions, vertex-colour pipeline and
export so the PBR look matches the truck/train skins. The colliders and the
classes do not change: only the GLB that the class draws with, per room
(`heroes.obstacles` in the room descriptor).

Run:
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
    -P assets-v2/blender/build_kitchen_props_v2.py
"""
import importlib.util
import json
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
HEROES = os.path.join(HERE, "build_heroes_v2.py")

spec = importlib.util.spec_from_file_location("heroes_v2", HEROES)
h = importlib.util.module_from_spec(spec)
spec.loader.exec_module(h)


def kitchen_materials():
    """Two families the hero kit did not need before: glazed ceramic and
    brushed inox. Values mirror src-v2/materials.js so the kitchen skins and
    the room read as the same material library."""
    h.vcol_material("MAT_hero_ceramic__glaze", 0.0, 0.16, clearcoat=0.6)
    h.vcol_material("MAT_hero_steel__inox", 1.0, 0.24, clearcoat=0.2)


POT_RED = "#8E3A2C"
POT_CREAM = "#E6D9BD"
POT_CLAY = "#9E5B3C"


def build_pot():
    """The `barrier` class: a big enamel stock pot, lid on, ladle leaning."""
    root = h.empt("barrier_root")
    body = h.empt("body", root)
    parts = []
    glaze = h.MATS["MAT_hero_paint__metal"]
    steel = glaze
    chrome = glaze
    wood = glaze

    # body (2.0 radius x 2.55 tall in hero units: 0.20 x 0.13 m)
    parts.append(h.gcyl("pot_body", 2.00, 2.50, (0.0, 1.30, 0.0), glaze, POT_RED,
                        axis='Y', verts=30, bevel=.07, segments=2))
    # cream enamel rim + base ring
    parts.append(h.gcyl("pot_rim", 2.10, .24, (0.0, 2.50, 0.0), glaze, POT_CREAM,
                        axis='Y', verts=30, bevel=.05))
    parts.append(h.gcyl("pot_base", 1.74, .12, (0.0, .06, 0.0), steel, "#6F757C",
                        axis='Y', verts=22))
    # lid + knob
    parts.append(h.gcyl("pot_lid", 1.96, .16, (0.0, 2.70, 0.0), glaze, "#6E2A20",
                        axis='Y', verts=30, bevel=.06))
    parts.append(h.gcyl("pot_knob", .34, .30, (0.0, 2.90, 0.0), chrome, h.PAL["chrome"],
                        axis='Y', verts=14))
    # cast handles
    for sgn in (-1, 1):
        parts.append(h.gtorus(f"pot_handle_{sgn}", .44, .11, (sgn * 2.02, 1.92, 0.0),
                              steel, "#8A9098", axis='Z', seg=12, minor_seg=5))
    # a ladle leaning on the rim (reads at chase distance)
    parts.append(h.gcyl("ladle_shaft", .10, 2.4, (1.15, 3.10, .35), steel, "#9AA1A8",
                        axis='Y', verts=8, rot=(0.28, 0, -0.42)))
    parts.append(h.gsphere("ladle_bowl", .34, (1.52, 2.55, .55), chrome, h.PAL["chrome"],
                           seg=14, rings=8, scale=(1.0, .55, 1.0)))
    # wooden spoon on the floor, leaning on the base
    parts.append(h.gcyl("spoon", .09, 1.9, (-1.75, .95, .55), wood, h.PAL["wood"],
                        axis='Y', verts=8, rot=(0.22, 0, 0.30)))
    parts.append(h.gsphere("spoon_head", .26, (-2.02, .55, .70), wood, h.PAL["wood_dark"],
                           seg=12, rings=7, scale=(1.0, 1.4, .5)))
    mesh = h.join(parts, "body_mesh")
    h.parent_keep(mesh, body)
    return root


def cup(prefix, x, y, z, scale, parts):
    glaze = h.MATS["MAT_hero_ceramic__glaze"]
    cream = h.MATS["MAT_hero_ceramic__glaze"]
    r = 1.05 * scale
    hh = 1.30 * scale
    parts.append(h.gcyl(prefix + "_body", r, hh, (x, y + hh / 2, z), glaze, POT_CREAM,
                        axis='Y', verts=14, bevel=.03))
    parts.append(h.gcyl(prefix + "_rim", r * 1.08, .14 * scale, (x, y + hh, z), cream,
                        "#F4ECDC", axis='Y', verts=14, bevel=.02))
    parts.append(h.gtorus(prefix + "_handle", r * .52, .11 * scale,
                          (x + r * .96, y + hh * .55, z), cream, "#F4ECDC",
                          axis='Z', seg=10, minor_seg=5))


def build_cups():
    """The `blockade` class: a three-layer tower of cups (layer nodes are what
    the engine hides as the blockade collapses)."""
    root = h.empt("blockade_root")
    glaze = h.MATS["MAT_hero_paint__metal"]
    wood = glaze
    steel = glaze

    # base layer: a tray + four cups
    base = h.empt("layer_base", root)
    bparts = []
    bparts.append(h.gbox("base_tray", (6.2, .30, 2.2), (0, .15, 0), wood,
                         h.PAL["wood"], bevel=.06, segments=2))
    bparts.append(h.gbox("base_rim", (6.3, .10, 2.3), (0, .34, 0), steel, "#8A9098",
                         bevel=.03, segments=2))
    for i, (x, z) in enumerate(((-2.2, -.45), (0.0, -.45), (2.2, -.45), (0.0, .55))):
        cup(f"base_cup_{i}", x, .40, z, 1.0, bparts)
    bmesh = h.join(bparts, "layer_base_mesh")
    h.parent_keep(bmesh, base)

    # middle layer: three cups + saucers
    mid = h.empt("layer_mid", root)
    mparts = []
    mparts.append(h.gbox("mid_tray", (5.0, .22, 1.7), (0, 1.72, 0), wood,
                         h.PAL["wood_dark"], bevel=.05, segments=2))
    for i, x in enumerate((-1.55, 0.0, 1.55)):
        mparts.append(h.gcyl(f"mid_saucer_{i}", 1.15, .12, (x, 1.82, 0), glaze,
                             "#D9CDB6", axis='Y', verts=18, bevel=.03))
        cup(f"mid_cup_{i}", x, 1.90, 0, .92, mparts)
    mmesh = h.join(mparts, "layer_mid_mesh")
    h.parent_keep(mmesh, mid)

    # top: one cup with a spoon
    top = h.empt("layer_top", root)
    tparts = []
    tparts.append(h.gbox("top_tray", (2.6, .20, 1.5), (0, 3.05, 0), wood,
                         h.PAL["wood"], bevel=.05, segments=2))
    cup("top_cup", 0.0, 3.12, 0, 1.05, tparts)
    tparts.append(h.gcyl("top_spoon", .09, 1.4, (0.35, 3.75, 0.25), steel, "#9AA1A8",
                         axis='Y', verts=8, rot=(0.30, 0, -0.35)))
    tparts.append(h.gsphere("top_spoon_bowl", .24, (0.55, 3.38, 0.38), steel,
                            "#C9D2DA", seg=12, rings=7, scale=(1.0, .5, 1.0)))
    tmesh = h.join(tparts, "layer_top_mesh")
    h.parent_keep(tmesh, top)
    return root


def build_foodbox():
    """The `roadblock` class: a pile of pantry boxes and a tin, standing on a
    wooden chopping board. Front faces +Z (the kit's convention)."""
    root = h.empt("roadblock_root")
    body = h.empt("body", root)
    parts = []
    paper = h.MATS["MAT_hero_paint__metal"]
    glaze = paper
    steel = paper
    wood = paper

    # chopping-board base
    parts.append(h.gbox("board", (6.0, .34, 2.4), (0, .17, 0), wood, h.PAL["wood"],
                        bevel=.08, segments=2))
    # three cereal cartons
    boxes = [(-2.0, .95, .1, 1.9, 3.4, 1.2, h.PAL["red"], "OATS"),
             (0.05, 1.05, -.15, 1.7, 3.0, 1.15, h.PAL["blue"], "RICE"),
             (1.95, .85, .20, 1.6, 2.7, 1.2, h.PAL["green"], "TEA")]
    for i, (x, y, z, sx, sy, sz, col, txt) in enumerate(boxes):
        parts.append(h.gbox(f"carton_{i}", (sx, sy, sz), (x, y, z), paper, col,
                            bevel=.04, segments=2))
        parts.append(h.gbox(f"carton_label_{i}", (sx * .82, sy * .42, .05),
                            (x, y + .1, z + sz / 2 + .02), paper, "#EFE3C8", bevel=.02))
        # a dark band instead of extruded lettering: same read, ~1.5 k tris less
        parts.append(h.gbox(f"carton_band_{i}", (sx * .84, .16, .04),
                            (x, y - sy * .30, z + sz / 2 + .03), paper, h.PAL["ink"], bevel=.01))
    # tin can in front
    parts.append(h.gcyl("tin", .52, 1.15, (1.95, .34 + .58, .78), steel, "#A7ADB4",
                        axis='Y', verts=20, bevel=.03))
    parts.append(h.gcyl("tin_label", .54, .55, (1.95, .62 + .34, .78), glaze, POT_RED,
                        axis='Y', verts=20, bevel=.01))
    parts.append(h.gcyl("tin_lid", .53, .05, (1.95, .34 + 1.17, .78), steel, "#C9D2DA",
                        axis='Y', verts=20))
    mesh = h.join(parts, "body_mesh")
    h.parent_keep(mesh, body)
    return root


def build_potwall():
    """The `widewall` class: three sections, each a pair of stacked pots on a
    board. Absolute coordinates per section so hiding one never moves the
    others (same rule as the storybook widewall)."""
    root = h.empt("widewall_root")
    glaze = h.MATS["MAT_hero_paint__metal"]
    steel = glaze
    wood = glaze
    for si, cx in enumerate((-3.4, 0.0, 3.4)):
        sec = h.empt(f"section_{si}", root)
        sparts = []
        sparts.append(h.gbox(f"s{si}_board", (3.9, .34, 2.2), (cx, .17, 0), wood,
                             h.PAL["wood"], bevel=.07, segments=2))
        for pi, px in enumerate((-.95, .95)):
            col = POT_RED if (si + pi) % 2 == 0 else "#2F5D5A"
            sparts.append(h.gcyl(f"s{si}_pot{pi}", 1.55, 2.35, (cx + px, 1.35, 0),
                                 glaze, col, axis='Y', verts=18, bevel=.05, segments=1))
            sparts.append(h.gcyl(f"s{si}_rim{pi}", 1.62, .18, (cx + px, 2.52, 0),
                                 glaze, POT_CREAM, axis='Y', verts=18, bevel=.03))
            sparts.append(h.gcyl(f"s{si}_lid{pi}", 1.48, .14, (cx + px, 2.66, 0),
                                 glaze, "#6E2A20", axis='Y', verts=18, bevel=.04))
            sparts.append(h.gtorus(f"s{si}_handle{pi}", .38, .10,
                                   (cx + px + 1.57, 1.85, 0), steel, "#8A9098",
                                   axis='Z', seg=10, minor_seg=5))
        # top pot, bridging the pair
        sparts.append(h.gcyl(f"s{si}_top", 1.30, 1.35, (cx, 3.15, 0), glaze,
                             "#8A6A3C" if si == 1 else POT_CLAY, axis='Y',
                             verts=18, bevel=.05, segments=1))
        sparts.append(h.gcyl(f"s{si}_top_lid", 1.24, .12, (cx, 3.84, 0), glaze,
                             POT_CREAM, axis='Y', verts=18, bevel=.03))
        mesh = h.join(sparts, f"section_{si}_mesh")
        h.parent_keep(mesh, sec)
    return root


def main():
    h.clear_scene()
    kitchen_materials()
    manifest_path = os.path.join(h.OUT, "manifest.json")
    manifest = json.load(open(manifest_path))
    jobs = [
        ("obstacle-kitchen-pot", build_pot),
        ("obstacle-kitchen-cups", build_cups),
        ("obstacle-kitchen-foodbox", build_foodbox),
        ("obstacle-kitchen-potwall", build_potwall),
    ]
    for name, fn in jobs:
        h.clear_scene()
        kitchen_materials()
        root = fn()
        info = h.export(name, root)
        info["yaw"] = 180  # obstacles face the travel direction, same as the kit
        manifest.setdefault("assets", {})[name] = info
        print(f"[kitchen-props] {name} {info['bytes']} B {info['triangles']} tris")
    manifest["totalBytes"] = sum(a["bytes"] for a in manifest["assets"].values())
    manifest["totalTriangles"] = sum(a["triangles"] for a in manifest["assets"].values())
    with open(manifest_path, "w") as f:
        json.dump(manifest, f, indent=2)


if __name__ == "__main__":
    main()
