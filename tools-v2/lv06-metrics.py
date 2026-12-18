#!/usr/bin/env python3
"""tools-v2/lv06-metrics.py — LV-06 text contrast over real captures.

Input: the JSON written by lv06-gate.cjs
  { shots: [{screen, size, file}], targets: [{screen, size, selector, text,
    rect:{x,y,w,h}, color:"rgb(r, g, b)"}] }

For every text target the crop is the rendered element box grown by 10 px.
The local background is the median colour of pixels that are far from the
text colour (so glyph pixels and their AA never define the plate); the
text colour is the computed CSS colour. WCAG ratio = (Lt+.05)/(Lb+.05).
Pass >= 4.5:1. This measures the shipped pixels, not a token table.
"""
import json
import sys
import numpy as np
from PIL import Image

MIN_RATIO = 4.5


def srgb_to_lin(c):
    c = c / 255.0
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def luma(rgb):
    r, g, b = srgb_to_lin(np.asarray(rgb, dtype=np.float64))
    return float(0.2126 * r + 0.7152 * g + 0.0722 * b)


def parse_rgb(s):
    nums = [float(x) for x in s.replace("rgba(", "").replace("rgb(", "")
            .replace(")", "").split(",")[:3]]
    return nums


def main():
    with open(sys.argv[1], "r", encoding="utf-8") as f:
        data = json.load(f)

    img_cache = {}
    results = []
    failures = []
    for t in data["targets"]:
        file = None
        for s in data["shots"]:
            if s["screen"] == t["screen"] and s["size"] == t["size"]:
                file = s["file"]
                break
        if not file:
            continue
        path = file
        if path not in img_cache:
            img_cache[path] = np.asarray(Image.open(path).convert("RGB"), dtype=np.float32)
        img = img_cache[path]
        h, w, _ = img.shape
        r = t["rect"]
        x0 = int(max(0, np.floor(r["x"] - 10)))
        y0 = int(max(0, np.floor(r["y"] - 10)))
        x1 = int(min(w, np.ceil(r["x"] + r["w"] + 10)))
        y1 = int(min(h, np.ceil(r["y"] + r["h"] + 10)))
        if x1 - x0 < 4 or y1 - y0 < 4:
            continue
        crop = img[y0:y1, x0:x1]
        color = np.array(parse_rgb(t["color"]), dtype=np.float32)
        dist = np.sqrt(((crop - color) ** 2).sum(axis=2))
        bg = crop[dist > 110]
        if bg.shape[0] < 60:
            bg = crop[dist > 80]
        if bg.shape[0] < 30:
            bg = crop.reshape(-1, 3)
        med = np.median(bg, axis=0)
        lt = luma(color)
        lb = luma(med)
        ratio = (max(lt, lb) + 0.05) / (min(lt, lb) + 0.05)
        row = {
            "screen": t["screen"], "size": t["size"], "selector": t["selector"],
            "text": t["text"], "color": t["color"],
            "bg": [int(v) for v in med], "ratio": round(ratio, 2),
            "px": int(crop.shape[0] * crop.shape[1]),
        }
        results.append(row)
        if ratio < MIN_RATIO:
            failures.append(row)

    ratios = [r["ratio"] for r in results]
    out = {
        "measured": len(results),
        "min": min(ratios) if ratios else None,
        "minRow": min(results, key=lambda r: r["ratio"]) if results else None,
        "failures": failures,
        "pass": len(failures) == 0 and len(results) > 0,
        "results": results,
    }
    print(json.dumps(out))


if __name__ == "__main__":
    main()
