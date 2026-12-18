# RESCUE EXPRESS v1 — Plan de build

> Edición nueva. **No** es la línea de pulido turno-131 (muerta por decisión del owner, 2026-12-08).
> Spec que manda: `docs/gdd-v2.md` (+ `docs/gdd-v2-items.md`, 156 ítems; §16 cerrado).
> Este plan no re-diseña el juego: lo corta en slices ejecutables y dice con qué número se cierra cada uno.
> Unidad de estimación: **U = 1 ciclo DEV cerrado con su compuerta y su evidencia escrita**. No se prometen días.

---

## 0. Verificación previa (lo que medí antes de planear)

Todo lo de abajo está verificado en el repo hoy; no es supuesto.

| Hecho | Evidencia |
|---|---|
| `src/index.html` = **10.642 líneas**, motor **WebGL2 propio** | `makeProg()` en `src/index.html:1387`; shaders GLSL `#version 300 es` |
| **El build 130 NO usa three.js**: 0 ocurrencias de `THREE.` | `grep -c 'THREE\.' src/index.html` → 0 |
| three.js r147 existe **solo** en el proto | `assets/proto-room.html:37-38` (`three.min.js` + `GLTFLoader.js`, UMD local) |
| Formato de vértice del motor: `loc0 pos`, `loc1 normal`, `loc2 pos`, `loc3 growth-normal` | `src/index.html:1576-1596` (`geoFromTris`, `mk(0,pos)mk(1,nor)mk(2,pos)mk(3,onor)`) |
| Outline = inverted hull con normales **promediadas por posición** (shell cerrado) | `src/index.html:1505-1524`, acumulador `_acc` en `1581-1590` |
| Outline se elige por heurística: se excluye todo span > 40, alpha<1, floorTex, noSun | `outlineEligible()` `src/index.html:2011-2020` |
| Outline se mide: `window.__outlineCount` / `__outlinePx` | `src/index.html:10444-10445` |
| Colisión = **círculos 2D** `{x,z,r}` + clamp de caja; **no** hay colisión contra triángulos | `collidePlayer()` `src/index.html:8079-8092`; clamp `7255` |
| Contención del jugador = clamp `boundX/boundZ` (46/300 en base; 110/127 en set de dormitorio) | `src/index.html:1114`, `2788`, `3626-3628`, `7255` |
| Cuarto procedural actual: **236 × 226**, muros alto 46, centrado en z=17 | `buildBedroom()` `src/index.html:2390-2405` |
| Ruta L1: x ∈ [−42, 42], z ∈ [−20, 54] (serpentina 3 pasadas) | `LEVELS[0].route` `src/index.html:1135-1150` |
| Alturas del piso L1: `floorTop .14 / rugTop .28 / sleeperTop .64 / railTop .74 / truckY .28 / trainY .74` | `L1_FLAT` `src/index.html:2162-2163` |
| Cámara: dist 11.5, height 6.2, FOV 50, lookAhead 15, lateral 1.6 | `src/index.html:1037` |
| `toy-bedroom.glb`: 510.260 B, **142 nodos, 141 meshes, 11 materiales, 5.912 triángulos, 0 texturas**, ext. `KHR_materials_specular` | parse GLB (chunk JSON) |
| GLB authored a **1 unidad = 10 cm reales** → cuarto 46,4 × 38,4 × 22 u = **4,64 × 3,84 × 2,20 m** | `assets/blender/build_toy_bedroom.py:41` + bounds del GLB |
| El GLB trae **piso de 56 tablas sueltas** + 11 durmientes (x −21…−5) + riel recto de 19 u + arco de depósito + **camión y bola horneados** | nombres de nodo: `plank_r*_x*` (contadas: 56), `sleeper_0..10`, `rail_1/-1` (extent 19), `depot_arch` x=−21,6, `truck_body/cab/wheel_0..3`, `ball` x=7,5 |
| El camión horneado mide **5,9 u** (body 5,0 + cab solapada); el camión del motor mide **4,64 u** | extents del GLB vs `boxGeo(2.34,.14,4.64)` `src/index.html:2278` |
| `package.json` declara `three ^0.160.0` y **nadie lo importa** | `package.json` + 0 `import` en `src/` |

### Tres correcciones a las premisas del pedido

1. **«Motor three.js del build 130» — falso.** El build 130 es un motor WebGL2 escrito a mano (`makeProg`, VAOs propios, outline propio). three.js está en el proto, no en el juego. Esto no invalida la dirección; cambia **quién carga el GLB**: hay que escribir un importador contra el formato de vértice del motor, no usar `GLTFLoader`.
2. **«glb cargado en el motor» no es un `loader.load()`.** El motor no tiene parser de glTF ni sabe de materiales PBR. El importador es trabajo real (§3, RE-01), no una línea.
3. **«Colisión contra geometría GLB» no es el riesgo que parece.** El motor no colisiona contra triángulos: colisiona círculos 2D + clamp de caja. El cuarto importado **no necesita malla de colisión**; necesita un **manifiesto de colliders** (círculos por mueble) y un clamp derivado del caparazón. Eso baja el costo de RE-04 de "física nueva" a "datos + verificación".

### El conflicto que el pedido no anticipa (y que define el plan)

El GLB está modelado como **diorama de exhibición**, no como nivel:

