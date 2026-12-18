# RE-04 · Colisión y contención — notas de ejecución (2026-12-11)

Gate: **9/9 PASS** (8 compuertas runtime + regresión del importador).
Evidencia cruda: `docs/rescue-express-v1/RE-04-gate-evidence.json`.
Manifiesto offline: `docs/rescue-express-v1/RE-04-manifest.json`.
Harnesses:
- `assets/re04-manifest-measure.cjs` — parser GLB offline, deriva el manifiesto de los AABB de malla.
- `assets/re04-gate-test.cjs` — Playwright 1280×720, `--use-angle=metal`; corre los 6 choques, 60 s de input aleatorio, el derribo y la regresión `?glbroom=1`.
Capturas: `shots/re04-colliders-overview.png`, `re04-bed-graze.png`, `re04-debris-f3.png`,
`re04-rubble-pass.png`, `re04-random60-end.png`.

## Qué quedó implementado

- **Manifiesto derivado de la malla, no de números a mano.** `importGLBRoom` acumula el AABB
  mundial de cada bucket de malla (`nodeBounds`) y `buildGLBColliderManifest` agrupa por familia
  de nodos. El manifiesto viaja en `__roomImport.manifest` y en `GLB_ROOM.manifest`.
  - **3 sólidos de piso** con rectángulo orientado (`rot 0` en este GLB): cama, escritorio, baúl.
  - **1 grupo overhead** (estantería de pared): sólido del manifiesto, **sin collider de piso**.
  - **8 grupos de decoración explícita sin collider** (pato, bloques, aro, lámpara, lapiceros,
    depósito/portal, vía, arquitectura). `unclassified = 0`.
- **Colisión rectangular compartida.** `collideGLBManifest` corre al final de `collideScenery`
  (2 pasadas), usa el mismo `rectContact` de los muebles procedurales y la misma respuesta
  (`reactFurnitureRect`): rozar desliza, de frente rebota y suma strain. No se inventó física nueva.
- **Clamp derivado del caparazón y del rectángulo de colisión.** Las caras internas salen de los
  muros del GLB (`wall_left.max[0]`, etc.); el radio es la circunradio del rectángulo de colisión
  del camión (`hypot(TRUCK_HW=1.65, TRUCK_HL=2.55) = 3.037`), no el 2,6 escrito a mano.
  Resultado: centro `x ±40.96`, `z −15.96…49.96`. `window.__bounds.truckRadius/clampSource` lo publican.
- **`positionBigFurniture` neutro.** Early-return en el cuarto GLB; el placer procedural no mueve
  nada del cuarto importado (antes ya se salteaba desde `applyBedroomSet`, ahora la función también
  es neutral si se la llama desde otro lado).
- **F3 = manifiesto visible.** Caja wireframe magenta por sólido de piso, caja cyan por el grupo
  overhead; los contadores viven en `window.__colliderDebug`
  (`manifest`, `manifestOutlines`, `overhead`, `overheadOutlines`, `orphanManifest`,
  `orphanOverhead`, `orphanScenery`, `sceneryVisible`, `obstacleOutlinesVisible`, `totalOutlines`).
- **Dos bugs de F3 corregidos:** los círculos de obstáculos derribados quedaban visibles (huérfanos);
  ahora se ocultan con `standing=false`. Los colliders de scenery de cuartos ocultos (L2–L6) también
  se ocultan con `nodeShown`, no solo por `bedroomOnly`.
- **Auditoría de gate:** `window.__re04Audit` mide por frame penetración SAT, distancia centro→rect,
  esquinas del casco contra las caras internas y finitud de posición/velocidad. `G.car.rubbleFactor`
  expone el 0,70 del escombro para medir “más lento, no bloqueado”.

## Manifiesto D-5 (medido del GLB actual)

