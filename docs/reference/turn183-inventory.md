# Inventario turn-183 (Revelo) vs Rescue Express RE-02

> Fecha: 2026-12-10 · Autor: CORE (subagente de análisis) · **No se editó código.**
> A = `_workbench/convoy-183/game-turn-183.html` (13.122 líneas; última versión que el owner hizo en la plataforma Revelo, posterior a la base 130).
> B = `projects/convoy-breaker/src/index.html` (10.883 líneas; build RE-02 sobre la base 130, con RE-01/RE-02 ya integrados).
> Criterio de veredicto: `docs/gdd-v2.md` (bucle de contratos, paquete solo silueta, final agridulce, dificultad bronce creciente, cuartos Blender completos, marca Rescue Express) + `docs/rescue-express-v1/BUILD-PLAN.md` (RE-01..RE-17; HUD/menús = RE-07/RE-09; final = RE-10).
> Método: lectura estática, extracción de funciones por rango, parseo del GLB `assets/rooms/toy-bedroom.glb` (bounds de cada nodo en el espacio del motor: ×2,0 y z+17, como RE-01), y comparación de DOM/IDs. No se ejecutó el juego en esta sesión.

---

## 0. Resumen ejecutivo

**La conclusión corta:** A no es "una versión mejor de las mismas pantallas". Es la base 130 + ~53 turnos de pulido de presentación (level select, how-to, logo, skin de HUD), más un sistema de endurecimiento de colisiones y de puesta en escena del final. B ya tiene las pantallas de medallas, settings, pausa, FAIL y RESULTS **idénticas** a A; lo que falta es presentación (shelf + dioramas 3D), skin de HUD y, sobre todo, **colisión de props del cuarto GLB**, que es el bug que reportó el owner.

| # | Feature de A | B (RE-02) | Veredicto | Slice |
|---|---|---|---|---|
| 1 | Level select "wooden shelf" 3×2 con dioramas WebGL por card (240×180 por FBO, truck real, spin) | Grilla 3×2 de minis CSS estáticas + medalla/best + click-to-start | **ADAPTAR** (no adoptar literal) | RE-09 |
| 2 | HOW TO PLAY con 3 demos 3D en vivo (ram/swing/charge) | HOW TO PLAY estático con arte CSS, más contenido textual | **ADAPTAR** (opcional) | RE-09 |
| 3 | Logo de título/menú dibujado en canvas (cloud plaque + crane + ball) | Logo HTML/CSS "Convoy Breaker" | **ADAPTAR técnica, DESCARTAR arte** | RE-09 |
| 4 | Skin de HUD "toy plate" + medidores segmentados + zone plate | HUD plano, misma información | **ADAPTAR** | RE-07 |
| 5 | Medallas / Settings / Pause / FAIL / RESULTS | **Paridad verificada** (mismos IDs, cuerpos de función idénticos, mismos umbrales) | **NO PORTAR** | — |
| 6 | Intro/ending con captions + título | **Ya existe en B** (mismas captions y escenas); B está mejor adaptado al GLB | **NO PORTAR la intro**; del ending, solo el fix de brazo/props | RE-10 |
| 7 | Colisión de props: `solidColliders` + `depenetrateHull` + `safePlace` + `__collisionAudit` | No hay colisión de muebles GLB; solo círculos de obstáculos y clamp de muros | **ADOPTAR/ADAPTAR** | RE-04 (y RE-03) |
| 8 | Ball clearance contra props/hull/piso (`enforceDrawnBallClearance`) | Solo floor/hull en ending; sin props | **ADAPTAR** (después del manifiesto) | RE-04/RE-05 |
| 9 | Stuck auto-recovery (rompe el obstáculo tras 0,5 s lento) | No existe | **DESCARTAR v1** (conflicto de diseño) | — |
| 10 | Contact shadows bajo tren/convoy | No existe | **ADOPTAR** (7 líneas) | RE-06/RE-07 |
| 11 | Guards de cámara de título/menú (`titleFrameGuard`, `chooseMenuOrbitPose`, métricas) | B ya tiene `solveTitleOrbit` + `chooseOrbitDir`; la contención de RE-02 se midió en gameplay | **DESCARTAR/DEFER** (riesgo de regresión) | — |
| 12 | QA de cuartos procedurales (`relieveLevelScene`, `coplanarSweep`, `buriedPartsAudit`) | No aplica al cuarto GLB | **DESCARTAR** (muere con los cuartos procedurales) | — |

**Hallazgo crítico (bug del owner):** en B **ningún mesh importado del GLB tiene collider**. Además, dos props del GLB están *sobre la línea central* de la ruta de L1 y uno más sobre el borde de la vía: `block_3` (d=0,08 u), `Torus.001` (d=0,02 u) y `block_0` (d=1,40 u; la vía mide 3,6 u de ancho, mitad 1,8). Agregar colliders sin más **bloquearía el nivel**: el fix es manifiesto de colisión **+** corredor de vía libre de props. Ver §3.

---

## 1. Contexto de los artefactos

- A y B comparten la misma base (build 130, motor WebGL2 propio). A conserva la línea Revelo y suma pulido de UI/cinemáticas; B aplicó RE-01 (importador GLB) y RE-02 (cuarto GLB, cutaway, bounds) — trabajo que A no tiene.
- A: `<style>` 7–1079 (1.073 líneas), body 1081–1300 (220), `<script>` 1301–13115 (11.815).
- B: `<style>` 7–767 (761), body 769–982 (214), `<script>` 983–10876 (9.894).
- Delta: **+2.239 líneas** (≈ +312 CSS, ≈ +1.900 JS/UI). B tiene a cambio ≈ 450 líneas de importador/integración GLB que A no tiene.
- Nombres Revelo en el código: 0 ocurrencias en ambos. Los nombres sintéticos de niveles (`dust-crossing`, `canyon-run`, `salt-flats`, `twisting-pass`) siguen en B y en A; el plan los mata en M5. No hay assets embebidos nuevos en las features de A: todo lo de UI se dibuja por código (canvas/FBO).

