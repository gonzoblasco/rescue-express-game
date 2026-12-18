#!/usr/bin/env python3
"""tools-v2/lv03-metrics.py -- LV-03 post metrics + before/after board.

Reads shots/look-v2/LV-03/captures.json and writes:
  - metrics.json: luma histogram/clipping/saturation for the five bank poses,
    grain sigma, vignette darkening, bloom halo/changed fraction, HUD shot.
  - board-<id>.png: TARGET | LV-02 before | LV-03 after (426x240 each)
  - BOARD-before-after.png: all six rows stacked.
"""
import json
import os
import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT = os.path.join(ROOT, "shots", "look-v2", "LV-03")
BEFORE = os.path.join(ROOT, "shots", "look-v2", "LV-02")
TARGET = os.path.join(ROOT, "assets", "shots", "look-v2", "target-minimax-h3.png")


def luma(img):
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    return a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def hist_metrics(path):
    img = Image.open(path).convert("RGB")
    y = luma(img)
    hsv = np.asarray(img.convert("HSV"), dtype=np.float32) / 255.0
    return {
        "luma": {
            "p5": round(float(np.percentile(y, 5)), 4),
            "p50": round(float(np.percentile(y, 50)), 4),
            "p95": round(float(np.percentile(y, 95)), 4),
        },
        "clipping": {
            "hi": round(float((y > 0.98).mean()), 5),
            "lo": round(float((y < 0.01).mean()), 5),
        },
        "saturation": round(float(((hsv[..., 1] > 0.9) & (hsv[..., 2] > 0.15)).mean()), 5),
    }


def grain_sigma(a_path, b_path):
    a = np.asarray(Image.open(a_path).convert("RGB"), dtype=np.float32) / 255.0
    b = np.asarray(Image.open(b_path).convert("RGB"), dtype=np.float32) / 255.0
    la = luma(Image.open(a_path))
    diff = (la - luma(Image.open(b_path)))
    gy, gx = np.gradient(la)
    g = np.hypot(gx, gy)
    best = (1e9, 0, 0)
    for y in range(80, la.shape[0] - 96, 32):
        for x in range(80, la.shape[1] - 96, 32):
            s = float(g[y:y + 64, x:x + 64].mean())
            if s < best[0]:
                best = (s, x, y)
    _, x, y = best
    patch = diff[y:y + 64, x:x + 64]
    sigma = float(patch.std() / np.sqrt(2.0) * 255.0)
    return {
        "sigma255": round(sigma, 3),
        "patch": [x, y, 64, 64],
        "patchGradient": round(best[0], 5),
        "patchMean": round(float(la[y:y + 64, x:x + 64].mean()), 4),
    }


def vignette_darkening(on_path, off_path):
    on = luma(Image.open(on_path))
    off = luma(Image.open(off_path))
    h, w = on.shape
    corners = {
        "TL": (slice(0, 80), slice(0, 80)),
        "TR": (slice(0, 80), slice(w - 80, w)),
        "BL": (slice(h - 80, h), slice(0, 80)),
        "BR": (slice(h - 80, h), slice(w - 80, w)),
    }
    rows = {}
    for name, (ys, xs) in corners.items():
        a = float(on[ys, xs].mean())
        b = float(off[ys, xs].mean())
        rows[name] = round((1.0 - a / max(b, 1e-6)) * 100.0, 2)
    # max per-pixel darkening inside the corner patches
    max_dark = 0.0
    for name, (ys, xs) in corners.items():
        m = np.maximum(off[ys, xs], 1e-6)
        max_dark = max(max_dark, float(np.max(1.0 - on[ys, xs] / m)) * 100.0)
    return {"cornerMeanPct": rows, "maxPixelPct": round(max_dark, 2)}


def bright_clusters(img, thr=0.95, min_px=40):
    y = luma(img)
    ys, xs = np.where(y > thr)
    clusters = []
    for cy in range(0, y.shape[0], 100):
        for cx in range(0, y.shape[1], 100):
            m = (xs >= cx) & (xs < cx + 100) & (ys >= cy) & (ys < cy + 100)
            if m.sum() >= min_px:
                clusters.append((float(xs[m].mean()), float(ys[m].mean()), int(m.sum())))
    clusters.sort(key=lambda c: -c[2])
    return clusters


