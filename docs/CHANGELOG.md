# CHANGELOG — Convoy Breaker

## 2026-12-14 · M5-01 — Playroom (room 2 of 6) + room registry

- **Registro de cuartos**: `src-v2/rooms/<slug>.json` (descriptor por cuarto) compilado
  a `registry.js` por `tools-v2/rooms-registry.cjs`; `rooms/index.js` resuelve
  `level -> room` y `three/boot.js` publica `window.__rooms`. El Bedroom queda migrado
  con **cero drift** (alturas, shell, clamp y manifiesto idénticos; paridad 9/9).
- **Cuarto Playroom** (`build_playroom_v2.py`): 5.80 × 5.80 × 2.20 m, estantería abierta,
  caja de juguetes, mesa, cajón, puf, lámpara colgante, ventana con luna, vía L2 completa
  **con sus dos ramales** y el mismo contrato de alturas del piloto. 1.94 MB / 108 568 tris.
- **Runtime**: una instancia `RoomV2` por cuarto (cada una con su rig; las inactivas
  se ocultan y three las saca del render state); `installRoom()` sincrónico desde el
  preload; overrides de vida ambiental y de luz por cuarto; `anchorSpace: "room"` para
  que la lámpara del playroom caiga sobre su pantalla (el piloto conserva su rig medido).
- **Contrato L2 (GDD §9)**: `BOTH FORKS` + `NO SPRING`; un ramal se acredita sólo si el
  camión entra a 4.5 u del medio del ramal (el paso más cercano de la ruta principal es
  6.71 u, así que una pasada recta no lo acredita). HUD `BOTH FORKS n/2`.
- **Obstáculos**: nuevo skin PBR `obstacle-play-drum` (bombo) para `barrier` sólo en el
  playroom, vía `heroes.obstacles` del registro. El ball pit (widewall) queda anotado:
  L2 no coloca widewall (tesis de L3).
- **Stage select**: cards desde el registro, una por cuarto construido; card del
  playroom fotografiada del diorama real.
- Medido: p95 3.7–4.2 ms, 236–238 draws, 290 648 (+5 140) tris únicos, payload inicial
  7.5 MB, corredor 0 violaciones (peor prop 4.76 u), corrida scripted 11/11 en 45.5 s,
  0 errores. Evidencia: `docs/look-v2/M5-01-gate-evidence.json`; notas:
  `docs/look-v2/M5-01-NOTES.md`.

## 2026-12-14 · LV-05c — The side wall is a wall again

- `src-v2/materials.js`: the moon's **direct directional** term is weighted by
  how horizontal the surface is in world space (`|N·up|`: 6 % on verticals,
  100 % on floor/bed/rug). The interior face of a wall cannot see the window,
  and the directional stand-in was hitting it at 0.91 incidence. The plaster
  now also carries `PLASTER_AMBIENT`, a constant room-bounce irradiance in the
  material — a scene hemisphere would lift the floor by the same amount it
  gives the walls. `drawPlaster` gains real structure (trowel facets, patchiness
  up to a fifth of the 2 m tile, mineral grain); the old alpha 0.012–0.02 was
  invisible from the chase camera. Lamp 4.0 → 6.0 so the pool lands in band.
- `src-v2/room.js`: walls subdivided to ~35 cm edges (longest-edge bisection,
  +1 896 tris) with baked per-vertex AO: floor contact, crown shadow, corner
  pinch and a ±3 % low-frequency tint. Walls keep `MAT_plaster__wall` with
  `vertexColors`.
- `src-v2/three/view.js`: corrected the comment that claimed `layers` exempt a
  mesh from a light. three gathers lights per camera, not per receiver; the
  exemption has to live in the material.
- `tools-v2/lv05c-{shots,gate,tune,contrib,space}.cjs`, `lv05c-board.py`,
  `lv05c-metrics.py`: 7 poses (PLAYING + 5 bank + hero) with a clean-canvas
  twin each, the luma table, the per-light attribution, the void audit
  (backdrop hidden + magenta clear: 0 px in 6 poses) and the gate.
- Measured: wall luma 0.118–0.177 in shadow (band 0.08–0.18), lamp pool core
  0.372 (band 0.35–0.55), near-patch spread 0.0136, p95 3.3 ms, 203 draws,
  240 942 unique triangles, parity 9/9, 0 errors. LV-06 re-run: PASS 14/14, and
  the stage thumbnail was re-photographed from the new room.
- Found, not fixed (documented in `docs/look-v2/LV-05c-NOTES.md` §7): the night
  rig anchors are room-local but placed in scene space (lamp light 0.77 m from
  the lamp shade), and `#dangerVig` adds +0.06–0.09 luma over half the frame
  while DANGER is active.

## 2026-12-14 · LV-04 — Vida ambiental