---

## 2. Inventario por feature

### 2.1 Level select "wooden shelf" con dioramas WebGL

**Qué hace A**
- Pantalla `LEVEL_SELECT` rehecha como repisa de madera: `stageTitle` "CHOOSE A STAGE", `#lsPlate.woodShelf` con dos `shelfRow` de 3 cards, `stageFoot` con BACK + **START STAGE**.
- Cada card es un `button.lsCard.tile` con: canvas `miniCanvas` de **240×180** (4:3; el comentario CSS dice 240×150, pero `miniH()=miniW*3/4` y el frame de la card es 4:3 — la premisa 240×150 está desactualizada), número, name plate, medalla (`lsMedal`), BEST, candado en la name plate si está locked, estrella de selección.
- Los dioramas son escenas 3D reales renderizadas por el motor: `buildStageMini(look)` arma una viñeta por cuarto con `miniBox`/`miniMesh` (cama/escritorio/estantes/etc. según `look`), `miniTrack()` (una curva corta fija) y `miniTruck()` (el `buildVehicle()` real, escala 0,72).
- `renderStageMini()` renderiza a un FBO compartido (`progLit`, sombra `shTex`, cámara fija 4:3), hace `gl.readPixels` y copia a un canvas 2D con flip vertical; `updateStageMinis()` corre a 30 fps solo en `LEVEL_SELECT`, con un balanceo ±35° (`miniAngle`). `attachMiniCanvases()` usa `IntersectionObserver`; `sizeStageMinis()` ajusta a CSS width × DPR (mín. 240).
- `buildLevelCards()` reemplaza el innerHTML de la grilla y crea **dos filas fijas** (`rows[i<3?0:1]`). `selectStageTile()` selecciona; `lsEnterStart()` inicia; locked sacude la card y deniega.
- QA: `publishStageSelect()` publica `window.__stageSelect` / `__stageLook` (minis, rendered, truckInEach, columns, rows, overlaps, pictureAreaPct, aspect, etc.), incluido `getImageData` por card.

**Qué tiene B**
- Grilla 3×2 de cards con minis **CSS estáticas** (`.lsScene` + `.mi-bed`, `.mi-chest`, etc.), medalla/BEST/lock, click-to-start. No hay shelf, ni canvas, ni START STAGE, ni selección.
- Refs B: CSS 160–345; HTML 903–912; `LS_SCENE`/`lsSceneHTML` 6385–6395; `buildLevelCards` 6397–6434; `activateLevelCard` 6435–6441.

**Tamaño en A**
- JS ≈ 350 líneas: `STAGE_MINIS` 7826; helpers 7838–7862; `buildStageMini` 7865–7915; `ensureMiniFBO` 7916–7933; `countMiniColours` 7934–7939; `publishStageSelect` 7940–8023; `renderStageMini` 8024–8063; `updateStageMinis` 8064–8082; `sizeStageMinis` 8327–8334; `attachMiniCanvases` 8336–8349; `buildLevelCards` 8350–8394; `selectStageTile` 8398–8406; `lsEnterStart` 8408–8418.
- CSS ≈ 140 líneas: 459–597 (`.lsScene` canvas, `#lsPlate.woodShelf`, `.shelfRow`, `.stageTitle`, `.stageFoot`, `.lsCard.tile`, `--cs` responsive).
- HTML: 1217–1226.

**Veredicto: ADAPTAR → RE-09.**
- **No adoptar literal:** los dioramas de A **no son el cuarto real**. `buildStageMini(look)` es una viñeta hecha a mano por `look`, con la misma vía corta y el mismo truck para los seis cuartos; no usa la geometría del nivel ni su ruta. El gate de RE-09 pide "miniaturas generadas desde la escena real (no arte suelto), 1 por cuarto, con el cuarto del GLB". A no lo cumple; B debe renderizar el `bedroomGroup` real (o una captura estática de él).
- **No adoptar la grilla 3×2 tal cual:** A hardcodea 6 cards en 2 filas. En v1 hay **un** cuarto GLB y cinco niveles aún procedurales (L2–L6); mostrar 6 cards con arte viejo contradice "cuartos Blender completos". Para v1: 1 card (o 1 card + slots locked sin diorama); el shelf 3×2 recién en M5 con 6 cuartos.
- **No adoptar el costo de render tal cual:** 6 cards × `readPixels` + `getImageData` cada 33 ms es caro; con el GLB (118 meshes, ~64 draw calls) renderizar 6 veces el cuarto real es peor. Mejor: **una captura estática por card** al abrir la pantalla/resize (o una sola captura compartida para el cuarto), y el balanceo en CSS; re-render solo si cambia el cuarto.
- **Sí adoptar:** el layout de repisa + tiles + name plate + START STAGE + keyboard/selection model + CSS responsive (`--cs`, compact) + `IntersectionObserver`/DPR sizing. Es la base correcta para M5.
- **Riesgo de portar:** `buildStageMini` depende de los `look` procedurales y de `PALETTE.bedroomWall` (en A es verde salvia; en B el cuarto GLB tiene sus materiales). Si se copia sin reemplazar el builder, la card del bedroom muestra el cuarto procedural viejo, no el GLB.

### 2.2 HOW TO PLAY con demos 3D en vivo

