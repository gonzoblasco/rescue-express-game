# RE-03 · Vía del cuarto + ruta re-autorada — notas de ejecución (2026-12-10)

Gate: **16/16 PASS** (runtime) + **5/5 PASS** (geometría offline).
Evidencia cruda:
- `docs/rescue-express-v1/RE-03-gate-evidence.json` (runtime + capturas + RE-01 rerun)
- `docs/rescue-express-v1/RE-03-geometry.json` (24 muestras, huellas, holguras, piso)
- Harness: `assets/re03-gate-test.cjs` (Playwright, `--use-angle=metal`, 1280×720)
  y `assets/re03-track-measure.cjs` (parser GLB offline, sin browser).
Capturas: `shots/re03-depot-exit.png`, `re03-track-overview.png`, `re03-track-turn.png`,
`re03-floor-west.png`, `re03-train-finish.png`, `re03-train-run-end.png`,
`re03-glbroom-rerun.png`.

## Qué quedó implementado

- **La vía vive en el GLB.** `assets/blender/build_toy_bedroom.py` re-autora sobre
  `LEVELS[0].route` (copia exacta de `catmull`/`buildRouteTable`/`routeAt` de
  `src/index.html:3129-3160`): 2 rieles ribbon continuos (`rail_1`, `rail_-1`, 319
  estaciones, 2.548 tris c/u), 199 durmientes unidos en **un** mesh (`sleeper_bed`,
  2.388 tris), bumper (`track_bumper`) y portal de salida (`depot_arch` + 2
  `depot_post_*`). Total vía: **7.920 tris en 11 nodos** (incluye el marco/puerta del
  depósito de pared).
- **Escala y alturas:** rieles top **0,60**, durmientes top **0,50**, piso 0, rug 0,28.
  El importador mide `rep.track.{railTop,sleeperTop,railBottom,sleeperBottom}` del GLB y
  `setL1HeightsFromGLB` los usa: `trainY = railTop = 0,60`; `truckY = floorTop = 0`.
- **La vía procedural muere en L1.** `buildRailway()` retorna temprano en el cuarto GLB:
  `railwayGroup.children.length = 0`, `visible = false`, `railStations = {depot:null,
  finish:null}`. En las salas procedurales L2-L6 sigue igual (no tienen GLB todavía).
- **El importador RE-01 re-corre.** `GLB_EXCLUDE_RE` ya no excluye rail/sleeper/bumper/
  depot_arch (D-3 se cumple por autoría); solo queda D-4: `^truck_|^ball($|_)`.
  GLB nuevo: **131 nodos, 130 meshes, 13.292 tris, 11 materiales**; importados
  **122 + 8 excluidos** (6 truck + 2 ball), **71 draw calls**; `?glbroom=1` 0 errores,
  0 warnings, outline px 2,5 @720, frame 16,67 ms vs baseline 16,76 ms.
- **Fix de tablones.** El generador del piso arrancaba la fila hasta 6 u Blender a la
  izquierda del piso (`- rnd.uniform(0,6)`) y el `max(_seg-_gap,1.0)` agregaba hasta 1 u
  al final. Se clampean **las dos** causas al borde real: **53 tablas, x ∈ [−46,40,
  46,40], 0 tablas fuera del muro**, 0 vértices con x < −46,4. Las 5 tablas nombradas en
  el pedido (`plank_r0_x202`, `r3_x201`, `r6_x223`, `r9_x194`, `r12_x212`) dejan de
  existir como tales: sus filas se re-layaron con el borde clampeado (nombres por centro;
  el centro cambió). El bug no era solo el `max()`.
- **Estación de salida:** portal en `s=0`, 3,8 u de luz entre posts (posts a ±1,9 u,
  0,5 × 0,5 de sección, 2,8 u de alto), arco de medio toro 0,95/0,10 (apex 4,9 u), en
  ámbar/crema. El tren (2,7 de ancho, 4,48 de alto) pasa con 0,3/0,4 u de holgura. El
  marco/puerta del depósito de pared (`depot_recess`/`depot_frame_*`) queda en z 26 como
  decorado; el arco de pared original (radio 4,6 Blender = 9,2 u de media luz) se movió
  al portal de s=0 y se re-escaló (ver contradicción 2).