- La vía del GLB es un **tramo recto de 19 u** (x −21…−5, z=4.5) con bumper y arco de depósito. La ruta jugable de L1 es una **serpentina de 3 pasadas** con footprint **84 × 74**. No coinciden ni en forma ni en tamaño.
- El **camión está horneado y estacionado sobre la alfombra** (x≈4, z≈7), fuera de la vía, junto a la bola.
- El cuarto mide **46,4 × 38,4**, la ruta necesita **84 × 74**. **La ruta no entra en el cuarto.**

Consecuencia directa: **RE-01 no puede ser "cargar el GLB y meter la ruta actual adentro".** Hay que fijar primero el contrato de espacio (D-1) y re-autorar la vía y la ruta contra el cuarto real. Ese es el primer trabajo, no el último.

---

## 1. Decisión de arquitectura: un solo motor, el del build 130

**Se conserva el motor del build 130 y se le escribe un importador de GLB.** Se descarta portar el gameplay a three.js.

Por qué (medible, no gusto):

- El gameplay validado (tren, camión, bola, strain, cargas, scoring, 5 estados de audio, HUD, relocation, cámara) vive en 10.642 líneas acopladas a ese renderer. Portarlo a three.js es reescribir el juego, no migrarlo.
- El **outline** del motor depende de un atributo que hoy se calcula al construir la geometría (`onor`, normales promediadas por posición). three.js no lo tiene: se reconstruye igual, pero **del lado del importador** es una función, del lado de three es un pipeline nuevo.
- El proto `assets/proto-room.html` **ya probó** que el GLB carga y se ve en WebGL (0 errores Playwright), pero **no tiene gameplay**. Sirve como referencia visual y como banco de pruebas del importador, no como base del juego.

Lo que hay que construir una vez (RE-01): parser GLB mínimo (JSON + BIN, sin dependencias) → triángulos → `pos/nor/pos/onor` → VAO → material → rol de paleta. Es un archivo, no una arquitectura.

**Rechazado:** portar gameplay a three r147. Costo ≈ reescribir todo el juego; beneficio = un loader gratis. Mala relación.

---

## 2. Contrato numérico de integración (se fija antes de tocar código)

### D-1 · Escala: GLB × 2,0 (1 unidad de motor = 5 cm reales)

| Magnitud | GLB (×1) | ×2,0 (mundo del motor) | Referencia del motor |
|---|---|---|---|
| Ancho del cuarto | 46,4 | **92,8** (x ±46,4) | `boundX` 46 → el cuarto **es** la caja de juego |
| Profundidad | 38,4 | **76,8** (z −21,4…55,4 con centro 17) | cuarto procedural 226 de fondo |
| Alto de muros | 22,0 | **44,0** | 46 |
| Cama (largo) | 20,0 | **40,0** | — |
| Camión del motor | — | **4,64** (no se escala) | 4,64 |
| Cama : camión | — | **8,6 ×** | real ≈ 8,7 × (2 m vs 23 cm) ✓ |

×2,0 es el único factor que deja **la proporción cama/camión correcta** (8,6×) y **el cuarto igual a la caja de juego** (±46,4 vs bound 46). No es un número elegido: sale de 236/46,4 ≈ 5,0 para el cuarto procedural, y de que el motor ya dibuja el mueble grande a `node scale 2` (`src/index.html:2795`).

**La escala se hornea en los vértices al importar, no se aplica como transform de nodo.** El motor calcula `geo.bb` sobre la posición local (`src/index.html:1591`) y de ahí salen el corte de span del outline y los radios de collider: si el ×2 vive en la matriz del nodo, `bb` mide 46,4 y todo lo derivado (outline, collider, clamp) queda a media escala. Esto **contradice a propósito** la nota de T2 ("escala via transform de nodo, no rebuild"): ahí se escalaba un cuarto existente; acá se importa geometría nueva y se hornea en el importador.

Consecuencias que el gate debe medir, no asumir:
- La ruta (±42 × −20…54) **entra justa** en 92,8 × 76,8: margen 4,4 en x y **1,4 en z**. Con medio camión (2,3) la ruta tiene que replegarse a **x ±40, z −18…52** (RE-03).
- `boundX` baja de 46 a **44,0** (= 46,4 − medio camión 2,3) y `boundZ` se deriva del caparazón.

### D-2 · Encuadre: la cámara ya no cabe — se resuelve con cutaway, no bajando la cámara

Con el cuarto = caja de juego, el ojo de cámara necesita **x ≤ 42 + 11,5 + 1,6 = 55,1** y el caparazón llega a **46,4**: déficit **8,7 u**, medido. No es un caso de borde: pasa en cada giro de la serpentina. Tres salidas:

| Opción | Qué toca | Costo | Veredicto |
|---|---|---|---|
| (a) **Cutaway de muro cercano** (cull/fade del muro entre cámara y camión, máx. 2 muros) | 1 regla de render | 0,5 U | **Elegida**: conserva el invariante 11,5/6,2/50/15/1,6 y da lectura de casa de muñecas |
| (b) Bajar cámara a dist 9,0 / height 5,4 | rompe invariante §13 | 1 U + re-medición | **Fallback débil**: con 9,0 el ojo aún pide 52,6 > 46,4. Solo sirve si además se repliega la ruta a x ±30, lo que recorta el nivel |
| (c) Cámara isométrica fija | cambia el género de control | 2 U | Rechazada: mata el "sigue-carril" |

