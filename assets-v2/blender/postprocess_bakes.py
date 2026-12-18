#!/usr/bin/env python3
"""postprocess_bakes.py -- raw Blender passes -> WebP PBR sets + ORM.

albedo (sRGB), normal from baked height (Sobel, OpenGL green-up), ORM
(R=AO, G=roughness, B=metalness), AO. Writes 1024 and 512 for every family
(1024 is native for the five hero surfaces; the rest are upsampled and the
table in LOOK-DECISIONS.md says so).
"""
import os
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
RAW = os.path.join(ROOT, "assets-v2", "textures", "bedroom", "raw")
OUT = os.path.join(ROOT, "assets-v2", "textures", "bedroom")

META = {
    "wood_floor": (1024, 0.0, 0.25), "plaster": (1024, 0.0, 0.04),
    "fabric_sheet": (1024, 0.0, 0.08), "fabric_blanket": (1024, 0.0, 0.05),
    "carpet": (1024, 0.0, 0.30), "wood_furniture": (512, 0.0, 0.5),
    "plush": (512, 0.0, 1.2), "plastic": (512, 0.0, 0.4),
    "metal_paint": (512, 0.25, 0.35), "metal_raw": (512, 0.90, 0.3),
    "door": (512, 0.0, 0.4),
}

# families whose albedo should be near-neutral: tint + normal carry the look
FLAT_ALBEDO = {"wood_floor", "plaster", "carpet", "fabric_sheet", "fabric_blanket", "plush"}


def normal_from_height(path, strength):
    h = np.asarray(Image.open(path).convert("L"), dtype=np.float32) / 255.0
    # wrapped central differences (tileable)
    dx = (np.roll(h, -1, axis=1) - np.roll(h, 1, axis=1)) * 0.5
    dy = (np.roll(h, -1, axis=0) - np.roll(h, 1, axis=0)) * 0.5
    nx = -dx * strength
    ny = -dy * strength
    nz = np.ones_like(nx)
    l = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-6
    nx, ny, nz = nx / l, ny / l, nz / l
    rgb = np.stack([nx * 0.5 + 0.5, ny * 0.5 + 0.5, nz * 0.5 + 0.5], axis=-1)
    return Image.fromarray(np.clip(rgb * 255, 0, 255).astype(np.uint8), "RGB")


def main():
    os.makedirs(OUT, exist_ok=True)
    report = {}
    for family, (native, metal, strength) in META.items():
        albedo = Image.open(os.path.join(RAW, f"{family}_albedo.png")).convert("RGB")
        a = np.asarray(albedo, dtype=np.float32) / 255.0
        lum = a @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
        amp = 0.02 if family in {"fabric_blanket", "fabric_sheet"} else (0.10 if family in FLAT_ALBEDO else 0.30)
        lum = 0.87 + (lum - 0.80) * amp
        lum = np.clip(lum, 0, 1)
        albedo = Image.fromarray(np.repeat((lum * 255).astype(np.uint8)[..., None], 3, axis=2), "RGB")
        rough = Image.open(os.path.join(RAW, f"{family}_rough.png")).convert("L")
        ao = Image.open(os.path.join(RAW, f"{family}_ao.png")).convert("L")
        height = os.path.join(RAW, f"{family}_height.png")
        normal = normal_from_height(height, strength)
        # ORM: R=AO, G=roughness, B=metalness
        r = np.asarray(ao, dtype=np.uint8)
        g = np.asarray(rough, dtype=np.uint8)
        b = np.full_like(r, int(metal * 255), dtype=np.uint8)
        orm = Image.fromarray(np.stack([r, g, b], axis=-1), "RGB")
        for size in (1024, 512):
            def rs(img):
                return img if img.width == size else img.resize((size, size), Image.LANCZOS)
            rs(albedo).save(os.path.join(OUT, f"{family}_albedo_{size}.webp"), "WEBP", quality=90, method=6)
            rs(normal).save(os.path.join(OUT, f"{family}_normal_{size}.webp"), "WEBP", lossless=True, method=6)
            rs(orm).save(os.path.join(OUT, f"{family}_orm_{size}.webp"), "WEBP", quality=90, method=6)
            rs(ao.convert("RGB")).save(os.path.join(OUT, f"{family}_ao_{size}.webp"), "WEBP", quality=90, method=6)
        report[family] = {"native": native, "metal": metal, "normalStrength": strength}
        print("wrote", family, flush=True)
    import json
    with open(os.path.join(OUT, "bake-report.json"), "w") as f:
        json.dump({"families": report, "source": "Blender 5.3 Cycles bakes", "normal": "Sobel from baked height"}, f, indent=2)
    total = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT) if f.endswith(".webp"))
    print(f"TOTAL {total/1048576:.2f} MB ({total} bytes)")


if __name__ == "__main__":
    main()
