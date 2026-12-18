#!/usr/bin/env python3
"""tools-v2/lv05b-metrics.py -- LV-05b legibility + outline/rim A/B.

Reads shots/look-v2/LV-05b/ (default) and ab/{rim,shell,both}/captures.json
and writes:
  - metrics.json for the shipped variant: per-class silhouette at 720p,
    chase framing, against the same pose with heroes hidden.
  - ab.json: the same numbers for default / rim / shell / both plus the
    draw cost of each, so the outline decision is made on measurements.
  - BOARD-lv05b.png: target frame + live 1 s + 5 classes + 5 close-ups.

Silhouette model (same as LV-05a so the numbers are comparable): inside the
projected class box a pixel belongs to the hero when it differs from the
reference frame by >= 0.02 in any channel. Pass = the mask covers >= 10 %
of the box, mean luma delta >= 0.05, the class is >= 50 px tall and its
interior luma std >= 0.04 (it reads as a shape, not a flat sticker).
"""
import json
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, "shots", "look-v2", "LV-05b")
TARGET = os.path.join(ROOT, "assets", "shots", "look-v2", "target-minimax-h3.png")
CLASSES = ["roadblock", "barrier", "widewall", "blockade", "drums"]
MIN_H = 50


def luma(img):
    return img @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def load(d, name):
    p = os.path.join(d, name + ".png")
    if not os.path.exists(p):
        return None
    return np.asarray(Image.open(p).convert("RGB"), dtype=np.float32) / 255.0


def silhouette(img, ref, box):
    if img is None or ref is None or not box:
        return None
    h, w, _ = img.shape
    x0 = max(0, int(box["x"])); y0 = max(0, int(box["y"]))
    x1 = min(w, int(box["x"] + box["w"])); y1 = min(h, int(box["y"] + box["h"]))
    if x1 - x0 < 8 or y1 - y0 < 8:
        return None
    a = luma(img[y0:y1, x0:x1]); b = luma(ref[y0:y1, x0:x1])
    ca = img[y0:y1, x0:x1]; cb = ref[y0:y1, x0:x1]
    d = np.maximum(np.abs(a - b), np.abs(ca - cb).max(axis=2))
    mask = d >= 0.02
    total = int(mask.size)
    area = int(mask.sum())
    ratio = area / total if total else 0.0
    mean_d = float(d[mask].mean()) if area else 0.0
    interior = float(a[mask].std()) if area > 50 else 0.0
    # boundary contrast: hero pixels vs the background just outside the mask
    outside = np.zeros_like(mask)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            outside |= np.roll(np.roll(mask, dy, 0), dx, 1)
    outside &= ~mask
    edge = abs(float(a[mask].mean()) - float(a[outside].mean())) if outside.sum() > 20 else 0.0
    bh = y1 - y0
    return {
        "box": {"x": x0, "y": y0, "w": x1 - x0, "h": bh},
        "heroPixels": area,
        "heroRatio": round(ratio, 4),
        "meanDelta": round(mean_d, 4),
        "interiorLumaStd": round(interior, 4),
        "edgeContrast": round(edge, 4),
        "pass": bool(total >= 1500 and ratio >= 0.10 and mean_d >= 0.05
                     and bh >= MIN_H and interior >= 0.04),
    }


def variant_dir(v):
    return BASE if v == "default" else os.path.join(BASE, "ab", v)


def read_variant(v):
    d = variant_dir(v)
    p = os.path.join(d, "captures.json")
    if not os.path.exists(p):
        return None
    caps = json.load(open(p))
    by = {c["name"]: c for c in caps["captures"]}
    out = {"dir": os.path.relpath(d, ROOT), "query": caps.get("query"),
           "calls": caps.get("live", {}).get("calls"),
           "heroDraws": (caps.get("hero") or {}).get("heroDraws"),
           "outline": caps.get("outline"), "rim": caps.get("rim"),
           "classes": {}, "errors": (caps.get("errors") or {}).get("totalErrors")}
    for k in CLASSES:
        scene = by.get("02-%s-scene" % k)
        box = ((scene or {}).get("boxes") or {}).get("obstacles", {}).get(k)
        out["classes"][k] = silhouette(load(d, "02-%s-scene" % k),
                                       load(d, "02-%s-scene-noh" % k), box)
    r = by.get("04-rescue-scene")
    rbox = ((r or {}).get("boxes") or {}).get("rescues")
    out["rescue"] = silhouette(load(d, "04-rescue-scene"),
                               load(d, "04-rescue-scene-noh"), rbox)
    return out


def contact_sheet(items, cols=3, cell=(520, 292), title=""):
    rows = (len(items) + cols - 1) // cols
    head = 46
    W = cols * cell[0] + 12 * (cols + 1)
    H = head + rows * (cell[1] + 32) + 12
    board = Image.new("RGB", (W, H), (12, 14, 18))
    d = ImageDraw.Draw(board)
    try:
        font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 18)
        small = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 13)
    except Exception:
        font = ImageFont.load_default(); small = font
    d.text((12, 12), title, fill=(235, 240, 245), font=font)
    for i, (label, img) in enumerate(items):
        r, c = divmod(i, cols)
        x = 12 + c * (cell[0] + 12); y = head + r * (cell[1] + 32)
        board.paste(img.resize(cell, Image.LANCZOS), (x, y))
        d.text((x, y + cell[1] + 6), label, fill=(190, 200, 210), font=small)
    return board


