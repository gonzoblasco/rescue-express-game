#!/usr/bin/env python3
"""tools-v2/m6-metrics.py -- M5-02 per-surface luma table + look board.

Reads shots/look-v2/M5-02/captures.json (written by tools-v2/m6-luma.cjs) and
measures, for every visible 3D probe, the *linear* Rec.709 luminance of a
14x14 px box on the composited canvas:

    wall in shadow      0.08 .. 0.18
    wall in lamp pool   0.35 .. 0.55
    floor               0.10 .. 0.25
    wall spread         p90 - p10 >= 0.006  (per patch, every wall patch)

The table is per zone per shot: median, p10, p90, spread and RGB. The board
stacks the target night photograph against the five fixed poses (the same
board convention as LV-02..M5-01) and the PLAYING frame is reported next to
it.

Usage: python3 tools-v2/m6-metrics.py
"""
import json
import os

import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT = os.path.join(ROOT, "shots", "look-v2", "M5-02")
TARGET = os.path.join(ROOT, "assets", "shots", "look-v2-night-target.png")
BOX = 14

BANDS = {
    "wall.shadow": (0.08, 0.18),
    "wall.pool": (0.35, 0.55),
    "floor": (0.10, 0.25),
}
GATE_SHOTS = {"PLAYING", "center", "corner-NW", "corner-SW", "corner-SE", "top"}
BOARD_POSES = {"center", "corner-NW", "corner-SW", "corner-SE", "top"}


def luma(img):
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    lin = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    return lin @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def sRGB_luma(img):
    """The LV-02..M5-01 whole-frame metric (sRGB-weighted, not linearised)."""
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    return a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def frame_metrics(path):
    img = Image.open(path).convert("RGB")
    y = sRGB_luma(img)
    hsv = np.asarray(img.convert("HSV"), dtype=np.float32) / 255.0
    p5, p50, p95 = [float(np.percentile(y, q)) for q in (5, 50, 95)]
    return {
        "p5": round(p5, 4), "p50": round(p50, 4), "p95": round(p95, 4),
        "clipHi": round(float((y > 0.98).mean()), 4),
        "clipLo": round(float((y < 0.01).mean()), 4),
        "saturation": round(float(((hsv[..., 1] > 0.9) & (hsv[..., 2] > 0.15)).mean()), 4),
    }


