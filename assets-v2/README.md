# assets-v2 — LOOK-V2 assets and vendor

Created by **LV-00**, first populated by **LV-01** with the vendored renderer.

```
assets-v2/
  vendor/
    three.module.js      # three.js r187, local (no CDN)
    three.core.js        # three.js r187 core
    THREE-LICENSE.txt    # MIT
  blender/               # LV-02: build_bedroom.py, bake_room.py
  rooms/                 # LV-02: bedroom-v2.glb
  textures/bedroom/      # LV-02: albedo/normal/ORM WebP+PNG
  refs/                  # LV-02: approved references
```

Rules from LV-02 onward:

- Blender export in **meters**, `+Y up`, `export_apply=True`.
- Textures: albedo/ORM in WebP q90; normals in PNG/WebP lossless.
- Every asset gets a row in `ASSETS.md` (source, author, license, date, hash,
  bytes, where it is used). No license, no asset.
- The v1 GLB (`assets/rooms/toy-bedroom.glb`) remains the graybox/parity room;
  it is not the v2 look.

The vendored three build is the only external code in this folder at LV-01.
It is the three backend itself, not game GL: `src-v2/` contains no `gl.` calls
except the QA readback inside `src-v2/three/view.js`.