Regla de (a): el muro se oculta solo si está entre ojo y camión; nunca se ocultan dos muros adyacentes; el borde cortado se cubre con la banda de zócalo. **El corte no puede mostrar vacío:** el cuarto necesita un **plinto exterior** (geometría nueva mínima, `floor_base` del GLB extendido) o el fondo se cubre con el backdrop del diorama. Gate: **0 frames de una vuelta completa con el ojo fuera del caparazón** (aserción de debug), **0 frames con vacío visible** en el corte, y captura de los 4 giros.

### D-3 · Vía: el GLB no trae nivel, trae un tramo

El tramo recto de 19 u se **excluye** en RE-01 (`rail_*`, `sleeper_*`, `track_bumper`, `depot_arch`). En RE-03 la vía se re-autora en Blender **sobre la ruta de `LEVELS`**, y el `depot_arch` vuelve como **estación de salida del Rescue Express** en s=0 (la ficción ya está horneada: el arco es el depósito).

### D-4 · Camión: se excluye el horneado, se queda el del motor

El camión del GLB mide **5,9 u** y está estacionado fuera de la vía, con ruedas sueltas sin rig. El del motor mide **4,64 u** y tiene física, strain, boost, bola y hull. RE-01 excluye `truck_*` y `ball*`. Un swap visual solo se acepta si se **re-autora a 4,64** y pasa el gate de RE-02 (si no, se queda el del motor: el dueño prueba, no modela).

### D-5 · Colisión: manifiesto, no malla

`collidePlayer()` resuelve círculos `{x,z,r}` contra radio de jugador **1,7**; los muros no colisionan, contienen por clamp. Por lo tanto RE-04 entrega una tabla:

| Mueble (nodo GLB) | Collider | Radio (×2,0) |
|---|---|---|
| `bed_frame` + `bed_headboard` | 1 círculo | ~20,0 (caja 40 × 20) |
| `desk_top` + patas | 1 círculo | ~9,0 |
| `shelf_*` / `toy_chest` | 1 círculo c/u | ~6,0 / ~5,0 |
| `duck_*`, `lamp_*`, `pencil_cup` | decorativo, sin collider | 0 |
| caparazón (4 muros) | clamp | `boundX 44,0` |

Gate: F3 (vista de colliders, `src/index.html:9080`) muestra **N círculos = N muebles sólidos**, y un guion de choque contra cada uno no penetra (`dist ≥ r + 1,7`).

---

## 3. Slices

17 slices, 6 hitos. Cada slice cierra con gate medible y evidencia en `docs/gdd-v2-items.md`.
`Escribe` = DEV (gpt-oss:120b por pipeline) · `Arte` = STUDIO (Blender/Draw Things) · `Revisa` = CRITIC.

### Hito M1 — El cuarto real, jugable

#### RE-01 · Importador GLB → motor
- **Objetivo:** parser GLB sin dependencias (JSON+BIN, nodos, meshes, accessors) → geometría en el formato del motor (`pos`, `nor`, `pos`, `onor` con normales promediadas por posición) + 11 materiales mapeados a rol de paleta v16.
- **Depende:** —
- **Escribe:** DEV · **Revisa:** CRITIC · **Arte:** —
- **Gate:**
  1. 141 meshes importados, **5.912 ± 0 triángulos**, 11 materiales; contadores en `window.__roomImport`. La escala ×2 está **horneada en los vértices** (`geo.bb` del cuarto = 92,8, no 46,4).
  2. 0 errores de consola, 0 warnings de WebGL en 10 s con el cuarto solo.
  3. Color: `baseColorFactor` (lineal) → hex sRGB; **ΔE ≤ 3** contra los 8 hex de la paleta v16 para los 8 materiales con rol (los 3 restantes: mapeo explícito).
  4. Outline: `__outlineCount` registrado; **0 meshes de piso/alfombra/muro en el conteo**; 56 tablas + 11 durmientes **no** se outlinear.
  5. Draw calls del cuarto ≤ **150** (o ≤ 90 si se fusionan las 56 tablas en 1 mesh, recomendado).
  6. Frame time a 1280×720 ≤ baseline + 2,0 ms.
- **Riesgo:**
  - `KHR_materials_specular` sin soporte → se ignora el especular y se toma `baseColorFactor`; si el look queda plano, se compensa con el fill de T1 (no con exposición: lección T130).
  - **La heurística `outlineEligible` no sirve al importar** (medido con los extents del GLB ×2): los muros y el piso (92,8) **salen bien** por el corte de span>40, pero la **alfombra (36) y las 56 tablas (~10) entran** → piso rayado de tinta sobre una superficie que §10 declara excluida. Peor: la **cama mide exactamente 40** → pasa por un pelo y se cae del outline con 1 u de diferencia. Cierre: flag `outline` por nodo autoral (lista de nombres) en vez de span, con `__outlineCount` como gate.
  - `onor` promediado por posición en geometría con muchas piezas coplanares puede abrir el shell en esquinas duras → si aparece, se subdivide el promedio por normal (no se toca el grosor de 2,5 px).

