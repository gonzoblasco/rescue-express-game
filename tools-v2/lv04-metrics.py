#!/usr/bin/env python3
"""tools-v2/lv04-metrics.py -- LV-04 image metrics + before/after board.

Reads shots/look-v2/LV-04/captures.json and writes:
  - metrics.json: ray count/softness/visibility, dust specks/leak, curtain
    pixel motion, plant presence, board metadata.
  - BOARD-lv04.png: before (life off) | after (life on) rows for the hero,
    side-window, window close-up, lamp close-up and lamp-dust detail.
"""
import json
import os
import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT = os.path.join(ROOT, "shots", "look-v2", "LV-04")


def luma(path):
    img = Image.open(path).convert("RGB")
    a = np.asarray(img, dtype=np.float32) / 255.0
    return a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32), img


def roi_box(roi, pad, w, h):
    if not roi:
        return 0, 0, w, h
    x0 = max(0, int(roi["x"]) - pad)
    y0 = max(0, int(roi["y"]) - pad)
    x1 = min(w, int(roi["x"] + roi["w"]) + pad)
    y1 = min(h, int(roi["y"] + roi["h"]) + pad)
    return x0, y0, x1, y1


def diff_region(a, b, roi, pad=8):
    ya, ia = luma(a)
    yb, ib = luma(b)
    w, h = ia.size
    x0, y0, x1, y1 = roi_box(roi, pad, w, h)
    d = np.abs(ya[y0:y1, x0:x1] - yb[y0:y1, x0:x1])
    return {
        "roi": [x0, y0, x1, y1],
        "pixels": int(d.size),
        "changed": int((d > 0.024).sum()),
        "changedFrac": round(float((d > 0.024).mean()), 5),
        "max": round(float(d.max()), 5),
        "mean": round(float(d.mean()), 5),
        "p95": round(float(np.percentile(d, 95)), 5),
        "p99": round(float(np.percentile(d, 99)), 5),
    }, d


