# tools-v2 — LOOK-V2 test bank

Created by **LV-00**; extended by **LV-01** with the v2 gate scripts.

| File | Purpose |
|---|---|
| `lib.cjs` | Static server, Chromium flags, page probe (draw calls/triangles), payload/memory/env readers, contract token check |
| `perf.cjs` | Frame time (sync `render()` + `gl.finish()`), draws, triangles, payload, memory, errors |
| `parity.cjs` | Deterministic 9/9 L1 run against the frozen v1 oracle; trace capture + §2.4 comparison |
| `look-harness.cjs` | LV-00 gate runner (`test`), quick bench (`bench`), trace/compare for LV-01+ |
| `smoke.cjs` | LV-01 boot smoke: room import, view stats, 0 errors |
| `build-v2.cjs` | Reproducible v2 build: `dist/v2/` + single file, assets taken from the room registry |
| `capture.cjs` | LV-01 five fixed 1280×720 captures (`__re09PhotoPose`) |
| `lv01-gate.cjs` | LV-01 full gate: frozen v1, run, parity, perf, cameras, cutaway, D-0, captures, GL grep, LV-00 harness |

## Commands

```bash
npm run build:v2                   # dist/v2/ + dist/rescue-express-v2.html (deterministic)
npm run test:look                  # full LV-00 gate suite (v1; writes baseline + trace + evidence)
npm run smoke:v2                   # LV-01 boot smoke
npm run capture:lv01               # five fixed captures
npm run gate:lv01                  # LV-01 gate + docs/look-v2/LV-01-gate-evidence.json
node tools-v2/look-harness.cjs trace --target src-v2/index.html --out /tmp/v2-trace.json
node tools-v2/look-harness.cjs compare --target src-v2/index.html --oracle docs/look-v2/LV-00-trace-v1.json
```

### build:v2 — what it ships and why

The asset plan is not a hand list: `build-v2.cjs` reads `src-v2/rooms/*.json` and
ships, per built room, the collision GLB, the visual metres GLB and the stage-card
thumbnail, plus `assets-v2/heroes`. Adding a room to the registry is enough; a
descriptor that names a file the repo does not have fails the build (better than a
page that 404s). Paths are flattened to the build root — the page, the bundle and
the registry module — so `dist/v2/` is servable as-is and nothing loads from above
it. The single file embeds the same files and shims both `fetch` and `<img>`.
Evidence: `docs/look-v2/M5-01-build-evidence.json`.

## Measured, not guessed

- The frame-time gate is a synchronous `render()` + `gl.finish()` loop: it is
  GPU-complete and reproducible. Wall-clock `requestAnimationFrame` deltas in
  headless Chromium are compositor-paced; they are printed for transparency
  but are not the gate. See `LV-00-baseline.json` → `method`.
- Draw calls/triangles come from a page-side probe over
  `WebGL2RenderingContext.prototype.draw*`, or from `window.__lookStats` when
  the v2 backend exposes it. Counts include the shadow and main passes plus
  dust.
- The parity bot uses real inputs (`keys`, `startSwing()`) on a fixed 1/60 s
  step. It never forces an obstacle down or pokes the car.
- The QA readback (`shadowWatch`, two 1x1 `readPixels` every 250 ms) is
  measured separately. It is real jank in v1; the perf gate disables it while
  sampling frame time, and the baseline records both numbers.
- `src-v2/three/view.js` exposes `render()` with no arguments as a route back
  to `window.render()`, because `measureState()` calls the view directly.