#### RE-02 · Cuarto integrado y camión manejable (mínimo jugable real)
- **Objetivo:** el GLB reemplaza `buildBedroom()`; escala ×2,0; exclusiones D-3/D-4; `L1_FLAT` re-derivado del GLB; bounds y encuadre D-2; camión del motor manejable dentro del cuarto real.
- **Depende:** RE-01
- **Escribe:** DEV · **Revisa:** CRITIC · **Arte:** 0,5
- **Gate:**
  1. **0 referencias a `buildBedroom()`** en runtime (room viene del GLB); captura del cuarto real en 4 esquinas + centro, 1280×720.
  2. Alturas: ruedas del camión apoyadas en el piso del GLB, **desvío ≤ 2 cm** (medido en la captura y por `truckY`); tren sin flotar ni hundirse en `railTop`.
  3. 30 s de conducción con input scripted: **el camión no sale del caparazón**, no atraviesa muro, no cae.
  4. **Containment de cámara:** una vuelta completa por la ruta, 0 frames con el ojo fuera del cuarto y 0 frames con vacío visible en el corte.
  5. 0 errores de consola; `boundX` nuevo registrado junto al viejo (46 → 44,0).
- **Riesgo:**
  - **Alturas acopladas**: `L1_FLAT` es una cadena (piso → alfombra → durmiente → riel → tren). Si una queda 2 cm corrida, el camión se entierra (bug ya visto: "camión des-enterrado", T3). Cierre: tabla de alturas derivada del GLB y captura de perfil.
  - **Muros opacos sin cutaway** → primera vuelta con el ojo afuera = pantalla de muro. Cierre: D-2(a) implementado en este slice, no después.
  - El cuarto es más chico que el procedural (92,8 vs 236): el `staging ring 62–86` de §13 puede quedar fuera de cuadro. Se re-mide y se registra el valor nuevo; **no** se estira el cuarto para conservar el número.

### Hito M2 — La vía y el peso

#### RE-03 · Vía del cuarto + ruta re-autorada
- **Objetivo:** vía autorada en Blender sobre la ruta vigente (durmientes, rieles, bumper), `depot_arch` como estación de salida; muere la vía procedural; ruta replegada a `x ±40, z −18…52`.
- **Depende:** RE-01, RE-02
- **Escribe:** DEV · **Arte:** 1,0 · **Revisa:** CRITIC
- **Gate:**
  1. 24 muestras: desvío entre el centro de vía del GLB y `routeAt(s)` **≤ 0,5 u**.
  2. Durmiente bajo cada muestra (24/24), sin huecos.
  3. Vía vs muebles: holgura **≥ 1,2 u** a cama/escritorio/estante en todo el recorrido.
  4. Nivel completable: tren recorre s=0 → final sin tocar muro ni mueble; 0 errores.
  5. Captura de la salida del depósito (arco del GLB) con el tren adentro.
  6. **Corredor libre de props (enmienda 2026-12-10, inventario turn-183):** 0 props de piso dentro de **±1,8 u del centroline** en todo el recorrido — medido hoy: `block_3` a **0,08 u**, `Torus.001` a **0,02 u**, `block_0` a **1,40 u** (borde de vía 3,6 u). Sin este gate, RE-04 bloquea el nivel al poner colliders.
- **Riesgo:**
  - Re-autorar la vía en Blender exige **re-exportar el GLB** y volver a correr RE-01 → si el pipeline no es idempotente, se rompe el importador. Cierre: export reproducible por script (`build_toy_bedroom.py` ya lo es) y diff de nodos entre export y export.
  - Curvas cerradas de la serpentina con riel de caja → quiebres visibles. Cierre: riel por segmentos Catmull (`catmull()` ya existe, `src/index.html:3474`) y captura de los 4 giros.
  - La ruta replegada acorta el nivel (~200 → ~150 u de arco): la velocidad 7,0 y los 9 obstáculos quedan largos. Se re-calibra en RE-05/RE-06 con número, no a ojo.

#### RE-04 · Colisión y contención
- **Objetivo:** manifiesto de colliders por mueble (D-5), clamp derivado del caparazón, `positionBigFurniture` neutro.
- **Depende:** RE-02, RE-03
- **Escribe:** DEV · **Arte:** 0,5
- **Gate:**
  1. F3 muestra **N círculos = N sólidos** del manifiesto (tabla D-5), sin círculos huérfanos. Manifiesto **por nodo/grupo** con rectángulos para muebles alargados y lista explícita de decoración sin collider (enmienda 2026-12-10).
  2. Choque scripted contra cada sólido: **penetración 0** (`dist ≥ r + 1,7`), 6/6.
  3. 60 s de input aleatorio: el camión nunca sale de bounds; 0 NaN en posición/velocidad.
  4. El escombro no genera collider (se atraviesa más lento, no se bloquea) — verificado con F3 durante un derribo.
- **Riesgo:**
  - Radios de círculo vs muebles alargados (cama 40 × 20) → círculo grande = el camión "choca en el aire" al pasar cerca. Cierre: 2 círculos por mueble alargado, o cápsula; gate = captura F3 con el camión rozando la cama.
  - El clamp es la única contención: si `boundX` queda 1 u largo, el camión se ve **dentro del muro**. Cierre: derivar de la malla, no del número a mano.

### Hito M3 — El nivel completo

