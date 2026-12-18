# RE-07 · HUD nuevo, contrato, resultados, medallas — notas de ejecución (2026-12-11)

Gate: **5/5 PASS** (las cinco compuertas del plan), más invariantes medidos y el
riesgo de legibilidad cerrado con 5 capturas y contraste numérico.
Evidencia cruda: `docs/rescue-express-v1/RE-07-gate-evidence.json`.
Harness: `assets/re07-gate-test.cjs` (Playwright 1280×720 + 700×360, `--use-angle=metal`).
Smoke live (teclado real, rescate y resorte): `assets/re07-live-smoke.cjs`.
Base: commit `d97e69a` (RE-06).

Capturas:
- `shots/re07-results-room-1280x720.png` — resultados con el cuarto arrasado de fondo.
- `shots/re07-results-room-700x360.png` — mismo contrato, ventana chica.
- `shots/re07-legibility-{NW,NE,SE,SW,CENTER}.png` — HUD sobre el cuarto real, 4 esquinas + centro.

## Qué quedó implementado

### HUD jerárquico (muere el HUD viejo)

Seis placas de juguete, zonas fijas y jerarquía por tamaño:
- **Pressure** (arriba izquierda): estado `CLEAR / CAUTION / DANGER`, segundos al
  impacto (`tti`), gauge segmentado de 12 celdas y chip `SURGE +N%` / `SURGE IN Ns`.
  Es el elemento más grande del HUD: el tren cerca = peligro.
- **Room Contract** (arriba centro): los 2 objetivos del nivel, visibles desde el
  arranque; nombre del nivel a la derecha; contador de salida del tren cuando aplica.
- **Score** (arriba derecha): score, cadena (`CHAIN n ×m`), barra de ventana de
  cadena y BEST.
- **Strain** (abajo izquierda, arriba): gauge + 8 celdas + estado `OK/HOT/CRITICAL/STALLED`.
- **Spring** (abajo izquierda, abajo): tanque + 8 celdas.
- **Gear** (abajo derecha): carga retenida (`CHARGE`, E) y contador `RESCUES n/total`.

Mueren el panel de clearance, el panel de next-obstacle, el chip de ARM, la barra
de ruta, el minimapa, el velocímetro, el tracker y el objective strip. También
mueren el banner central `TRAIN CLOSING!` y el strip `TRAIN SURGING`: la presión
y el surge viven en la placa de pressure, no en overlays que tapen el juego.
Se adaptó del turn-183 **solo la técnica** de toy-plate skin (placa marrón,
marco crema, rivets, íconos SVG, barras segmentadas); el DOM, la jerarquía y el
contenido son nuevos.

### Contrato del cuarto (2 objetivos, datos)

`LEVELS[i].contracts` declara dos objetivos. L1 usa:
1. `rescueAll` — “RESCUE BOTH TOYS” (rescatá los 2 juguetes varados).
2. `noBoost` — “NO SPRING” (clear sin usar el resorte).

L2–L6 usan `chain3` (cadena ×3) + `noBoost`. La evaluación vive en
`contractMet()` / `contractsMetCount()` / `contractsSnapshot()`.
El HUD los muestra en vivo (check, contador o X si se violan) y RESULTS los
estampa como `met` o `fail` con el texto completo en inglés.

### Rescates (contador real, no decorativo)

El GDD pide “contador de rescates” en el HUD, pero no existía ningún rescate en
el juego. RE-07 agrega el mínimo real: **2 juguetes varados por L1**, fuera de la
línea de carrera, en `(20,-3)` y `(-16,10.6)` (piso abierto, sin muebles; el
primero está a 12,5 u y 10,5 u de las dos pasadas de la ruta, así que exige
desvío). Rescatar:
- suma `CONFIG.rescue.score = 300` al score,
- suelta un kit de reparación en el lugar,
- incrementa `G.score.rescues` / `G.rescue.count` y actualiza HUD y contrato.