- **Bumper de fin de vía** en `s = L + 3,6` (x 13,6, z 26), 2,6 u de ancho × 1,2 de alto;
  la loco termina en s=L−2 y no lo toca.
- **Corredor de vía libre de props (enmienda 2026-12-10, gate 6):** el inventario
  turn-183 midió `block_0`/`block_3`/`Torus.001` dentro de ±1,8 u del centroline. Se
  reubicaron en Blender (bloques al sur del pase z=7,5; aro al centro de la alfombra):
  `block_0 (2,0, 6,9)`, `block_2` en el mismo stack `(1,2, 6,9, 1,75)`, `block_3
  (−2,0, 6,8)`, `Torus.001 (−9,0, −1,5)`. Medición estricta del AABB: **mín 2,45 u**
  (`block_3`), 0 props dentro del corredor. La medición del inventario era de AABB
  (block_3 0,08 / Torus 0,02 / block_0 1,40); el gate nuevo usa la misma vara, más
  estricta que la distancia de centro. Sin este gate, el manifiesto de RE-04 habría
  bloqueado el nivel (los props estaban sobre la vía).
- **Arranque del tren:** `startLevelRun` ahora arranca en `lead = playerStartS − 30 = 14`
  (la pose del menú), no en 0. Los 4 coches quedan en s 14 / 7,9 / 1,8 / −4,3, dentro
  del cuarto y sobre el spur de 8 u del depósito; el arco de s=0 los enmarca. Con el
  arranque viejo (s=0) los vagones de cola quedaban fuera del muro oeste (el box de
  depósito procedural que los alojaba murió en RE-02). Ver contradicción 5.

## Cifras del gate (medidas)

| Gate | Medido |
|---|---|
| 1. Desvío centro de vía GLB vs `routeAt(s)` | 24 muestras s=0…229,848; **máx 0,361 u ≤ 0,5**; centro = punto medio de los vértices más cercanos de `rail_1` y `rail_-1`; offsets laterales medidos ±0,89 (borde interno; eje de riel ±1,05) |
| 2. Durmiente bajo cada muestra | **24/24**; punto (x,z) dentro de la huella 2D de `sleeper_bed` (point-in-triangle); nearest 2D 0 en todas |
| 3. Holgura a muebles | **mín 4,171 u** (cama, s=196) ≥ 1,2; escritorio 19,988; estantería 21,22; baúl 7,348 |
| 3b. Tablones | **0** sobre el muro oeste; 53 tablas; minX/maxX −46,40/46,40 |
| 6. Corredor libre de props | 10 props de piso auditados; **mín AABB 2,45 u** (block_3) ≥1,8; 0 offenders; `block_0`/`block_3`/`Torus.001` reubicados |
| 4. Tren recorre y gana | lead 14,117 → **227,850** (L−2), **30,57 s**, 1.834 frames; `won=true`, `failed=false`; minWall **+1,145 u** (s=64,17, loco); `carMinS −4,183` (todos los coches dentro desde el inicio); posiciones finitas |
| 4d. Consola | **0 errores** (boot + capturas + run) |
| 5. Capturas | 5/5 a 1280×720 (depot/overview/turn/floor/finish) |
| Alturas | sleeperTop **0,50**, railTop **0,60**, trainY=railTop; `rep.track` del GLB manda |
| Vía procedural | `railwayGroup` 0 hijos / hidden; `railStations` null |
| RE-01 rerun | `?glbroom=1`: 0 errores, 0 warnings; 122+8=130; 13.292 tris; 71 draw calls; outline 56 / 2,5 px |

## Idempotencia del export (R9)

Dos exports consecutivos del mismo script (`--no-render --out a/b`):
- **Node diff: 0** (`assets/glb-node-diff.cjs`): mismos 131 nodos, mismos nombres,
  meshes, transforms y children; mismo tri count 13.292; mismo tamaño 861.796 B.
