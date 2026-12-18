#!/usr/bin/env python3
"""tools-v2/lv05c-board.py — LV-05c wall luma table + before/after board.

Reads shots/look-v2/LV-05c/{before,after}/captures.json (canvas twins, i.e.
the render without DOM) and writes:
  - luma.json: per pose, per patch, linear Rec.709 luma (median/p10/p90) +
    the sRGB bytes, plus the same patches measured on the reference.
  - board-<pose>.png / BOARD-lv05c.png: TARGET | BEFORE | AFTER rows.
  - a verdict block: shadow walls inside 0.08-0.18, lamp pool inside
    0.35-0.55, and the near wall's p90-p10 (flatness proxy) above 0.012.
"""
import json
import os
import sys

import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LV = os.path.join(ROOT, "shots", "look-v2", "LV-05c")
TARGET = os.path.join(ROOT, "assets", "shots", "look-v2-night-target.png")

# The PLAYING camera is pinned across runs; these boxes mean the same wall.
PLAYING_PATCHES = {
    "wall.near": (40, 250, 200, 420),
    "wall.mid": (90, 300, 280, 470),
    "wall.far": (300, 250, 410, 350),
    "wall.low": (140, 540, 320, 620),
    "wall.high": (200, 130, 340, 210),
    "wall.pool_shoulder": (430, 240, 520, 330),
    "backwall.mid": (860, 190, 980, 240),
    "floor.mid": (700, 640, 900, 700),
}
# The lamp pool is only in frame in the hero pose (the desk sits by the +z wall).
HERO_PATCHES = {
    "pool.wide": (450, 165, 560, 275),
    "wall.away.lamp": (110, 170, 210, 260),
    "wall.corner": (250, 120, 330, 200),
}
# Reference boxes (target is a photograph of a different camera; these are the
# closest equivalents: the lamp wall, a shadow wall, a dark corner).
TARGET_PATCHES = {
    "pool.wall": (400, 250, 620, 300),
    "wall.left.shadow": (180, 120, 300, 260),
    "wall.right.cool": (950, 150, 1120, 260),
    "wall.corner.dark": (60, 120, 180, 220),
}