**Qué hace A**
- Pantalla con estante de madera, tren en óvalo, 3 ventanas `demoCanvas` (200×120) con demos animados en vivo: `ram` (truck + cajas), `swing` (truck + caja + cursor), `charge` (pickup + explosión). `buildHowDemos()` arma 5 demos (`drive`, `ram`, `swing`, `boost`, `charge`; `drive`/`boost` no tienen canvas en el HTML: código muerto), `poseDemo()` anima en loop de 4 s, `renderDemo()` renderiza a FBO compartido y copia al canvas; `updateHowDemos()` corre a 30 fps solo en `HOW_TO_PLAY`.
- `publishHowTo()` publica `window.__howTo` (frames, windows, truck visible).
- Refs: CSS 90–165; HTML 1169–1202; JS 8113–8322.

**Qué tiene B**
- How-to estático con arte CSS (tren, truck, obstáculo), textos de DRIVING/BOOST+CHARGE/CAMERA+PAUSE, WRECKING ARM y PICKUPS. Tiene **más contenido** que A (cámara, pausa, pickups); A no lo tiene.

**Tamaño en A**
- ≈ 215 líneas JS + ≈ 75 CSS + ≈ 35 HTML.

**Veredicto: ADAPTAR (opcional) → RE-09.**
- El valor real es la técnica de demo en vivo; el contenido de A es de la era pre-GDD v2 (no explica contratos, rescates, bronce, ni la marca Rescue Express). Si se porta, el demo debe re-hacerse para el vocabulario nuevo; si el tiempo de RE-09 aprieta, el how-to estático de B es suficiente y el vivo se posterga.
- Riesgo: FBO/readPixels + escena mini propia; no depende del GLB, pero el demo no muestra el cuarto real. No hay assets externos.

### 2.3 Logo de título/menú dibujado en canvas

**Qué hace A**
- `buildBlockLogo()` crea un canvas 700×(430+70) y `drawSignLogoArt()` dibuja un logo "toy sign": nube/placa teal, palabras CONVOY/BREAKER con outline, vía de madera, grúa con jib, cadena y bola de acero. `publishLogoGeom()` mide geometría (primera fila pintada, rect, gap al primer botón) para el gate.
- Refs: JS 6135–6295; HTML 1142–1151 (title) y 1160–1166 (menu).

**Qué tiene B**
- Logo HTML/CSS con palabras y motif de bola; sin canvas, sin medición.

**Tamaño en A**
- ≈ 160 líneas JS (110 son el dibujo) + CSS/HTML menor.

**Veredicto: ADAPTAR técnica, DESCARTAR arte → RE-09.**
- El arte de A dice **CONVOY BREAKER** con grúa/bola de demolición; el GDD pide logo **Rescue Express** en vocabulario rescue/resorte/tren, nunca militar. Copiar el arte es copiar la marca equivocada. La técnica (canvas + `publishLogoGeom`) sirve; el dibujo se re-hace.
- Riesgo: `publishLogoGeom` consulta `#menuBlock` y `.signLogo`; B no tiene `#menuBlock` ni IDs en el logo. Portar requiere envolver el menú o adaptar el selector.

### 2.4 HUD "toy plate" + medidores segmentados

**Qué hace A**
- Skin de HUD: `.toyPlate` (fondo marrón, borde crema, rivets en las 4 esquinas), iconos SVG (`plateIcon`: block/house/bolt/gear/battery), `zonePlate` ("TOY TRAIN DEPOT"), `chainRow` separado, `routeNodes` (3 nodos + links; **estático**, no se actualiza en JS), `segBar` de 8 celdas para boost/strain/charge (se encienden por JS).
- QA: `updateHudCheck()` mide solapes entre 15 elementos del HUD cada 0,5 s y publica `window.__hudCheck`/`__hudLook` (plates, iconsDrawn, segmentedBars, overlapCount); `placeZonePlate()` lo posiciona debajo de `routeHud`.
- Refs: CSS 720–760, 899–904; HTML 1093–1133; JS 8828–8840 (`strainSeg`), 11288–11325 (`chargeSeg`/`boostSeg`), 11978–12047 (`updateHudCheck`), 12050–12070 (`placeZonePlate`).

**Qué tiene B**
- Misma información y misma estructura: score, best, route bar, next obstacle, arm chip, minimap, speedo, warning, marker, objective, surge, tracker, slots. Sin skin toy plate, sin iconos, sin segmented bars, sin zone plate, sin routeNodes, sin chainRow propio (chainTxt va inline en scoreRow).
- Refs B: CSS 459–540; HTML 773–815.

**Tamaño en A**
- ≈ 40 CSS + ≈ 40 HTML (los SVG son largos) + ≈ 130 JS (de los cuales ~100 son QA de solapes).

**Veredicto: ADAPTAR → RE-07.**
- El lenguaje visual (placa de juguete, rivets, iconos, barras segmentadas) encaja con "menús/HUD como páginas del cuento" y con el cuarto de juguetes; es una mejora real de legibilidad. Pero el HUD de RE-07 debe mostrar **contrato, rescates y bronce** — A no los tiene. Copiar el DOM de A y agregar campos es más trabajo que rehacer el HUD con el skin de A como referencia.
- `routeNodes` es decorativo/estático: no portar salvo que se conecte a progreso real; la barra de ruta ya existe.
- `updateHudCheck` es una herramienta de gate excelente para RE-07 ("0 solapes a 1280×720 y 700×360"): portar solo en modo debug/QA, no en runtime.
- Riesgo: los IDs y el layout de A (`scoreBox`, `routeHud`, `slotsRow`) son los de B base; el HUD nuevo de RE-07 los va a mover. Portar el skin después de definir la jerarquía nueva, no antes.

### 2.5 Medallas / Settings / Pause / FAIL / RESULTS — paridad, no gap