- JSON chunk: **SHA idéntico**; posiciones y normales: hashes idénticos.
- El **BIN completo difiere** solo por una permutación del orden de índices de triángulos
  (hash de índices distinto; posiciones/normales/tri count iguales). El importador sigue
  los índices; geometría y conteos son idénticos. No es una no-determinación del script
  (la escena es determinista); es ordenamiento interno del exportador de Blender 5.3.

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **La ruta no puede usar z −18…52.** D-1 pide replegar la ruta a x ±40, z −18…52, pero
   la cama ocupa z 32,6…52,6 (x −40…0) y el escritorio z 44,6…53 (x 21…37). RE-02 ya la
   había replegado a x ±37, z −15,5…26; RE-03 **mantiene esa ruta vigente** (dentro del
   sobre x ±40 / z −18…52) y mide la holgura: mín 4,171 u a la cama, 19,988 al escritorio,
   21,22 a la estantería. La ruta no se acorta a ~150 u: mide **229,848 u**, la misma de
   RE-02. El re-balanceo de velocidad/obstáculos sigue en RE-05/RE-06, como dice el plan.

2. **El arco de pared original no entra en s=0.** El `depot_arch` original tenía radio
   4,6 Blender = 9,2 u de media luz y apex 9,2 u; el comienzo de ruta está a 3,5 u de la
   cara interna del muro frontal, así que el arco atravesaba el muro. Se re-autoró como
   **portal** en s=0 (posts a ±1,9 u, apex 4,9 u, 3,8 u de luz) y se conservó el
   marco/puerta de pared como decorado del depósito. El nodo se sigue llamando
   `depot_arch`; el arco de pared se eliminó de la pared.

3. **El bug de tablones no era (solo) `max(_seg-_gap,1.0)`.** El `max()` explica ≤1 u de
   sobrepaso al final de la fila; el sobrepaso medido de hasta 7 u venía del **stagger
   inicial** `- rnd.uniform(0,6)`, que arrancaba la fila fuera del piso. Se clampean los
   dos: inicio al borde y ancho al remanente. Resultado: 56 → **53 tablas**, 0 overhang.
   Las 5 tablas nombradas en el pedido no existen con ese nombre porque su fila se
   re-layó; el criterio del gate (ninguna tabla fuera de x ±46,4) se cumple.

4. **Los conteos de RE-01 quedan supersedidos.** El GLB de RE-01 (141 meshes/5.912 tris/
   118 importados/23 excluidos) era el del tramo recto de exhibición. El GLB de RE-03
   tiene 130 meshes/13.292 tris/122 importados/8 excluidos (solo truck/ball). El harness
   `assets/glb-import-test.cjs` ahora se ancla al **manifiesto del GLB actual** (mismos
   gates estructurales: ΔE, outline por flag, draw calls ≤90, 0 errores/warnings, frame
   ≤ baseline+2 ms) en vez de a números hardcodeados; pasa 14/14. La evidencia RE-01
   vieja queda como histórica y no se reescribió.

5. **El tren arrancaba dentro del muro (en el cuarto GLB).** `startLevelRun` ponía
   `convoyS=0`; con la caja de depósito procedural muerta en RE-02, los vagones de cola
   (s −6,1/−12,2/−18,3) quedaban en x −40/−46/−52: dos coches atravesaban el muro oeste.
   RE-03 arranca el tren en **s=14** en el cuarto GLB (pose del menú, 30 u detrás del
   jugador en s=44): 4/4 coches dentro, sobre el spur de 8 u; el arco los enmarca. La
   brecha inicial de L1 pasa de 44 a 30 u; el nivel sigue completable (gate 4: win en
   30,57 s) y RE-05/06 re-calibran obstáculos/velocidad. **L2-L6 (sin GLB) conservan
   `convoyS=0` y la brecha de 44** (`startS=isGLBRoom()?…:0`).

6. **“Tren recorre s=0 → final” (gate 4).** La vía se muestrea s=0…L en los gates 1-2;
   el **lead** del tren arranca en s=14 (pose real de la partida) y llega a L−2; el tren
   como conjunto cubre s −4,3…227,85. El audit de 30,57 s no ve ningún coche fuera del
   cuarto ni contra muro/mueble (minWall +1,145; holgura a muebles ≥4,17 por gate 3).
   Arrancar el lead en 0 habría metido los vagones de cola en el muro (contradicción 5).

