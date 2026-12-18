#!/usr/bin/env python3
"""tools-v2/lv07-metrics.py — LV-07 visual gate: luma / clipping / saturation.

Same definitions the pilot's earlier slices accepted (tools-v2/lv02-metrics.py,
used by LV-02, LV-03 and LV-04), applied to the delivery poses, so the §2.3
budget is read with the numbers the build plan was calibrated on:

    luma   = 0.2126 R + 0.7152 G + 0.0722 B over the sRGB values in 0..1
    luma p5 >= 0.02 | p50 0.12-0.35 | p95 <= 0.95
    clipping: <= 2 % > 0.98 | <= 5 % < 0.01
    saturation: <= 0.5 % of pixels with HSV S > 0.9 (V > 0.15)

The linearised luminance (Rec.709 on linearised sRGB) is reported next to it
for transparency; the gate uses the sRGB definition, as every prior slice did.

Optional truck contrast: pass --car x,y (screen px of the truck centre) and the
PLAYING frame, and the WCAG ratio truck-vs-floor is computed the LV-02 way.

Usage: python3 tools-v2/lv07-metrics.py [--car X,Y] shot1.png shot2.png ...
"""
import json
import sys

import numpy as np
from PIL import Image

LUMA_W = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def luma_srgb(img):
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    return a @ LUMA_W


def luma_linear(img):
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    lin = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    return lin @ LUMA_W


def wcag(l1, l2):
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def shot_metrics(path, car=None):
    img = Image.open(path).convert("RGB")
    y = luma_srgb(img)
    yl = luma_linear(img)
    hsv = np.asarray(img.convert("HSV"), dtype=np.float32) / 255.0
    p5, p50, p95 = [float(np.percentile(y, q)) for q in (5, 50, 95)]
    out = {
        "file": path,
        "width": img.width,
        "height": img.height,
        "luma": {"p5": round(p5, 4), "p50": round(p50, 4), "p95": round(p95, 4)},
        "lumaLinear": {
            "p5": round(float(np.percentile(yl, 5)), 4),
            "p50": round(float(np.percentile(yl, 50)), 4),
            "p95": round(float(np.percentile(yl, 95)), 4),
        },
        "clipHiPct": round(float((y > 0.98).mean()) * 100, 3),
        "clipLoPct": round(float((y < 0.01).mean()) * 100, 3),
        "saturationPct": round(float(((hsv[..., 1] > 0.9) & (hsv[..., 2] > 0.15)).mean()) * 100, 3),
        "meanLuma": round(float(y.mean()), 4),
    }
    if car:
        cx, cy = int(car[0]), int(car[1])
        rad = float(car[2]) if len(car) > 2 else 46.0
        if 0 <= cx < img.width and 0 <= cy < img.height:
            half = max(8, int(rad * 0.35))
            box = y[max(0, cy - half):cy + half, max(0, cx - half):cx + half]
            ring = []
            for r in range(int(rad * 1.12), int(rad * 1.5) + 1, 2):
                for th in range(0, 360, 6):
                    x = int(cx + r * np.cos(np.radians(th)))
                    z = int(cy + r * np.sin(np.radians(th)))
                    if 0 <= x < img.width and 0 <= z < img.height:
                        ring.append(y[z, x])
            if box.size and ring:
                out["truckContrast"] = round(float(wcag(float(box.mean()), float(np.mean(ring)))), 2)
                out["carScreen"] = [cx, cy, rad]
    return out


def check(m):
    l = m["luma"]
    return {
        "lumaP5": l["p5"] >= 0.02,
        "lumaP50": 0.12 <= l["p50"] <= 0.35,
        "lumaP95": l["p95"] <= 0.95,
        "clipHi": m["clipHiPct"] <= 2.0,
        "clipLo": m["clipLoPct"] <= 5.0,
        "saturation": m["saturationPct"] <= 0.5,
    }


def main():
    argv = sys.argv[1:]
    car = None
    paths = []
    i = 0
    while i < len(argv):
        if argv[i] == "--car" and i + 1 < len(argv):
            car = [float(v) for v in argv[i + 1].split(",")]
            i += 2
        else:
            paths.append(argv[i])
            i += 1
    if not paths:
        print(json.dumps({"error": "no shots"}, indent=2))
        return
    shots = []
    all_pass = True
    failed = {}
    for p in paths:
        m = shot_metrics(p, car if "PLAYING" in p else None)
        c = check(m)
        m["perShot"] = c
        shots.append(m)
        for k, v in c.items():
            if not v:
                all_pass = False
                failed.setdefault(k, []).append(p.rsplit("/", 1)[-1])
    out = {
        "schema": "lv07-visual/1",
        "definition": {
            "luma": "0.2126R+0.7152G+0.0722B over sRGB 0..1 (same as lv02-metrics.py)",
            "lumaLinear": "Rec.709 on linearised sRGB (reported, not gated)",
            "saturation": "HSV S>0.9 and V>0.15, percent of pixels",
        },
        "shots": shots,
        "gates": {
            "allPass": all_pass,
            "failed": failed,
            "budget": {
                "lumaP5": ">= 0.02", "lumaP50": "0.12-0.35", "lumaP95": "<= 0.95",
                "clipHiPct": "<= 2", "clipLoPct": "<= 5", "saturationPct": "<= 0.5",
            },
        },
    }
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