**Evidencia dura (diff de cuerpos de función):**
- `showResultsPanel`: A 10338–10371 vs B 8281–8314 → **idénticos**.
- `showFailPanel`: A 10190–10193 vs B 8132–8135 → **idénticos**.
- `pauseGame`: A 6338–6350 vs B 5339–5351 → **idénticos**.
- `syncSettingsUI`/`toggleMute`/`syncSoundUI`: **idénticos** (1/1/8 líneas).
- Umbrales de medalla de los 6 niveles: **idénticos** (bronce 0, plata/oro 3400/6500, 4500/8000, 6000/10500, 7000/12000, 8200/14000, 10800/18000).
- DOM: mismos IDs (`resultsScore`, `medalDisc`, `medalName`, `bestScoreTxt`, `failRouteFill`, `failStats`, `pauseConfirm`, etc.) y mismas acciones (`next`, `restart`, `menu`, `prestart`, `pmenu`).

**Veredicto: NO PORTAR.** No hay feature nueva en A en estas pantallas; solo el skin visual de las placas (que se cubre con el punto 2.4). Si RE-07 cambia el HUD, RESULTS/FAIL/PAUSE deben re-validarse igual, pero no hay código de A que traer.

### 2.6 Intro/ending con captions y títulos

**Qué tiene B (ya existe):**
- `scr-INTRO` (HTML 821–835) con `introSceneUI`, letterbox, `introCaption`, `introTitle`, `skipLbl`; `INTRO_CAPTIONS` 6512–6516; `startIntroScene` 6521–6585; `updateIntroScene` 6666–6779.
- `scr-ENDING` (HTML 972–981) con `endingCaption`, `endingTitle`, `endingSkip`; `ENDING_CAPTIONS` 5619–5624; `startEndingScene` 5787–5889; `updateEndingScene` 6267–6380; `enforceEndingClearance` 6001.
- **Las captions son idénticas** en A y B, incluida la repetición de "Every toy is awake!" (4.6–8.4 y 9.4–13.2), que es un bug de contenido en ambas.

**Qué agrega A**
- En `startEndingScene`: el truck se estaciona a **16 m** del centro de la vía (B: 9 m) y se llama `solveEndingArmPose(E)` después de la relocation; `holdEndingArmClear()` fija el yaw/pitch del brazo cada frame para que la bola no toque juguetes/props; `measureEndScene()`/`recordEndingCam()` publican gaps (truck/rail/title/ball) y reversals de cámara. `endingToyPropBounds`/`endingPointPropGap` construyen AABBs de los props vivos y eligen un yaw con tip ≥8 y ball ≥3.
- Refs A: `startEndingScene` 7054–7164; `solveEndingArmPose` 7004–7039; `holdEndingArmClear` 7044–7053; `endingToyPropBounds` 6971–6989; `endingPointPropGap` 6990–6998; `measureEndScene` 7276–7378; `recordEndingCam` 7532–7552; `publishEndClear` 10682–10685.
- En `startIntroScene`, A usa los spots procedurales viejos (`[[-95,-20],[95,-15],...]`, 8511); B ya los adaptó al cuarto GLB (`isGLBRoom()` → `[[-30,-9],[30,-9],...]`, 6544–6546). En el filtro de fin es al revés: A lo dejó en `endFilter:"none"`; B conserva el filtro de saturación/brillo (`saturate(1.22) sepia(0.1) brightness(1.22) contrast(0.97)`). **No portar la intro de A: B está mejor.**

**Veredicto: NO PORTAR la intro; del ending, ADAPTAR el fix → RE-10.**
- El fix de 16 m + solver de brazo es una mejora real de puesta en escena (evita que la bola/brazo atraviese el tren o los juguetes), pero el ending de v1 se va a rehacer en RE-10 (silicia del paquete, sin texto, cuarto arrasado). Portar el solver **solo si el tableau del Garden actual se conserva**; si el ending se rehace en otro cuarto, reutilizar el patrón (AABB de props vivos + búsqueda de yaw) y no el código tal cual.
- El `measureEndScene` (103 líneas) es más gate que feature; útil para RE-10 si se mantiene la escena.

### 2.7 Colisión de props y hardening

**Qué hace A**
- `solidColliders()`: lista única de círculos sólidos del nivel activo — obstáculos en pie, convoy, estaciones/tren, y `sceneryItems` con `cls==="solid"` visibles (incluye muebles grandes). Es la misma lista que usan `collidePlayer`/`collideScenery`/`collideStationsAndTrain`.
- `depenetrateHull()`: tras las colisiones, itera 6 pasadas y empuja el casco fuera de todo sólido hasta un fixpoint (penetración ≤0,02).
- `safePlace(x,z,margin)`: espiral de búsqueda para recolocar truck/props fuera de todo collider (usado por stuck recovery/relocation).
- `window.__collisionAudit(levelIndex)`: sandbox que carga el nivel, barre la ruta a 12 headings y 3 offsets, corre las mismas colisiones, `depenetrateHull`, `enforceDrawnBallClearance` y mide `hullPenetration`, `ballBelowGround`, `ballInProp`, `truckSinking`, `safePlacement`; publica `window.__collisionAudit`.
- En A los muebles del cuarto están registrados: `bedroomScenery.push(regScenery("rockLarge",bed,93,100,11.2,null))`, etc. (3048–3125), y `collideScenery` usa `furnitureBoxOf`/`rectContact` para colisión rectangular de muebles grandes.
- Refs A: `solidColliders` 10721–10739; `depenetrateHull` 10742–10756; `safePlace` 10760–10771; `__collisionAudit` 6674–6781; `collideScenery` 9677–9766; `furnitureBoxOf` 9632–9645; `rectContact` 9647–9664; `FURNITURE_BOX` 9589–9618.

