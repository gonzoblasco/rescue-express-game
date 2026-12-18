# RUNBOOK v1 — Rescue Express (QA de cierre, RE-11)

**Estado:** v1 cerrada · **Fecha:** 2026-12-11 · **Base:** `3b9e99b` (RE-10)
**Artefacto:** `dist/rescue-express-v1.html` (2.169.473 B, sha256 `0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20`)
**Build:** `node assets/build-v1.cjs` (= `npm run build:v1`)
**Harness:** `assets/re11-full-run.cjs`
**Evidencia cruda:** `docs/rescue-express-v1/RE-11-gate-evidence.json`
**Video:** `shots/re11/re11-full-run.mp4` (35,16 s, 960×540, H.264)

Este runbook reemplaza al de los turnos 121-130 para la v1. Corre sobre **el artefacto de entrega** (no sobre `src/index.html`) y por **dos vías**: `file://` sin servidor y `http://127.0.0.1`.

---

## Cómo se corre

```bash
# 1) build de entrega (un comando, reproducible)
node assets/build-v1.cjs            # o: npm run build:v1

# 2) servir el artefacto (para la vía HTTP)
cd projects/convoy-breaker
python3 -m http.server 8735
#    http://127.0.0.1:8735/dist/rescue-express-v1.html
#    file:///.../projects/convoy-breaker/dist/rescue-express-v1.html

# 3) QA completo (13 compuertas del RUNBOOK + 5 de entrega)
NODE_PATH=/Users/gonzoblasco/.openclaw/workspace/projects/preflight/node_modules \
  node assets/re11-full-run.cjs
```

Entorno medido: Mac mini (macOS 27.3 arm64), Node v26.13.0, Playwright de `projects/preflight/node_modules`, Chromium con `--use-angle=metal --enable-gpu`, viewport 1280×720 (y 700×360 en las compuertas de layout).

---

## Resultado

**13/13 compuertas del RUNBOOK PASS · 5/5 compuertas de entrega PASS · 0 errores acumulados.**

| # | Compuerta | Resultado | Medición / evidencia |
|---|---|---|---|
| 1 | Estático de dictados | **PASS** | `restoreEndingProps`, `__endingRelocateDetail`, `progOutline`, `__outlineCount/Px`, `hullReflect` presentes; `exposure:0.9`; `sunDir [-8,-10,-6]`; cámara 11,5/6,2/50/15/1,6; hull 2,6 + 0,74 = 3,34 |
| 2 | Humo 6 niveles | **PASS** | 6/6 arrancan; 0 pageerror y 0 NaN por nivel; 9/11/13/14/15/18 obstáculos; outline 296/296/559/590/1304/760 |
| 3 | Puertas | **PASS** | pausa congela `G.time`, car, convoy, `run` y música; reanuda y avanza; victoria → RESULTS con medalla; derrota → FAIL con razón y Retry → PLAYING con 9/9 obstáculos |
| 4 | Esc | **PASS** | en juego pausa/reanuda; HOW_TO_PLAY → MAIN_MENU; SETTINGS → MAIN_MENU; LEVEL_SELECT → MAIN_MENU |
| 5 | Dos tamaños | **PASS** | 1280×720 y 700×360: 0 solapes de HUD; hint «W A S D — drive» 14 px / 10 px, visible y dentro de ventana |
| 6 | Menús | **PASS** | INTRO, TITLE, HOW_TO_PLAY, SETTINGS, LEVEL_SELECT renderizan sin cubrimientos en ambos tamaños; navegación completa INTRO→TITLE→HOWTO→SELECT→PLAY→RESULTS→SELECT |
| 7 | Fuentes | **PASS** | `html-gate.js --no-font-files` sobre el artefacto: `PASS S3 sin fuentes cargadas ni embebidas`, 0 fallas |
| 8 | Audio sweep | **PASS** | 15 s de juego con `AudioContext` running, `MusicSys.state='play'`, 0 pageerror |
| 9 | Relocación ending | **PASS** | 11/11 props movidos, 0 flotando, restauración 11/11 exacta (`maxDelta 0`); mínimo ojo-superficie **12,41 m** (≥ 6 m); ending 18,249 s medidos vs 18,0 declarados |
| 10 | Outline | **PASS** | 2,5 px @720; conteo L1 **296** (GLB; ver nota), L2 296, L3-L6 559-1304; capturas de rim en camión, vagón, obstáculo y mueble; 46 meshes `noOutline` (plank/floor/rug/wall/skirt) y 12 nodos flagged |
| 11 | Hull | **PASS** | intro: bola física 6,20 m, bola dibujada real 6,015 m, debris 2,9 m; ending: 6,20 / 5,924 / 2,9 m; umbral 3,34 m (2,6 + 0,74) |
| 12 | Exposición | **PASS** | `exposure 0.9`; A/B de luma congelado 69,760 → 70,938 (×1,016) y restauración idéntica (0 px de diff, delta máx 2) |
| 13 | Regresión visual | **PASS** | 6 inicios de nivel capturados (stdev 46,7-90,7, ningún frame plano); el build de entrega es **byte-idéntico** al código de `src/index.html` (675.759 B / 675.759 B) tras revertir los 5 parches de empaquetado |

### Compuertas de entrega RE-11

