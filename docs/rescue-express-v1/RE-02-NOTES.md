# RE-02 · Cuarto integrado y camión manejable — notas de ejecución (2026-12-10)

Gate: **16/16 PASS**. Evidencia cruda: `docs/rescue-express-v1/RE-02-gate-evidence.json`.
Harness: `assets/re02-gate-test.cjs` (Playwright, `--use-angle=metal`, 1280×720).
Capturas: `shots/re02-room-*` (4 esquinas + centro), `shots/re02-turn-*` (4 giros con cutaway),
`shots/re02-height-profile.png`, `shots/re02-train-profile.png`, `shots/re02-title.png`,
`shots/re02-drive30-end.png`, `shots/re02-sweep-end.png`.

## Qué quedó implementado

- **El GLB reemplaza `buildBedroom()`**: la función procedural y su llamada se eliminaron
  (`grep buildBedroom src/index.html` → 0; `typeof buildBedroom === "undefined"` en runtime).
  `bedroomGroup` se puebla desde `importGLBRoom(ab, bedroomGroup)` antes de `loadLevel(0)`
  (boot async en `bootGame`). 118 meshes importados + 23 excluidos D-3/D-4 = 141; 5.912 tris;
  64 draw calls; muros 92,8 × 44 × 76,8; 0 errores.
- **Escala ×2 horneada** (RE-01, sin cambios): bb de muros x ±46,4, y 0…44, z −21,4…55,4.
  Interior real: **x ±44, z −19…53** (muros de 2,4 de espesor).
- **L1_FLAT re-derivado del GLB** (`setL1HeightsFromGLB`):
  `floorTop 0` (tabla de piso), `rugTop 0,28` (rug_inner), `truckY 0`,
  `sleeperTop 0,50`, `railTop 0,60`, `trainY 0,60`. Se conserva el escalón procedural
  piso→durmiente (0,50) y durmiente→riel (0,10); el tren queda con las ruedas en `railTop`.
- **Bounds D-1/D-2**: `boundX = 44,0` (cara interna; registro junto al viejo 46), clamp de
  centro del camión **±41,4** = 44 − 2,6 (media diagonal de 4,64 × 2,34), `boundZ` derivado:
  centro z ∈ [−16,4, 50,4] (caras internas −19/53 menos 2,6). `window.__bounds` expone ambos.
- **D-2(a) cutaway + plinto**: 4 muros GLB etiquetados por lado (`wallSide`); cada frame se
  oculta **solo el primer muro** cruzado por el segmento ojo→camión (nunca dos). Un plinto de
  madera de 14 u rodea el cuarto (top 0, fondo −1,6) y un **backdrop** de 120 u en el borde del
  plinto cubre el cielo del diorama abierto (el GLB no trae techo). El zócalo del muro cortado
  se oculta con el muro; el frente tiene una banda de zócalo propia de 0,7 u.
- **Cámara**: invariantes 11,5/6,2/50/15/1,6 intactos; en el cuarto GLB se desactiva
  `applyCameraClearView` (el guard levantaba el ojo a y≈37 y exponía el vacío); la contención la
  resuelven cutaway + clamp al plinto. `clampCameraToRoom` usa el plinto (x ±60,4,
  z −35,4…69,4). Ojo medido en la vuelta: x −45,18…46,06, y 6,2…20, z −23,81…25,25.
- **Conducción**: ruta L1 re-encajada en la mitad abierta del cuarto (ver contradicción 1):
  `[[-34,-15.5],[0,-15.5],[34,-15.5],[37,-4],[34,7.5],[0,7.5],[-34,7.5],[-37,17.5],[-34,26],[0,26],[10,26]]`
  (largo 229,8; 3 pasadas). Evita cama (z ≥ 32,6), escritorio (z ≥ 44,6) y baúl
  (x 19,4…26,6, z 17,8…30,2). Obstáculos re-escalados a s = 65…217.
- **Estaciones**: las cajas procedurales de 30 u no entran en el cuarto (el depósito llegaba a
  x −69); en RE-02 se ocultan y no colisionan. El arco del GLB (`depot_arch`) sigue excluido
  por D-3; RE-03 lo trae como estación de salida.
- **Pintura de piso**: `applyPaintedFloor` se salta en el cuarto GLB (el piso/alfombra son
  geometría real). La vía visible en RE-02 es durmientes + rieles 3D; la cama de vía pintada
  vuelve con la vía re-autorada de RE-03.

