# LV-01 · Notas de ejecución y contradicciones

> **Slice:** LV-01 (renderer swap + graybox jugable) · **Base:** `035a45a` · **Fecha:** 2026-12-11
> **Evidencia:** `docs/look-v2/LV-01-gate-evidence.json` · **Resultado:** PASS (10/10 gates)

Este archivo registra lo que el plan/contrato daban por escrito y no cerraba
con el código, más las decisiones tomadas dentro del alcance de LV-01. No
cambia el plan: lo documenta para que LV-02 no herede una premisa falsa.

## Contradicciones encontradas (y cómo se resolvieron)

### 1. Orden de rotación: `'XYZ'` no es la matriz de v1

- **Documento:** `RENDER-CONTRACT.md` §2 y §4.2 dicen “v1 compone Rz·Ry·Rx.
  En three: `rotation.order = 'XYZ'` (misma matriz)”.
- **Realidad:** el `M4.compose()` de v1 compone **Rz·Ry·Rx**; el orden `'XYZ'`
  de three compone **Rx·Ry·Rz** (`Matrix4.makeRotationFromEuler`). No son la
  misma matriz cuando hay más de un eje activo.
- **Resolución:** el backend **no descompone Euler**. Copia `node.world`
  (calculado por el `M4.compose` de v1) y le antepone la escala de unidades:
  `M = S(0.05) · node.world`. Así la matriz es exactamente la de v1 para todos
  los ejes, sin depender del orden de Euler. Verificado con D-0: **0.001 px**
  de delta máximo en 3 poses (límite 1 px).

### 2. `grep "gl\." src-v2/` vs. three vendorizado

- **Documento:** `RENDER-CONTRACT.md` §3.7/§7 exige que `grep "gl\." src-v2/`
  devuelva solo las 3 lecturas QA.
- **Realidad:** un build de three contiene literalmente miles de `gl.`; si el
  vendor vive dentro de `src-v2/`, el grep no puede cumplirse.
- **Resolución:** el vendor r187 vive en **`assets-v2/vendor/`** (fuera de
  `src-v2/`). Dentro de `src-v2/` queda **una sola línea** con `gl.`: el
  `gl.readPixels` del wrapper QA en `src-v2/three/view.js`. `src-v2/index.html`
  tiene **0**. El gate 6 lo verifica y lo registra en la evidencia.

### 3. Hitch: rAF vs. reloj de GPU

- **Documento:** `BUILD-PLAN.md` LV-01 gate 4 pide “0 frames > 50 ms
  post-load” medido con rAF.
- **Realidad:** el propio banco LV-00 (`tools-v2/README.md`,
  `LV-00-baseline.json` → `method`) declara que el rAF de Chromium headless
  está paced por el compositor y **no es el gate**; el baseline de v1 ya
  muestra p95 de rAF 23–33 ms en título y 111 ms en gameplay. Usar rAF como
  gate haría fallar a la v1 congelada.
- **Resolución:** se mide **`render()` + `gl.finish()`** (GPU-complete), el
  método del banco. Resultado LV-01: p95 **5.3 ms**, p99 9.7 ms, max 15.7 ms
  (240 frames). El rAF se reporta en la evidencia como informativo. **Decisión
  para el owner:** si se quiere un gate de hitch real, debe medirse con
  `PerformanceObserver`/long tasks o en un navegador no headless; el número de
  rAF headless no sirve ni para v1 ni para v2.

### 4. Presupuesto JS de 350 KB vs. vendor completo

- **Documento:** `BUILD-PLAN.md` §2.2: JS gzip (three + addons + app) ≤ 350 KB.
- **Realidad:** el build completo de three r187 pesa **~422 KB gzip** (module
  130 KB + core 292 KB); el HTML del juego pesa ~202 KB gzip. LV-01 no tiene
  paso de build ni tree-shaking (el plan lo ubica en la reescritura de
  pipeline, §5.2), así que el sub-presupuesto de JS no se cumple todavía.
- **Resolución:** LV-01 **no** incluye payload en su lista de gates; el total
  inicial medido es **1.42 MB transfer / 3.67 MB decoded**, muy por debajo del
  gate total de 12 MB. Se registra como deuda explícita para LV-02: el build
  (Vite/esbuild) debe tree-shakear three o el sub-gate de 350 KB debe
  renegociarse con el owner. No se maquilla el número.

### 5. `ThreeView` con post y `room.js`/`fx.js` en el mapa

- **Documento:** §1.5 dice que `ThreeView` posee `EffectComposer`; §12 lista
  `three/materials.js`, `three/room.js`, `three/fx.js`.
- **Realidad:** LV-01 pide explícitamente “sin post todavía”; el cuarto se
  sigue cargando con el importador GLB de v1 (graybox) y el polvo ya estaba
  resuelto en `view.js`.
- **Resolución:** LV-01 concentra renderer + materiales + luces + polvo en
  `src-v2/three/view.js`. `EffectComposer` entra en LV-03; el `GLTFLoader` y
  la separación `room.js`/`materials.js`/`fx.js` entran en LV-02/LV-03. No se
  crean archivos vacíos para “cumplir” el mapa.

### 6. `render()` sin argumentos