def main():
    variants = {v: read_variant(v) for v in ("default", "rim", "shell", "both")}
    base = variants["default"]

    # 5/5 classes legible at 720p, one second of view
    classes_pass = all((base["classes"][k] or {}).get("pass") for k in CLASSES)
    rescue_pass = bool((base["rescue"] or {}).get("pass"))

    # A/B: does an effect buy legibility, and what does it cost?
    ab = {}
    for v, o in variants.items():
        if not o:
            continue
        ab[v] = {
            "query": o["query"],
            "calls": o["calls"],
            "heroDraws": o["heroDraws"],
            "shells": (o["outline"] or {}).get("shells"),
            "outlinePx": (o["outline"] or {}).get("px"),
            "errors": o["errors"],
            "meanDelta": {k: (o["classes"][k] or {}).get("meanDelta") for k in CLASSES},
            "interiorLumaStd": {k: (o["classes"][k] or {}).get("interiorLumaStd") for k in CLASSES},
            "edgeContrast": {k: (o["classes"][k] or {}).get("edgeContrast") for k in CLASSES},
            "classesPass": sum(1 for k in CLASSES if (o["classes"][k] or {}).get("pass")),
            "rescuePass": bool((o["rescue"] or {}).get("pass")),
        }
    # decision inputs: delta of the rim over the default on the shadowed faces
    def avg(v, key):
        vals = [x for x in (ab.get(v, {}).get(key) or {}).values() if x is not None]
        return round(float(np.mean(vals)), 4) if vals else None
    decision = {
        "default": {"calls": ab["default"]["calls"], "heroDraws": ab["default"]["heroDraws"],
                    "avgMeanDelta": avg("default", "meanDelta"),
                    "avgInterior": avg("default", "interiorLumaStd")},
    }
    for v in ("rim", "shell", "both"):
        if v in ab:
            decision[v] = {"calls": ab[v]["calls"], "heroDraws": ab[v]["heroDraws"],
                           "avgMeanDelta": avg(v, "meanDelta"),
                           "avgInterior": avg(v, "interiorLumaStd"),
                           "classesPass": ab[v]["classesPass"]}
    # draws budget: an effect that pushes hero draws over 120 cannot ship
    for v in decision:
        if v == "default":
            continue
        decision[v]["fitsHeroBudget"] = ab[v]["heroDraws"] <= 120 and ab[v]["calls"] <= 250

    metrics = {
        "slice": "LV-05b",
        "viewport": [1280, 720],
        "reference": "same pose, all heroes hidden (__lv05.setVisibleAll(false))",
        "classes": base["classes"],
        "rescue": base["rescue"],
        "pass": bool(classes_pass and rescue_pass),
        "classesPass": sum(1 for k in CLASSES if (base["classes"][k] or {}).get("pass")),
        "classesTotal": len(CLASSES),
        "ab": ab,
        "decision": decision,
    }
    json.dump(metrics, open(os.path.join(BASE, "metrics.json"), "w"), indent=2)
    json.dump({"ab": ab, "decision": decision},
              open(os.path.join(BASE, "ab.json"), "w"), indent=2)

    # board: target + live + 5 classes + 5 close-ups
    items = []
    if os.path.exists(TARGET):
        items.append(("target (look-v2 board)", Image.open(TARGET).convert("RGB")))
    for n, label in [("01-live-1s", "01 live 1 s (720p)")]:
        if os.path.exists(os.path.join(BASE, n + ".png")):
            items.append((label, Image.open(os.path.join(BASE, n + ".png")).convert("RGB")))
    for k in CLASSES:
        p = os.path.join(BASE, "02-%s-scene.png" % k)
        if os.path.exists(p):
            items.append(("%s @ chase distance" % k, Image.open(p).convert("RGB")))
    for k in CLASSES:
        p = os.path.join(BASE, "03-%s-close.png" % k)
        if os.path.exists(p):
            items.append(("%s close" % k, Image.open(p).convert("RGB")))
    if os.path.exists(os.path.join(BASE, "05-rescue-close.png")):
        items.append(("rescue toy", Image.open(os.path.join(BASE, "05-rescue-close.png")).convert("RGB")))
    board = contact_sheet(items, cols=3, title="LV-05b - obstacles + rescues (5 classes, night, 720p)")
    bp = os.path.join(BASE, "BOARD-lv05b.png")
    board.save(bp)

    tgt = None
    if os.path.exists(TARGET):
        ta = np.asarray(Image.open(TARGET).convert("RGB").resize((320, 180)), dtype=np.float32) / 255.0
        tgt = {"meanLuma": round(float(luma(ta).mean()), 4),
               "meanSat": round(float((ta.max(axis=2) - ta.min(axis=2)).mean()), 4)}
    ship = []
    for n in ("01-live-1s", "02-roadblock-scene", "02-widewall-scene"):
        p = os.path.join(BASE, n + ".png")
        if os.path.exists(p):
            a = np.asarray(Image.open(p).convert("RGB").resize((320, 180)), dtype=np.float32) / 255.0
            ship.append({"name": n, "meanLuma": round(float(luma(a).mean()), 4),
                         "meanSat": round(float((a.max(axis=2) - a.min(axis=2)).mean()), 4)})
    metrics["board"] = {"file": os.path.relpath(bp, ROOT),
                        "cells": [i[0] for i in items],
                        "target": tgt, "shipped": ship,
                        "pass": bool(os.path.exists(bp) and len(items) >= 12)}
    json.dump(metrics, open(os.path.join(BASE, "metrics.json"), "w"), indent=2)

    print(json.dumps({
        "classesPass": metrics["classesPass"],
        "pass": metrics["pass"],
        "perClass": {k: (v or {}).get("pass") for k, v in base["classes"].items()},
        "rescue": (base["rescue"] or {}).get("pass"),
        "decision": decision,
    }, indent=2))


if __name__ == "__main__":
    main()
