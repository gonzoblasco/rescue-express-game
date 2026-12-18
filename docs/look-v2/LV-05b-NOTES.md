# LV-05b — Hero props, part 2: 5 obstacle classes + 2 rescue toys

> **Estado:** gate verde (19/19). Falta aprobación del owner en el board (rim y look).
> **Fecha:** 2026-12-14 · **Base:** `5aec28c` (LV-05a) · **Evidencia:** `docs/look-v2/LV-05b-gate-evidence.json`
> **Cierra:** el slice LV-05 completo (05a + 05b). Los draws bajan a 196 y la rampa queda cerrada en 250.

---

## Qué se entregó

| Clase | GLB | Tris | Bytes | Materiales | En L1 |
|---|---|---:|---:|---|---|
| `roadblock` | `obstacle-roadblock.glb` | 3 812 | 121 252 | plastic toy, paper page | ×5 |
| `barrier` | `obstacle-barrier.glb` | 4 476 | 154 328 | plastic toy, paper page | ×1 |
| `widewall` | `obstacle-widewall.glb` | 2 532 | 89 696 | plastic toy, paper page | ×1 (3 secciones) |
| `blockade` | `obstacle-blockade.glb` | 5 080 | 169 224 | plastic toy, paper page | ×1 (3 capas) |
| `drums` | `obstacle-drums.glb` | 11 036 | 287 324 | painted metal, chrome, wood, paper | ×1 |
| `rescue` | `rescue-toy.glb` | 3 704 | 86 060 | plush, plastic, painted metal, emissive mint | ×2 |

Total de la familia (9 assets): **2 937 940 B (2.80 MB)**, **97 892 tris autorales**.
Texturas: **0 B** (livery en `COLOR_0` + factores PBR). Ningún GLB pasa 0.9 MB.

### Lo que hay adentro de cada clase

- **roadblock — libros/bloques.** Base amarilla con bisel, 5 bloques de juguete
  apilados con letras A–E, pelota amarilla con costura naranja y una segunda
  pelota chica, bloque lateral verde. Las letras miran al jugador.
- **barrier — libro-cuento parado.** Tapa trasera roja con bisel, **6 hojas**
  de papel escalonadas en el canto, tapa delantera amarilla con ventana
  ilustrada (sol, colina, marco crema), lomo cilíndrico, cinta señaladora y dos
  libros inclinados a los lados con sus portadas y títulos.
- **widewall — fila de libros.** **3 secciones** independientes (nodo
  `section_0..2`) × 2 libros cada una, con lomo, canto de páginas y título;
  cada sección se cae sola (la sim ya manejaba `sections[].down`).
- **blockade — torre de bloques.** **3 capas** (`layer_base/mid/top`) con 4+4+3
  bloques letrados, losas amarillas entre capas y pelota rosa arriba; cada capa
  se destruye por separado.
- **drums — batería de juguete.** Bombo rojo, tarola azul, tom verde, platillo
  en pie, base cromada, **8 tensores por tambor**, parche de papel, banda
  oscura, emblema de llama y palillos cruzados. Es la clase con más detalle
  porque su silueta es la menos “de bloque”.
- **rescue — pato de peluche.** Cuerpo con chevron de pecho, cabeza, pico en dos
  piezas, ojos con brillo, alas azules, pies, cola, collar teal con chapa y un
  **faro octaédrico emisivo** con anillo flotante.

## Las tres decisiones de 05b

### 1. Orientación: `yaw: 180` en el manifiesto

La sim pone `node.rot = [0, heading, 0]`, y `heading` mapea el **+Z local al
sentido de avance**: el jugador ve la espalda de todo prop. Los modelos están
autorados con la cara legible en +Z (portada, letras, llama). El runtime gira
un grupo de contenido (`hero-content`) 180°, no el root (que la sim controla).
Resultado: portada, letras y llama miran al camión que llega. El `yaw` vive en
`manifest.json` y lo escribe el generador, así un rebuild no lo pierde.

### 2. Presupuesto: de 3.21 MB a 2.80 MB sin tocar la geometría

Blender exporta `COLOR_0` como **UNSIGNED_SHORT VEC4** (8 B/vértice). El alfa es
**1.0 en los 84 732 vértices** (el tool lo verifica y aborta si no), así que
`tools-v2/glb-optimize.cjs` lo reescribe a **UNSIGNED_BYTE VEC3** (3 B/vértice).
Error máximo medido: **1/512 lineal** (≤ 0.5 paso de 8 bits; 0 pasos en sRGB).
`heroes.js` ya decodificaba 5121 normalizado, así que no hay rama nueva en
runtime. Sin este paso la familia no entraba en el presupuesto de 3 MB.