**Qué tiene B**
- `collideScenery` 7704–7789 ya tiene la maquinaria de rectángulos (`furnitureBoxOf` 7658–7669, `rectContact` 7674–7691) y el `_overhead` skip no está (A sí lo tiene: los objetos que cuelgan por encima del truck no colisionan).
- **Pero el cuarto GLB no registra ningún `sceneryItem`**: `importGLBRoom` (10293–10511) crea `Mesh` y los cuelga de `bedroomGroup`; no llama `regScenery`; no hay ningún ítem del bedroom en `bedroomScenery` (B eliminó `buildBedroom`; los ítems de L2–L6 existen pero sus nodos están ocultos y `nodeShown` los descarta); `applyBedroomSet` salta `positionBigFurniture`/`relieveLevelScene` para GLB (2434–2450). Por eso `collideScenery` no tiene nada que colisionar en L1.
- `solidColliders`/`depenetrateHull`/`safePlace`/`__collisionAudit` no existen en B (solo `collidePlayer`/`collideScenery`/`collideStationsAndTrain`).

**Tamaño en A**
- ≈ 50 líneas (solidColliders+depenetrate+safePlace) + ≈ 108 (`__collisionAudit`) + ≈ 165 (`enforceDrawnBallClearance`/`ballPropBounds`/`_grownGap`) + ≈ 55 (stuck) ≈ **380 líneas**.

**Veredicto: ADOPTAR/ADAPTAR → RE-04 (con RE-03).**
- Adoptar `solidColliders` + `depenetrateHull` + `safePlace` + `__collisionAudit` como contrato y gate de RE-04. Son exactamente lo que falta para que "F3 muestra N círculos = N sólidos" y "choque scripted no penetra" sean medibles.
- Adaptar el manifiesto: **no copiar los `regScenery` de A** (coordenadas del cuarto procedural de 236, no del GLB). El manifiesto GLB se deriva de los nodos importados y sus AABB mundiales; los muebles grandes se agrupan (cama = frame+headboard+mattress+blanket+pillows; escritorio = top+4 legs; estante = boards+box; chest = chest+lid) y usan `rectContact` (rectángulo), no un círculo de radio 20 que "choca en el aire" (el propio plan lo marca como riesgo en D-5).
- Añadir el `_overhead` skip de A a `collideScenery` (estantes de pared/lámparas no deben colisionar a nivel piso).
- No portar `updateStuckRecovery` (ver 2.9).

### 2.8 Ball clearance contra props/hull/piso

**Qué hace A**
- `ballPropBounds()` cachea los AABB de todos los `sceneryItems` sólidos visibles + estaciones; `enforceDrawnBallClearance()` corre **cada frame antes de dibujar** y garantiza que la bola dibujada (radio 0,74) no termine por debajo del piso, dentro de un prop o dentro del casco (2,6 + 0,74); corrige pitch/tilt y publica `window.__ballClear`/`__endClear`.
- Refs A: `ballPropBounds` 12521–12545; `_grownGap` 12546–12559; `enforceDrawnBallClearance` 12560–12685.

**Qué tiene B**
- `ballLowestAt`/`maxPitchOffForBall` (8629–8650) y `enforceEndingClearance` (6001) + `hullReflect` (6251) para cinemáticas; **no** hay clearance contra props en gameplay, ni `__ballClear`.

**Veredicto: ADAPTAR → RE-04/RE-05 (después del manifiesto).**
- Sin props registrados, `ballPropBounds` no tiene contra qué medir. Cuando RE-04 cree el manifiesto, portar el enforcement (o al menos la métrica) para que la bola no se hunda en la cama/escritorio al girar cerca de ellos. Es pulido, no bloqueante de v1; el bug del owner es el casco, no la bola.

### 2.9 Stuck auto-recovery

**Qué hace A**
- `updateStuckRecovery()`: si el truck está a <1 m/s durante 0,5 s cerca de un obstáculo en pie (< r+3,2), lo encoge y lo demuele con `demolishObstacle(..., allLayers:true)`, previa recolocación con `safePlace`/`depenetrateHull`, y muestra un hint. Corre dentro de `updateConvoy` en cada frame de PLAYING.
- Refs A: 9988–10045 (check/repro/recovery).

**Qué tiene B**
- Nada.

**Veredicto: DESCARTAR v1.**
- Rompe la taxonomía del GDD: un barrier/widewall/blockade se auto-rompe tras 0,5 s de estar lento, sin usar bola/carga/boost. El GDD exige "el ramado rebota, quita impulso y suma reventado" para refuerzos; el auto-break convierte cualquier obstáculo en atravesable. Si se quiere una red anti-frustración, debe ser mucho más estricta (solo roadblock, >3 s, sin input de giro, con cooldown) y decidirse como feature de playtest, no colarla en RE-04. Para v1: no.

### 2.10 Contact shadows

**Qué hace A**
- Discos translúcidos (`CONTACT_GEO`, alpha 0,9) bajo cada vagón del tren y cada vehículo del convoy, para que las ruedas no "floten" sin sombra de contacto.
- Refs A: 4495–4501; `window.__contactShadowCount`.

**Qué tiene B**
- No existe.

**Veredicto: ADOPTAR → RE-06/RE-07.** 7 líneas, sin dependencias (usa `cylGeo`/`Mesh`/alpha que B ya tiene), mejora el grounding del tren/convoy en el cuarto GLB. Riesgo: ninguno; solo confirmar que el alpha de B se dibuja igual (B ya usa alpha en partículas).

### 2.11 Guards de cámara de título/menú

**Qué hace A**
- `titleFrameMeasure`/`titleFrameGuard` (28+26 líneas): proyectan el box del truck y corrigen look/radius/height por frame en la pantalla de título.
- `menuCamLiveBounds`/`menuCamClearanceAt`/`chooseMenuOrbitPose`/`measureMenuCamDrawn` (≈85 líneas): eligen un radio/altura de órbita que despeje los bounds vivos del cuarto/menú, y miden `__menuCamStats`.
- Refs A: 11920–11973, 12101–12184.

**Qué tiene B**
- `solveTitleOrbit` (9772) + `chooseOrbitDir` (9410) + cámara de menú. La contención de RE-02 se midió en gameplay (una vuelta completa), no en la pantalla de título.