El costo es el desvío: el tren no espera. No hay física nueva. Los meshes del
juguete llevan `noOutline=true` para no alterar el invariante de outline.

### Medallas (bronce piso real; plata/oro por contrato)

`medalForRun(level,score,contractsMet)`:
- **Oro**: clear + 2 contratos.
- **Plata**: clear + 1 contrato.
- **Bronce**: clear + `score >= medals.bronze`, con `bronze > 0`.
- **none**: solo si un clear quedara debajo del piso (no ocurre con los datos
  actuales; el mínimo de un clear es la suma base de los 9 obstáculos).

L1: `bronze = 1600` (suma base: 5 roadblocks 500 + barrier 250 + widewall 240+60
+ blockade 300+100 + drums 150). El viejo `bronze:0` murió. Los viejos umbrales
de plata/oro por score (`3400/6500`) quedan solo como campos legacy: la escalera
vigente es la de contratos de GDD §12. `prepareResults()` guarda score y medalla
en `best` por nivel; una partida peor posterior no pisa el best.

### Resultados con el cuarto arrasado

- Cámara de resultados: diorama `[0,35,-16.5] → [0,2,18]` (interior del cuarto
  GLB, mirando la mitad abierta). El overlay es un gradiente a la izquierda, no
  un panel gris; el resto de la pantalla es el cuarto real con escombros, tren y
  muebles.
- Panel compacto a la izquierda: score, medalla, best, stats (obstáculos 9/9,
  cadena, rescates, tiempo), y la lista de contratos con check/X.
- `Next / Retry / Menu` se mantienen; en 700×360 el panel y los botones entran
  sin recorte (`smallViewportOk: true`).

## Cifras del gate (medidas)

| Gate | Medido |
|---|---|
| 1. 0 solapes a 1280×720 y 700×360 | **0** intersecciones y **0** cajas fuera de viewport, en 2 estados × 2 tamaños (arranque y “armed”: chip de surge + hint + teachHint visibles). Cajas medidas: pressure, contract, score, strain, spring, gear, mute, hint, teachHint |
| 2. Contrato visible al iniciar + met/no-met en resultados | Visible: sí; filas `RESCUE BOTH TOYS 0/2` y `NO SPRING`. Sloppy: 2/2 filas `fail`. Perfect: 2/2 filas `met` (Rescue 2/2 + No Spring) |
| 3. Bronce piso > 0, plata +1, oro +2; 3/3 scripted | **Sloppy 2.053 → BRONZE (0 contratos)**; **Medium 4.574 → SILVER (1)**; **Perfect 8.178 → GOLD (2)**. Piso L1 **1600 > 0**. Best guardado: tras una partida sloppy posterior (2.053) el best sigue **8.178 GOLD** |
| 4. 0 strings fuera de inglés | Sweep DOM del HUD + RESULTS: **0 hits** de español. Textos: PRESSURE, ROOM CONTRACT, SCORE, STRAIN, SPRING, GEAR, CHARGE, RESCUES, TRACK CLEARED!, etc. |
| 5. Captura de resultados con cuarto arrasado | `re07-results-room-1280x720.png`. Muestra del fondo fuera del panel (520×331 px): media `[171.3, 143.6, 82.4]`, std `[89.4, 71.2, 56.3]`, rango 2…255 → no es un panel plano/gris |

### Legibilidad (riesgo declarado)

- 5 capturas con HUD sobre el cuarto real: NW, NE, SE, SW, CENTER.
- Contraste WCAG texto/placa (panel `#4B2E1B`): crema **11.02**, sandLight **7.90**,
  accent **8.52**, danger **4.77**, mint **9.81**, dimmed **5.48**. Todos ≥ 4.5;
  “DANGER” es 25 px bold (3:1 le alcanza) y aun así queda en 4.77.
- El color de peligro se subió de `#FF5A26` (3.95) a `#FF7A4A` (4.77) solo en el
  texto; las celdas del gauge conservan el rojo de peligro.