## Cifras del gate (medidas)

| Gate | Medido |
|---|---|
| 1. buildBedroom en runtime | **0** (`typeof buildBedroom === "undefined"`) |
| 1. GLB runtime | 141 nodos/meshes parseados, **118 importados + 23 excluidos**, 5.912 tris, 11 materiales, **64 draw calls** |
| 1. Capturas | 5/5 a 1280×720 (4 esquinas + centro) |
| 2. Ruedas del camión | `truckY 0`, `floorTop 0` → desvío **0,000 u = 0 cm**; `__tyreGaps [0,0,0,0]` |
| 2. Tren | `trainY 0,60 = railTop 0,60` → desvío **0 cm** |
| 3. 30 s scripted | **1.860 frames**, 30,0 s, 554,4 u recorridas, `minWall = +0,0017` (0 penetraciones), x ∈ [−41,4, 41,4], z ∈ [−16,4, 27,88], y = 0, finite |
| 4. Vuelta completa | **2.451 frames**, 0 frames con ojo fuera del plinto, **0 frames con vacío** (0 px magenta), lados cortados: front 131 / right 60 / left 43 (none 2.217) |
| 5. Consola | **0 errores** en boot, capturas, 30 s de conducción y vuelta completa |
| 5. Bounds | `oldBoundX 46 → boundX 44,0`; centro ±41,4; `window.__bounds` |

El audit de vacío no es una inspección visual: con `?re02audit=1` el clear indoor se pinta
**magenta** y `voidAuditTick` cuenta cualquier píxel de clear en una grilla 64×36 por frame.
0 px en 2.451 frames = todo corte está respaldado por geometría (plinto/backdrop/muros).

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **D-1 mide el margen de la ruta contra el caparazón EXTERNO (46,4 / 76,8), no contra el
   interior.** Los muros tienen 2,4 de espesor: el interior real es **88 × 72** (x ±44,
   z −19…53). La ruta legacy (`x ±42, z −20…54`) corre **1 u dentro de los muros** en ambos
   extremos; con media longitud de camión (2,3) el cuerpo entra en el muro. Además el GLB trae
   la cama en x −40…0 / z 32,6…52,6 y el escritorio en x 21…37 / z 44,6…53: la ruta de 3
   pasadas completa no cabe en la mitad trasera. **RE-02 aplica el re-encaje mínimo forzado**
   (ruta de 229,8 en la mitad delantera; obstáculos re-escalados). RE-03 sigue siendo el dueño
   de la vía y la ruta finales. Ojo: el valor de D-1 para RE-03 (`z −18…52`) tampoco deja
   media longitud de camión contra las caras internas (−19/53): el clamp de centro real es
   z ∈ [−16,4, 50,4].
2. **`boundX` 44,0 como clamp de CENTRO metería medio camión en el muro.** 44,0 es la cara
   interna; el clamp de centro correcto es 41,4 (44 − 2,6 de media diagonal). Se registran los
   dos: `boundX 44,0` (caparazón) y `centerClampX ±41,4` (movimiento). Gate 5 pide "46 → 44,0"
   y se cumple; el valor físico queda documentado.
3. **D-2(a) es incompatible con "0 frames con el ojo fuera del cuarto" si "cuarto" = interior.**
   El propio D-2 calcula que el ojo necesita x ≤ 55,1 (11,5 de chase + 1,6 lateral) y el
   caparazón llega a 46,4: el ojo **debe** salir. La contención del gate se mide contra el
   **plinto del diorama** (habitación + 14 u), que es el volumen que el cutaway deja visible.
   Medido: 0/2.451 frames fuera del plinto.
4. **El GLB tiene techo abierto.** Con el ojo dentro, el borde superior del frame ve por encima
   del muro lejano (44 u) al clear: el primer audit daba 302 frames con vacío. Se agregó un
   **backdrop de 120 u en el borde del plinto** (color de pared) y el plinto se extendió 2 u
   bajo él. Sin esto el gate 4 es imposible aun con el cutaway perfecto. El plan solo pedía
   "plinto exterior o backdrop"; hicieron falta **los dos**.
5. **Estaciones procedurales fuera de escala.** La caja de depósito (30 u de profundidad)
   arranca 2 u antes del s=0 y se extiende hacia atrás: llegaba a x −69, atravesando el muro
   oeste. Se ocultan y se anulan sus colliders en RE-02; RE-03 trae el arco del GLB como
   estación. El gate no las pide; las capturas del cuarto quedan limpias.
