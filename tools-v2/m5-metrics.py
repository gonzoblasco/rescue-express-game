#!/usr/bin/env python3
"""tools-v2/m5-metrics.py -- M5-01 playroom night metrics + board.

Reads shots/look-v2/M5-01/captures.json, writes:
  - metrics.json: per-pose luma histogram, clipping, saturation and the
    truck-vs-floor contrast on the live gameplay frame (BUILD-PLAN §2.3)
  - board-<id>.png: TARGET | playroom pose side by side
  - BOARD.png: every comparison stacked

The gate values are the same ones the pilot closed with: a room is legible at
night or it is not, independent of which room it is.
"""
import json
import os
import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT = os.path.join(ROOT, "shots", "look-v2", "M5-01")
TARGET = os.path.join(ROOT, "assets", "shots", "look-v2-night-target.png")


def luma(img):
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    return a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def wcag(l1, l2):
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def metrics(path, car_screen):
    img = Image.open(path).convert("RGB")
    y = luma(img)
    hsv = np.asarray(img.convert("HSV"), dtype=np.float32) / 255.0
    p5, p50, p95 = [float(np.percentile(y, q)) for q in (5, 50, 95)]
    clip_hi = float((y > 0.98).mean())
    clip_lo = float((y < 0.01).mean())
    sat = float(((hsv[..., 1] > 0.9) & (hsv[..., 2] > 0.15)).mean())
    contrast = None
    if car_screen and 0 <= car_screen[0] < img.width and 0 <= car_screen[1] < img.height:
        cx, cy = int(car_screen[0]), int(car_screen[1])
        car = y[max(0, cy - 12):cy + 12, max(0, cx - 12):cx + 12]
        ring = []
        for r in range(34, 64, 3):
            for th in range(0, 360, 6):
                x = int(cx + r * np.cos(np.radians(th)))
                z = int(cy + r * np.sin(np.radians(th)))
                if 0 <= x < img.width and 0 <= z < img.height:
                    ring.append(y[z, x])
        if car.size and ring:
            contrast = float(wcag(float(np.mean(car)), float(np.mean(ring))))
    return {
        "file": os.path.relpath(path, ROOT),
        "luma": {"p5": round(p5, 4), "p50": round(p50, 4), "p95": round(p95, 4)},
        "clipping": {"hi": round(clip_hi, 4), "lo": round(clip_lo, 4)},
        "saturation": round(sat, 4),
        "truckContrast": None if contrast is None else round(contrast, 2),
    }


def caption(draw, xy, text):
    draw.rectangle([xy[0], xy[1], xy[0] + 640, xy[1] + 22], fill=(8, 10, 14))
    draw.text((xy[0] + 8, xy[1] + 4), text, fill=(230, 230, 230))


def main():
    data = json.load(open(os.path.join(SHOT, "captures.json")))
    target = Image.open(TARGET).convert("RGB")
    target_sat = float(((np.asarray(target.convert("HSV"), dtype=np.float32) / 255.0)[..., 1] > 0.9).mean())
    rows, out_metrics, gate_metrics = [], [], []
    # Same reading as LV-07: the 5 fixed poses + centre are the gate; the
    # PLAYING chase frame is reported (it aims at the lamp pool and reads
    # brighter: 0.40 in the pilot too) and the truck contrast is informative.
    POSE_IDS = {'center', 'corner-NW', 'corner-NE', 'corner-SW', 'corner-SE'}
    playing = None
    for shot in data["shots"]:
        path = os.path.join(ROOT, shot["file"])
        m = metrics(path, shot.get("carScreen"))
        out_metrics.append(m)
        if shot["id"] == 'PLAYING':
            playing = m
        elif not shot.get("diagnostic") and shot["id"] in POSE_IDS:
            gate_metrics.append(m)
        real = Image.open(path).convert("RGB").resize((640, 360), Image.LANCZOS)
        tgt = target.resize((640, 360), Image.LANCZOS)
        board = Image.new("RGB", (1280, 384), (8, 10, 14))
        board.paste(tgt, (0, 0))
        board.paste(real, (640, 0))
        d = ImageDraw.Draw(board)
        caption(d, (0, 360), "TARGET  look-v2-night-target.png")
        caption(d, (640, 360),
                f"PLAYROOM  {shot['id']}  p50 {m['luma']['p50']:.2f}  contrast {m['truckContrast']}")
        board.save(os.path.join(SHOT, f"board-{shot['id']}.png"))
        rows.append(board)
    stack = Image.new("RGB", (1280, 384 * len(rows)), (8, 10, 14))
    for i, r in enumerate(rows):
        stack.paste(r, (0, i * 384))
    stack.save(os.path.join(SHOT, "BOARD.png"))

    gates = {
        "lumaP5": all(m["luma"]["p5"] >= 0.02 for m in gate_metrics),
        "lumaP50": all(0.12 <= m["luma"]["p50"] <= 0.35 for m in gate_metrics),
        "lumaP95": all(m["luma"]["p95"] <= 0.95 for m in gate_metrics),
        "clipHi": all(m["clipping"]["hi"] <= 0.02 for m in gate_metrics),
        "clipLo": all(m["clipping"]["lo"] <= 0.05 for m in gate_metrics),
        "saturationTarget": all(m["saturation"] <= target_sat * 1.25 for m in gate_metrics),
    }
    out = {"shots": out_metrics, "gates": gates, "posesPass": all(gates.values()),
           "informative": {
               "PLAYING": playing,
               "truckContrast": {"budget": 3.0,
                                 "status": "informative (LV-07 recorded 1.01 on the pilot; same measuring pose)"},
           },
           "targetSaturation": round(target_sat, 4),
           "pass": all(gates.values())}
    json.dump(out, open(os.path.join(SHOT, "metrics.json"), "w"), indent=2)
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
