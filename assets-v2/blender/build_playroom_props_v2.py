#!/usr/bin/env python3
"""
build_playroom_props_v2.py -- playroom-specific PBR obstacle skins (M5-01).

The LOOK-V2 obstacle kit is shared by class; the playroom needs its own toy
vocabulary on the same colliders. This builds `obstacle-play-drum`: the big
toy bass drum that stands in for the `barrier` class in L2 (the engine-era
skin was a flat drum proxy). It reuses the hero kit's material families and
mesh helpers so the PBR look and the vertex-colour pipeline are identical.

The ball pit (`widewall`) skin stays an engine-era asset: L2 does not place a
widewall (GDD §9: widewall is L3's thesis), so there is no collider to skin.

Run:
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
    -P assets-v2/blender/build_playroom_props_v2.py
"""
import importlib.util
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
HEROES = os.path.join(HERE, "build_heroes_v2.py")

spec = importlib.util.spec_from_file_location("heroes_v2", HEROES)
h = importlib.util.module_from_spec(spec)
spec.loader.exec_module(h)


def build_play_barrier():
    """A big toy bass drum facing the track, with two mallets leaning on it."""
    root = h.empt("barrier_root")
    body = h.empt("body", root)
    parts = []
    paint = h.MATS["MAT_hero_paint__metal"]
    paper = h.MATS["MAT_hero_paper__page"]
    chrome = h.MATS["MAT_hero_chrome__trim"]
    wood = h.MATS["MAT_hero_wood__painted"]
    red, yellow = h.PAL["red"], h.PAL["yellow_hot"]

    # shell (axis Y is up in this kit), heads, rims, lugs and band
    h.drum("big", 0.0, 0.0, 2.10, 2.90, red, 0.0, parts)
    # a wide painted hoop so the drum reads as a toy at chase distance
    parts.append(h.gcyl("hoop_lo", 2.14, 0.22, (0.0, 0.42, 0.0), paint, yellow,
                        axis="Y", verts=26, bevel=.03, segments=2))
    parts.append(h.gcyl("hoop_hi", 2.14, 0.22, (0.0, 2.48, 0.0), paint, yellow,
                        axis="Y", verts=26, bevel=.03, segments=2))
    # mallets leaning against the shell (front-right)
    parts.append(h.gcyl("mallet_stick", 0.10, 2.2, (1.55, 0.9, 1.95), wood, h.PAL["wood"],
                        axis="Y", verts=8, rot=(0.0, 0.0, 0.38)))
    parts.append(h.gsphere("mallet_head", 0.34, (2.02, 0.22, 2.3), paper, h.PAL["cream"],
                           seg=14, rings=9))
    parts.append(h.gcyl("mallet_stick2", 0.10, 2.0, (-1.6, 0.85, 1.9), wood, h.PAL["wood"],
                        axis="Y", verts=8, rot=(0.0, 0.0, -0.34)))
    parts.append(h.gsphere("mallet_head2", 0.30, (-2.02, 0.2, 2.25), paper, h.PAL["cream"],
                           seg=14, rings=9))
    # little stars on the shell (flat discs), so the front is not a plain band
    for i, (sx, sy, sz) in enumerate(((-0.9, 1.5, 2.02), (0.6, 1.9, 2.0), (1.0, 1.2, 2.02))):
        parts.append(h.gcyl(f"star{i}", 0.22, 0.04, (sx, sy, sz), paint, yellow,
                            axis="Z", verts=10, bevel=.01))
    mesh = h.join(parts, "body_mesh")
    h.parent_keep(mesh, body)
    return root


def main():
    h.clear_scene()
    root = build_play_barrier()
    info = h.export("obstacle-play-drum", root)
    info["yaw"] = 180  # obstacles face the travel direction, same as the kit
    mf = os.path.join(h.OUT, "manifest.json")
    manifest = json.load(open(mf))
    manifest.setdefault("assets", {})["obstacle-play-drum"] = info
    manifest["totalBytes"] = sum(a["bytes"] for a in manifest["assets"].values())
    manifest["totalTriangles"] = sum(a["triangles"] for a in manifest["assets"].values())
    with open(mf, "w") as f:
        json.dump(manifest, f, indent=2)
    print(f"[playroom-props] obstacle-play-drum {info['bytes']} B {info['triangles']} tris")


if __name__ == "__main__":
    main()