def count_bands(d, min_peak=0.02):
    """Count separated bright bands on horizontal rows of the diff."""
    counts = []
    for row in range(0, d.shape[0], 3):
        p = d[row]
        if p.max() < min_peak:
            continue
        k = np.ones(7, dtype=np.float32) / 7.0
        ps = np.convolve(p, k, mode="same")
        mx = float(ps.max())
        if mx < min_peak:
            continue
        cand = []
        for i in range(4, len(ps) - 4):
            if ps[i] >= ps[i - 1] and ps[i] > ps[i + 1] and ps[i] > 0.16 * mx:
                left = ps[max(0, i - 9):i].min()
                right = ps[i + 1:i + 10].min()
                prom = ps[i] - max(left, right)
                if prom > 0.045 * mx:
                    cand.append((i, float(ps[i])))
        # greedy non-maximum suppression, 10 px apart
        cand.sort(key=lambda x: -x[1])
        picked = []
        for i, v in cand:
            if all(abs(i - j) >= 10 for j, _ in picked):
                picked.append((i, v))
        counts.append(len(picked))
    if not counts:
        return {"max": 0, "median": 0, "rows": 0}
    counts.sort()
    return {
        "max": int(max(counts)),
        "median": int(counts[len(counts) // 2]),
        "rows": len(counts),
    }


def softness(d, mask_thr=0.018):
    gy, gx = np.gradient(d)
    g = np.hypot(gx, gy)
    mask = d > mask_thr
    n = int(mask.sum())
    if n < 50:
        return {"maskPixels": n}
    peak = float(d.max())
    return {
        "maskPixels": n,
        "peak": round(peak, 5),
        "maxGradRatio": round(float(g[mask].max() / peak), 4),
        "p99GradRatio": round(float(np.percentile(g[mask], 99) / peak), 4),
        "hardEdgeFrac": round(float(((g > 0.25 * peak) & mask).sum() / n), 4),
    }


def count_specks(d, thr=0.028):
    """Local 3x3 maxima above threshold: a rough mote count."""
    m = d > thr
    if not m.any():
        return 0
    p = np.pad(d, 1, mode="edge")
    mx = np.maximum.reduce([
        p[:-2, :-2], p[:-2, 1:-1], p[:-2, 2:],
        p[1:-1, :-2], p[1:-1, 1:-1], p[1:-1, 2:],
        p[2:, :-2], p[2:, 1:-1], p[2:, 2:],
    ])
    peaks = (d >= mx) & m
    # one peak per 5x5 neighbourhood
    ys, xs = np.where(peaks)
    picked = []
    for y, x in zip(ys, xs):
        if all(abs(x - px) > 4 or abs(y - py) > 4 for py, px in picked):
            picked.append((y, x))
    return len(picked)


def caption(draw, x, y, text):
    draw.rectangle([x, y, x + 640, y + 22], fill=(8, 10, 14))
    draw.text((x + 8, y + 4), text, fill=(232, 232, 232))


def main():
    data = json.load(open(os.path.join(SHOT, "captures.json")))
    files = data["files"]
    rois = data["rois"]
    P = lambda k: os.path.join(ROOT, files[k])

    out = {"files": files, "rois": rois}

    # ---- rays -----------------------------------------------------------
    r_rays, d_rays = diff_region(P("raysOn"), P("raysOff"), rois["rays"]["shafts"], pad=10)
    r_rays["bands"] = count_bands(d_rays)
    r_rays["softness"] = softness(d_rays)
    r_rays["visible"] = r_rays["changed"] > 1500 and r_rays["max"] > 0.03
    out["rays"] = r_rays

    # ---- dust -----------------------------------------------------------
    r_dust, d_dust = diff_region(P("dustOn"), P("dustOff"), rois["dust"]["dust"], pad=10)
    r_dust["specks"] = count_specks(d_dust)
    r_dust["visible"] = r_dust["changed"] > 80 and r_dust["max"] > 0.03
    # leak: changed pixels outside the lamp + shaft ROIs (24 px margin)
    ya, ia = luma(P("dustOn"))
    yb, _ = luma(P("dustOff"))
    w, h = ia.size
    mask = np.zeros((h, w), dtype=bool)
    for key in ("lamp", "shafts"):
        roi = rois["dust"].get(key)
        if roi:
            x0, y0, x1, y1 = roi_box(roi, 28, w, h)
            mask[y0:y1, x0:x1] = True
    dd = np.abs(ya - yb)
    leak = (dd > 0.024) & ~mask
    r_dust["outsideLightChanged"] = int(leak.sum())
    r_dust["outsideLightFrac"] = round(float(leak.mean()), 6)
    out["dust"] = r_dust

    # moon-beam dust (shafts are off in the pair so only particles differ)
    r_dm, d_dm = diff_region(P("dustMoonOn"), P("dustMoonOff"), rois["dustMoon"]["shafts"], pad=10)
    r_dm["specks"] = count_specks(d_dm)
    r_dm["visible"] = r_dm["changed"] > 40 and r_dm["max"] > 0.02
    out["dustMoon"] = r_dm

    # ---- curtain motion -------------------------------------------------
    r_cur, d_cur = diff_region(P("curtainA"), P("curtainB"), rois["curtains"]["curtains"], pad=6)
    r_cur["changed"] = int((d_cur > 0.018).sum())
    r_cur["changedFrac"] = round(float((d_cur > 0.018).mean()), 5)
    r_cur["visible"] = r_cur["changed"] > 40 and r_cur["max"] > 0.02
    out["curtain"] = r_cur

    # ---- plants ---------------------------------------------------------
    r_pl, d_pl = diff_region(P("plantsOn"), P("plantsOff"), rois["plants"]["plants"], pad=4)
    r_pl["visible"] = r_pl["changed"] > 30 and r_pl["max"] > 0.02
    out["plants"] = r_pl

    # ---- board ----------------------------------------------------------
    rows = [
        ("hero", "hero: full room"),
        ("side-window", "side-window: 4 moon shafts"),
        ("window-close", "window close-up: curtains + shafts"),
        ("lamp-close", "lamp close-up: dust in the pool"),
    ]
    W, H = 640, 360
    board = Image.new("RGB", (W * 2 + 24, (H + 46) * len(rows) + 54), (8, 10, 14))
    dr = ImageDraw.Draw(board)
    dr.text((10, 14), "LV-04 ambient life  ·  before (LV-03, life off)  |  after (LV-04, life on)", fill=(240, 240, 240))
    for i, (key, label) in enumerate(rows):
        y = 44 + i * (H + 46)
        before = Image.open(os.path.join(ROOT, data["beforeAfter"][key]["before"])).convert("RGB").resize((W, H), Image.LANCZOS)
        after = Image.open(os.path.join(ROOT, data["beforeAfter"][key]["after"])).convert("RGB").resize((W, H), Image.LANCZOS)
        board.paste(before, (8, y))
        board.paste(after, (W + 16, y))
        caption(dr, 8, y + H, f"BEFORE · {label}")
        caption(dr, W + 16, y + H, f"AFTER · {label}")
    board_path = os.path.join(SHOT, "BOARD-lv04.png")
    board.save(board_path)
    out["board"] = os.path.relpath(board_path, ROOT)
    out["boardSize"] = list(board.size)

    out["gates"] = {
        "raysVisible": bool(out["rays"]["visible"]),
        "raysBandCount": out["rays"]["bands"]["max"] >= 3,
        "raysSoft": out["rays"]["softness"].get("maxGradRatio", 1) <= 0.35 and
                    out["rays"]["softness"].get("hardEdgeFrac", 1) <= 0.02,
        "dustVisible": bool(out["dust"]["visible"]),
        "dustMoonVisible": bool(out["dustMoon"]["visible"]),
        "dustLeak": out["dust"]["outsideLightChanged"] <= 20,
        "curtainMotion": bool(out["curtain"]["visible"]),
        "plantsVisible": bool(out["plants"]["visible"]),
    }
    out["pass"] = all(out["gates"].values())
    with open(os.path.join(SHOT, "metrics.json"), "w") as f:
        json.dump(out, f, indent=2)
        f.write("\n")
    print(json.dumps(out["gates"], indent=2))
    print("RAYS", json.dumps({k: out["rays"][k] for k in ("changed", "max", "bands", "softness")}, indent=2))
    print("DUST", json.dumps({k: out["dust"][k] for k in ("changed", "max", "specks", "outsideLightChanged")}, indent=2))
    print("DUST MOON", json.dumps({k: out["dustMoon"][k] for k in ("changed", "max", "specks")}, indent=2))
    print("CURTAIN", json.dumps({k: out["curtain"][k] for k in ("changed", "max")}, indent=2))
    print("PLANTS", json.dumps({k: out["plants"][k] for k in ("changed", "max")}, indent=2))
    print("WROTE", os.path.relpath(os.path.join(SHOT, "metrics.json"), ROOT))
    return 0 if out["pass"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