def patch_stats(y, sx, sy):
    h, w = y.shape
    x0 = max(0, min(w - 1, sx - BOX // 2))
    y0 = max(0, min(h - 1, sy - BOX // 2))
    crop = y[y0:y0 + BOX, x0:x0 + BOX]
    if crop.size == 0:
        return None
    vals = np.sort(crop.reshape(-1))
    q = lambda p: float(vals[min(len(vals) - 1, int(p * (len(vals) - 1)))])
    return {
        "median": round(q(0.5), 4),
        "p10": round(q(0.10), 4),
        "p90": round(q(0.90), 4),
        "spread": round(q(0.90) - q(0.10), 4),
    }


def board_rows(data, target):
    rows = []
    for shot in data["shots"]:
        if shot.get("diagnostic"):
            continue
        file = os.path.join(ROOT, shot["file"])
        img = Image.open(file).convert("RGB")
        real = img.resize((640, 360), Image.LANCZOS)
        tgt = target.resize((640, 360), Image.LANCZOS)
        row = Image.new("RGB", (1280, 384), (8, 10, 14))
        row.paste(tgt, (0, 0))
        row.paste(real, (640, 0))
        d = ImageDraw.Draw(row)
        vis = [p for p in shot.get("probes", []) if p.get("visible")]
        note = ""
        for zone in ("wall.pool", "wall.shadow", "floor"):
            zs = [p for p in vis if p["zone"] == zone]
            if zs:
                note += f"  {zone.split('.')[-1]} {stats_of(file, zs)[0]:.3f}"
        d.rectangle([0, 360, 640, 384], fill=(8, 10, 14))
        d.text((8, 364), "TARGET  look-v2-night-target.png", fill=(230, 230, 230))
        d.rectangle([640, 360, 1280, 384], fill=(8, 10, 14))
        d.text((648, 364), f"KITCHEN  {shot['id']}{note}", fill=(230, 230, 230))
        rows.append(row)
    return rows


_STATS_CACHE = {}


def stats_of(file, probes):
    """Median of the visible probe medians for one zone."""
    y = _STATS_CACHE.get(file)
    if y is None:
        y = luma(Image.open(file))
        _STATS_CACHE[file] = y
    vals = []
    for p in probes:
        s = patch_stats(y, p["sx"], p["sy"])
        if s:
            vals.append(s["median"])
    return (float(np.median(vals)) if vals else None), len(vals)


def main():
    data = json.load(open(os.path.join(SHOT, "captures.json")))
    target = Image.open(TARGET).convert("RGB")
    target_sat = float(((np.asarray(target.convert("HSV"), dtype=np.float32) / 255.0)[..., 1] > 0.9).mean())
    table = {}
    failures = []
    gate_shots = 0
    zones_seen = {z: set() for z in BANDS}
    for shot in data["shots"]:
        y = None
        file = os.path.join(ROOT, shot["file"])
        rows = []
        for p in shot.get("probes", []):
            if not p.get("visible"):
                rows.append({"id": p["id"], "zone": p["zone"], "visible": False,
                             "reason": p.get("reason")})
                continue
            if y is None:
                y = luma(Image.open(file))
            s = patch_stats(y, p["sx"], p["sy"])
            if s is None:
                continue
            s.update({"id": p["id"], "zone": p["zone"], "visible": True,
                      "point": p["p"], "screen": [p["sx"], p["sy"]]})
            rows.append(s)
        table[shot["id"]] = rows
        if shot["id"] not in GATE_SHOTS:
            continue
        gate_shots += 1
        for zone, (lo, hi) in BANDS.items():
            vals = [r for r in rows if r.get("visible") and r["zone"] == zone]
            if not vals:
                # A pose that does not see a surface is not a measurement of
                # it; the zone still has to be seen in >= 3 gate shots.
                continue
            zones_seen[zone].add(shot["id"])
            med = float(np.median([v["median"] for v in vals]))
            if not (lo <= med <= hi):
                failures.append(f"{shot['id']}:{zone}: median {med:.4f} outside {lo}-{hi}")
            for v in vals:
                if v["zone"].startswith("wall") and v["spread"] < 0.006:
                    failures.append(f"{shot['id']}:{v['id']}: spread {v['spread']:.4f} < 0.006")

    for zone in BANDS:
        if len(zones_seen[zone]) < 3:
            failures.append(f"{zone}: visible in only {len(zones_seen[zone])} gate shots")

    frames = {}
    for shot in data["shots"]:
        frames[shot["id"]] = frame_metrics(os.path.join(ROOT, shot["file"]))
    board = [frames[k] for k in BOARD_POSES if k in frames]
    frame_gates = {
        "lumaP5": all(m["p5"] >= 0.02 for m in board),
        "lumaP50": all(0.12 <= m["p50"] <= 0.35 for m in board),
        "lumaP95": all(m["p95"] <= 0.95 for m in board),
        "clipHi": all(m["clipHi"] <= 0.02 for m in board),
        "clipLo": all(m["clipLo"] <= 0.05 for m in board),
        "saturation": all(m["saturation"] <= target_sat * 1.25 for m in board),
    }
    for k, ok in frame_gates.items():
        if not ok:
            failures.append(f"frame:{k}")

    rows = board_rows(data, target)
    stack = Image.new("RGB", (1280, 384 * len(rows)), (8, 10, 14))
    for i, r in enumerate(rows):
        stack.paste(r, (0, i * 384))
    stack.save(os.path.join(SHOT, "BOARD.png"))

    # compact summary per zone per gate shot
    summary = {}
    for sid, rows_ in table.items():
        if sid not in GATE_SHOTS:
            continue
        per = {}
        for zone in BANDS:
            vals = [r for r in rows_ if r.get("visible") and r["zone"] == zone]
            per[zone] = {
                "median": round(float(np.median([v["median"] for v in vals])), 4) if vals else None,
                "patches": [{"id": v["id"], "median": v["median"], "spread": v["spread"]} for v in vals],
            }
        summary[sid] = per

    out = {
        "room": data.get("room"),
        "bands": {k: list(v) for k, v in BANDS.items()},
        "spreadMin": 0.006,
        "gateShots": sorted(GATE_SHOTS),
        "table": table,
        "summary": summary,
        "gates": {
            "surfacesInBand": not [f for f in failures if "outside" in f],
            "spread": not [f for f in failures if "spread" in f],
            "visibility": not [f for f in failures if "no visible probe" in f or "visible in only" in f],
            "frame": all(frame_gates.values()),
        },
        "frames": frames,
        "frameGates": frame_gates,
        "targetSaturation": round(target_sat, 4),
        "failures": failures,
        "pass": not failures,
        "errors": data.get("errors"),
    }
    json.dump(out, open(os.path.join(SHOT, "metrics.json"), "w"), indent=2)

    print(f"{'shot':<14}{'zone':<14}{'median':>8}{'p10':>8}{'p90':>8}{'spread':>8}")
    for sid, rows_ in table.items():
        if sid not in GATE_SHOTS:
            continue
        for zone in BANDS:
            vals = [r for r in rows_ if r.get("visible") and r["zone"] == zone]
            if not vals:
                print(f"{sid:<14}{zone:<14}{'--':>8}")
                continue
            med = np.median([v["median"] for v in vals])
            p10 = np.median([v["p10"] for v in vals])
            p90 = np.median([v["p90"] for v in vals])
            spr = np.median([v["spread"] for v in vals])
            print(f"{sid:<14}{zone:<14}{med:>8.4f}{p10:>8.4f}{p90:>8.4f}{spr:>8.4f}")
    print()
    if failures:
        print("FAIL")
        for f in failures:
            print(" -", f)
    else:
        print("PASS: wall shadow / pool / floor in band, wall spread >= 0.006")
    print("WROTE", os.path.relpath(os.path.join(SHOT, "metrics.json"), ROOT))
    print("WROTE", os.path.relpath(os.path.join(SHOT, "BOARD.png"), ROOT))


if __name__ == "__main__":
    main()