- **Documento:** la API de `ThreeView.render(state)` no contempla una llamada
  sin estado, pero `tools-v2/lib.cjs` → `measureState()` prefiere
  `window.__lookView.render()` sin argumentos para medir el frame real.
- **Resolución:** `ThreeView.render()` sin estado llama a `window.render()`
  (la fachada del juego), que a su vez llama a `view.render(state)`. El banco
  mide el camino real y no se toca el harness.

## Decisiones de implementación (dentro de LV-01)

- **Unidades:** la geometría y `node.world` quedan en unidades v1; el backend
  aplica `S(0.05)` en la matriz del objeto y en cámara/luces. `projM`/`viewM`
  se devuelven en **unidades sim** (`viewSim = viewMeters · S`), para que
  `projectToScreen`, `updateAimTarget` y `shadowWatch` sigan funcionando sin
  cambios.
- **Luces provisionales:** 1 `DirectionalLight` (key, sombra 2048, PCF) +
  `HemisphereLight`. Los `Mesh.noSun` (muros/backdrop) van a la capa 1; la key
  queda en capa 0 y la cámara renderiza ambas. La lámpara de noche real llega
  en LV-02.
- **Sombras:** `PCFShadowMap` (r187 eliminó `PCFSoftShadowMap` y avisa por
  consola), `bias -0.0005`, `normalBias 0.02 m`, caja orto de `shadowDist·0.05`.
- **Materiales:** `MeshStandardMaterial` flat/graybox; `shine` → roughness,
  `steel` → metalness 0.65 (sin PMREM todavía), `emissive` → color·emissive,
  `alpha<1` → transparente/depthWrite false/renderOrder 1000, `flatLayer` →
  renderOrder + polygonOffset. `matKind` se ignora en graybox (LV-02).
- **Desaturación:** `G.run.desat` se inyecta en el fragment shader de los
  materiales vía `onBeforeCompile`, después de `colorspace_fragment`, sin post.
- **Piso pintado:** `makeFloorTexture` delega en `CanvasTexture` (sRGB,
  flipY=false, ClampToEdge, mipmaps, anisotropía 16) y `floorMap` genera UVs
  con la misma fórmula de v1. En L1 el cuarto GLB tiene su propio piso y
  `applyPaintedFloor()` retorna temprano, así que este camino no se ejercita
  en el slice; queda listo para los cuartos procedurales.
- **Polvo:** `THREE.Points` con ShaderMaterial; `updateDust()` ya no toca GL.
  Posiciones en unidades sim con escala 0.05; tamaño con el factor 11.0
  equivalente al `220/z_sim` de v1.
- **`__lookStats`:** calls/triangles/points/lines/renderMs/memory por frame,
  con `renderer.info.autoReset=false` y reset al inicio del frame (incluye
  sombra). `__outlineCount/__outlinePx` quedan numéricos en 0 (no hay pass de
  outline en LV-01).
- **Contexto perdido:** `webglcontextlost` se previene y se marca; no congela
  el juego. La re-inicialización completa queda para LV-07 (QA/soak).
- **`progLit`/`progDepth`/`progOutline`/`progSky`/`progPt`/`shFBO`/`shTex`:**
  eliminados del archivo. `skyGeo` sigue asignado (geometría pura) pero no se
  dibuja; el cielo outdoor vuelve con el look del cuarto.

## Evidencia (resumen)

| Gate | Resultado |
|---|---|
| v1 congelada | `src/index.html` 8070bea4… · `dist` 0f6a5e69… · git limpio |
| Full run | 9/9 eventos · RESULTS · 0 NaN · 0 errores |
| Paridad §2.4 | 9/9 · Δclear 0 s · ΔtrainS 0 u · Δpath 0 u · score 4620 (±0 %) · hull 3.937 · 3 surges · 1 rescate |
| Frame time | p50 2.9 ms · p95 **5.3 ms** · p99 9.7 ms · max 15.7 ms (sync, 1280×720 DPR1) |
| Draws / tris | **379** / **40.552** (rampa LV-01 ≤1100 / ≤300k) |
| Load | 922 ms a primer frame |
| Errores | 0 consola / 0 pageerror / 0 WebGL |
| Capturas | 5 poses fijas 1280×720 · uniqueColors 211–321 |
| Cámara / void | 216 frames · 0 fuera del plinto · 0 frames con magenta |
| Cutaway | front → solo `front` oculto; left → solo `left` oculto |
| D-0 | 0.001 px máximo (límite 1 px) |
| GL crudo | 1 línea (`gl.readPixels` del wrapper QA); 0 en `index.html` |
| `test:look` v1 | PASS (9/9 gates LV-00) |

## Deuda explícita para LV-02+

1. Tree-shaking/bundle de three (sub-gate JS 350 KB) o renegociar el número.
2. `EffectComposer`/post, DOF, bloom, ACES (LV-03).
3. `GLTFLoader` + cuarto en metros + `room.js` (LV-02).
4. `materials.js` con texturas/variantes (`matKind`) y `noSun` con lightmap.
5. Outline/rim por objeto (decisión del owner en LV-05).
6. Re-init de contexto WebGL en caliente (LV-07).
7. Hitch real fuera de headless (decisión del owner; ver contradicción 3).