### 3. Draws: la rampa cierra en 196

| | Antes (05a) | Ahora (05b) |
|---|---:|---:|
| Draws totales (p95) | 290 | **195** |
| Draws de héroes | 57 | **95** |
| Tris de escena únicos | ~289k | **240.8k** |

Los 7 assets nuevos **reemplazan** proxies v1 (que costaban más draws que los
GLB): el neto baja 95 draws. Héroes 95 ≤ 120. No hizo falta instancing para
entrar en 250; la geometría y los materiales ya se comparten por template
(`clone(true)` comparte `BufferGeometry` y materiales por familia), que es el
merge real de este kit. Presupuesto de triángulos de escena: 240.8k ≤ 300k.

**Por qué no hay `InstancedMesh`:** el `blockade` y el `widewall` necesitan
visibilidad **por capa/sección** (cada una se cae sola) y el tren anima nodos
por instancia; un batch por primitivo tendría que compactar matrices cada frame
y perdería el hide selectivo. Con 54 draws de margen sobre el gate, el
costo/riesgo no se paga. Queda como palanca para LV-07 si el nivel 2 (11
obstáculos) aprieta: el roadblock —5 instancias, 2 primitivos, sin capas— es
el candidato limpio y ahorraría ~8 draws.

### 4. Bug encontrado y arreglado: proxies v1 fantasma

La auditoría de “¿quedó algún proxy v1 dibujando bajo el héroe?” dio **20
meshes visibles** por nivel. Dos causas:

1. `hiddenFor` ocultaba el mesh de debris pero **no sus hijos** (los tambores
   tienen tapas como hijos) → 5 por roadblock.
2. El espejo three es **plano** (todo cuelga de `view.root`), así que un mesh
   cuyo padre en la sim está oculto igual se dibujaba: los parches de
   **rubble** de todos los obstáculos se veían siempre.

Arreglo: `hiddenFor` empuja el subárbol completo y `view.syncMesh` camina los
padres de la sim para resolver visibilidad efectiva (lo que hacía el renderer
v1). Auditoría final: **0 proxies visibles** con 181 meshes de proxy totales.
Esto también bajó los draws de 203 a 195. (Los cubos naranjas grandes de los
close-ups **no** eran proxies: son decoración del cuarto —se quedan con todos
los héroes ocultos— y se distinguen del `blockade` por la base amarilla y la
posición sobre la vía.)

## Outline / rim: la decisión, con números

A/B sobre **las mismas 5 clases, las mismas poses**, cuatro variantes. La
métrica es la misma de LV-05a: máscara por diferencia contra el mismo frame con
los héroes ocultos; `meanDelta` = separación media de silueta, `interior` =
desvío de luma adentro (¿lee como forma o como calcomanía?).

| Variante | Draws totales | Draws héroes | meanΔ prom. | interior prom. | 5/5 clases |
|---|---:|---:|---:|---:|---:|
| apagado (default) | 202* | 95 | 0.225 | 0.149 | 5/5 |
| `?rim=1` (0.28) | 202* | 95 | **0.237** | **0.156** | 5/5 |
| `?outline=shell` (1.6 px) | 233* | **190** | 0.222 | 0.146 | 5/5 |
| rim + shell | 233* | 190 | 0.235 | 0.155 | 5/5 |

\* draws del frame de captura (1 s de juego); el p95 medido sobre 240 frames es
**195** en default (el mismo número en rim, porque el rim no agrega draws). Con
shell el frame de captura ya marca **233**, y el costo en draws de héroes
(95 → 190) es el que rompe el presupuesto.

**Recomendación: rim ON (0.28), outline OFF.**

- El rim **no cuesta draws** (es un término Fresnel en el material), sube la
  separación media **+0.0117** y el contraste interno **+0.0071**, y se ve en
  las capturas como un borde frío que despega el prop del piso oscuro.
- El shell **duplica los draws de héroes (95 → 190)**, viola el presupuesto de
  120, y **no mejora** la silueta (Δ −0.0036): el borde oscuro se pierde contra
  la noche. Sus 95 shells están cerrados (0 open edges), así que la única razón
  para no encenderlo es el costo, no la integridad.
- El rim queda **apagado por defecto** hasta que el owner lo apruebe con las
  capturas; `?rim=1` lo enciende para revisión. Igual que en 05a: la
  legibilidad no depende de él (las 5 clases pasan sin rim).

## Compuertas (medidas, no estimadas)

`node tools-v2/lv05b-gate.cjs` — **19/19 PASS**, 0 errores.