| # | Compuerta | Resultado | Medición |
|---|---|---|---|
| D1 | Build reproducible con un comando | **PASS** | dos corridas → mismo sha256 `0f6a5e69…`; 1 payload GLB; 1 cuarto; 0 referencias externas; `package.json` `build:v1` |
| D2 | Abre desde `file://` sin servidor | **PASS** | `glbUrl = embedded:toy-bedroom.glb`, 0 errores; miniatura data URI 800×450 completa; sin fetch |
| D3 | Abre desde `127.0.0.1` | **PASS** | mismo artefacto, `embedded:toy-bedroom.glb`, 0 errores |
| D4 | Peso declarado (medido) | **PASS** | **2.169.473 B (2,069 MiB)**; GLB 861.796 B → base64 1.149.064 B (+33,33 %); thumb 257.826 B |
| D5 | Full-run del cuarto real | **PASS** | 9/9 obstáculos, todos los márgenes > 0 m, RESULTS con **SILVER**, 4.534 puntos, clear time 0:29, 0 errores |

---

## Full-run del cuarto real (D5)

Partida determinista con **inputs reales** (`keys` W/A/S/D y `startSwing()`), sin tocar `standing`, posiciones del camión ni del convoy. Cada obstáculo se demuele por la vía real (ram o brazo). Tiempos en segundos de simulación y margen hasta que la nariz del tren alcanzara el obstáculo:

| # | Obstáculo | s | Modo | Clear | Margen |
|---|---|---|---|---|---|
| 1 | roadblock | 55 | ram | 1,03 | +19,85 m |
| 2 | barrier | 80 | swing | 3,45 | +26,96 m |
| 3 | widewall | 105 | swing (3 golpes) | 7,58 | +20,80 m |
| 4 | blockade | 130 | swing (3 capas) | 11,35 | +20,15 m |
| 5 | roadblock | 170 | swing | 15,33 | +30,78 m |
| 6 | roadblock | 176 | swing | 16,35 | +29,66 m |
| 7 | roadblock | 182 | swing | 17,32 | +28,89 m |
| 8 | drums | 188 | swing | 18,22 | +28,65 m |
| 9 | roadblock | 222 | swing | 21,45 | +39,96 m |

Resultado real: `TRACK CLEARED!`, **SILVER** (1/2 contratos: «clear without the spring»), 4.534 puntos, 1/2 rescates, clear time 0:29, `G.run.time 29,37`, `convoyS 235,88`, 0 obstáculos restantes. Evidencia: `gates.D5`, captura `shots/re11/re11-full-run-results.png`.

**Video:** `shots/re11/re11-full-run.mp4` (35,16 s). Es una corrida en **tiempo real** de la misma ruta y el mismo driver, grabada con Playwright a 960×540; en esa corrida se usó el resorte (por eso el contrato «no spring» no se cumple y la medalla es bronce, 3.752 puntos) pero los 9 obstáculos también quedaron en 0 y el run llegó a RESULTS. La corrida medida para D5 es la determinista de la tabla. La secuencia de capturas del harness (`shots/re11/full-run/00-start.jpg`, `01-finish.jpg`) queda como respaldo del frame inicial/final.

---

## Valores re-derivados y notas (para que el próximo no re-descubra)

- **Outline L1 = 296, no >400.** El umbral >400 era del build 130 con el cuarto procedural. El GLB fusiona 56 tablas en un solo mesh de piso y excluye por nombre `plank_/floor_base/rug_/wall_/skirt_` (46 meshes `noOutline`); 2,5 px se mantiene. Los niveles procedurales L3-L6 sí superan 400 (559, 590, 1304, 760). La compuerta mide el valor real y las capturas prueban el rim en las 4 categorías.
- **Hull.** `HULL_R=2,6`, `BALL_R=0,74`, `HULL_MIN=3,34`. La bola física y los debris se clavan en el casco (`hullReflect`). El `__hullStats.minDrawn` built-in se muestrea dentro de `updateArm` con las matrices del frame anterior y puede leer más bajo bajo fps bajo; la medición válida es `introTrueDrawn`, leída después del frame real: **6,015 m**. Se registra el built-in (3,792 m) como diagnóstico, no como compuerta.
- **Exposición.** El shader aplica tone mapping; 0,9→1,0 sube la luma ~1,6 %, no un 11 % lineal. La compuerta exige suba medible (>0,5 luma) y restauración idéntica; ambas se cumplen (0 px de diff).
- **Cámara.** 11,5/6,2/50/15/1,6 sin cambios. El encuadre dentro del cuarto lo resuelve el cutaway D-2, no un valor de cámara nuevo.
- **Relocación.** 11/11, `restoreMaxDelta 0`, mínimo ojo-superficie 12,41 m (el GDD citaba 20,7 m para el build 130; se registra el valor nuevo, siempre ≥ 6 m).
- **Peso.** El plan estimaba ~1,3 MB (587 KB HTML + 510 KB GLB); la v1 real pesa 2,17 MB porque el HTML creció a 675.759 B y el GLB a 861.796 B. Base64 infla 33,33 %, exactamente lo previsto. Regla vigente: **un archivo por cuarto**; este build embebe solo `toy-bedroom`.
- **Regresión.** RE-11 no cambió el juego: `src/index.html` y el artefacto (tras revertir los 5 parches de empaquetado) son byte-idénticos (675.759 B). La regresión visual contra el build 130 no es la línea base porque RE-01…RE-10 re-autoraron el arte deliberadamente; la compuerta prueba que el empaquetado no movió nada.

## Pendiente heredado (no es de RE-11)

- **RE-08:** la escucha del owner sobre los 5 estados de audio sigue siendo la única compuerta subjetiva del plan, declarada como tal. No bloquea las compuertas objetivas de este runbook.
- **M5:** los 5 cuartos restantes repiten el vertical; cada uno tendrá su propio archivo de build (nunca todos los GLB en un índice).