7. **“Durmiente bajo cada muestra” se mide literal.** Los 199 durmientes tienen paso
   1,2 u y largo 1,55 u (solape 0,35) para que la huella sea continua en las curvas;
   el gate 2 es point-in-triangle sobre `sleeper_bed` (24/24). Visualmente la vía lee
   como **cama de madera continua** con los dos rieles encima, no como traviesas
   separadas. Si el owner quiere traviesas con luz entre ellas, es un cambio de arte
   que obliga a redefinir el gate 2 como “traviesa más cercana ≤ medio paso”, no a
   tocar la física (el tren no colisiona con la vía).

8. **La vía procedural muere solo en L1.** `buildRailway` se salta el cuarto GLB; las
   salas L2-L6 (que aún no tienen GLB) siguen con la vía procedural. El plan dice
   “muere la vía procedural” en el contexto de RE-03/L1; no se puede matar en salas sin
   vía autorada.

9. **El bumper se movió.** El `track_bumper` original estaba en el tramo recto de
   exhibición (x −9, z 4,5); el nuevo está en el final de la ruta (s=L+3,6). El gate no
   pide bumper, pero el pedido sí; queda como tope visual del final.

10. **El arco ahora se importa.** `GLB_EXCLUDE_RE` excluía `^depot_arch$`; con el nuevo
    GLB el portal debe verse. La regex quedó solo `^truck_|^ball($|_)` (D-4). La puerta
    del depósito de pared (`depot_recess`/`depot_frame_*`) también se importa (no estaba
    excluida por el plan; D-3 solo excluía el arco).

11. **`railTop` del GLB es 0,6000000238** (float32). `setL1HeightsFromGLB` redondea a
    0,600; `trainY = railTop`. El desvío tren/riel es 0.

12. **El gate 6 llegó después del pedido.** El plan se enmendó a las 22:01 (commit
    `a5448a3`, inventario turn-183) con el gate 6; el pedido de este slice no lo traía.
    Se aplicó igual porque el plan manda: 3 props movidos en Blender y 0 offenders
    medidos. La enmienda también pide el manifiesto por nodo/rectángulos para RE-04;
    eso queda para RE-04.

13. **RE-02 test con conteos congelados.** `assets/re02-gate-test.cjs` todavía afirma
    `118+23=141 / 5912`; esos números son del GLB RE-02. No se tocó ese harness (es de
    otro slice y su evidencia está en el working tree de otra sesión); la regresión
    estructural de este slice la cubren RE-03 (alturas, vía, tren, cámara por herencia)
    y el harness RE-01 manifest-based. Si se quiere correr RE-02 de nuevo, hay que
    manifest-izarlo igual que RE-01.

## Invariantes respetadas

- Cámara gameplay **11,5 / 6,2 / 50 / 15 / 1,6**: no se tocó. Cutaway/plinto de RE-02
  intactos; el cambio de piso es solo el clip de tablas (no muros, no cutaway).
- Outline **2,5 px @720** medido en el rerun RE-01; el conteo del cuarto GLB pasó de 52
  a 56 por los 4 props nuevos de vía (arco/posts/bumper), no por piso/alfombra/muro.
- Hull, relocation, exposure 0.9, audio: sin tocar. No se modificó `shots/qa_ending.png`
  ni los archivos del working tree de otras sesiones.
- `boundX 44,0` y clamp de centro ±41,4: sin cambios.

## Deuda / próximos slices

- **RE-04**: manifiesto de colliders D-5; el camión todavía puede atravesar muebles en
  free play (la ruta y el audit del tren los evitan).
- **RE-05**: re-colocar 9 obstáculos y el cluster sobre la ruta de 229,848; el re-escalado
  de s de RE-02 sigue provisional. Los obstáculos actuales están ocultos en los tests.
- **RE-06**: calibrar warnings/surges/velocidad para la ruta de 229,848 y el arranque en
  s=14; el tren ya corre entero y gana en 30,57 s con obstacles down.
- **RE-10**: relocation del ending sobre el GLB.
- **Arte**: si se quieren traviesas separadas (contradicción 7), re-autorar el paso/largo
  y redefinir el gate 2; si se quiere el arco de pared de vuelta, se puede agregar como
  `depot_arch_wall` (decorado) sin tocar el portal de s=0.
- **Bake**: `assets/shots/toy-bedroom-bake.png` sigue siendo el render del GLB RE-01
  (tramo recto viejo). No se regeneró para no re-exportar el GLB ya medido; se puede
  re-renderizar en un pase de arte.