### Invariantes (no tocados)

Medidos en gameplay normal, 1280×720:
`__outlineCount 296` · `__outlinePx 2.5` · exposure `0.9` ·
cámara `dist 11.5 / height 6.2 / fov 50° / lookAhead 15 / lateral 1.6` ·
audio `music 0.6 / sfx 0.8` · `trainY 0.6 = railTop 0.6`.
Los juguetes de rescate llevan `noOutline=true`: sin ese flag el contador subía
a 312 (+16) y el invariante se rompía.

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **“Rescates” en el HUD sin sistema de rescates.** El GDD §8 y §6.h los piden,
   pero ningún slice previo los implementó. Resolución: se implementó el mínimo
   real en RE-07 (2 juguetes, score + drop, contador y contrato). No es un
   contador falso ni una mecánica nueva de física.
2. **“Muere el HUD viejo” enumera clearance/next-obstacle/boost/strain, no
   minimapa/velocímetro/tracker/ARM.** Se retiraron también esos cuatro porque
   no están en la lista de GDD §8 y competían por la mirada. El cooldown del
   brazo ya se lee en la animación/audio del swing; si el owner quiere un pip
   explícito de ARM, es una rebanada posterior, no RE-07.
3. **Bronce era 0 en los datos.** GDD §12 pide piso real ≥ 1. Se fijó
   `bronze = 1600` (suma base de los 9 obstáculos) y se midió el clear flojo en
   **2.053**, por encima del piso. Plata/oro ya no son umbrales de score: son
   contratos, como manda §12.
4. **El primer spot de rescate `(16,-18.2)` estaba al borde del clamp del
   jugador** (`z min -16.4`) y a 0,1 u del radio de trigger desde la ruta: se
   podía rescatar sin desviarse. Se movió a `(20,-3)`, piso abierto y a 12,5 u
   de la pasada 1 y 10,5 u de la pasada 2. Verificado contra el manifiesto de
   RE-04 (sin muebles en ese punto).
5. **`contractsMetCount()` cuenta `noBoost` como “met” antes de terminar la
   partida.** El HUD lo muestra neutral (sin check) y solo lo marca `fail` si se
   usa el resorte; RESULTS evalúa el estado final. Así no se “premia” un
   contrato que todavía se puede perder.
6. **La cámara de resultados vieja encuadraba el camión de cerca.** El gate pide
   el cuarto de fondo; se reemplazó por el diorama fijo. La transición sigue
   usando el exit glide de 1,8 s de la victoria.
7. **“Obstacles demolished” contaba eventos de score (13), no obstáculos (9).**
   `awardScore` suma una vez por sección de widewall y por capa de blockade. El
   panel de resultados ahora usa `failClearedCount()` → 9/9. Es un bug de stat
   preexistente que el panel nuevo dejó a la vista.

## Archivos

- `src/index.html` — DOM/CSS del HUD nuevo, `updatePressureHUD`,
  `updateContractHUD`, `updateGearHUD`, sistema de rescates, `medalForRun`,
  `contractsSnapshot`, cámara de resultados y panel de resultados.
- `assets/re07-gate-test.cjs` — harness de las 5 compuertas + legibilidad + invariantes.
- `assets/re07-live-smoke.cjs` — smoke con teclado real: rescate 1/2, `NO SPRING`
  pasa a `fail` al usar el resorte, 0 errores.
- `docs/rescue-express-v1/RE-07-gate-evidence.json` — evidencia cruda.
- `shots/re07-*` — capturas de evidencia.

## Riesgos cerrados

- **Legibilidad sobre el cuarto real:** 5 capturas + contraste medido.
- **Umbrales de medalla calibrados a rutas viejas:** re-medidos con 3 partidas
  scripted (2.053 / 4.574 / 8.178) y cortes fijados: bronce 1600, plata/oro por
  contrato.
- **Best pisado por una partida peor:** probado (sloppy posterior no pisa 8.178 GOLD).
