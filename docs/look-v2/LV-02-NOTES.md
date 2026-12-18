# LV-02 · Cuarto v2 + look-dev board — notas

> Fecha: 2026-12-11 · Base: `134c92c` (LV-01) · Autor: subagente DEV/arte
> Evidencia: `docs/look-v2/LV-02-gate-evidence.json` · Board: `shots/look-v2/LV-02/BOARD.png`
> Norte visual: `assets/shots/look-v2/target-minimax-h3.png` (aprobado por el owner).

## Qué se construyó

1. **Geometría v2 en metros** (`assets-v2/blender/build_bedroom_v2.py`):
   cuarto 4.64 × 3.84 × 2.20 m (interior 4.40 × 3.60), paredes con hueco de
   ventana + marco/parteluces, biseles de 2–3 segmentos en muebles, sábanas y
   manta como **proxy de tela subdividido** con folds y drape (solidify), vía
   curva Catmull con rieles continuos y **durmientes encastrados** en un solo
   mesh, peluche con volumen (esferas subdivididas + jitter), piso de tablones
   unido en un mesh, techo abierto + plinto/backdrop en runtime.
   Export: `assets-v2/rooms/toy-bedroom-v2.glb` · **1.36 MB** · 57.6k tris ·
   21 materiales · UVs + baseColorFactor.
2. **Bakes PBR desde Blender 5.3/Cycles** (`bake_materials_v2.py`):
   11 familias, 4 pases por familia (DIFFUSE neutral, ROUGHNESS, AO, altura
   EMIT), normal derivada de la altura por diferencias centrales, y **ORM**
   empaquetado (R=AO, G=rough, B=metal) en `postprocess_bakes.py`.
   Formatos WebP (albedo/ORM/AO q90, normal lossless). 1K nativo en las cinco
   superficies héroe (piso, yeso, sábana, manta, alfombra); 512 en el resto.
   Total en disco 5.0 MB; **2.49 MB se cargan** en el frame inicial.
3. **Runtime three r187**:
   - `src-v2/materials.js`: `MeshStandardMaterial`/`MeshPhysicalMaterial` con
     `map`, `normalMap`, `roughnessMap`, `metalnessMap`, `aoMap`; sheen para
     tela/peluche, clearcoat para plástico/metal pintado; ORM con los canales
     que three lee por defecto. PMREM de un gradiente nocturno para sheen.
   - `src-v2/room.js`: parser GLB propio, **merge por material** (37 draws para
     todo el cuarto), plinto + backdrop, cielo/luna detrás de la ventana y
     cutaway por pared (solo la primera pared que cruza ojo→camión).
   - `src-v2/three/boot.js` crea `RoomV2`; `view.js` oculta los meshes del GLB
     v1 (datos de colisión/alturas) y llama al cutaway de la sala v2.
   - Rig nocturno: lámpara cálida 2700 K (`PointLight`), luna fría 6500 K
     (`DirectionalLight` con sombra 2048 y la cruz de los parteluces), hemi
     frío/cálido, rebote de piso, haz aditivo, `AgXToneMapping` exposición 0.62,
     `PCFShadowMap` (ver contradicción 1) y un spot de seguimiento tenue para
     que el camión lea contra el piso.
4. **Board**: `tools-v2/lv02-board.cjs` captura las 5 poses del banco + una
   pose hero a 1280×720; `tools-v2/lv02-metrics.py` compone target-vs-render
   (`board-*.png`, `BOARD.png`) y mide histograma, clipping, saturación y
   contraste camión/piso.

## Evidencia (medida, no estimada)

| Gate | Resultado |
|---|---|
| 5 poses + hero, 0 errores | PASS (`shots/look-v2/LV-02/*.png`) |
| Frame p95 @1280×720 | **3.6 ms** (p50 3.1, p99 3.7) |
| Payload inicial | **4.31 MB transfer** (GLB 1.36 MB + texturas cargadas 2.49 MB + JS/HTML) |
| Texturas en disco / cargadas | 5.0 MB / 2.49 MB (≤8 MB) |
| Draws | **616 totales** (rampa LV-02 ≤1100; cuarto **37** ≤120) |
| Triángulos | 254 858 (≤300k) |
| HUD WCAG | **6.69:1** (mínimo sobre etiquetas con stroke ink) |
| Paridad | **9/9**, traza v1 intacta |
| Histograma | p5 0.06–0.14 · p50 0.21–0.29 · p95 0.44–0.51 · clipping 0% |
| Board | `shots/look-v2/LV-02/BOARD.png` (6 comparaciones) |

## Contradicciones y límites (LV-02-NOTES)

1. **PCFSoftShadowMap ya no existe en three r187.** El plan pide PCF suaves.
   El renderer emite el warning de remoción y cae a PCF. Se usa
   `PCFShadowMap` con 2048 + `normalBias` 0.01. La suavidad real (PCSS/VSM)
   queda para LV-03/LV-05; no se puede cumplir la letra con r187.
2. **La compuerta de saturación §2.3 (≤0.5 % de píxeles con sat >0.9) la
   incumple el propio target aprobado**: `target-minimax-h3.png` mide 4.57 %
   con la misma fórmula (2.18 % si se exige V>0.15). El render mide 0.16–0.87 %
   según pose. `metrics.json` reporta `saturationPlan: false` y
   `saturationTarget: true` (≤1.25× el target). No se baja el gate: se deja
   documentado que el umbral literal contradice el norte visual.