| Grupo | Nodos | Collider | Centro (x,z) | hw × hd | y |
|---|---|---|---|---|---|
| `bed` | `bed_frame`, `bed_headboard`, `mattress`, `blanket`, `pillow_a`, `pillow_b` | rect | −20,1, 42,6 | 20,1 × 10,0 | −0,5…12,5 |
| `desk` | `desk_top`, `desk_leg_0…3` | rect | 29,0, 48,8 | 8,0 × 4,2 | 0…11,8 |
| `toy_chest` | `toy_chest`, `toy_chest_lid` | rect | 23,0, 24,0 | 3,9 × 6,5 | 0…7,6 |
| `shelf` | `shelf_board_0/1`, `shelf_box`, `book_0_*`…`book_1_*` | **overhead, sin collider de piso** | 22,0, 51,9 | 12,0 × 3,0 | 20,55…38,45 |

Decoración explícita sin collider: `duck_*` (pato), `block_0…6` (bloques), `Torus.001` (aro),
`lamp_base/arm/shade` (lámpara sobre el escritorio), `pencil_cup`, `depot_arch/post_*/frame_*/recess`
(portal y pared del depósito), `rail_1`, `rail_-1`, `sleeper_bed`, `track_bumper` (vía),
arquitectura (`wall_*`, `skirt_*`, `floor_base`, `plank_*`, `rug`, `rug_inner`).
`truck_*`, `ball`, `ball_cap` quedan fuera antes del manifiesto por D-4.

## Cifras del gate (medidas)

| Gate | Medido |
|---|---|
| 1. F3 = manifiesto | **3 sólidos = 3 outlines** magenta; **1 overhead = 1 outline** cyan; **0 huérfanos** (manifest, overhead y scenery); **0** colliders de scenery visibles en L1; `unclassified 0` |
| 1b. runtime = offline | cama (−20,1, 42,6, 20,1×10), escritorio (29, 48,8, 8×4,2), baúl (23, 24, 3,9×6,5): **3/3 rectángulos idénticos** al parser offline (mm) |
| 1c. clamp de malla | `truckRadius 3,037`; centro `x −40,96…40,96`, `z −15,96…49,96`; coincide con el offline (±0,02) |
| 2. choques scripted | **6/6**; penetración SAT **0** en los 6; centro→rect mínimo **2,55 ≥ 1,7**; 2 contactos por escenario; finito; `minWall ≥ 3,03` |
| 3. 60 s aleatorio | **3.599 frames** (~60 s); `minWall +0,4417`; penetración máx **0**; **0 NaN**; x ∈ [9,99, 40,96], z ∈ [−15,96, −1,97] |
| 4. escombro sin collider | derribo ok; **8 piezas** de escombro; obstáculos F3 **9 → 8**, manifiesto **3 → 3**, overhead **1 → 1**, total **14 → 13**; atraviesa el rubble con `inRubble=true`, `rubbleFactor 0,70`, `along 3,73`, velocidad 16,27 |
| 5. consola | **0 errores** en boot, capturas, 60 s y regresión |
| 6. capturas | **5/5** a 1280×720 |
| 7. invariantes importador | `?glbroom=1`: **0 errores**, 122 importados + 8 excluidos, **71 draw calls**, outline **56 / 2,5 px** |

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **“6/6 sólidos” vs 3 sólidos de piso.** El GLB tiene **3 muebles de piso** que pueden colisionar
   (cama, escritorio, baúl). La estantería está a y 20,55…38,45 (arriba del camión de 4,64 u) y el
   resto son juguetes/decoración. El 6/6 se cumple como **6 choques scripted** (dos caras por sólido:
   cama S/E, escritorio S/O, baúl O/S), no como 6 muebles distintos. El plan asumía seis sólidos que
   el GLB no tiene; forzar seis colliders habría creado fantasmas o bloqueado el nivel.
2. **D-5 pedía círculos; la enmienda `a5448a3` pide rectángulos.** Se implementaron rectángulos
   (SAT). Un círculo de r≈20 sobre la cama 40×20 “choca en el aire” en las esquinas; el rectángulo
   coincide con la huella visible. En F3 se dibujan cajas wireframe, no círculos, para que el
   rectángulo se lea como lo que es.
   La fórmula del gate `dist ≥ r + 1,7` es de colliders circulares; con rectángulos se mide
   `dist(centro, rect) ≥ 1,7` (el radio efectivo `r` es 0 porque el rectángulo ya es el borde).
   Medido: **2,55 ≥ 1,7** en los 6 choques.
