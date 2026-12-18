# LV-05a — Hero props, part 1: demolition truck + train

> **Estado:** gate verde (16/16). Falta aprobación del owner en el board.
> **Fecha:** 2026-12-14 · **Base:** `debdd13` (LV-04) · **Evidencia:** `docs/look-v2/LV-05a-gate-evidence.json`
> **Alcance:** camión demoledor, locomotora y vagón. Los 5 obstáculos y los rescatables son **LV-05b** (el LV-05 original se partió al morir por auto-compactación).

---

## Qué se entregó

| Asset | GLB | Tris (asset) | Bytes | Materiales |
|---|---|---:|---:|---|
| Camión demoledor | `assets-v2/heroes/truck.glb` | 26 636 | 988 876 | paint, metal, chrome, glass, rubber, wood, emissive |
| Locomotora | `assets-v2/heroes/train-loco.glb` | 19 284 | 624 688 | paint, metal, chrome, glass, emissive |
| Vagón | `assets-v2/heroes/train-wagon.glb` | 21 332 | 710 336 | body-tint, paint, metal, chrome, glass, wood |

Autoría: `assets-v2/blender/build_heroes_v2.py` (Blender 5.3, metros, Y-up).
El vagón se instancia **3×** en runtime: 26 636 + 19 284 + 3 × 21 332 = **109 916 tris dibujados**.
Texturas: **0 B** (ver “Decisiones”). GLBs: 2.22 MB los tres; ninguno pasa 1 MB.

### Camión (lo que pidió el brief)

- **Metal pintado**: chasis y cabina con bevel real (9 mm de radio en el chasis, 7 mm en el capó), guardabarros redondeados, cabina con parabrisas inclinado, visera, marcos cream en parabrisas y ventanillas, y grilla con listones cromados.
- **Goma con dibujo**: los cuatro neumáticos llevan **12 tacos de banda de rodadura** (dos filas escalonadas) más talón, hombro y aro cromado; se leen en el close-up (`03-wheel`).
- **Cromados**: tanque de combustible con flejes, espejos, aros de faros, tuerca de rueda, punta de escape, baranda de techo, anillo de remolque, bocinas.
- **Faros**: dos lentes emisivos con aro cromado; balizas ámbar delantera y trasera.
- **Biseles y redondeos, no cajas**: cabina en dos volúmenes con hombro redondeado y pilar A inclinado; chasis, faldón y guardabarros con bevel de 3 segmentos; platina delantera con **5 cuchillas en cuña** (perfil triangular, punta cromada) y borde cromado.
- **Cabina con vidrio**: parabrisas + ventanillas laterales con marco; el vidrio es un material físico con clearcoat y emisión tenue.
- **Brazo y bola con cadena**: torreta, anillo, pivot house con 8 pernos, pluma en dos tramos, cilindro hidráulico, contrapeso, 5 eslabones de cadena, collarín y bola de .74 u (idéntica a la v1) con costura cromada.

### Tren

- **Chapa pintada**: caldera azul con 3 flejes de latón, smokebox, puerta con bisagra y manija, chimenea con corona, domo, campana, válvulas, farol emisivo, cabina con techo **abovedado** (esfera achatada), emblemas de cruz en techo y puertas, estribos, pasamanos y quitapiedras con listones.
- **Madera en el piso del vagón**: **6 tablones** con juntas visibles, viga central, flejes de hierro y cabeceras; se lee como piso de madera desde el costado (`05-wagon`).
- **Ruedas con llantas y radios**: llanta oscura + pared cream + 5 radios + aro cromado + buje rojo; en la loco además biela estática.
- **Ventanas con marco**: 3 por lado por vagón y 2 en la cabina de la loco, con marcos cream de cuatro barras que nunca tapan el vidrio.
- Remates: topes, enganches con perilla, pasamanos, estribos, tolva de carbón con 4 trozos, carga regalo en el último vagón (nodo `cargo`, visible solo en el vagón 3).

---

## Integración (cómo entra al juego sin tocar gameplay)

`src-v2/three/heroes.js` es un cargador GLB mínimo (sin GLTFLoader: nodos, POSITION/NORMAL/COLOR_0, índices, factores metallic-roughness, clearcoat, sheen, emisión). Reglas:

1. **Los nodos de la simulación siguen mandando.** `ThreeView.sync()` pasa `state.actors` (`car`, `carObj`, `train`, `obstacles`, `rescues`, `groundAt`); la librería copia matrices de `root/body/arm_yaw/arm_pitch/chain` y de cada carro. El camión, el tren y la bola siguen leyendo `pos/rot/scl` sin cambios.
2. **Los proxies v1 se ocultan, no se borran** (`hideV1`), y dejan de castear sombra. Los que no tienen héroe en este slice (obstáculos, rescatables) siguen visibles con su sombra: por eso 05a no rompe la ambientación del cuarto.
3. **Contact shadows**: un plano con gradiente radial (0.62 de opacidad) bajo el camión y bajo **cada** carro del tren, a ≤ 4 mm del piso. No reemplaza la sombra direccional; la asienta.
4. **Hull intacto**: `HULL_R=2.6`, `BALL_R=.74` no se tocaron. La bola dibujada sale del **mismo nodo `chain`** que usaba la v1, transformando el punto (0, −1.5, 0) por `matrixWorld`: el gate mide **delta 0.0000 m** contra `ballDrawnPos()` en 260 frames con 4 swings, y distancia mínima al centro del camión de **4.27 u** (contrato ≥ 3.34 u).
5. **Rim/outline** queda como experimento apagado (`?rim=1`, `?outline=shell`), tal como pedía el plan: la legibilidad no depende de él.

### Por qué vertex color y no texturas

La livery va en `COLOR_0` + factores PBR reales (metalness 0–1, roughness .1–.88, clearcoat, sheen, emisión). Para un juguete de 23 cm visto a 60–110 px en 720p, un atlas de 1–2 MB no agrega detalle: agrega peso y un sampler. Con 0 B de textura los tres GLBs pesan 2.22 MB y el slice cumple “texturas ≤ 2 MB” sin gastar presupuesto. El dibujo de la goma y los tablones son **geometría**, no mapa, así que sobreviven a cualquier compresión.

---

## Gate (medido, no estimado)

`node tools-v2/lv05a-gate.cjs` — 16/16 PASS, 0 errores de consola/pageerror/WebGL.

| Gate | Medición |
|---|---|
| v1 congelada | `src/index.html` y `dist/rescue-express-v1.html` con sus sha256 de LV-00 |
| GLB ≤ 2 MB | 0.94 / 0.60 / 0.68 MB; 0 open edges |
| Texturas ≤ 2 MB | 0 B, 0 buffers de imagen en los tres GLB |
| Tris ≤ 80k (los dos) | 67 252 authored; 109 916 dibujados (vagón ×3) |
| PBR real | 20 materiales (6 cromo-like): cromo metalness 1.0/roughness .10, goma 0/.88, pintura .28/.30 con clearcoat .55, 2 emisivos > 1 |
| Hull / bola | delta dibujada 0.0000 m; mín. 4.27 u ≥ 3.34 u; 260 muestras, 4 swings |
| Contact shadows | 5 blobs (camión + 4 carros), y = 1.5 mm, opacidad .62 |
| 60 fps | p50 3.0 ms · p95 **3.5 ms** · p99 3.6 ms (1280×720, sin vsync) |
| Draws | héroes 57 (≤120) · total 290 (rampa LV-04 ≤300; 05b cierra 250) |
| Silueta 720p | camión 40 % del box con ΔL 0.28; tren 47 % con ΔL 0.32 |
| Capturas | 11 (`shots/look-v2/LV-05a/`), board vs target |
| Paridad | 9/9 eventos vs el oráculo v1 |
| Payload | 7.16 MB decoded / 4.99 MB transfer (presupuesto 12 MB; GLBs 2.22 MB) |

## Nota posterior (LV-05b)

El contenedor de los tres GLB se reescribió en LV-05b: `COLOR_0` pasó de
UNSIGNED_SHORT VEC4 a UNSIGNED_BYTE VEC3 (alfa 1.0 verificado) para que la
familia de 9 assets entrara en 3 MB. Geometría, normales y topología no
cambiaron; el error máximo de color es 1/512 lineal. Los hashes de esta nota
son los de la entrega de 05a; el mapeo a los hashes vigentes está en
`LV-05a-gate-evidence.json` → `containerRewrite`.

## Reproducir

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
  -P assets-v2/blender/build_heroes_v2.py -- --only truck,train-loco,train-wagon
node tools-v2/lv05a-gate.cjs --frames 120
# sólo recomponer desde capturas existentes:
node tools-v2/lv05a-gate.cjs --no-captures
```

El generador acepta `--only a,b,c`, `--fresh` (manifiesto sin merge) y `--render` (hoja EEVEE en `shots/look-v2/LV-05/blender/`).

## Pendiente

- **LV-05b**: 5 clases de obstáculo + 2 rescatables (los GLBs ya generados por el intento anterior no se commitean acá). Al entrar, el total de draws vuelve a ≤ 250 y el manifiesto recupera las 9 entradas.
- **Decisión de outline/rim**: capturas A/B listas para el owner; por defecto apagado.
- **Aprobación del board**: `shots/look-v2/LV-05a/BOARD-lv05a.png`.
