# RE-05 · Obstáculos como juguetes del cuarto — notas de ejecución (2026-12-11)

Gate: **6/6 PASS** (4 compuertas del plan + clear/win + consola).
Evidencia cruda: `docs/rescue-express-v1/RE-05-gate-evidence.json`.
Harness: `assets/re05-gate-test.cjs` (Playwright 1280×720, `--use-angle=metal`).
Capturas (1280×720): `re05-obstacles-overview.png`, `re05-cluster-before.png`,
`re05-cluster-blast.png`, `re05-verb-roadblock-ram.png`, `re05-verb-barrier-ball.png`,
`re05-verb-widewall-ball.png`, `re05-verb-blockade-cascade.png`,
`re05-verb-drums-area.png`, `re05-toy-scale-train.png`.

## Qué quedó implementado

- **9 obstáculos re-colocados sobre la ruta nueva** (229,848 u medidas). Las filas
  5-8 son el cluster de L1 (3 pilas de bloques + 1 batería de juguete); las filas
  1-4 reparten barrier/widewall/blockade y la fila 9 cierra en un roadblock cerca
  del final. Los `s` viejos (65…217) eran el provisional de RE-02.
- **Las 5 clases viven en L1** con skins del cuarto: roadblock = `buildToyBlocks`
  (bloques + pelota), barrier = `buildToyBook` (cuento gigante), widewall =
  `buildToyBookRow` (fila de 3 pares de cuentos, nuevas), blockade =
  `buildToyTower` (torre de bloques), drums = `buildToyDrumStack` (batería de
  juguete: bombo, redoblante y tom, parches crema, aros amarillos, palillos).
- **Escala de prop ×1,15** en las 5 clases del dormitorio, aplicada al grupo del
  prop en `loadLevel` (no a la física): `o.node.scl=[k,k,k]`, `o.r*=k` y
  `o.pscale=k`. El rectángulo de golpe del brazo (`armStrikeCheck`) también escala
  (`hw/hd × pscale`). Las constantes de gameplay no se tocan: carga 14,
  drums 9/6, strain 34/48, `minRamSpeed 9`, score, momentos, drops.
- **Drops restaurados:** fila 2 `repair` (enseña el rebote de barrier) y fila 4
  `charge` (la herramienta del cluster que viene inmediatamente después). El
  comentario v10 los nombraba pero el array de RE-02 los había perdido.
- **Una batería (1 drum stack) en L1.** Se mantiene radio de explosión 9 y radio
  de daño 6; 9/92,8 = **19,4 % del ancho del cuarto** (≈1/5, como decía el riesgo
  del plan).
- Los nombres de falla del dormitorio ahora dicen "storybook row" y "toy drum kit".

## Layout medido

| Fila | s | Clase | Centro (x,z) | r (×1,15) | Holgura a mueble |
|---|---|---|---|---|---|
| 1 | 55 | roadblock | 20,98, −16,29 | 2,702 | 30,908 (toy chest) |
| 2 | 80 | barrier (repair) | 37,12, −5,48 | 3,105 | 21,853 (toy chest) |
| 3 | 105 | widewall | 23,96, 8,35 | 4,715 | 3,147 (toy chest) |
| 4 | 130 | blockade (charge) | −1,02, 7,49 | 3,565 | 19,061 (toy chest) |
| 5 | 170 | roadblock | −37,79, 12,50 | 2,702 | 18,245 (bed) |
| 6 | 176 | roadblock | −37,08, 18,42 | 2,702 | 12,212 (bed) |
| 7 | 182 | roadblock | −37,28, 24,24 | 2,702 | 5,687 (bed) |
| 8 | 188 | drums | −31,83, 26,33 | 2,645 | 3,726 (bed) |
| 9 | 222 | roadblock | 2,15, 26,00 | 2,702 | 3,748 (bed) |

Holgura = separación entre el AABB mundial del prop (malla visible, `_trueWorldBounds`)
y el rectángulo del manifiesto RE-04. Es conservadora (el AABB rota con el prop).
Mínimo **3,147 ≥ 1,0**. Centro sobre la poli-línea de la ruta: **0,0000** en los 9.

