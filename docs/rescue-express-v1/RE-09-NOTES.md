# RE-09 · Menús como páginas + logo Rescue Express — notas de ejecución (2026-12-11)

Base: commit `8cd2528` (RE-08). Gate medido: **4/4 PASS objetivos**.
Evidencia cruda: `docs/rescue-express-v1/RE-09-gate-evidence.json`.
Harness: `assets/re09-gate-test.cjs` (Playwright 1280×720 y 700×360, `--use-angle=metal`).
Capturas finales: `shots/re09-gate-*.png` (12 archivos, dos viewports).

## Qué se cambió

### 1. Menús como páginas del cuento

Las cuatro pantallas de menú ahora comparten una página de libro: papel crema, lomo teal, regla interior punteada, número de página y el diorama 3D vivo detrás. No hay placas grises planas.

| Pantalla | Antes | Ahora |
|---|---|---|
| INTRO | logo HTML "Convoy Breaker" + `Press any key` | portada con logo canvas Rescue Express |
| TITLE (`MAIN_MENU`) | logo HTML + 3 botones sobre el diorama | página de título: logo canvas + tagline + Start / How to play / Settings |
| HOW TO PLAY | placa con arte CSS pre-GDD ("clear every toy obstacle", "Ram boost") | guía de campo GDD v2: spring, room contract, rescues, pressure + controles |
| STAGE SELECT | grilla 3×2 de 6 cards con miniaturas CSS inventadas (5 niveles sin cuarto) | una card del cuarto construido con foto real del GLB + 5 chips honestos "COMING SOON" |
| SETTINGS | placa mínima | misma página, mismos ajustes (no se inventaron settings nuevos) |
| RESULTS / FAIL | Retry + Menu | **Stage select** agregado; el botón Next solo aparece si el próximo cuarto está construido |
| PAUSA | menú funcional | sin cambios; sigue siendo la salida de PLAYING (Esc) |

La navegación completa queda: **INTRO → TITLE → HOW TO PLAY → SELECT → PLAY → RESULTS → SELECT**, con Back/Title en todas las páginas y sin callejones. Además: HOW TO PLAY tiene un avance directo **Choose a stage**, y RESULTS/FAIL vuelven a **Stage select** o a **Title page**. El botón Next de RESULTS se oculta cuando el cuarto siguiente no existe (v1: L2–L6 todavía no son cuartos Blender).

### 2. Logo Rescue Express dibujado por canvas (técnica turn-183, arte nuevo)

- `buildRescueLogo()` dibuja un canvas de **760×500** por código: placa teal con borde oscuro, tachuelas, letras **RESCUE / EXPRESS** con tilt por letra y outline de tinta, vía de madera, tren de juguete (boiler azul, cabina roja, vagón verde con el paquete) y **resorte** amarillo en el parachoques.
- Se reutiliza la **técnica** del logo de turn-183 (`docs/reference/turn183-inventory.md`): canvas generado en código, plaque + lettering + `publishLogoGeom()` con fila pintada, rect, `insideWindow` y gap al primer botón.
- Se descartó todo el arte Convoy Breaker: **no hay grúa, ni cadena, ni bola de demolición, ni texto "CONVOY BREAKER"** en el logo. El único "Convoy Breaker" que queda está en logs/comentarios internos y en el nombre histórico del repo.
- El logo se usa en INTRO y TITLE; `#introTitle` y `#endingTitle` dicen RESCUE EXPRESS; el `<title>` del documento también.
- Geometría medida a 1280×720: `firstPaintedRow 27` (≥ 8), canvas 530×348.7, `insideWindow true`, `gapToFirstButton 29 px`, `words ["RESCUE","EXPRESS"]`, `militaryWords false`.

### 3. HOW TO PLAY adaptado al GDD v2

La guía vieja era pre-GDD: hablaba de "ram boost" y de limpiar obstáculos, sin contratos, rescates, resorte ni presión. La nueva tiene cuatro tarjetas, cada una con un icono SVG dibujado en código:

1. **The spring** — Space, drena, se recarga con pickups, resorte vacío = click.
2. **The room contract** — dos objetivos opcionales por cuarto, visibles desde el segundo cero; 1 = plata, 2 = oro; RESULTS los marca met/missed.
3. **The rescues** — juguetes varados fuera de la línea; se despiertan al pasarles por encima; cuestan segundos y pagan score.
4. **The pressure** — el tren no negocia; caución ~14 s, peligro ~6 s, surges; si alcanza un obstáculo en pie, la run termina.

Abajo, la tira de controles: WASD/flechas, Space, E, mouse/click, C, Esc. Sin textos pre-GDD ("wrecking arm", "ram boost") en la pantalla.

### 4. Stage select con miniaturas fotografiadas de la escena real