**Veredicto: DESCARTAR/DEFER.**
- A's `menuCamLiveBounds` usa `ROOM_GROUPS[look]`; en B ese grupo contiene el cuarto GLB + plinth + backdrop (muros de hasta 120 u), muchos más boxes que el cuarto procedural para el que se calibró. Portar el solver sin re-medir puede elegir poses raras o romper la órbita/cutaway. Si RE-09 necesita el frame guard del título, se porta **después** de RE-09 y con un gate de 0 regresiones, no antes.

### 2.12 QA de cuartos procedurales

**Qué hace A**
- `coplanarSweep` (56), `relieveLevelScene` (9), `buriedPartsAudit` (46), `worldBoxOf/Gap` (~30), `publishScale` (21): detectan z-fighting, partes enterradas y escalas de muebles en los cuartos procedurales de 236.
- Refs A: 2456–2520, 2656–2701, 3311–3331.

**Qué tiene B**
- No; el cuarto GLB importa geometría autoral y no pasa por `positionBigFurniture`/relief. Los cuartos L2–L6 todavía son procedurales y podrían usarlo, pero el plan los reemplaza en M5.

**Veredicto: DESCARTAR.** Muere con los cuartos procedurales; no aporta al cuarto GLB ni al v1.

---

## 3. Bug del owner: "hay objetos sobre la vía que se pueden atravesar"

### 3.1 Qué hace B hoy (evidencia)

1. `importGLBRoom` (10293–10511) importa 118 meshes (23 excluidos por `GLB_EXCLUDE_RE`, 10220: `rail`, `sleeper_*`, `track_bumper`, `depot_arch`, `truck_*`, `ball*`) y los agrega como `Mesh` a `bedroomGroup`. **No registra ninguno en `sceneryItems`.**
2. `collideScenery` (7704) recorre `sceneryItems`; en el bedroom GLB no hay ningún ítem visible del cuarto (B eliminó `buildBedroom`; los ítems de L2–L6 están ocultos y `nodeShown` los descarta). Los únicos sólidos son los obstáculos, el convoy/tren y el clamp de muros (`GLB_ROOM.clampXMin/Max`, `clampZMin/Max`).
3. Por lo tanto, **todo mueble y todo juguete importado se puede atravesar**: cama, escritorio, estantes, baúl, bloques, pato, toro. El reporte del owner es el caso más visible, no el único.

### 3.2 Props del GLB sobre la vía (medición)

Bounds de cada nodo en el espacio del motor (×2,0, z+17), comparados con la polilínea de `LEVELS[0].route` (B 1144–1155: `[[-34,-15.5],[0,-15.5],[34,-15.5],[37,-4],[34,7.5],[0,7.5],[-34,7.5],[-37,17.5],[-34,26],[0,26],[10,26]]`). Criterio de corredor: distancia al centroline ≥ 1,8 (mitad de la vía de 3,6) + 1,2 (holgura de RE-03) = **3,0 u**.

| Nodo GLB | x | z | y | Dist. mín. al centroline | Veredicto |
|---|---|---|---|---|---|
| `block_3` | −5,5…−2,5 | 5,1…8,2 | 0…3,1 | **0,08** | **Sobre la vía (paso 2, z=7,5)** |
| `Torus.001` | −21,4…−14,6 | 21,6…28,4 | 0,3…4,3 | **0,02** | **Sobre la vía (paso 3, z=26)** |
| `block_0` | 2,5…5,5 | 8,9…12,0 | 0…3,1 | **1,40** | **Borde de vía** (mitad 1,8) |
| `block_2` | 4,9…8,0 | 10,6…13,7 | 0…3,1 | 3,10 | Pasa por 0,10 (frágil) |
| `block_1` | 7,6…10,7 | 12,2…15,3 | 0…3,1 | 4,70 | Libre |
| `duck_body` | −14,8…−7,2 | −4,6…2,9 | 0,1…5,0 | 4,60 | Libre |
| `toy_chest` | 19,4…26,6 | 17,8…30,2 | 0…9,4 | 9,41 | Libre |
| `bed_frame` | −40…0 | 32,6…52,6 | 0…11,8 | 6,60 | Libre del centroline, pero **sin collider** |
| `desk_top` | 21…37 | 44,6…53,0 | 10,6…15,4 | 21,61 | Libre, **sin collider** |

Conclusión: **dos props están literalmente sobre la línea central** y uno sobre el borde. No es solo "faltan colliders": el cuarto GLB tiene decoración apoyada en la vía. Si se agregan colliders sin mover nada, el truck no puede pasar por el paso 2 ni por el paso 3 y el nivel se vuelve incompletable; el tren tampoco colisiona con decoración, así que la atravesaría visualmente.

### 3.3 Qué tenía A

A sí registra los muebles del cuarto procedural como sólidos:
- `bedroomScenery.push(regScenery("rockLarge",bed,93,100,11.2,null))` y equivalentes para table/chest/desk/shelf/book stack (3048–3125).
- `collideScenery` usa `furnitureBoxOf(it)` + `rectContact` para colisión rectangular de muebles grandes (A 9677–9766; la misma maquinaria existe en B 7704–7789, con helpers en B 7658–7691).
- `solidColliders` + `depenetrateHull` + `safePlace` + `__collisionAudit` (A 10721–10771, 6674–6781) cierran el caso: nada queda penetrado y el gate lo mide.

Entonces A **sí tenía un sistema de colisión de props que vale la pena**: no el dato (coordenadas del cuarto de 236), sino el modelo:
1. registrar cada sólido visible en una lista única;
2. colisión rectangular para muebles alargados;
3. depenetración post-colisión;
4. auditoría scripted como gate.

### 3.4 Implicación para el plan (importante)