## Cifras del gate (medidas)

| Gate | Medido |
|---|---|
| 1. 9/9 sobre vía, holgura ≥1,0 | **9/9**; clases `barrier,blockade,drums,roadblock,widewall`; ruta 229,848; centro-a-vía **0,0000**; holgura mínima **3,147** (widewall ↔ toy chest); resto 3,7–30,9 |
| 2. cluster de 4 en radio 9 | filas 5-8 = s 170/176/182/188 (3 roadblocks + drums); centroide **(−35,99, 20,37)**; distancias **8,079 / 2,231 / 4,076 / 7,270**; radio **8,079 ≤ 9** |
| 2a. carga en el centroide | **4 targets, 4/4 derribados**, strain 0 (demo geométrica, ver contradicción 1) |
| 2b. carga desde pose legal | pose **(−28,36, 17,97)**, distancias máx **10,90 ≤ 14** (radio real de la carga), **4/4 derribados**, strain 0 |
| 3a. roadblock ← ram | derribado, rubble visible, strain **0**, velocidad de salida **17,9** |
| 3b. barrier ← bola | derribada con el arco real del brazo (hit frame 10), desde 6,2; strain **0** |
| 3c. widewall ← bola | 3 swings reales, **3/3 secciones down**, `standing=false` (orden de contacto 1→2→0 por el rectángulo ancho; cada swing tira una sección) |
| 3d. blockade ← cadena | carga → cascada top→middle→base; `layerIdx=3`, **3/3 capas down**, rubble 3/3, `standing=false`; a frame 8 la capa top ya cayó y las otras dos siguen (cascada visible) |
| 3e. drums ← área 9/6 | bola desde **6,2** (fuera del harm 6): batería + roadblock vecino a **5,84** derribados, **1 explosión**, strain **0**. A **5,0** del drums: +**30** strain, sin stall (protección <70) |
| 4. ram barrier vs bola | ram: **+34 strain**, velocidad forward mínima **−7,32** (rebote), distancia mínima **4,805 = r 3,105 + 1,7** (penetración 0), barrier sigue standing. Bola: barrier down, **strain 0** |
| 5. clear + win | todos los obstáculos down; tren lead **227,96 / 229,85**, **30,74 s**, `won=true`, `failed=false` |
| 6. consola | **0 errores** en boot, demos, clear/win; smoke de L2–L6: 0 errores, solo L1 con `pscale 1,15` |

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **"Cluster de 4 dentro de radio 9" vs radio de la carga.** `CONFIG.items.blastRadius`
   es **14**, no 9; el 9 es el radio de los drums (`CONFIG.drums.blastRadius`). El
   plan mezcla las dos constantes. Se resolvió sin tocar física:
   - el cluster geométrico entra en radio **8,079 ≤ 9** (el número del gate);
   - la demo literal detona la carga en el centroide y da **4/4 con distancia máx 8,079**;
   - en juego real, una pose legal (el auto no puede estar dentro de los colliders)
     a **10,90** del obstáculo más lejano también da **4/4** porque la carga tiene 14.
   El centroide no es una pose legal de estacionamiento (el auto se solapa con los
   colliders); por eso se registran **las dos** demos. Cambiar `blastRadius` a 9
   habría roto el resto de niveles y la regla de drums.
2. **"Filas 5–8" del GDD vs el mix de clases.** El GDD §14 pide el cluster en las
   filas 5-8; el L1 de RE-02 no tenía ni widewall ni drums. Se mantiene el número de
   filas: 5-8 = 3 roadblocks + 1 drums; barrier/widewall/blockade pasan a las filas
   2-4 y la fila 9 es el cierre. Sigue habiendo **9 obstáculos** y las **5 clases**.
3. **El comentario de drops no tenía drops.** El array de RE-02 decía "#2 repair,
   #4 charge" pero ningún obstáculo traía `drop`. Se restauraron los dos campos: sin
   el charge de la fila 4, la tesis del cluster no se puede ejecutar en una partida.
