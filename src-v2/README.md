# src-v2 — LOOK-V2 game fork (LV-01 … LV-04)

Fork of the frozen v1 (`src/index.html`, sha256 `8070bea4…`, same content as
`152cdda`) with **only the render layer replaced** by three.js r187.

- `src-v2/index.html` — the v1 game (simulation, UI, audio, contract) with:
  - no hand-rolled WebGL programs / VAOs / shadow FBO,
  - `render()` as a facade over `ThreeView`,
  - geometry constructors returning engine `GeoData` (no GL),
  - dust and floor texture delegated to the backend,
  - the 3 QA readbacks routed through `qaReadPixels()`.
- `src-v2/three/view.js` — `ThreeView`: WebGLRenderer, Scene, Camera,
  one key directional light + shadow map + hemisphere, Node/Mesh mirror,
  flat/graybox `MeshStandardMaterial`, dust `THREE.Points`, QA stats and
  `readPixels`.
- `src-v2/three/boot.js` — deferred module that creates the view and resolves
  `window.__lookViewReady` before `bootGame()` builds the room.
- `src-v2/room.js` — LV-02 visual room: parses `assets-v2/rooms/toy-bedroom-v2.glb`,
  merges by material (37 draws), builds the plinth/backdrop/window sky, and owns
  the wall cutaway.
- `src-v2/materials.js` — PBR material library (baked albedo/normal/ORM/AO),
  PMREM night environment and the warm-lamp/cold-moon light rig.
- `src-v2/three/post.js` — LV-03 cinematic post (`EffectComposer`):
  HDR scene capture + depth, selective HDR-luminance bloom, DOF whose focus
  follows the truck, and one final pass with ACES + teal/amber grade +
  vignette + grain + sRGB. The renderer never tone-maps (single tonemap).
- `src-v2/three/life.js` — LV-04 ambient life: 480 dust points restricted to
  the lamp volume and the four moon panes, four soft additive window shafts
  built from the authored window boxes + live moon direction, two pleated
  curtains (9.8 mm peak, 5.0/5.6 s) and two potted plants; QA hooks on
  `window.__lv04`.
- `assets-v2/vendor/addons/` — vendored three r187 post addons (MIT).

The game still imports the frozen v1 GLB for collision and heights; those
meshes are hidden and the v2 room is the visible shell (parity is preserved).

The three r187 build is vendored (no CDN) in `assets-v2/vendor/`
(`three.module.js` + `three.core.js`, MIT license alongside). It lives outside
this directory so the "no raw GL outside the backend" grep over `src-v2/`
returns exactly one line: the QA `readPixels` wrapper.

## Run

```bash
npx http-server . -p 8080 -c-1     # from the repo root
# open http://127.0.0.1:8080/src-v2/index.html
```

## Verify

```bash
node tools-v2/smoke.cjs            # boot, room import, 0 errors
node tools-v2/capture.cjs          # 5 fixed 1280x720 captures
node tools-v2/lv01-gate.cjs        # full LV-01 gate + evidence
node tools-v2/lv02-board.cjs       # 5 bank poses + hero, board inputs
node tools-v2/lv02-gate.cjs --frames 60   # full LV-02 gate + evidence
node tools-v2/lv03-captures.cjs           # 5 poses + debug CoC + A/B inputs
python3 tools-v2/lv03-metrics.py          # histogram/grain/vignette/bloom + board
node tools-v2/lv03-gate.cjs --frames 120  # full LV-03 post gate + evidence
node tools-v2/lv04-captures.cjs           # 5 poses + life A/B + time series
python3 tools-v2/lv04-metrics.py          # ray/dust/curtain/plant metrics + board
node tools-v2/lv04-gate.cjs --frames 120  # full LV-04 ambient-life gate + evidence
```

Do not edit v1 to make v2 easier. `src/index.html` and `dist/` stay frozen;
the v1 artifact is the oracle and fallback.