#### RE-05 · Obstáculos como juguetes del cuarto
- **Objetivo:** las 5 clases (§6.d) vestidas con props del cuarto, 9 obstáculos sobre la ruta nueva, cluster de 4 dentro del radio de una carga (tesis de L1).
- **Depende:** RE-04
- **Escribe:** DEV · **Arte:** 1,0
- **Gate:**
  1. 9/9 obstáculos sobre la vía, sin solaparse con muebles (holgura ≥ 1,0).
  2. Cluster de 4 dentro de radio 9 (una carga los limpia) — verificado por demo scripted, cifra en la ficha.
  3. Cada clase se derriba con su verbo: ram (roadblock), bola (barrier/widewall), cadena (blockade), área 9/6 (drums); 5/5 demos.
  4. Ram a barrier rebota y suma strain; bola no suma strain. Números registrados.
- **Riesgo:**
  - Escala: obstáculo de 4 u en un cuarto de 92,8 se lee chico → se re-escala el prop, no la física (`r` del collider acompaña).
  - Drums radio 9 en un cuarto de 46 de ancho: **el radio de explosión cubre 1/5 del cuarto**. Se mantiene la regla y se baja el número de tambores por nivel; se registra.

#### RE-06 · El Rescue Express sobre la vía nueva
- **Objetivo:** tren/locomotora + vagones corriendo la ruta del cuarto, warnings 14/6 s, surges +8…15 % con aviso 2 s, derrota instantánea.
- **Depende:** RE-03
- **Escribe:** DEV · **Arte:** 0,5
- **Gate:**
  1. Tren recorre s=0 → final en **N s** (cifra declarada), sin desviarse de la vía (≤ 0,3 u).
  2. Warning caución a 14 s y peligro a 6 s (medido por log de eventos con timestamps).
  3. Surge dentro de [8 %, 15 %] en 3/3 disparos, aviso 2 s ±0,2.
  4. Contacto con obstáculo en pie → derrota en el mismo frame; 0 errores.
  5. Lectura de juguete: captura del tren en el cuarto a 1280×720 (tren azul #2B6FD6 sobre riel del GLB).
- **Riesgo:**
  - El tren viene con `trainY .74` del piso procedural; si `L1_FLAT` cambió en RE-02, las ruedas flotan. Cierre: `trainY` derivado de `railTop` del GLB y captura de perfil.
  - Surge + curva cerrada → el tren "corta" la curva visualmente. Cierre: muestreo por arco, no por frame.

#### RE-07 · HUD nuevo, contrato, resultados, medallas
- **Objetivo:** HUD jerárquico (presión, score+cadena, resorte, strain, cargas, rescates, contrato), resultados con cuarto arrasado de fondo, bronce = piso real, best guardado. **Muere el HUD viejo.**
- **Depende:** RE-05, RE-06
- **Escribe:** DEV · **Arte:** 0,5
- **Gate:**
  1. 1280×720 **y** 700×360: 0 solapes (caja de cada elemento vs caja de cada otro, 0 intersecciones).
  2. Contrato visible al iniciar y marcado cumplido/no cumplido en resultados (2 objetivos).
  3. Bronce ≥ 1 con clear (piso > 0), plata = +1 contrato, oro = +2; 3/3 verificados por partida scripted.
  4. 0 strings de juego fuera de inglés (sweep sobre el DOM del HUD).
  5. Captura de resultados con el cuarto arrasado de fondo (no un panel gris).
- **Riesgo:**
  - HUD nuevo sobre escena nueva: la legibilidad se juzga sobre el cuarto real, no sobre el procedural. Cierre: capturas en las 4 esquinas + centro, contraste medido.
  - El score viejo está calibrado a rutas de 200 u; con ruta de 150 u los umbrales de medalla cambian. Cierre: re-medir 3 partidas (floja/media/perfecta) y fijar los cortes con esas cifras.

#### RE-08 · Audio de juguete (5 estados + respuestas)
- **Objetivo:** re-caracterización (silbato, claxon de juguete, caja de música), agudos fuera, y respuesta distinta por input (golpe limpio ≠ fallado ≠ rebote ≠ resorte en vacío).
- **Depende:** RE-06
- **Escribe:** DEV · **Revisa:** CRITIC (+ escucha del owner)
- **Gate:**
  1. 5/5 estados disparan (menu/play/danger/win/ending) con log `music started: <state>`, 0 errores en 15 s de juego.
  2. 4 respuestas distinguibles: 4 archivos de captura de audio o 4 firmas espectrales distintas (no "suenan igual").
  3. `wheelTick` re-verificado (gate 8 del RUNBOOK).
  4. Win = caja de música, sin sirena: revisión del owner por escucha (única compuerta subjetiva del plan, declarada como tal).
- **Riesgo:**
  - Audio 100 % procedural ya validado: el riesgo es **regresión**, no construcción. Cierre: 5 estados antes/después con la misma partida scripted.

### Hito M4 — El cuento (v1 publicable)

#### RE-09 · Menús como páginas + logo Rescue Express
- **Objetivo:** intro, título, how to play, settings, stage select 3D con miniaturas del cuarto real (fotografiadas de la escena); logo en vocabulario rescue (resorte/tren), nunca militar.
- **Depende:** RE-07
- **Escribe:** DEV · **Arte:** 1,0
- **Gate:**
  1. Navegación completa INTRO → TITLE → HOWTO → SELECT → PLAY → RESULTS → SELECT sin callejones sin salida.
  2. 1280×720 y 700×360: heading/Back visibles y sin cubrimiento (el fix de T6).
  3. Miniaturas generadas desde la escena real (no arte suelto), 1 por cuarto, con el cuarto del GLB.
  4. 0 errores de consola en el recorrido completo.
- **Riesgo:** las miniaturas dependen de que el cuarto esté cerrado (RE-02..RE-06): si un cuarto cambia, se re-fotografía. Cierre: script de captura por cuarto, no capturas a mano.

#### RE-10 · Final agridulce, sin texto
- **Objetivo:** el cuarto arrasado permanece; el paquete lo resarce **solo en silueta**; caja de música tenue; cero texto; créditos como páginas.
- **Depende:** RE-09
- **Escribe:** DEV · **Arte:** 0,5
- **Gate:**
  1. 0 strings en pantalla durante el ending (aserción sobre el DOM y sobre el canvas de texto).
  2. Silueta del paquete visible y **nunca** nombrada ni mostrada de frente; 1 sola siembra en L1 (perfil) verificada por captura.
  3. Relocation: **11/11** props re-ensayados con restauración exacta (`restoreEndingProps`, `src/index.html:6234`); 0 props flotando.
  4. Duración del ending declarada y medida; música de cierre sin cortes (medido en el archivo de audio).
- **Riesgo:**
  - Escala nueva → los 11 candidatos de relocation cambian de distancia ojo-superficie (≥ 6 m medido antes). Cierre: re-medir el mínimo en la escena nueva y registrar el valor.
  - "Agridulce" es juicio: se fija como **contrato de hechos** (cuarto arrasado visible + caja de música + silueta), no como adjetivo.

#### RE-11 · QA v1 + empaquetado
- **Objetivo:** full-run del cuarto real con las compuertas del RUNBOOK, video, y build de entrega.
- **Depende:** RE-01…RE-10
- **Escribe:** DEV
- **Gate:**
  1. Compuertas del RUNBOOK: **todas PASS** con evidencia cruda (capturas + logs), 0 errores de consola acumulados.
  2. Regresión declarada y medida: exposure 0.9 · outline 2,5 px @720 con conteo · hull 2,6 + radio · relocation 11/11 · cámara 11,5/6,2/50/15/1,6 (o el valor re-derivado en D-2, documentado).
  3. Build de entrega reproducible con **un comando**; abre desde `file://` sin servidor (la tradición del proyecto, con GLB embebido base64) **y** desde `127.0.0.1`.
  4. Peso del artefacto declarado (hoy: 587 KB HTML + 510 KB GLB → ~1,3 MB con base64; se registra el número real).
- **Riesgo:**
  - Base64 del GLB infla el HTML ~33 % (510 → 680 KB). Con 6 cuartos, **6 × 680 KB en un archivo** = ~5 MB. Cierre: un archivo por cuarto, cargado por nivel, no todo embebido en el índice.

### Hito M5 — La casa (5 cuartos)

Cada cuarto repite el vertical ya probado. **No hay ingeniería nueva**; hay arte + datos + gate.

#### RE-12 · Playroom · RE-13 · Kitchen · RE-14 · Study · RE-15 · Basement · RE-16 · Garden
- **Objetivo (cada uno):** cuarto en Blender (1:20, low-poly, paleta v16), importado, colliders, vía, obstáculos, tesis de §9, contrato del cuarto.
- **Depende:** RE-11 (y en cadena el anterior)
- **Escribe:** DEV 2 U · **Arte:** 2,0 · **Revisa:** CRITIC
- **Gate (idéntico por cuarto, para que sea comparable):**
  1. Cuarto carga con **0 errores** y **≤ 150 draw calls** / ≤ baseline + 2 ms.
  2. Vía: 24 muestras, desvío ≤ 0,5 u; holgura a muebles ≥ 1,2 u.
  3. Nivel completable de punta a punta; tesis del cuarto demostrada en 1 captura + 1 cifra (ej. L3: widewall abierto por columnas, rescate 2/2).
  4. Contrato del cuarto cumplible (1 partida lo cumple, 1 no).
  5. `ASSETS.md` con la fila del cuarto (fuente, licencia, fecha, dónde se usa).
- **Riesgo:**
  - **El costo real es arte, no código.** Si el pipeline Blender exige cirugía por cuarto, cada uno sube de 2 a 3 U (ver §5).
  - Garden es el único exterior (cielo de día, nubes): iluminación distinta al resto → se valida aparte, no se copia el setup de interior.

### Hito M6 — Cierre

#### RE-17 · QA full-run de los 6 cuartos
- **Objetivo:** regresión completa, video, entrega.
- **Depende:** RE-12…RE-16
- **Escribe:** DEV 2 U · **Arte:** 0,5
- **Gate:** compuertas RUNBOOK 6/6 cuartos PASS; invariantes de §13 re-medidos; 0 errores; peso por cuarto declarado; video full-run.

---

## 4. Riesgos

### Los tres que el pedido sospechaba

| Sospecha | Veredicto | Qué es en realidad | Dónde se cierra |
|---|---|---|---|
| Carga del GLB en el motor | **Confirmado, y es el trabajo mayor de RE-01** | El motor no tiene loader ni PBR: parser + `onor` + materiales + rol de paleta | RE-01 gate 1-3 |
| Colisión contra geometría GLB | **No es el riesgo** | El motor colisiona círculos 2D + clamp; el cuarto no necesita malla de colisión, necesita manifiesto | RE-04 gate 1-2 |
| Performance del outline sobre meshes del GLB | **No es el riesgo** | 141 meshes × 2 draws con 5.912 triángulos es trivial. El riesgo real es **draw calls** (141 nodos sueltos, 56 tablas) y el **shadow pass** con `cast` | RE-01 gate 5-6 |

### Los que sí muerden (por orden de peligro)

| # | Riesgo | Por qué duele | Cierre medible |
|---|---|---|---|
| R1 | **Escala/contrato de espacio** | El GLB es 5× más chico que el cuarto procedural y de proporción distinta; la ruta no entra | D-1 (×2,0) + RE-03 gate 1-3 |
| R2 | **Doble vía** | El GLB trae un tramo recto de 19 u con bumper y arco; el motor dibuja la serpentina. Dos vías visibles = nivel ilegible | RE-01 excluye `rail_*`/`sleeper_*`/`bumper`; RE-03 re-autora |
| R3 | **La heurística de outline falla al importar** | Medido: con ×2, muros y piso (92,8) salen bien por span>40, pero **la alfombra (36) y las 56 tablas (~10) entran** → piso rayado de tinta; y la **cama queda justo en 40**, a 1 u del corte (frágil) | RE-01 gate 4 + flag por nodo |
| R4 | **Cámara fuera del caparazón** | El cuarto pasa a ser la caja de juego; el ojo (13,1 del camión) sale en los giros de ±40 | D-2(a) cutaway + gate "0 frames afuera" |
| R5 | **Alturas acopladas (`L1_FLAT`)** | Cadena piso→alfombra→durmiente→riel→tren: 2 cm de error = camión enterrado o tren flotando (bug ya visto) | RE-02 gate 2, tabla derivada del GLB |
| R6 | **Color lineal vs sRGB** | `baseColorFactor` es lineal; la paleta v16 es hex sRGB. Un mapeo mal hecho corre toda la identidad | RE-01 gate 3 (ΔE ≤ 3) |
| R7 | **Peso del artefacto** | 6 cuartos × 680 KB base64 en un HTML = ~5 MB | RE-11 gate 4 + un cuarto por archivo |
| R8 | **Re-balanceo silencioso** | La ruta se acorta (~200 → ~150 u): velocidad, separación de obstáculos y umbrales de medalla quedan mal calibrados | RE-03/05/06/07 registran cifras nuevas por nivel, no heredan las viejas |
| R9 | **Pipeline Blender no idempotente** | Re-exportar para RE-03 puede romper el importador de RE-01 | diff de nodos entre exports + export por script |

---

## 5. Reusa / Mata

### Se REUSA del build 130 (verificado, con línea)

| Pieza | Dónde | Por qué se conserva |
|---|---|---|
| Renderer WebGL2 + `makeProg` | `src/index.html:1387` | Base de todo; el importador se cuelga acá |
| Outline inverted hull + `onor` | `1505-1596`, `2011-2020` | Identidad visual; solo cambia **cómo se elige** el mesh |
| Contadores `__outlineCount` / `__outlinePx` | `10444-10445` | Es la compuerta de regresión del outline |
| Ruta `catmull` + `routeAt` / `routeAtExt` | `3474-3513` | La vía nueva se sigue evaluando con esto |
| Datos `LEVELS` (obstáculos, forks, drops, speeds) | `1135+` | Se re-coordinatean, no se tiran |
| `collidePlayer` (círculos + clamp) | `8079-8092`, `7255` | Modelo de colisión suficiente y probado |
| Registro de `scenery` + `SCENERY_KINDS` | `2184-2189`, `7824+` | Colliders data-driven |
| Tren/convoy, warnings, surges | `3774+`, `4111` | Gameplay validado |
| `L1_FLAT` (concepto de capas) | `2162` | Se re-derivan los valores, no la idea |
| Audio 5 estados (`MusicSys`/`AudioSys`) | `4910`, `5374` | Ya valida 5/5 estados |
| Relocation + `restoreEndingProps` | `6019`, `6234` | Necesario para el ending sin texto |
| Cámara 11,5/6,2/50/15/1,6 + sidestep guard | `1037` | Invariante de §13 |
| Debug F3 (colliders) | `9080-9112` | Es la compuerta de RE-04 |
| Harness Playwright + RUNBOOK | `assets/proto-room-test.cjs`, `sessions/…/convoy-qa/RUNBOOK.md` | QA local sin reloj externo |

### Se MATA

| Qué | Por qué |
|---|---|
| `buildBedroom()` (geometría procedural del cuarto) | La reemplaza el GLB; mantenerla = dos cuartos superpuestos |
| Vía procedural de L1 (durmientes/rieles por código) | La vía pasa a ser del cuarto (RE-03) |
| Niveles sintéticos de la era Revelo (nombres `dust-crossing` / `canyon-run` / `skyline-*` y sus `look` procedurales) | Son cáscaras de cajas; el cuarto real los sustituye. Los datos de obstáculos/forks se re-coordinatean, los nombres y el arte mueren |
| HUD viejo | Lo reemplaza RE-07 (jerarquía de un vistazo) |
| Camión y bola horneados del GLB | Escala y rig incompatibles (D-4); el camión del motor manda |
| Restricciones Revelo (single-HTML obligatorio, sin assets externos, rúbrica de terceros) | Contradicen §13/§14 del GDD. Se conserva **solo** el artefacto single-file como formato de entrega, no como restricción de autoría |
| Línea de pulido turno-131 (`redo/PLAN-131-138.md` T1–T8) | Muerta por decisión del owner. Queda como histórico; **no se ejecuta** |
| Dependencia `three ^0.160.0` en `package.json` | Nadie la importa; es ruido que confunde el próximo agente |
| `scripts/session_plan`/plan de programa de la era anterior | No aplica a este corte |

**Nota de entrega:** se mantiene *"se autoriza modular, se entrega en un archivo"* — módulos bajo `src/` (como pide §13) y un build de concatenación que produce el HTML único que abre desde `file://`. Satisface las dos cosas sin elegir una.

---

## 6. Estimación por número

1 U = 1 ciclo DEV cerrado (construir + gate + evidencia escrita). No es un día; es una unidad comparable.

| Hito | Slices | U DEV | U Arte | Revisión |
|---|---|---|---|---|
| M1 Cuarto real jugable | RE-01, RE-02 | 5,0 | 0,5 | CRITIC ×2 |
| M2 Vía y peso | RE-03, RE-04 | 4,0 | 1,5 | CRITIC ×2 |
| M3 Nivel completo | RE-05…RE-08 | 7,0 | 2,0 | CRITIC ×4 |
| M4 El cuento (v1) | RE-09…RE-11 | 5,5 | 1,5 | CRITIC ×1 |
| **Subtotal v1 (1 cuarto)** | **11 slices** | **21,5** | **5,5** | |
| M5 La casa | RE-12…RE-16 | 10,0 | 10,0 | CRITIC ×5 |
| M6 Cierre | RE-17 | 2,0 | 0,5 | — |
| **Total 6 cuartos** | **17 slices** | **33,5** | **16,0** | |

Lectura honesta:

- **v1 jugable y publicable = M1–M4 (11 slices).** Un cuarto completo, con menús, final y QA. Es el corte que se puede prometer hoy.
- **Los 5 cuartos restantes no son ingeniería, son contenido:** cada uno cuesta ~2 U DEV (datos + integración) y ~2 U de arte (modelado Blender). Si el pipeline necesita cirugía por cuarto, suben a 3 U: total hasta **38,5 U**.
- **El número que más se mueve es el arte (16 U), no el código (33,5 U).** El arte es del STUDIO y es el camino crítico de M5.
- **No se promete** el juego de 6 cuartos en una tanda: M1–M4 primero, con evidencia, y M5 se re-estima con el costo real medido en RE-12.

---

## 7. Reglas de ejecución

1. **Un slice, una compuerta, una evidencia.** Sin captura + cifra escrita en `docs/gdd-v2-items.md`, el slice no está Done.
2. **Nada de dispatch sin lint de plan.** Cada slice arranca con su gate copiado del §3, no reinterpretado.
3. **CRITIC revisa sustancia; no re-diseña.** Si un gate no se puede medir, el slice se rechaza y vuelve a este plan.
4. **Un solo motor.** Nadie introduce three.js en el juego; el proto queda como banco de pruebas.
5. **Los invariantes se re-derivan con evidencia, nunca se estiran para tapar un bug.** Si el cuarto nuevo invalida `boundX`, `trainY` o la cámara, se registra el valor nuevo y se explica; no se deforma el cuarto para conservar el número viejo.
6. **Prohibido el salto de paso:** ningún cuarto nuevo (M5) arranca antes de que RE-11 cierre con evidencia.

---

## 8. Evidencia a registrar (destino: `docs/gdd-v2-items.md`)

| Slice | Filas GDD | Cifras que se escriben |
|---|---|---|
| RE-01 | G124-G127, G134-G137 | 141 meshes, 5.912 tris, 11 materiales, ΔE, `__outlineCount`, draw calls, ms |
| RE-02 | G19, G131 | escala ×2,0, alturas derivadas, `boundX` 44,0, containment 0 frames |
| RE-03 | G38, G50-G56 | desvío ≤ 0,5 u en 24 muestras, holgura ≥ 1,2 u |
| RE-04 | G33, G46 | N colliders, 6/6 sin penetración, 0 salidas de bounds en 60 s |
| RE-05 | G50-G56, G35 | 9 obstáculos, cluster 4 en radio 9, 5/5 verbos |
| RE-06 | G21, G38-G41 | N s de recorrido, 14 s/6 s, surge 8-15 % en 3/3 |
| RE-07 | G25, G119-G123 | solapes 0 en 1280×720 y 700×360, cortes de medalla medidos |
| RE-08 | G117-G118 | 5/5 estados, 4 respuestas distinguibles |
| RE-09 | G06, G08 | navegación completa, miniaturas 1 por cuarto |
| RE-10 | G12-G13, G149 | 0 strings, silueta 1 vez, relocation 11/11 |
| RE-11 | G131-G133 | compuertas PASS, invariantes medidos, peso del build |
| RE-12…16 | G07-G09, G142-G145 | por cuarto: draw calls, desvío de vía, tesis demostrada, fila `ASSETS.md` |