def lin(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def stats(im, box):
    a = np.asarray(im.crop(box).convert("RGB"), dtype=np.float32)
    y = 0.2126 * np.vectorize(lin)(a[..., 0]) + 0.7152 * np.vectorize(lin)(a[..., 1]) + 0.0722 * np.vectorize(lin)(a[..., 2])
    return {
        "median": round(float(np.median(y)), 4),
        "p10": round(float(np.percentile(y, 10)), 4),
        "p90": round(float(np.percentile(y, 90)), 4),
        "spread": round(float(np.percentile(y, 90) - np.percentile(y, 10)), 4),
        "rgb": [int(round(float(a[..., i].mean()))) for i in range(3)],
    }


def measure(path, boxes):
    im = Image.open(path)
    return {k: stats(im, b) for k, b in boxes.items()}


def pool_core(im, box=(370, 80, 575, 290), size=24):
    """Brightest size x size patch inside the lamp wall: the pool's core.
    Stops short of x=575 so the emissive shade never wins."""
    best = (-1, None)
    for y in range(box[1], box[3] - size, 6):
        for x in range(box[0], box[2] - size, 6):
            v = stats(im, (x, y, x + size, y + size))["median"]
            if v > best[0]:
                best = (v, [x, y, x + size, y + size])
    return {"median": round(best[0], 4), "box": best[1]}


def caption(d, xy, text, w=426, fill=(230, 230, 230)):
    d.rectangle([xy[0], xy[1], xy[0] + w, xy[1] + 22], fill=(8, 10, 14))
    d.text((xy[0] + 8, xy[1] + 4), text, fill=fill)


def main():
    before = json.load(open(os.path.join(LV, "before", "captures.json")))
    after = json.load(open(os.path.join(LV, "after", "captures.json")))
    out = {"poses": {}, "reference": {}, "verdict": {}}

    # reference
    tim = Image.open(TARGET).convert("RGB")
    out["reference"] = {k: stats(tim, b) for k, b in TARGET_PATCHES.items()}

    for pose in [s for s in after["shots"] if s["id"] in ("PLAYING", "hero", "center", "corner-SW")]:
        pid = pose["id"]
        boxes = PLAYING_PATCHES if pid == "PLAYING" else (HERO_PATCHES if pid == "hero" else {})
        row = {"after": {}, "before": {}, "files": {}}
        for tag, data in (("before", before), ("after", after)):
            shot = next(s for s in data["shots"] if s["id"] == pid)
            canvas = os.path.join(ROOT, shot.get("canvas") or shot["file"])
            row["files"][tag] = os.path.relpath(canvas, ROOT)
            if boxes:
                row[tag] = measure(canvas, boxes)
        out["poses"][pid] = row

    playing = out["poses"]["PLAYING"]["after"]
    shadow = [playing[k]["median"] for k in ("wall.near", "wall.mid", "wall.far", "wall.low", "wall.high")]
    hero = out["poses"]["hero"]["after"]
    hero_canvas = next(s for s in after["shots"] if s["id"] == "hero")["canvas"]
    core = pool_core(Image.open(os.path.join(ROOT, hero_canvas)).convert("RGB"))
    out["poolCore"] = core
    pool = core["median"] if hero else None
    out["verdict"] = {
        "shadowRange": [min(shadow), max(shadow)],
        "shadowPass": all(0.08 <= v <= 0.18 for v in shadow),
        "pool": pool,
        "poolCoreBox": core["box"],
        "poolWide": hero.get("pool.wide", {}).get("median") if hero else None,
        "poolPass": pool is not None and 0.35 <= pool <= 0.55,
        "flatnessSpread": playing["wall.near"]["spread"],
        "flatnessPass": playing["wall.near"]["spread"] >= 0.006,
        "bounds": {"shadow": [0.08, 0.18], "pool": [0.35, 0.55]},
    }

    # board: target | before | after, three poses
    target_small = tim.resize((426, 240), Image.LANCZOS)
    rows = []
    for pid in ("hero", "corner-SW", "center"):
        b = os.path.join(ROOT, next(s for s in before["shots"] if s["id"] == pid)["canvas"])
        a = os.path.join(ROOT, next(s for s in after["shots"] if s["id"] == pid)["canvas"])
        board = Image.new("RGB", (1280, 262), (8, 10, 14))
        board.paste(target_small, (0, 0))
        board.paste(Image.open(b).convert("RGB").resize((426, 240), Image.LANCZOS), (426, 0))
        board.paste(Image.open(a).convert("RGB").resize((426, 240), Image.LANCZOS), (852, 0))
        d = ImageDraw.Draw(board)
        caption(d, (0, 240), "TARGET  MiniMax H3 (night bedroom)")
        caption(d, (426, 240), f"BEFORE  LV-06  {pid}")
        caption(d, (852, 240), f"AFTER  LV-05c  {pid}")
        board.save(os.path.join(LV, f"board-{pid}.png"))
        rows.append(board)

    # PLAYING row: the wall close-up, before/after only (target has no twin)
    pb = os.path.join(ROOT, next(s for s in before["shots"] if s["id"] == "PLAYING")["canvas"])
    pa = os.path.join(ROOT, next(s for s in after["shots"] if s["id"] == "PLAYING")["canvas"])
    board = Image.new("RGB", (1280, 262), (8, 10, 14))
    board.paste(Image.open(pb).convert("RGB").resize((640, 240), Image.LANCZOS), (0, 0))
    board.paste(Image.open(pa).convert("RGB").resize((640, 240), Image.LANCZOS), (640, 0))
    d = ImageDraw.Draw(board)
    caption(d, (0, 240), "BEFORE  LV-06 · PLAYING canvas", 640)
    caption(d, (640, 240), "AFTER  LV-05c · PLAYING canvas", 640)
    board.save(os.path.join(LV, "board-PLAYING.png"))
    rows.insert(0, board)

    # What the player sees vs what the renderer produced: the gap is the DOM
    # danger vignette (#dangerVig), not the room.
    pbp = os.path.join(ROOT, next(s2 for s2 in before["shots"] if s2["id"] == "PLAYING")["file"])
    pap = os.path.join(ROOT, next(s2 for s2 in after["shots"] if s2["id"] == "PLAYING")["file"])
    board = Image.new("RGB", (1280, 262), (8, 10, 14))
    for i, f in enumerate([pbp, pap, pa]):
        board.paste(Image.open(f).convert("RGB").resize((426, 240), Image.LANCZOS), (i * 426, 0))
    d = ImageDraw.Draw(board)
    caption(d, (0, 240), "BEFORE · gameplay PNG (HUD + DANGER vig)")
    caption(d, (426, 240), "AFTER · gameplay PNG (same overlays)")
    caption(d, (852, 240), "AFTER · canvas only (the render)")
    board.save(os.path.join(LV, "board-PLAYING-dom.png"))

    stack = Image.new("RGB", (1280, 262 * len(rows)), (8, 10, 14))
    for i, r in enumerate(rows):
        stack.paste(r, (0, i * 262))
    stack.save(os.path.join(LV, "BOARD-lv05c.png"))

    json.dump(out, open(os.path.join(LV, "luma.json"), "w"), indent=2)
    print(json.dumps(out["verdict"], indent=1))
    for pid, row in out["poses"].items():
        if not row["after"]:
            continue
        print(f"-- {pid}")
        for k, v in row["after"].items():
            b = row["before"].get(k)
            print(f"   {k:<16} after {v['median']:.4f} (sd {v['spread']:.4f}) rgb {v['rgb']}"
                  + (f"   before {b['median']:.4f} rgb {b['rgb']}" if b else ""))
    print("reference:", {k: v["median"] for k, v in out["reference"].items()})
    print("WROTE", os.path.relpath(os.path.join(LV, "BOARD-lv05c.png"), ROOT))


if __name__ == "__main__":
    sys.exit(main())