def bloom_metrics(on_path, off_path):
    on_img = Image.open(on_path).convert("RGB")
    off_img = Image.open(off_path).convert("RGB")
    on = luma(on_img)
    off = luma(off_img)
    d = on - off
    changed = d > 2.0 / 255.0
    clusters = bright_clusters(off_img)
    halos = []
    for cx, cy, n in clusters[:3]:
        # source radius: contiguous bright core around the cluster centre
        yy, xx = np.mgrid[0:off.shape[0], 0:off.shape[1]]
        r = np.hypot(xx - cx, yy - cy)
        core = (off > 0.80) & (r < 70)
        src_r = float(r[core].max()) if core.any() else 0.0
        exts = []
        for ang in range(0, 360, 10):
            ext = 0
            for rr in range(0, 140):
                x = int(cx + rr * np.cos(np.radians(ang)))
                y = int(cy + rr * np.sin(np.radians(ang)))
                if not (0 <= x < off.shape[1] and 0 <= y < off.shape[0]):
                    break
                if d[y, x] > 2.0 / 255.0:
                    ext = rr
            exts.append(ext)
        ext90 = float(np.percentile(exts, 90))
        halos.append({
            "center": [round(cx, 1), round(cy, 1)],
            "sourceRadiusPx": round(src_r, 1),
            "extentP90Px": round(ext90, 1),
            "haloBeyondSourcePx": round(max(0.0, ext90 - src_r), 1),
        })
    return {
        "changedFraction": round(float(changed.mean()), 5),
        "changedMeanLuma": round(float(d.mean()), 5),
        "maxDelta": round(float(d.max()), 4),
        "halos": halos,
        "haloMaxBeyondSourcePx": round(max([h["haloBeyondSourcePx"] for h in halos] or [0]), 1),
    }


def caption(draw, xy, text, w=426):
    draw.rectangle([xy[0], xy[1], xy[0] + w, xy[1] + 22], fill=(8, 10, 14))
    draw.text((xy[0] + 8, xy[1] + 4), text, fill=(230, 230, 230))


def main():
    data = json.load(open(os.path.join(SHOT, "captures.json")))
    target = Image.open(TARGET).convert("RGB")
    gate_ids = ["corner-SW", "corner-SE", "corner-NW", "corner-NE", "center"]
    rows = []
    metrics = []
    for shot in data["shots"]:
        if shot["id"] not in gate_ids and shot["id"] != "hero":
            continue
        m = hist_metrics(os.path.join(ROOT, shot["file"]))
        m["id"] = shot["id"]
        metrics.append(m)
        before_file = os.path.join(BEFORE, shot["id"] + ".png")
        if not os.path.exists(before_file):
            before_file = os.path.join(BEFORE, "hero.png")
        real = Image.open(os.path.join(ROOT, shot["file"])).convert("RGB").resize((426, 240), Image.LANCZOS)
        before = Image.open(before_file).convert("RGB").resize((426, 240), Image.LANCZOS)
        tgt = target.resize((426, 240), Image.LANCZOS)
        board = Image.new("RGB", (1280, 262), (8, 10, 14))
        board.paste(tgt, (0, 0))
        board.paste(before, (426, 0))
        board.paste(real, (852, 0))
        d = ImageDraw.Draw(board)
        caption(d, (0, 240), "TARGET  MiniMax H3")
        caption(d, (426, 240), "BEFORE  LV-02 (AgX, CSS vignette)")
        caption(d, (852, 240), f"AFTER  LV-03  p50 {m['luma']['p50']:.2f}  hi {m['clipping']['hi']*100:.2f}%")
        board.save(os.path.join(SHOT, f"board-{shot['id']}.png"))
        rows.append(board)
    stack = Image.new("RGB", (1280, 262 * len(rows)), (8, 10, 14))
    for i, r in enumerate(rows):
        stack.paste(r, (0, i * 262))
    stack.save(os.path.join(SHOT, "BOARD-before-after.png"))

    grain = grain_sigma(os.path.join(ROOT, data["files"]["grainA"]), os.path.join(ROOT, data["files"]["grainB"]))
    vignette = vignette_darkening(os.path.join(ROOT, data["files"]["vigOn"]), os.path.join(ROOT, data["files"]["vigOff"]))
    bloom = bloom_metrics(os.path.join(ROOT, data["files"]["bloomOn"]), os.path.join(ROOT, data["files"]["bloomOff"]))

    gate_metrics = [m for m in metrics if m["id"] in gate_ids]
    gates = {
        "lumaP5": all(m["luma"]["p5"] >= 0.02 for m in gate_metrics),
        "lumaP50": all(0.12 <= m["luma"]["p50"] <= 0.35 for m in gate_metrics),
        "lumaP95": all(m["luma"]["p95"] <= 0.95 for m in gate_metrics),
        "clipHi": all(m["clipping"]["hi"] <= 0.02 for m in gate_metrics),
        "clipLo": all(m["clipping"]["lo"] <= 0.05 for m in gate_metrics),
        "saturation": all(m["saturation"] <= 0.005 for m in gate_metrics),
        "bloomClipHi": all(m["clipping"]["hi"] <= 0.01 for m in gate_metrics),
        "grainSigma": grain["sigma255"] <= 3.0,
        "vignette": max(vignette["cornerMeanPct"].values()) <= 20.0,
        "bloomHalo": bloom["haloMaxBeyondSourcePx"] <= 40.0,
    }
    out = {
        "shots": metrics,
        "grain": grain,
        "vignette": vignette,
        "bloom": bloom,
        "gates": gates,
        "note": "Board rows: approved target | LV-02 before (same poses, committed) | LV-03 after. "
                "Histogram gate uses the five §2.3 poses (4 corners + centre); hero is board-only.",
    }
    json.dump(out, open(os.path.join(SHOT, "metrics.json"), "w"), indent=2)
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