- **Una card por cuarto construido.** v1 tiene un solo cuarto GLB (`toy-bedroom`); los otros cinco no se muestran como arte falso: son chips "COMING SOON".
- La card es un `<button>` con `<img src="../assets/rooms/thumbs/toy-bedroom.png">`; la imagen es una **captura 800×450 del render real** del cuarto GLB, no arte dibujado.
- El script de captura es `assets/re09-capture-room-thumbs.cjs`. Hace:
  1. carga el juego real y espera `__roomImport.ready`;
  2. llama `window.__re09PhotoPose(pose, {hideTruck:true})` — oculta todas las pantallas/HUD, pone la cámara en la pose acordada y renderiza;
  3. screenshotea `#gl` a `assets/rooms/thumbs/<room>.png`;
  4. escribe `thumbs.json` con `source:"real-scene"`, pose, viewport, `glbSha256`, `pngSha256` y `uniqueColors`.
- Pose acordada: `pos [-16,40,-20]`, `look [0,2,18]`, `fov 52`. Muestra cama, mesa de luz, baúl, alfombra y vía. `uniqueColors 375` (> 32: no es una imagen plana), `outlineCount 270` en esa pose.
- **Riesgo cerrado:** si el GLB del cuarto cambia, el hash de `thumbs.json` deja de coincidir y el gate 3 falla; se corre el script y se re-fotografía. No hay capturas a mano.

## Cifras del gate (medidas)

### Gate 1 · Navegación completa sin callejones — **PASS**

Recorrido automatizado (1280×720 y 700×360):

```
INTRO --skip--> MAIN_MENU
MAIN_MENU --How to play--> HOW_TO_PLAY
HOW_TO_PLAY --Choose a stage--> LEVEL_SELECT
LEVEL_SELECT --card--> PLAYING
PLAYING --Esc--> PAUSED --Resume--> PLAYING
PLAYING --win--> RESULTS
RESULTS --Stage select--> LEVEL_SELECT
LEVEL_SELECT --Back--> MAIN_MENU
MAIN_MENU --Settings--> SETTINGS --Back--> MAIN_MENU
MAIN_MENU --Start--> LEVEL_SELECT --card--> PLAYING
PLAYING --fail--> FAIL --Stage select--> LEVEL_SELECT --Back--> MAIN_MENU
```

- 19 transiciones medidas (9 a 1280×720 y 10 a 700×360): **todas `ok:true`**.
- PLAYING no tiene botones (es gameplay), pero **Esc abre PAUSED con 5 botones** y Resume vuelve a PLAYING; medido en ambos viewports.
- INTRO, TITLE, HOWTO, SELECT, SETTINGS, RESULTS y FAIL tienen al menos un control visible; ninguno es un callejón.

### Gate 2 · Heading/Back visibles y sin cubrimiento a 1280×720 y 700×360 — **PASS**

Para cada página se midió el rect del `h2` y del botón de navegación (Back/Stage select/Start), su intersección con el viewport, y `elementFromPoint` en el centro (sin elementos encima). Todas las páginas:

| Página | 1280×720 | 700×360 |
|---|---|---|
| INTRO (portada + press) | PASS | PASS |
| TITLE (logo + Start) | PASS | PASS |
| HOW TO PLAY | PASS | PASS |
| STAGE SELECT | PASS | PASS |
| SETTINGS | PASS | PASS |
| RESULTS | PASS | PASS |
| FAIL | PASS | PASS |

El caso testigo del plan (T6) era real: la HOW TO PLAY vieja medía **485 px de alto en un viewport de 360**, arrancaba en `y=-91` y el Back quedaba en `y=406` (fuera de pantalla). La nueva página mide 230 px, `y=65`, Back `bottom=284.8` en 700×360. STAGE SELECT viejo recortaba la segunda fila y el Back se superponía a las cards; la nueva card única + Back mide `page 679×335.6`, Back `bottom=337.6`, sin solape.

### Gate 3 · Miniaturas desde la escena real, 1 por cuarto — **PASS**

| Check | Resultado |
|---|---|
| `source` del JSON | `real-scene` |
| rooms en `thumbs.json` | 1 (`toy-bedroom`) |
| cards en STAGE SELECT | 1 |
| chips coming soon | 5 |
| GLB sha256 coincide | `7b004b73…1f33e8` ✓ |
| PNG sha256 coincide | `db075c13…de07ac0` ✓ |
| PNG | 800×450, 257.826 B, `uniqueColors 375` |
| render vivo en la misma pose | `uniqueColors 307`, `glb:true`, `room:"bedroom"` ✓ |
| `<img>` naturalWidth | 800 ✓ |

`window.__re09Stage` en la página confirma `cards:1`, `thumbs[0].naturalWidth:800`, `noThumb:false`, `soonChips:5`.