| Compuerta | Medición |
|---|---|
| v1 congelada | `src/index.html` y `dist/rescue-express-v1.html` con sus sha256 de LV-00 |
| GLB ≤ 3 MB total | **2.802 MB** los 9; máximo por asset 0.86 MB; 0 open edges; sha del manifiesto coincide |
| Texturas ≤ 4 MB | **0 B**, 0 buffers de imagen |
| Tris autorales ≤ 120k | **97 892** (dibujados 159 508 por vagón ×3 y roadblock ×5) |
| PBR | 36 slots / 12 familias: papel 0/0.84, madera 0/0.55, plástico 0/0.26 + clearcoat, metal 0.92/0.30, cromo 1.0/0.10, emisivos > 1; **todos con vertex color** |
| Draws | totales **195** p95 ≤ 250 · héroes **95** ≤ 120 |
| Tris de escena | **240 782** únicos ≤ 300k (el `renderer.info` cuenta el shadow pass aparte) |
| Hull / bola | 260 muestras, 4 swings: mín. 3.94 u ≥ 3.34; delta dibujada 0.00000 m; bola nunca dentro del hull |
| 5/5 clases a 720p | roadblock 315×147 Δ0.255 · barrier 366×282 Δ0.193 · widewall 636×310 Δ0.206 · blockade 353×244 Δ0.328 · drums 271×282 Δ0.145 — **las 5 PASS**; rescate 162×264 Δ0.396 PASS |
| En pantalla a 1 s | 4 clases + rescate proyectados en el primer segundo real de juego |
| Outline/rim | decisión registrada con tabla A/B, shells cerrados, costo en draws |
| 60 fps | p50 3.4 ms · **p95 3.9 ms** · p99 4.1 ms (240 frames, 1280×720, sin vsync) |
| 0 errores | 0 consola, 0 pageerror, 0 warning WebGL |
| Paridad | **9/9** eventos vs el oráculo v1; path 128 samples, score 4620, medalla silver |
| Payload | 7.2 MB decoded / 5.0 MB transfer (presupuesto 12 MB) |
| Sin proxies v1 | **0** visibles sobre 181 meshes de proxy |

### Nota sobre “en 1 s”

La silueta se mide en el **primer frame** (1/60 s) del encuadre de persecución a
22 u, con la clase aislada y el mismo frame sin héroes como referencia. Pasar
en un frame implica pasar en un segundo de mirada; el gate usa el caso más
duro (frame único), no un promedio temporal.

### Deuda declarada

- **Caras verticales de noche:** las tapas/portadas que miran a la cámara
  quedan a ~3–5 % de luma porque la luz clave viene de arriba y atrás. La
  silueta y el material leen (el borde y las tapas superiores reciben luz),
  pero el `barrier` es el caso más oscuro. El rim lo mitiga; la solución plena
  es un fill de cuarto en LV-03 (fuera del alcance de 05b) o subir el albedo
  del papel. Queda anotado para el owner.
- **`drums` es la clase más pesada** (11 036 tris, 287 KB): es la que más
  detalle necesita para no leerse como “una lata”. Si el presupuesto aprieta,
  es la primera candidata a bajar tensores/segmentos.
- **El shatter sigue siendo v1.** Al destruirse, el prop oculta el héroe y vuelve
  a los pedazos planos de la v1 (`debris` + `rubble`), que no comparten el PBR
  del GLB. Se verificó que la restauración funciona (21 meshes v1 visibles tras
  la demolición, héroe oculto, 0 errores) y que el parche de rubble sólo
  aparece cuando corresponde, pero el look del impacto queda desparejo. Es la
  deuda más visible de este slice: haría falta autorar debris PBR por clase o
  un shader de fragmentos. No estaba en la compuerta de LV-05.
- **Contenedor:** el rewrite a COLOR_0 ubyte cambió el sha de **truck/loco/wagon**
  respecto de lo que registró la evidencia de 05a. Es lossless (≤ 1/512), pero
  el asset físico ya no es el mismo archivo; 05a queda anotado con el mapeo.

## Reproducir

```bash
# assets (solo los 7 de 05b)
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
  -P assets-v2/blender/build_heroes_v2.py -- \
  --only obstacle-roadblock,obstacle-barrier,obstacle-widewall,obstacle-blockade,obstacle-drums,rescue-toy
npm run glb:optimize          # reescribe COLOR_0 y actualiza manifest
npm run capture:lv05b         # 01-live-1s + 5 clases (scene + close) + rescate
npm run capture:lv05b:ab      # rim / shell / both para la decisión
npm run gate:lv05b            # 19 compuertas, escribe LV-05b-gate-evidence.json
```

Capturas: `shots/look-v2/LV-05b/` (19 en default, 19 por variante en `ab/`).
Board: `shots/look-v2/LV-05b/BOARD-lv05b.png`.