6. **Piso pintado vs piso GLB.** El sistema `paintFloorCanvas` pinta piso + alfombra + cama de
   vía en una sola superficie a y=0,20; en el cuarto GLB eso taparía las tablas y la alfombra
   reales (top 0 / 0,28). Se salta en el cuarto GLB. Consecuencia: la vía de RE-02 no tiene
   cama pintada; se ve como durmientes + rieles. RE-03 re-autora la vía.
7. **5 tablas del piso sobresalen del muro oeste** (hallazgo RE-01: minX −53,38 vs muro
   −46,4). Siguen ahí; se apoyan sobre el plinto y se ven como un detalle de diorama. RE-03
   las recorta/re-modela en Blender (ya anotado en RE-01-NOTES).
8. **`relieveLevelScene` / `positionBigFurniture` no pueden correr sobre el GLB.** El
   `coplanarSweep` encoge meshes 0,03 para resolver planos compartidos; aplicado a la geometría
   importada podía deformar tablas/muros. Se salta el relieve y el placement procedural en el
   cuarto GLB; el mobiliario es escenografía horneada. RE-04 trae el manifiesto de colliders.
9. **El guard de cámara levanta el ojo a y≈37 en este cuarto** (bounds de muebles/railway) y
   eso producía los frames con vacío. Se desactiva solo para el cuarto GLB; la invariante de
   cámara (11,5/6,2/50/15/1,6) queda exacta y el cutaway + plinto toman el relevo. En las
   salas procedurales el guard sigue igual.
10. **Staging/título.** El título procedural usaba órbitas 16–30 u; en un cuarto de 92×76 con
    muros de 44 el candidato [16,9] quedaba pegado al piso. Para el cuarto GLB el solver
    arranca en [30,22] (medido: el título quedó a radio ~29,6, altura 20, mirando al camión).
    "Staging ring 62–86" no aplica al cuarto; se registra el valor nuevo, no se estiró el
    cuarto.
11. **`?glbroom=1` (RE-01) sigue pasando 14/14** con el importador extendido (target group,
    `cast=false` de arquitectura, `wallSide`, `floorTop/rugTop/inner`). No hay regresión del
    gate anterior.

## Invariantes respetadas

- Cámara gameplay: **11,5 / 6,2 / 50 / 15 / 1,6** (el chase no se toca; el guard solo se
  desactiva en el cuarto GLB, no cambia la pose).
- Outline: `__outlinePx 2,5 @720`; el conteo del cuarto GLB sigue 52 con 12 meshes flaggeados;
  `outlineEligible` no se modificó.
- Hull, relocation, exposure 0.9 y audio: sin tocar. Relocation del ending queda pendiente de
  RE-10 porque el GLB no registra los 11 props procedurales.
- `boundX 46 → 44,0` registrado junto al viejo; `window.__bounds` con ambos.

## Deuda / próximos slices

- **RE-03**: vía re-autorada en Blender sobre la ruta re-encajada; clip de las 5 tablas
  oeste; estación con el arco del GLB; holgura ≥ 1,2 a cama/escritorio/estante; la ruta final
  debe dejar el clamp de centro z ∈ [−16,4, 50,4] (no −18…52) para media longitud de camión.
- **RE-04**: manifiesto de colliders D-5; hoy el camión puede atravesar muebles en free play
  (la ruta y el test de 30 s los evitan; el gate 3 solo mide muros).
- **RE-05**: re-colocar los 9 obstáculos y el cluster; el re-escalado de s de RE-02 es
  provisional.
- **RE-10**: relocation del ending sobre el GLB (los 11 props procedurales ya no existen).
- **RE-11**: embeber el GLB base64 para `file://`; hoy el boot depende de `fetch` por HTTP.

## Incidente de entorno (para el operador)

Durante RE-02 el directorio `projects/convoy-breaker` fue movido a `~/.Trash` y después
eliminado por un proceso externo a esta sesión (≈20:35 y ≈20:45), mientras el agente trabajaba.
El trabajo se continuó en una copia íntegra en `_workbench/re02-work` (mismo `.git`, base
`d2a17f1`). El commit de RE-02 se hizo sobre esa copia; el árbol final se restauró/copió a
`projects/convoy-breaker` al cerrar. Si el watcher vuelve a borrarlo, la copia y el bundle de
evidencia sobreviven en `_workbench`.