### Gate 4 · 0 errores de consola en el recorrido completo — **PASS**

`errors: []` en 1280×720 y 700×360, durante las 19 transiciones y las corridas forzadas (win/fail). No hubo 404 de la miniatura ni errores de `pageerror`.

Durante el desarrollo sí apareció un **404** cuando la card apuntaba a `assets/...` desde `/src/index.html`; se corrigió a `../assets/...` y el gate final quedó en 0. Queda anotado porque fue un fallo real, no una excepción del harness.

## Invariantes (no tocados)

Medidos al inicio de una partida real después de los cambios de UI, 1280×720:

```
__outlineCount 296 · __outlinePx 2.5 · exposure 0.9
cámara 11.5 / 6.2 / 50° / 15 / 1.6 · audio music 0.6 / sfx 0.8
trainY 0.6 = railTop 0.6 · screen PLAYING · 0 errores
```

El HUD de RE-07, la física, la ruta y el audio no se tocaron. El único cambio de gameplay es de **exposición de niveles**: al no estar construidos L2–L6, el botón Next de RESULTS se oculta y STAGE SELECT no los muestra. L1 sigue jugable igual.

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **El plan pide "stage select 3D con miniaturas del cuarto real"; el código mostraba 6 cards con arte CSS inventado.** Además mostraba L2–L6, que todavía no son cuartos Blender. Se resolvió con **una card real + cinco chips coming soon** y Next oculto para cuartos no construidos. La card usa una captura estática del GLB (no un FBO por card), que es lo que el propio plan recomienda para v1 por costo.
2. **El logo visible era "CONVOY BREAKER" con grúa y bola.** El GDD v2 fija el nombre comercial **RESCUE EXPRESS** y prohíbe vocabulario militar en el logo. Se rehízo el arte completo en canvas (tren + resorte + paquete), conservando solo la técnica de turn-183. El nombre viejo queda únicamente en logs/comentarios internos.
3. **HOW TO PLAY era pre-GDD.** No mencionaba contratos, rescates, resorte ni presión; hablaba de "ram boost". Se reemplazó por cuatro tarjetas GDD v2 y una tira de controles. La vieja placa/arte CSS se eliminó del HTML (el CSS histórico queda sin uso, no se borró para no tocar la piel del juego).
4. **RESULTS no tenía salida a SELECT.** Solo ofrecía Next/Retry/Menu. Se agregó **Stage select** a RESULTS y FAIL; el flujo RESULTS → SELECT → PLAY queda cerrado. El Next se oculta cuando el próximo cuarto no está construido.
5. **"Menús como páginas" no existía como sistema.** Había placas oscuras y una grilla plana. Se agregó un componente `.storyPage` común (papel, lomo, regla, página) y se aplicó a INTRO/TITLE/HOWTO/SETTINGS/SELECT. RESULTS/FAIL conservan su placa oscura de RE-07 porque el fondo es el cuarto arrasado; agregarles papel habría roto la jerarquía visual del resultado.
6. **La miniatura "del cuarto real" no puede ser arte suelto.** Se fijó un contrato de procedencia: `thumbs.json` con hash del GLB y de la PNG, pose y script. El gate 3 falla si el GLB cambia y no se re-fotografía. Es la única forma de que "1 por cuarto" siga siendo verdad después de M5.

## Archivos

- `src/index.html` — páginas, logo canvas, HOW TO PLAY, stage select de una card, navegación RESULTS/FAIL, hooks `__re09PhotoPose`, `__re09Stage`, `__re09Logo`.
- `assets/re09-capture-room-thumbs.cjs` — script de captura por cuarto.
- `assets/rooms/thumbs/toy-bedroom.png` + `thumbs.json` — miniatura y procedencia.
- `assets/re09-gate-test.cjs` — harness de los 4 gates.
- `docs/rescue-express-v1/RE-09-gate-evidence.json` — evidencia cruda.
- `shots/re09-gate-*.png` — 12 capturas finales (1280×720 y 700×360).

## Cómo re-fotografiar un cuarto

```bash
# servidor local en 8735, como los demás harnesses
NODE_PATH=/Users/gonzoblasco/.openclaw/workspace/node_modules \
  node assets/re09-capture-room-thumbs.cjs http://127.0.0.1:8735/src/index.html

# gate completo
NODE_PATH=/Users/gonzoblasco/.openclaw/workspace/node_modules \
  node assets/re09-gate-test.cjs http://127.0.0.1:8735/src/index.html
```

Si se agrega un cuarto construido, se agrega su entrada a `BUILT_ROOMS` y a `ROOMS` del script de captura (misma pose declarada); el gate 3 exige que `thumbs.json` tenga una entrada por card.