- New `src-v2/three/life.js`: 480 dust points seeded inside the desk-lamp
  volume (200) and the four moon panes (280), clamped to 4 px and confined to
  those volumes; four soft additive moon shafts built from the authored window
  boxes + the live moon direction; two pleated side curtains (9.8 mm peak /
  19.6 mm peak-to-peak, 5.0 s and 5.6 s) with a rod; two procedural potted
  plants (desk + toy-chest lid) with leaf sway.
- `materials.js`: `NightRig.update()` adds the <=3 % peak-to-peak lamp flicker
  (0.21 / 0.57 / 1.13 Hz, no 8–12 Hz component) and drives the shade emissive.
- `room.js` stores the authored node boxes, creates `LifeAmbient` after the
  night rig and ticks it from `update(camM, carM, dt)`; `view.js` passes dt.
- `tools-v2/lv04-captures.cjs`, `lv04-metrics.py` and `lv04-gate.cjs` produce
  the 5 bank poses, A/B pairs, 12 s lamp/curtain series, the before/after board
  and `docs/look-v2/LV-04-gate-evidence.json`.
- Measured: p95 4.6 ms, 480 particles <=4 px (mean overdraw 1.02x, 0 outside
  the volumes), 4 shafts (max 4 bands, gradient ratio 0.24), curtains 19.6 mm
  p-p at 4.96/5.68 s, flicker 2.84 % p-p with a 0.00007 % 8–12 Hz band, post
  delta 0.5 ms, parity 9/9, 0 errors. Draws 630 (+18 vs LV-03) are reported
  with the LV-05 merge justification (the plan closes <=250 there).

## 2026-12-14 · LV-03 — Post cinematográfico

- `src-v2/three/post.js` adds the `EffectComposer` chain: HDR scene capture
  with depth, selective HDR-luminance bloom (custom fixed-radius pass),
  focus-following DOF with a gameplay focus band and a CoC debug pass, and one
  final pass with ACES + teal/amber grade + vignette + grain + sRGB. The
  renderer and `NightRig` no longer tone-map; there is no `OutputPass`.
- `src-v2/three/view.js` drives the post, focus target, quality tiers and the
  conservative High→Medium auto fallback. `materials.js` pushes the lamp
  practical into HDR; `room.js` does the same for the moon.
- `src-v2/index.html` retires the CSS `#vignette` rule/div (the post owns the
  vignette) and adds `__lv03CocProbe` for the CoC gate.
- `assets-v2/vendor/addons/` vendors the three r187 post addons (MIT).
- `tools-v2/lv03-captures.cjs`, `lv03-metrics.py` and `lv03-gate.cjs` produce
  the five poses, the target/before/after board, the debug CoC frames and
  `docs/look-v2/LV-03-gate-evidence.json` (+ `LV-03-parity.json`).
- Measured: p95 4.6 ms, post delta 0.6 ms p50, CoC truck 0–0.09 / obstacle
  0–0.50 / far wall 5.49–5.55 px, bloom halo 32.5 px on 1.7 % of pixels,
  grain σ 0.96/255, vignette ≤17.4 %, HUD 6.69:1, parity 9/9, 0 errors.

## 2026-12-11 · LV-02 — Toy Bedroom look (PBR room + night rig + board)

- `assets-v2/blender/build_bedroom_v2.py` builds the room in metres: bevelled
  furniture, cloth fold proxies, curved interlocking track, volumed plush,
  window + muntins. Exports `assets-v2/rooms/toy-bedroom-v2.glb` (1.36 MB).
- `assets-v2/blender/bake_materials_v2.py` + `postprocess_bakes.py` bake 11 PBR
  families (albedo/roughness/AO/height → normal + ORM) to WebP 1K/512.
- New `src-v2/materials.js` (MeshStandard/Physical with maps, PMREM env, night
  rig) and `src-v2/room.js` (GLB parse, merge by material = 37 draws, plinth,
  backdrop, window sky/moon, wall cutaway).
- `src-v2/index.html` keeps the v1 GLB as collision/height oracle and loads the
  metres v2 room for visuals; `src-v2/three/view.js` hides the v1 room meshes
  and calls the v2 cutaway; `boot.js` creates `RoomV2`.
- `tools-v2/lv02-board.cjs` + `lv02-metrics.py` produce the six-comparison
  look-dev board and night metrics; `tools-v2/lv02-gate.cjs` writes
  `docs/look-v2/LV-02-gate-evidence.json`.
- `tools-v2/lib.cjs` disables the QA shadowWatch readback during the frame-time
  sample (it was polluting p95 with 1×1 readPixel stalls).
- `ASSETS.md`, `docs/look-v2/LOOK-DECISIONS.md`, `docs/look-v2/LV-02-NOTES.md`
  added. v1 (`src/index.html`, `dist/`) untouched.
