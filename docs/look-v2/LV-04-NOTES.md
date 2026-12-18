# LV-04 · Vida ambiental — notas

> Fecha: 2026-12-14 · Base: `55530a1` (LV-03) · Autor: subagente DEV
> Evidencia: `docs/look-v2/LV-04-gate-evidence.json` · Paridad: `docs/look-v2/LV-04-parity.json`
> Board: `shots/look-v2/LV-04/BOARD-lv04.png` · Capturas: `shots/look-v2/LV-04/`

## Qué se construyó

1. **Polvo en la luz (480 partículas).** `src-v2/three/life.js` crea un
   `THREE.Points` con **200** motas en el volumen de la lámpara (elipsoide
   0.36 × 0.30 × 0.36 m recortado por el escritorio y la pared) y **280** en
   el volumen de los cuatro cristales de la ventana (prisma barrido por la
   dirección lunar viva). Cada partícula nace dentro de su volumen, su deriva
   está acotada a ≤1 cm y el `dustAudit()` confirma **0 partículas fuera** en
   las 9 poses. Tamaño en metros, `gl_PointSize` clampado a **4 px**; blending
   aditivo, `depthWrite=false`, sin textura.
2. **Rayos por la ventana (4).** Cuatro prismas de sección superelíptica
   (rectángulo redondeado, 28 segmentos, **224 triángulos** en total), uno por
   cada cristal, construidos desde los `Box3` reales de `window_left/right/
   muntin_h/muntin_v/sill/top` y la dirección `moon.target - moon.position`.
   El alpha es el **cuerpo del volumen** (`|n·v|`, normales suavizadas) × un
   fade de longitud × ruido 2D lento: no hay cono de cartón, ni textura, ni
   borde duro. Los rayos inferiores se acortan a 0.99 m porque mueren en la
   cama; los superiores miden 2.37 m y llegan al suelo.
3. **Cortinas.** Dos paneles plegados a los **costados** del hueco (no tapan
   el vidrio, así no bloquean el rayo) + barra y remates en un solo mesh.
   Malla indexada 26×32 con pliegues estáticos; la animación desplaza z con
   una seno de **9.8 mm de pico (19.6 mm pico a pico)**, períodos **5.0 s** y
   **5.6 s**. Medido sobre un vértice marcador, no estimado.
4. **Plantas.** Dos plantas procedurales de bajo poligonaje (potenciómetro
   cilíndrico + 11/9 hojas curvas con vertex colors) sobre el escritorio y la
   tapa del baúl. Solo las hojas rotan (≤1.15°), el pot no se mueve.
5. **Flicker de lámpara.** `NightRig.update()` modula lámpara, glow y spot con
   una suma normalizada de tres senos (0.21 / 0.57 / 1.13 Hz) a **1.5 % de
   amplitud** (3 % pico a pico peor caso) y el emisivo de la pantalla a 1.2 %.
   No hay componente cerca de 10 Hz.

La vida se crea después del `NightRig`, dentro de `room.group`, y se actualiza
desde `RoomV2.update(camM, carM, dt)`; `view.js` pasa el `dt` real. Los hooks
de QA viven en `window.__lv04` (`particles`, `shafts`, `curtain`, `clearance`,
`screen`, `flicker`, `setEnabled`, `setDust`, `setShafts`, `setCurtains`,
`setPlants`).

## Evidencia medida

| Compuerta | Resultado |
|---|---|
| Frame p95 @1280×720 | **4.6 ms** (p50 4.1, p99 5.3, 0 frames >50 ms) |
| Draws | **630** (LV-03: 612; +18 = 9 draws de vida + 9 casters de sombra). Rampa ≤300 **justificada**: el merge de props es la compuerta de LV-05 (≤250); no-regresión ≤1100. |
| Triángulos | 253 856 (≤300k) |
| Partículas | **480** (200 lámpara / 280 luna); máx **4.0 px**, mín 1.0 px; **0 fuera** de los volúmenes en 9 poses |
| Overdraw | media sobre píxeles cubiertos **1.023×**; p99 **2×**; promedio de pantalla **0.27 %** (≤2.5×) |
| Rayos | **4**; 224 tris; visibles: 41 960 px cambiados, máx Δluma 0.295; **4 bandas** en el perfil; gradiente máx/pico **0.237** (p99 **0.044**; el máximo aislado es el recorte del marco, ≤0.35); hard-edge 0 % |
| Cortinas | pico **9.8 mm** / p-p **19.6 mm**; períodos **4.97 s** y **5.68 s**; 6 915 px de movimiento; **0 intersecciones** con muebles en 9 poses |
| Plantas | **2**; 4 723 px de diferencia on/off; **0 intersecciones**; sway ≤1.15° |
| Flicker | **2.838 % p-p** (≤3 %); paso máximo entre frames 0.063 %; banda 8–12 Hz **0.000067 %**; componente dominante 0.21 Hz |
| Post delta on/off | **0.5 ms p50** (LV-03: 0.6 ms; sin cambio de passes) |
| Payload | **2.76 MB** transfer / 4.92 MB decoded (≤12 MB) |
| Paridad | **9/9**, 0 errores, 0 warnings WebGL |
| Errores | **0** consola/pageerror en capturas, perf y post |

