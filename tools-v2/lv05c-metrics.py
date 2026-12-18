#!/usr/bin/env python3
"""tools-v2/lv05c-metrics.py — LV-05c luma table from captured PNGs.

Luma is the Rec.709 relative luminance of the *linearised* sRGB pixels, i.e.
the quantity the look brief talks about (0 = black, 1 = white). Reported per
patch as the median (robust to grain and AA) plus p10/p90 so a flat patch and
a graded patch are told apart.

Patches live in screen space and are fixed to the pinned PLAYING camera, so
the same box means the same wall for every image in the table.

Usage:
  python3 tools-v2/lv05c-metrics.py shots/look-v2/LV-05c/PLAYING-before.png ...
  python3 tools-v2/lv05c-metrics.py --contrib     # all contrib-*.png
"""
import json
import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# name -> (x0,y0,x1,y1) top-left origin, 1280x720
PATCHES = [
    ("wall.near_shadow", (40, 250, 200, 420)),
    ("wall.mid_shadow", (90, 300, 280, 470)),
    ("wall.far_shadow", (330, 260, 470, 380)),
    ("wall.low_gradient", (140, 540, 320, 620)),
    ("wall.above_truck", (420, 120, 560, 210)),
    ("room.lamp_pool", (860, 190, 980, 240)),
    ("room.dark_far", (1020, 120, 1140, 200)),
    ("floor.mid", (700, 640, 900, 700)),
    ("ceiling", (700, 120, 900, 160)),
]


def luma_px(r, g, b):
    def lin(c):
        c /= 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)


def patch_stats(im, box):
    x0, y0, x1, y1 = box
    crop = im.crop((x0, y0, x1, y1)).convert("RGB")
    vals, rs, gs, bs = [], [], [], []
    for r, g, b in crop.getdata():
        vals.append(luma_px(r, g, b))
        rs.append(r); gs.append(g); bs.append(b)
    vals.sort()
    n = len(vals)
    q = lambda p: vals[min(n - 1, int(p * (n - 1)))]
    return {
        "median": round(q(0.5), 4),
        "p10": round(q(0.10), 4),
        "p90": round(q(0.90), 4),
        "spread": round(q(0.90) - q(0.10), 4),
        "rgb": [round(sum(rs) / n), round(sum(gs) / n), round(sum(bs) / n)],
    }


def measure(path):
    im = Image.open(path)
    if im.size != (1280, 720):
        raise SystemExit(f"{path}: expected 1280x720, got {im.size}")
    return {name: patch_stats(im, box) for name, box in PATCHES}


def main():
    args = sys.argv[1:]
    if args and args[0] == "--contrib":
        files = sorted(
            os.path.join(ROOT, "shots/look-v2/LV-05c", f)
            for f in os.listdir(os.path.join(ROOT, "shots/look-v2/LV-05c"))
            if f.startswith("contrib-") and f.endswith(".png")
        )
        out = {}
        for f in files:
            tag = os.path.basename(f)[len("contrib-"):-4]
            out[tag] = measure(f)
        # contribution = all - variant, on the shadow-side wall
        if "all" in out:
            print(f"{'light off':<26}" + "".join(f"{p[0][:18]:>20}" for p in PATCHES[:5]))
            for tag in out:
                if tag == "all":
                    continue
                row = [f"{tag:<26}"]
                for name, _ in PATCHES[:5]:
                    d = out["all"][name]["median"] - out[tag][name]["median"]
                    row.append(f"{d:>20.4f}")
                print("".join(row))
        j = os.path.join(ROOT, "shots/look-v2/LV-05c/contrib-metrics.json")
        json.dump(out, open(j, "w"), indent=2)
        print("WROTE", os.path.relpath(j, ROOT))
        return
    if not args:
        raise SystemExit(__doc__)
    result = {}
    for p in args:
        result[os.path.basename(p)] = measure(p)
        print(p)
        for name, s in result[os.path.basename(p)].items():
            print(f"  {name:<20} med {s['median']:.4f}  p10 {s['p10']:.4f}  p90 {s['p90']:.4f}  rgb {s['rgb']}")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