3. **Contraste camión/piso §2.3 ≥3.0:1 no se alcanza** (1.0–1.6:1 medido por
   bounding box). El camión es un juguete azul/rojo sobre piso gris; el target
   tampoco pasa ese ratio con la misma medición. Se mantiene como residual para
   LV-03 (rim/outline por objeto y grade) y no bloquea la legibilidad — el HUD
   sí pasa 6.69:1 y las 5 poses son legibles. No se fuerza un outline global
   (el plan lo retiró).
4. **Draws 616 > 400 de la rampa LV-02**. El cuarto bajó a 37 (merge por
   material), pero el juego (camión, convoy, obstáculos, HUD-world) aporta
   ~579 draws que LV-02 no toca. La compuerta dura del plan para LV-02 (≤400)
   requiere el merge de props de LV-04; la rampa de LV-01/LV-02 se cumple
   (≤1100) y el gate del pedido (≤1100) pasa.
5. **Dos GLB**: el visual v2 (metros, PBR) y el v1 congelado como fuente de
   colisión/alturas. Es deliberado: la paridad 9/9 exige el manifest v1; usar
   los AABBs v2 movía el path 4.7 u en el sample 118. El visual v2 mantiene
   las posiciones v1 (muebles, vía, juguetes) para no mostrar un cuarto
   distinto al que colisiona.
6. **La ventana es arquitectura nueva** (hueco real + parteluces). El target
   la tiene; se adoptó. El “volumen” del haz es un cono aditivo barato, no
   volumétrico real.
7. **Texturas**: el bake de normal de Cycles no captura el bump procedural en
   un bake `NORMAL` plano; se bakea la altura por EMIT y se deriva el normal
   tangente. Está documentado en el script y es reproducible.
8. **Aprobación del owner**: el board queda para firma en
   `docs/look-v2/LOOK-DECISIONS.md`. No se asume aprobado.

## Reproducir

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
  -P assets-v2/blender/build_bedroom_v2.py
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
  -P assets-v2/blender/bake_materials_v2.py
python3 assets-v2/blender/postprocess_bakes.py
node tools-v2/lv02-gate.cjs --frames 60
```

## LV-02c · corrección de orientación, corredor y alturas (2026-12-14)

**Bug medido.** El GLB v2 estaba espejado en Z: `toy_chest` v1 z=+0.35 m →
v2 z=-0.35; `shelf_board_0` +1.745 → -1.745; `bed_frame` +1.28 → -1.28.
La causa es de autoría: v1 escribió los props en Y negativa de Blender (el
exportador Y-up manda +Y a -Z, así que quedan en Z positivo) y v2 copió los
módulos con el signo cambiado. El baúl caía sobre el pase L1 de la ruta.

**Fix reproducible.** `build_bedroom_v2.py` ahora pasa toda posición
compartida por `v1(x, y, z)` (decímetros v1 → metros v2, mismos signos) y
falla el build si un nodo no queda en el Z esperado (`orientation check OK`,
38 nodos) o si una rueda/riel sale de altura (`height check OK`). La tabla
nodo→pos está en `docs/look-v2/LV-02c-orientation.json`: **77 nodos
compartidos, 0 fallas, 0 espejados**, tolerancia 0.02 m. Excepción
documentada: el camión de exhibición se corrió 0.05 m más profundo
(`z 0.70 → 0.75`) para que sus ruedas queden fuera del corredor; X/Y y la
altura coinciden con v1.

**Compuerta nueva de corredor.** `tools-v2/lv02-corridor.cjs` mide los AABB
world (GLB metros + `room.js` z += 0.85) contra la polilínea Catmull de
`LEVELS[0]` y exige **0 props dentro de ±1.8 u (0.09 m)**. Top-10 más
cercanos (m / u): truck 0.110 / 2.20, block_3 0.122 / 2.45, block_2 0.138 /
2.76, block_0 0.139 / 2.78, Torus.001 0.150 / 3.01, duck 0.201 / 4.01,
block_1 0.220 / 4.41, ball 0.261 / 5.23, block_4 0.273 / 5.46, bed 0.299 /
5.97. **0 violaciones.** Tabla completa en
`docs/look-v2/LV-02-corridor.json`.

**Alturas.** GLB v2: piso 0.0000 m, durmiente 0.0125, riel 0.0300; ruedas
del camión de exhibición 0.0000 (gap 0). Runtime: `L1_FLAT.floorTop=0`,
`carY=0`, `tyreGaps=[0,0,0,0]`; `railTop=0.6` y los 4 coches del tren en
`y=0.6` (0 m de desvío). Capturas de perfil:
`shots/look-v2/LV-02/profile-truck.png` y `profile-train.png`. Datos:
`docs/look-v2/LV-02c-heights.json`.

**Board.** 8 capturas: las 6 del banco (incluido hero) + `chest-old-spot`
(el punto exacto del baúl espejado, ahora ruta libre) + `chest-fixed` (baúl
en el lado v1). Las dos nuevas son diagnósticas y no entran al histograma
nocturno.

**Luz.** Al quedar la lámpara en el lado correcto, el rig nocturno se
reajustó para no romper la banda de luma aprobada: point 8.5→4.0,
roomFill 3.2→1.8, hemi 0.7→0.5, environment 0.34→0.28. `lumaP50` queda
0.13–0.35 en las seis poses del banco.

**Evidencia y reproducción.**

```bash
node tools-v2/lv02c-gate.cjs        # LV-02 completo + orientación + corredor + alturas
node tools-v2/lv02c-gate.cjs --no-run   # recompone desde la evidencia existente
```

Resultado: **paridad 9/9** (22 checks, score 4620, 0 errores), **p95 6.3 ms**
(≤16.7), draws 602, 0 errores de página/consola, orientación PASS, corredor
PASS, alturas PASS. Evidencia: `docs/look-v2/LV-02c-gate-evidence.json`.