Capturas fijas: las 5 poses del banco (`corner-SW/SE/NW/NE`, `center`) más
`hero`, `side-window`, `window-close` y `lamp-close`. El board
`BOARD-lv04.png` muestra before (LV-03, life off) / after (LV-04, life on)
en hero, side-window, ventana y lámpara. A/B aislados: `rays-on/off`,
`dust-on/off`, `dust-moon-on/off`, `plants-on/off`, `curtain-a/b`,
`shafts-only`.

## Decisiones y límites

1. **Draws 630, no 300.** No es una regresión de LV-04: la vida aporta 9
   draws y ~9 casters de sombra sobre los 612 de LV-03. Los ~575 restantes
   son los meshes del gameplay v1; el plan pone el merge de props en LV-05
   (≤250). Se reporta el número y la justificación en la evidencia; no se
   maquilla el gate.
2. **El polvo se mide rasterizando los sprites reales.** `dustAudit()` proyecta
   las 480 motas con la cámara actual, rasteriza cada disco de ≤4 px en un
   buffer 1280×720 y reporta media/p99/máximo local y el promedio de pantalla.
   No es una estimación analítica: es la geometría de los puntos que se ve.
3. **Los rayos son geometría, no screen-space.** La sección superelíptica
   (exponente 4) conserva la silueta del cristal sin las cuatro caras duras
   del prisma. Las normales se calculan por tangente y se comparten entre
   segmentos, por eso el `|n·v|` es continuo y el borde se apaga solo. El
   `maxGradRatio` final es 0.237 (p99 0.044) y el `hardEdgeFrac` es 0: el
   máximo aislado es el recorte del marco de la ventana, no el borde del rayo.
4. **Las cortinas no tapan el vidrio.** Van de -1.915 a -1.655 m y de -0.225 a
   0.035 m; el hueco es -1.55 a -0.35 m. Así el rayo lunar queda intacto y las
   cortinas no reciben el haz directo (por eso se leen oscuras, como en el
   target). La amplitud reportada es pico a pico del vértice marcador; el pico
   es 9.8 mm y el vaivén 19.6 mm, dentro de 1–2 cm.
5. **Las plantas son arte procedural, no GLB.** 11 y 9 hojas, vertex colors,
   un draw por pot y otro por hojas; el sway es rotación del mesh de hojas
   (el pot no se mueve). La comprobación de clipping usa los `Box3` reales del
   GLB (cama, escritorio, patas, baúl, estantes, lámpara, alféizar) y excluye
   solo la superficie de apoyo.
6. **El flicker no toca la posición de la luz.** Se mantiene el rig de
   LV-02/LV-03 (la lámpara sigue donde estaba); solo se modula intensidad y
   emisivo. La suma de senos está normalizada a [-1,1], así que el peor caso
   es exactamente 3 % p-p y no hay banda de 10 Hz por construcción.
7. **El polvo lunar es sutil a propósito.** 280 motas de 6–13 mm, alfa
   0.30–0.62, sesgadas hacia la ventana. En el frame completo se leen como
   motas, no como nieve; el A/B aislado mide 449 px y 103 specks. Subir más el
   tamaño lo volvería “copos”.
8. **Aprobación del owner: pendiente.** Las compuertas medidas pasan; el look
   de vida ambiental (densidad de polvo, fuerza de los rayos, cortinas) se
   firma mirando `BOARD-lv04.png`, como en LV-02/LV-03.

## Reproducir

```bash
node tools-v2/lv04-captures.cjs
python3 tools-v2/lv04-metrics.py
node tools-v2/lv04-gate.cjs --frames 120
```

El gate re-ejecuta capturas y métricas; `--no-captures` reutiliza las
existentes. `src/index.html` y `dist/` quedan byte-idénticos (hashes
verificados en la compuerta `v1-frozen`).