**El bug no se arregla solo en RE-04.** RE-04 (manifiesto de colliders) hace que los muebles sean sólidos; pero `block_3`, `Torus.001` y `block_0` están en el corredor de la vía. El orden correcto es:

1. **RE-03 (vía/ruta):** ampliar el gate 3 para que cubra **todos los props de piso del GLB**, no solo cama/escritorio/estante. Añadir un "corredor de vía" (centroline ±3,0) y exigir 0 props dentro. Los tres offenders se resuelven moviendo la ruta **o** moviendo los props en Blender (re-export). Dado que el frente del cuarto está lleno (pato, bloques, toro), lo más barato es re-autorar/mover 2–3 props en el GLB y dejar la ruta actual; la alternativa (mover la ruta) choca con el pato/bloques y probablemente no entra.
2. **RE-04 (colisión):** manifiesto derivado del GLB; muebles grandes agrupados y rectangulares; decoración explícita sin collider (`duck`, `lamp`, `pencil_cup`), pero **solo si está fuera del corredor**. `_overhead` para estantes de pared/lámparas. Portar `solidColliders`/`depenetrateHull`/`safePlace` y el audit.
3. **Gate nuevo/ampliado:** "0 props de piso dentro del corredor de vía" + "N sólidos = N colliders" + "choque scripted no penetra 6/6" + "F3 sin círculos huérfanos". Esto es un cambio de gates, no un slice nuevo.

---

## 4. Riesgos de portar cada cosa

| Feature | Dependencias | Riesgo | Mitigación |
|---|---|---|---|
| Shelf + dioramas | `buildStageMini` por `look`, `PALETTE.bedroomWall`, `progLit`, `shTex`, `collect`, `drawMesh`, FBO/readPixels, `IntersectionObserver` | El mini del bedroom muestra el cuarto procedural viejo, no el GLB; 6 cards hardcodeadas; readPixels×6 caro | Reemplazar `buildStageMini` por cámara sobre `bedroomGroup` real; captura estática; adaptar a N cards (1 en v1, 6 en M5) |
| How-to demos | `demoBase`, `buildVehicle`, FBO, `poseDemo` | Contenido pre-GDD v2 (no contratos/rescates); 2 demos muertos; costo | Reescribir contenido; recortar `drive`/`boost`; opcional |
| Logo canvas | Canvas 2D, `roundRect`, `#menuBlock`/`.signLogo` | Arte "Convoy Breaker" (grúa/bola) ≠ Rescue Express; B no tiene `#menuBlock` | Redibujar con vocabulario rescue; adaptar selector o envolver el menú |
| HUD toy plate | IDs/layout de B, `.hudPanel`, `segBar`, `plateIcon` | El HUD de RE-07 necesita contrato/rescates/bronce; A no los tiene; `updateHudCheck` pesado | Usar A como referencia visual, construir el HUD nuevo primero; QA en debug |
| Medallas/settings/pause/FAIL/RESULTS | — | Ninguno: paridad | No portar |
| Intro/ending | `ENDING_CAPTIONS`, `gardenGroup`, `E.folk/crates/lights`, `_trueWorldBounds` | A's intro usa spots procedurales; B ya los adaptó al GLB; A's ending es del Garden procedural (M5 lo rehace) | No portar intro; del ending, solo el patrón solver/16 m si el tableau se conserva |
| Colisión/hardening | `sceneryItems`, `obstacles`, `convoy`, `railStations`, `trainCars`, `nodeShown`, `_trueWorldBounds` | Sin manifiesto GLB no hace nada; círculos de D-5 chocan en el aire; datos de A son del cuarto 236 | Manifiesto GLB por AABB/rectángulos; portar el modelo, no los datos; gates |
| Ball clearance | `sceneryItems`, `_trueWorldBounds`, `ballWorldPos`, `ballSurfaceY`, `vehicle.arm` | Sin props registrados no mide; costo por frame | Portar después del manifiesto; medir `__ballClear` |
| Stuck recovery | `obstacles`, `safePlace`, `demolishObstacle` | Rompe la taxonomía de herramientas; auto-rompe barriers | No portar v1; si se quiere, rediseñar estricto |
| Contact shadows | `cylGeo`, `Mesh`, alpha | Ninguno | Portar 7 líneas |
| Menu/title guards | `ROOM_GROUPS` (ahora incluye GLB+plinth), `_orbitBoundsFrom`, `groundH` | Puede romper la órbita/cutaway de gameplay ya validados en RE-02 | No portar; si se toca, re-medir con el gate de RE-02 |
| QA procedural | `positionBigFurniture`, cuartos 236 | Muere con los cuartos procedurales | No portar |

---

## 5. Prioridad y encaje en el plan

### P0 — antes de dar RE-02/RE-04 por cerrados (bug del owner)

1. **Corredor de vía vs props GLB (RE-03).** Medir todos los nodos de piso; mover/excluir `block_3`, `Torus.001`, `block_0` (o re-rutear). Gate: 0 props dentro de centroline ±3,0; captura de la vía limpia.
2. **Manifiesto de colisión GLB (RE-04).** Agrupar muebles grandes y registrar `solid` con rectángulos (`rectContact`); `_overhead` para colgantes; decoración explícita sin collider. Portar `solidColliders`/`depenetrateHull`/`safePlace` y `__collisionAudit` como gate. Gate: N sólidos = N colliders; 6/6 choques sin penetración; 60 s input aleatorio sin salir de bounds.

**Esto no es un slice nuevo:** es el contenido real de RE-03/RE-04. El plan actual (D-5 con círculos y gate de holgura solo a cama/escritorio/estante) no alcanza para el bug.

### P1 — RE-07 / RE-09

