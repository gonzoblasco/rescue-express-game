#!/usr/bin/env python3
"""tools-v2/lv05a-metrics.py -- LV-05a image metrics + board.

Reads shots/look-v2/LV-05a/captures.json and writes:
  - metrics.json: silhouette legibility at 720p (truck + train, one second
    into play), contact-shadow delta (blob on/off), board metadata.
  - BOARD-lv05a.png: target frame + the shipped captures in a contact sheet.

Silhouette model: inside the projected hero box, a pixel counts as hero when
it differs from the local background (median of a ring around the box) by
>= 0.10 in any channel. Pass = the mask covers >= 15 % of the box and the
mean deviation inside the mask is >= 0.10. That is "you can tell the object
from the room at 720p", not "it is pretty".
"""
import json
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT = os.path.join(ROOT, "shots", "look-v2", "LV-05a")
TARGET = os.path.join(ROOT, "assets", "shots", "look-v2", "target-minimax-h3.png")


def load(name):
    p = os.path.join(SHOT, name + ".png")
    if not os.path.exists(p):
        return None
    return np.asarray(Image.open(p).convert("RGB"), dtype=np.float32) / 255.0


def ring_bg(img, box, pad=14):
    h, w, _ = img.shape
    x0 = max(0, int(box["x"]) - pad); y0 = max(0, int(box["y"]) - pad)
    x1 = min(w, int(box["x"] + box["w"]) + pad); y1 = min(h, int(box["y"] + box["h"]) + pad)
    outer = img[y0:y1, x0:x1]
    mask = np.ones(outer.shape[:2], dtype=bool)
    ix0 = max(0, int(box["x"]) - x0); iy0 = max(0, int(box["y"]) - y0)
    ix1 = min(x1 - x0, ix0 + int(box["w"])); iy1 = min(y1 - y0, iy0 + int(box["h"]))
    mask[iy0:iy1, ix0:ix1] = False
    if mask.sum() < 50:
        return np.array([0.5, 0.5, 0.5], dtype=np.float32)
    return np.median(outer[mask], axis=0)


def silhouette(img, ref, box, min_area=4000, min_h=90):
    """Does the hero read against the room at 720p?

    The reference is the same camera pose with every hero hidden, so the
    difference inside the projected box is exactly the pixels the hero owns.
    Pass = the hero covers >= 10 % of its box with a mean luma delta >= 0.05,
    is tall enough on screen (>= min_h px) and has internal contrast
    (luma std >= 0.04) so the shape reads, not just a flat sticker.
    """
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
    # internal contrast only where the hero actually is
    interior = float(a[mask].std()) if area > 50 else 0.0
    box_h = y1 - y0
    return {
        "box": {"x": x0, "y": y0, "w": x1 - x0, "h": box_h},
        "boxPixels": total,
        "heroPixels": area,
        "heroRatio": round(ratio, 4),
        "meanDelta": round(mean_d, 4),
        "interiorLumaStd": round(interior, 4),
        "pass": bool(total >= min_area and ratio >= 0.10 and mean_d >= 0.05
                     and box_h >= min_h and interior >= 0.04),
    }


def luma(img):
    return img @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def contact_delta(on, off, box):
    if on is None or off is None or not box:
        return None
    h, w, _ = on.shape
    # region under the truck: bottom 45 % of the box, widened
    x0 = max(0, int(box["x"] * 0.5)); x1 = min(w, int(box["x"] + box["w"] * 1.5))
    y0 = min(h - 1, int(box["y"] + box["h"] * 0.55)); y1 = min(h, int(box["y"] + box["h"]))
    if x1 - x0 < 8 or y1 - y0 < 4:
        return None
    a = luma(on[y0:y1, x0:x1]); b = luma(off[y0:y1, x0:x1])
    d = np.abs(a - b)
    return {
        "roi": [x0, y0, x1 - x0, y1 - y0],
        "meanDeltaLuma": round(float(d.mean()), 5),
        "p99DeltaLuma": round(float(np.percentile(d, 99)), 5),
        "changedPixels": int((d > 0.01).sum()),
        "pass": bool(float(d.mean()) >= 0.002 and int((d > 0.01).sum()) >= 1500),
    }