3. **La estantería figuraba como sólido con radio ~6,0 en D-5.** Es una repisa de pared: su base
   está a 20,55 u, muy por encima del camión. Se clasifica como **overhead** explícito (cyan en F3,
   sin collider de piso); el inventario turn-183 ya pedía `_overhead` para estantes/lámparas.
4. **“Cama 40 × 20” vs 40,2 × 20.** La cabecera (`bed_headboard`) sobresale 0,2 u al oeste del
   `bed_frame`; el AABB de la malla da 40,2 × 20. Se conserva la verdad de la malla (2 cm no cambian
   la lectura ni la jugabilidad) y se documenta el porqué.
5. **El clamp viejo era 2,6 / ±41,4.** Ese 2,6 era la media diagonal del cuerpo (4,64 × 2,34), pero
   el rectángulo de colisión visible es 3,3 × 5,1 (`TRUCK_HW 1,65`, `TRUCK_HL 2,55`): su circunradio
   es **3,037**. El clamp de centro pasa a **±40,96** (0,44 u más estricto) y sigue derivándose de las
   caras internas de los muros del GLB. El audit de esquinas del cuerpo queda con más margen
   (`minWall +0,44` en 60 s). Cámara/plinto no se tocaron.
6. **F3 tenía círculos huérfanos.** Los obstáculos derribados conservaban su círculo amarillo y los
   muebles de cuartos ocultos conservaban su elipse. Se corrigió la visibilidad (`standing` y
   `nodeShown`); sin eso el gate 4 (“el escombro no genera collider”) no era medible.
7. **El manifiesto runtime ve las tablas del piso fusionadas.** El importador agrupa todos los
   `plank_*` en un solo bucket; el parser offline lista las 53 tablas. Es solo la lista de
   decoración/arquitectura: no afecta a sólidos, overhead ni al gate 1 (los rectángulos de muebles
   son idénticos). Se anota para que nadie compare listas de nodos de arquitectura al milímetro.
8. **El plan hablaba de “N círculos”, pero el amend pide “rectángulos por nodo/grupo”.** El conteo
   implementado es **N outlines = N grupos del manifiesto** (3 de piso + 1 overhead); “sin
   huérfanos” se verifica con `orphanManifest/orphanOverhead/orphanScenery = 0` y `sceneryVisible = 0`.

## Invariantes respetadas

- Outline **56 / 2,5 px @720**, 71 draw calls, 0 errores en `?glbroom=1` (122 importados + 8
  excluidos). No se tocaron geometría, materiales, plinto, cutaway, cámara 11,5/6,2/50/15/1,6,
  hull, relocation, exposure 0,9 ni audio.
- El cuarto GLB sigue siendo el único que usa manifiesto; L2–L6 conservan la escenografía procedural
  y `positionBigFurniture` para sus salas.
- Working tree: no se modificaron archivos de otras sesiones (`shots/re02-*`, `qa_ending`, etc.
  siguen como estaban); solo se agregaron los scripts RE-04, el manifiesto, la evidencia y las
  5 capturas nuevas.

## Deuda / próximos slices

- **RE-05**: los 9 obstáculos se re-colocan sobre la ruta de 229,848; el manifiesto no los afecta
  (los obstáculos siguen con sus círculos y `collidePlayer`).
- **RE-06**: el tren no colisiona con muebles; la vía del GLB ya está libre de props (RE-03 gate 6).
  El portal (`depot_post_0/1`) queda como decoración: la luz entre postes es 3,3 u y el camión mide
  3,3 u de ancho; darle collider convertiría el portal en un cepo exacto. Se documenta como decisión.
- **RE-10**: la relocation del ending sobre el GLB no toca el manifiesto; si el tableau se acerca a
  la cama/escritorio, el clamp y los rectángulos ya están.
- **Pulido opcional**: `enforceDrawnBallClearance` contra los rectángulos del manifiesto (la bola no
  se hunde en cama/escritorio) queda para después de RE-05, como decía el inventario.
- **Arte**: el bumper de fin de vía (`track_bumper`) sigue sin collider; es un tope visual del tren
  a 3,6 u del final de ruta y el camión lo puede atravesar en free play. Si el owner lo quiere
  sólido, se agrega al manifiesto como un cuarto sólido con su rect (0,5 × 2,6) y se re-mide.