3. **HUD toy plate (RE-07).** Portar el lenguaje visual: placas con rivets, iconos SVG, barras segmentadas, zone plate; construir el HUD nuevo con contrato/rescates/bronce y recién ahí aplicar el skin. Portar `updateHudCheck` como gate de solapes en debug.
4. **Shelf + START STAGE + thumbnail real (RE-09).** Portar CSS de repisa, tiles, name plate, selección/Enter y `--cs` responsive; reemplazar los dioramas por captura del `bedroomGroup` real (estática, 240×180, una por card); 1 card en v1, 6 en M5. No mostrar los 5 cuartos procedurales como si fueran finales.
5. **Logo canvas (RE-09).** Portar la técnica `buildBlockLogo` + `publishLogoGeom`; redibujar el arte con vocabulario Rescue Express (resorte/tren), no grúa/bola.

### P2 — pulido

6. **Ending arm/prop clearance (RE-10).** Si el tableau del Garden actual se conserva, portar 16 m + `solveEndingArmPose` + `holdEndingArmClear`; si se rehace, reutilizar el patrón.
7. **How-to live demos (RE-09, opcional).** Solo si sobra tiempo y el contenido ya está reescrito para GDD v2.
8. **Ball prop clearance (RE-04/05).** Portar `ballPropBounds`/`enforceDrawnBallClearance` después del manifiesto; medir `__ballClear`.
9. **Contact shadows (RE-06/07).** 7 líneas; hacerlo cuando se toque el tren.

### No portar

- Stuck auto-recovery (conflicto de diseño).
- Guards de cámara de título/menú (riesgo de regresión con GLB).
- QA de cuartos procedurales.
- Rutas/datos de `LEVELS` de A (A tiene la ruta vieja ±42/z−20…54; B tiene la re-fit de RE-02).
- Spots de la intro de A (B ya los adaptó al GLB).
- Arte del logo de A.

### ¿Cambia el plan?

**No hace falta un slice nuevo.** Sí conviene enmendar:
- **RE-03 gate 3:** "holgura ≥1,2 a cama/escritorio/estante" → "holgura ≥1,2 a **todo prop de piso** del GLB; 0 props en el corredor de vía".
- **RE-04 D-5:** de "círculos por mueble" a "manifiesto por nodo/grupo, rectángulos para muebles alargados, `_overhead` para colgantes, lista explícita de decoración sin collider"; agregar `solidColliders`/`depenetrateHull`/`__collisionAudit` como herramientas del gate.
- **RE-09 gate 3:** "miniaturas desde la escena real" → especificar **captura estática** del `bedroomGroup` (no render live por card) y **N cards = cuartos construidos** (1 en v1; 6 en M5). No publicar 5 thumbnails procedurales.
- **RE-10:** si el ending se rehace, el solver de brazo es opcional; si se conserva el Garden actual, agregar el gate de gaps de bola/brazo.

---

## 6. Referencias puntuales

**A (turn-183)**
- Stage select: CSS 459–597; HTML 1217–1226; JS 7826–8082, 8327–8418.
- How-to: CSS 90–165; HTML 1169–1202; JS 8113–8322.
- Logo: JS 6135–6295; HTML 1142–1151, 1160–1166.
- HUD: CSS 720–760, 899–904; HTML 1093–1133; JS 8828–8840, 11288–11325, 11978–12070.
- Pantallas paridad: `showResultsPanel` 10338–10371; `showFailPanel` 10190–10193; `pauseGame` 6338–6350.
- Intro/ending: `ENDING_CAPTIONS` 6786–6791; `INTRO_CAPTIONS` 8479–8483; `startIntroScene` 8488–8549; `updateIntroScene` 8630–8743; `startEndingScene` 7054–7164; `updateEndingScene` 7701–7817; solver 6971–7053; medidas 7276–7378, 7532–7552.
- Colisión: `solidColliders` 10721–10739; `depenetrateHull` 10742–10756; `safePlace` 10760–10771; `__collisionAudit` 6674–6781; `enforceDrawnBallClearance` 12560–12685; `ballPropBounds` 12521–12545; `collideScenery` 9677–9766; `furnitureBoxOf` 9632–9645; `rectContact` 9647–9664; `FURNITURE_BOX` 9589–9618; muebles registrados 3048–3125.
- Stuck: 9988–10045. Contact shadows: 4495–4501. Cámara: 11920–11973, 12101–12184. QA procedural: 2456–2520, 2656–2701, 3311–3331.

**B (RE-02)**
- GLB: `GLB_EXCLUDE_RE` 10220; `importGLBRoom` 10293–10511; `loadGLBRoomRuntime` 10531–10570; `applyBedroomSet` 2434–2450; `GLB_ROOM` 2180–2185; bounds/route L1 1144–1155.
- Colisión: `collideScenery` 7704–7789; `furnitureBoxOf` 7658–7669; `rectContact` 7674–7691.
- Pantallas: `showResultsPanel` 8281–8314; `showFailPanel` 8132–8135; `pauseGame` 5339–5351; `buildLevelCards` 6397–6434; `LS_SCENE`/`lsSceneHTML` 6385–6395; `activateLevelCard` 6435–6441.
- Intro/ending: `ENDING_CAPTIONS` 5619–5624; `INTRO_CAPTIONS` 6512–6516; `startIntroScene` 6521–6585; `updateIntroScene` 6666–6779; `startEndingScene` 5787–5889; `updateEndingScene` 6267–6380; `enforceEndingClearance` 6001; `hullReflect` 6251.
- HUD: CSS 459–540; HTML 773–815.

**Medición del bug:** bounds de nodos calculados con el mismo criterio del importador (`GLB_SCALE=2,0`, `GLB_Z_CENTER=17`), parseando el chunk JSON del GLB y componiendo matrices de nodo; distancias contra la polilínea de `LEVELS[0].route`. Script de análisis no versionado (solo se usó para este informe).

---

_Fin del inventario. No se modificó código; el único archivo agregado es este documento._