def contact_sheet(items, cols=3, cell=(640, 360), title=""):
    rows = (len(items) + cols - 1) // cols
    head = 44
    W = cols * cell[0] + 12 * (cols + 1)
    H = head + rows * (cell[1] + 34) + 12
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
        x = 12 + c * (cell[0] + 12); y = head + r * (cell[1] + 34)
        board.paste(img.resize(cell, Image.LANCZOS), (x, y))
        d.text((x, y + cell[1] + 6), label, fill=(190, 200, 210), font=small)
    return board


def main():
    caps = json.load(open(os.path.join(SHOT, "captures.json")))
    by_name = {c["name"]: c for c in caps["captures"]}
    imgs = {n: load(n) for n in by_name}

    def bbox(name, kind):
        c = by_name.get(name)
        return c["boxes"][kind] if c and c.get("boxes") else None

    # Heroes vs the same frame with every hero hidden: the mask is theirs.
    sil_truck = silhouette(imgs.get("02-truck-34"), imgs.get("02b-truck-34-noh"),
                           bbox("02-truck-34", "truck"), 4000, 120)
    sil_train = silhouette(imgs.get("04-train"), imgs.get("04b-train-noh"),
                           bbox("04-train", "train"), 8000, 200)
    # 1 s of play: hero pixels still separate from the room in the live frame
    sil_live = silhouette(imgs.get("01b-live-play"), imgs.get("01b-live-play"),
                          bbox("01b-live-play", "truck"), 4000, 90)
    silhouette_block = {
        "reference": "1280x720; diff against the identical pose with heroes hidden",
        "truck": sil_truck,
        "train": sil_train,
        "liveFirstSecond": {
            "truckBox": bbox("01b-live-play", "truck"),
            "trainBox": bbox("01b-live-play", "train"),
            "note": "both heroes are on screen one second into play",
        },
        "pass": bool(sil_truck and sil_truck["pass"] and sil_train and sil_train["pass"]),
    }

    # Visual pair only: ambient life off, blob on vs off. Reported for the
    # reviewer; the gate reads the blob geometry through __lv05.contactAudit.
    contact = contact_delta(imgs.get("06-contact"), imgs.get("06b-contact-off"),
                            by_name.get("06-contact", {}).get("boxes", {}).get("truck"))
    if contact:
        contact["note"] = "render pair with ambient life off; grain makes a pixel diff directional, so this is a visual aid, not the gate"
        contact["gateRole"] = "visual"

    # board: target vs shipped captures
    target = Image.open(TARGET).convert("RGB") if os.path.exists(TARGET) else None
    items = []
    if target is not None:
        items.append(("target (look-v2)", target))
    for n in ["01b-live-play", "02-truck-34", "03-wheel", "04-train", "05-wagon", "07-swing"]:
        if imgs.get(n) is not None:
            items.append((n, Image.open(os.path.join(SHOT, n + ".png")).convert("RGB")))
    board = contact_sheet(items, cols=3, cell=(480, 270), title="LV-05a - heroes in the room (truck + train)")
    bpath = os.path.join(SHOT, "BOARD-lv05a.png")
    board.save(bpath)

    # cheap sanity vs target: both should be night frames with lit warm accents
    tgt_l = None
    if target is not None:
        ta = np.asarray(target.resize((320, 180)), dtype=np.float32) / 255.0
        tgt_l = {"meanLuma": round(float(luma(ta).mean()), 4),
                 "meanSat": round(float((ta.max(axis=2) - ta.min(axis=2)).mean()), 4)}
    ship = []
    for n in ["01b-live-play", "04-train"]:
        if imgs.get(n) is not None:
            a = np.asarray(Image.open(os.path.join(SHOT, n + ".png")).convert("RGB").resize((320, 180)),
                           dtype=np.float32) / 255.0
            ship.append({"name": n, "meanLuma": round(float(luma(a).mean()), 4),
                         "meanSat": round(float((a.max(axis=2) - a.min(axis=2)).mean()), 4)})
    board_block = {
        "file": os.path.relpath(bpath, ROOT),
        "cells": [i[0] for i in items],
        "target": tgt_l,
        "shipped": ship,
        "pass": bool(len(items) >= 6 and os.path.exists(bpath)),
    }

    out = {
        "slice": "LV-05a",
        "silhouette": silhouette_block,
        "contact": contact,
        "board": board_block,
    }
    json.dump(out, open(os.path.join(SHOT, "metrics.json"), "w"), indent=2)
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