4. **"Se re-escala el prop, no la física".** Se aplicó ×1,15 al grupo visible y se
   dejó que `o.r` y el rectángulo de golpe acompañen (lo que el plan pide). No se
   tocaron blast/harm/strain/score/speed. La escala es uniforme para las 5 clases;
   no se re-escaló la geometría a mano ni se cambió el GLB.
5. **El widewall no es un círculo.** Su collider es un círculo r 4,715 (antes 4,1)
   pero la fila visible mide ±6,0 (antes ±4,95): ya era así a escala 1,0. El brazo
   usa un rectángulo aparte (hw 4,3×1,15, hd 1,6×1,15) que cubre la fila; el círculo
   es solo para el choque del camión. Se documenta para que nadie lea el r como el
   ancho visual.
6. **La demo del centroide no es una pose legal.** Se dispara la carga en el mismo
   frame del teletransporte, antes de que `collidePlayer` empuje al camión. Es una
   demo de medición geométrica; la demo de gameplay es la pose legal (−28,36, 17,97).
7. **El orden de las secciones del widewall no es el que se apunta.** El primer
   contacto del arco puede caer en otra sección (el rectángulo de golpe es ancho);
   el demo apunta a 0/1/2 y el registro da contactos 1→2→0. No es un bug: cada swing
   tira una sección distinta y a los 3 swings `standing=false`. El hint "Wide walls
   need a hit on every section" sigue siendo correcto.
8. **El plan habla de "cuarto de 46 de ancho" en el riesgo de drums.** El cuarto de
   juego mide 92,8 u (el 46 es la unidad cruda del GLB antes del ×2). El radio 9
   cubre **19,4 %** del ancho (≈1/5), que es exactamente la lectura del riesgo.
9. **La fila 1 queda a 11 u del spawn (s=44).** El plan no fija la distancia; se
   mantiene el primer obstáculo a s=55 para que el tutorial lo tenga a la vista. En
   la primera partida el conteo de 6 s del onboarding da margen; en reintentos el
   jugador ya sabe. RE-06 re-calibra la velocidad del tren y puede mover este número.
10. **`o.r` del AABB vs el círculo de falla.** El fail del tren usa `o.s - o.r`
    (escalado ×1,15); el clear/win corrido lo confirma: el tren llega a 227,96 sin
    fallar con todo derribado. No se tocó la regla de falla.

## Invariantes respetadas

- Cámara gameplay 11,5/6,2/50/15/1,6, cutaway, plinto, outline, importador GLB,
  manifiesto de colliders RE-04, clamp `boundX/clampX`, audio, exposición 0,9 y
  física (blast, harm, strain, score, velocidad): **sin tocar**.
- Solo cambió L1 (datos + skins + escala ×1,15 + el rectángulo de golpe del brazo).
  L2–L6 cargan con `pscale 1` y sus skins/sistemas de siempre; smoke de 6 niveles
  con **0 errores** y conteos intactos (11/13/14/15/18).
- El working tree de otra sesión (`RE-02-gate-evidence.json`, `shots/re02-*`,
  `qa_ending.png`, `convoy-t2`) no se tocó ni se stageó.

## Deuda / próximos slices

- **RE-06:** calibrar `convoySpeed`/surges/warnings para el run de 30,74 s y el
  arranque en s=14 del GLB. Los obstáculos ya están sobre la ruta nueva; el primer
  tramo (s=55) y el cierre (s=222) son los puntos a mirar con la velocidad final.
- **RE-07:** HUD/contratos/medallas sobre la escena nueva; los umbrales de medalla
  siguen calibrados a la ruta vieja.
- **Arte:** el widewall se lee como fila de cuentos; si el owner quiere "estantería"
  literal, es un skin nuevo con la misma física. La batería incluye palillos altos
  (AABB 4,97 u): si molesta en cámara, se bajan sin tocar `r`.
- **Pulido opcional:** F3 con los 9 círculos escalados y el AABB de cada prop en una
  captura; el gate 1 ya está medido por script, pero una captura F3 ayudaría a la
  revisión visual. No se agregó para no mezclar debug con la lectura de juguete.
