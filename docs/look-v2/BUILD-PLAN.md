# Rescue Express — LOOK-V2 · Plan de build (piloto Toy Bedroom)

> **Fecha:** 2026-12-11 · **Autor:** Crew Planner · **Estado:** arquitectura cerrada; look abierto en §10; cero implementación.
> **Unidad de estimación:** `U = 1 ciclo DEV cerrado con su compuerta y su evidencia escrita`. No es un día; no se prometen fechas.
> **Manda:** `docs/art-direction-v2.md` en look y tecnología de render; `docs/gdd-v2.md` en juego, historia y contrato. `docs/rescue-express-v1/BUILD-PLAN.md` y `docs/reference/turn183-inventory.md` son la verdad medida de la v1, no la biblia del v2.

---

## Resumen ejecutivo

1. **Decisión de render:** se **reemplaza la capa de render** por three.js r187 + PBR + post, pero **no se reescribe el juego**. La simulación, la UI, el audio y el contrato de gameplay se conservan; se cambia el `render()` y el `Mesh/Node` backend. La v1 queda congelada como fallback y oráculo de paridad.
2. **Por qué:** el motor actual es un forward pass único con un sol direccional + hemi, sin HDR, sin IBL, sin post, sin normal maps y con un solo shadow map. Conseguir el look ahí exige escribir un mini-three (~2.5–3.5k líneas de gráficos); tres da eso y más, y el benchmark en esta máquina mide **4.0 ms/frame** con 150 meshes PBR + 2 luces con sombra + bloom + bokeh + ACES a 1280×720 (presupuesto 16.7 ms).
3. **Piloto:** 8 slices (`LV-00..LV-07`), **27 U DEV + 12 U art**. Primer slice jugable en `LV-01` (5 U DEV); look aplicado en `LV-02` (12 U DEV + 5 U art, incluido el banco); piloto cerrable en `LV-07`.
4. **Presupuesto:** 60 fps a 1280×720 (p95 ≤ 16.7 ms sin vsync), **≤ 250 draw calls finales** (rampa desde 1.100 en el graybox), ≤ 300k triángulos, ≤ 12 MB de carga inicial, 0 errores de consola/WebGL.
5. **Texturas:** 80 % bake de Blender (superficies y héroes), 15 % Draw Things (solo 2D: páginas, logo, carteles), 5 % CC0 (solo si una superficie no llega); 8 MB de texturas para el cuarto; todo registrado en `ASSETS.md`.
6. **Sobrevive sin tocar:** reglas de gameplay, contrato del cuarto, medallas, timing del tren, contrato del ending (sin texto, silueta, caja de música), cámara, audio de 5 estados, datos de L1, lógica de UI. **Se rehace:** renderer, materiales, luz, cuarto, props, post, piel de HUD/menús/logo, vida ambiental y build.

---

## 0. Verificación previa (lo que medí antes de planear)

Todo lo de abajo está verificado en el repo o medido en esta máquina hoy; no es supuesto. Las estimaciones se marcan como tales.

| Hecho | Evidencia | Implicación para el plan |
|---|---|---|
| v1 cerrada y jugable | `dist/rescue-express-v1.html` = **2.169.473 B**, sha256 `0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20`; 13/13 RUNBOOK + 5/5 entrega PASS (`docs/rescue-express-v1/RE-11-gate-evidence.json`) | Es el fallback y el oráculo de paridad; **no se toca** |
| Fuente v1 | `src/index.html` = **12.315 líneas / 675.759 B**, sha256 `8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557` | El fork v2 sale de acá; la v1 queda byte-idéntica |
| Renderer actual | `render()` en `src/index.html:11411`; `frame()` en `12121`; `progLit` en `1881`; 1 sol direccional + hemi, 1 shadow map 2048, sin HDR/post/IBL | Es lo que se reemplaza; la superficie GL está concentrada |
| Acoplamiento GL | 130 líneas con `gl.`: **54 en render, 55 en geometría/textura, 12 en gameplay/build (dust/readPixels), 8 en boot, 1 en QA** | El swap toca una frontera acotada, no 12k líneas |
| Escena L1 (GLB actual) | 130 meshes, **13.292 triángulos**, 11 materiales, **0 imágenes/texturas**; atributos `POSITION/NORMAL/TEXCOORD_0`; 71 draw calls del cuarto | El GLB actual sirve de graybox, no de look final |
| Runtime v1 | **1.031 draw calls/frame** en gameplay; 60 fps con vsync; sin vsync: mediana **2.6 ms** en gameplay, **6.8 ms** en título; GPU **Apple M4 / ANGLE Metal** | Hay margen; el problema no es el frame time actual, es la falta de features |
| Benchmark three r187 | 150 meshes PBR + 2 luces con sombra + texturas 2K + bloom + bokeh + ACES: **4.0 ms/frame** (p95 6.1 ms, ~251 fps); 800 meshes: **5.4 ms** (p95 6.8 ms) a 1280×720, sin vsync | three cabe con margen; el presupuesto de 60 fps es alcanzable |
| Cámara / hull | `11.5 / 6.2 / FOV 50 / lookAhead 15 / lateral 1.6`; hull `2.6 + 0.74 = 3.34`; outline 2.5 px, 296 en L1 | La cámara y el hull son contrato; el outline es look (se decide) |
| Herramientas | Blender **5.3.0** (`/Applications/Blender.app`), Draw Things instalado, Node **26.13.0**, npm **11.20.0**, three **0.187.0** disponible | El pipeline de Blender/bake es ejecutable localmente |
| `package.json` v1 | Declara `three ^0.160.0` y **no hay `node_modules`**; nadie lo importa | El v2 pinnea `three@0.187.0` exacto; no se hereda el rango |
| Conflicto de noche | GDD §10: “la noche vive en el encuadre narrativo, no en oscurecer el diorama”; art-direction-v2 §4: **NOCHE literal** bajo luz artificial | **Manda art-direction-v2 en look**; la intención de legibilidad del GDD sobrevive como compuerta medible, no como exposición 0.9 |
| Conflicto Garden | GDD L6: “cielo de día”; art-direction-v2: noche | Se difiere a M5; propuesta: **amanecer** (cierra la noche y satisface el cuento) |

### 0.1 Lo que el pedido no dice y el plan fija

- **La noche es literal, pero la legibilidad es gate.** El GDD tenía razón en el riesgo: un cuarto nocturno puede volverse ilegible. Por eso el plan no hereda “exposure 0.9”; fija histograma, contraste por objeto y CoC de DOF. Si el look nocturno no pasa legibilidad, se ajusta la luz, no se baja el gate.
- **El outline de la v1 no es contrato.** La identidad v1 lo usa como firma; el híbrido Sonic-movie no lo pide. Se retira como pass global y se prueba como rim/outline por objeto en `LV-05`; la legibilidad no puede depender de él.
- **La paleta v16 no es la referencia de color.** Sobrevive como identidad de marca donde haga falta (teal/azul del tren), no como rol por superficie. El color naturalista se fija en el look-dev board aprobado.
- **El single-HTML murió.** El v2 se entrega como carpeta con assets; el único single-file que sobrevive es el artefacto v1 de fallback.

---

## 1. Decisión de arquitectura de render

### 1.1 Las opciones evaluadas, medidas

| Opción | Qué exige | Costo real (estimación) | Riesgo | Veredicto |
|---|---|---|---|---|
| **A. Capa de PBR/luces sobre el renderer hand-rolled** | Reescribir el FS a GGX + IBL (PMREM/irradiancia), multi-light shadows, HDR + bloom + DOF + grain + vignette + ACES, pipeline de texturas/UV/tangents, material variants | **6–9 U** solo de gráficos, y deja un motor propio sin ecosistema | Alto: color management, shadow bias, IBL, post, tangents; bugs sutiles sin tests de terceros | **Rechazada** |
| **B. Port completo a three.js, incluido gameplay** | Reescribir 12.315 líneas acopladas a su renderer; revalidar tren, hull, strain, scoring, medals, cámara, audio, UI | **15–20 U** y regresión de gameplay difícil de atribuir | Alto: se cambia look y comportamiento a la vez | **Rechazada** |
| **C. Fork del juego + reemplazo de la capa de render por three.js** | Conservar simulación/UI/audio; reemplazar `render()`, `Mesh/Node` backend, sombras, polvo, cámara; cargar el cuarto con `GLTFLoader` | **5 U** hasta el primer jugable; **27 U** el piloto completo | Medio: frontera GL, mapeo de materiales, cutaway, paridad | **Elegida** |

### 1.2 La decisión, en una frase

**Se reescribe el renderer, no el juego.** El juego validado es el activo; el shader es la pieza que la nueva dirección visual retira. La v1 se congela y se usa como oráculo de paridad y fallback.

### 1.3 Por qué A no es más barata

El renderer actual no es “casi PBR”: es un forward pass único con un sol + hemi, un shadow map, un `uShine` tipo Blinn-Phong y un `matKind` procedural para grano de madera/tela. Para llegar al look v2 habría que escribir:

- BRDF PBR (GGX + Fresnel + energía) y IBL/PMREM: ~2 U.
- 2–3 luces con sombra (luna + lámpara), bias/normalBias en metros: ~1.5 U.
- Framebuffer HDR + ACES + bloom multinivel + DOF + grain + vignette + LUT: ~2.5 U.
- GLTF/texturas: UVs, tangents, sRGB/linear, anisotropía, normal/AO/ORM: ~2 U.
- Sistema de materiales/variantes y orden transparente: ~1 U.

Son **6–9 U** de gráficos, con alta densidad de bugs y sin documentación/ecosistema. La alternativa three cuesta **5 U** de integración y trae todo eso probado. El “ahorro” de A es conservar el scene graph, que es la parte barata; el costo está en los gráficos, que es exactamente lo que three resuelve.

### 1.4 Por qué B no conviene

El gameplay está validado por 13 compuertas y una partida full-run determinista. Reescribirlo junto con el look hace que cualquier regresión tenga dos causas posibles y ninguna aislable. La regla del proyecto ya existe: *el gameplay no se toca al migrar*. Se conserva.

### 1.5 Qué significa “reemplazar la capa de render” (concreto)

- `src-v2/index.html` es un **fork byte a byte** de `src/index.html` en `152cdda`; la v1 no se edita.
- `ThreeView` posee `WebGLRenderer`, `Scene`, `PerspectiveCamera` y `EffectComposer`.
- `Node`/`Mesh` ganan una contraparte three: geometría convertida una vez a `BufferGeometry`; `pos/rot/scl/visible` sincronizados; `color/emissive/alpha/shine/steel` mapeados a `MeshStandardMaterial`. **La API de `Node`/`Mesh` se conserva**, así la simulación sigue leyendo/escribiendo `pos/rot/scl` sin cambios.
- `render()` se reemplaza: shadow pass/main/outline/dust hand-rolled → three shadows + composer. Se retiran `progLit`, `progDepth`, `progOutline`, `progSky`, `progPt`, `shFBO`, `shTex`.
- El cuarto se carga con `GLTFLoader` (no con el importador GLB propio). El importador custom queda como historia; el `GLB_ROOM`/manifiesto de colisión se conserva como dato.
- El polvo pasa a `THREE.Points`; las sombras a `DirectionalLight`/`SpotLight` con shadow maps; la cámara se sincroniza desde `G.cam`.
- **No hay GL crudo fuera de three.** La única excepción son lecturas de QA (`readPixels`) que se hacen sobre el canvas/composer y se restauran; el gate las busca con grep.
- La UI (DOM), el audio (`MusicSys`/`AudioSys`) y la simulación (tren, camión, bola, strain, scoring, medals) **no se tocan**.

### 1.6 Unidades de render: D-0

La simulación v1 usa **1 unidad = 5 cm** (cuarto 92.8 × 76.8 u = 4.64 × 3.84 m; camión 4.64 u = 23.2 cm). El render v2 usa **metros** y convierte en la frontera de la vista con un solo factor `0.05`. Así el PBR, las luces y las sombras son físicos y Blender exporta en metros; la simulación no cambia.

| Magnitud | v1 (sim) | v2 (render, m) |
|---|---:|---:|
| 1 unidad | 1 u | 0.05 m |
| Cuarto | 92.8 × 76.8 | 4.64 × 3.84 |
| Muros | 44 | 2.20 |
| Camión | 4.64 | 0.232 |
| Cámara `dist` | 11.5 | 0.575 |
| Cámara `height` | 6.2 | 0.310 |
| `lookAhead` | 15 | 0.750 |
| `lateral` | 1.6 | 0.080 |
| FOV | 50° | 50° |
| Hull | 2.6 + 0.74 | 0.130 + 0.037 (regla de sim intacta) |

**Gate D-0:** en 3 poses fijas, la proyección a pantalla de camión/tren/obstáculo coincide con v1 dentro de **1 px** a 1280×720. Si no coincide, el factor o el near/far están mal; no se “ajusta a ojo”.

### 1.7 Lo que se gana y lo que se pierde

**Se gana:** PBR + IBL/PMREM, GLTFLoader + texturas, shadow maps, ACES/color management, EffectComposer (bloom/DOF/output), instancing, frustum culling, LOD, animación, KTX2/WebP, documentación y ecosistema. Medido: 4.0 ms/frame en el benchmark, con 12.7 ms de margen sobre 16.7 ms.

**Se pierde:** el outline inverted-hull global (se reimplementa por objeto si el owner lo quiere), la pureza single-file (ya retirada por el owner), ~250–350 KB gzip de bundle, un paso de build (Vite) y una dependencia pinneada. Nada de eso es un requisito del GDD v2.

### 1.8 Lo que NO se elige

- **No** motor de física 3D (Rapier/Cannon): la colisión es 2D por círculos/rectángulos + clamp; cambiarla es riesgo sin beneficio.
- **No** Babylon/Unity: three ya está medido en esta máquina y el equipo lo tiene en el lab.
- **No** WebGPU: WebGL2 es el target; WebGPU no es gate.
- **No** single-file: carpeta + assets; el single-file v1 queda de fallback.
- **No** outline global: se prueba por objeto en `LV-05`.
- **No** seis cuartos: el piloto es solo Toy Bedroom.

---

## 2. Contrato numérico del piloto

### 2.1 Performance (gate duro)

Medición: Playwright + Chromium `--use-angle=metal --enable-gpu --disable-frame-rate-limit --disable-gpu-vsync`, viewport 1280×720, DPR 1, Mac mini M4. Sample de 30 s con input scripted; se reportan mediana, p95, p99 y 1 % low.

| Métrica | Gate | Método |
|---|---:|---|
| Frame time | **p95 ≤ 16.7 ms**, p99 ≤ 20 ms, sin vsync | `requestAnimationFrame` deltas |
| Hitch | **0 frames > 50 ms** después del load | rAF |
| Draw calls | **≤ 250 final**; rampa: ≤ 1.100 en LV-01, ≤ 400 en LV-02, ≤ 300 en LV-04, ≤ 250 desde LV-05; cuarto ≤ 120 | `renderer.info.render.calls` (autoReset off) |
| Triángulos | **≤ 300k** | `renderer.info.render.triangles` |
| Post | **≤ 4 ms** de delta (on/off) | toggle en 5 s |
| Sombras | **≤ 3 ms** de delta | toggle |
| Memoria | JS ≤ 350 MB; texturas ≤ 180 MB | `performance.memory` + `renderer.info.memory` |
| Load | **≤ 3 s** a primer frame jugable (local) | `performance.now()` |
| Errores | **0** console/pageerror/WebGL warnings en 60 s | harness |

**Nota:** el M4 es la referencia. No hay GPU de gama baja disponible; los tiers se validan por presupuesto, no por hardware que no tenemos. Si el owner prueba en otra máquina, el tier Medium es el objetivo mínimo.

**Rampa de draw calls:** la v1 corre con **1.031 draws/frame**; el graybox de `LV-01` no tiene merge y no puede pretender 250. La secuencia es: `LV-01` ≤ 1.100 (no regresión), `LV-02` ≤ 400 (merge del cuarto y props), `LV-04` ≤ 300, `LV-05+` ≤ 250. La cifra final es la que se defiende; la rampa evita un gate imposible antes de que exista el merge.

### 2.2 Payload (gate duro)

| Ítem | Presupuesto | Nota |
|---|---:|---|
| JS gzip (three + addons + app) | ≤ 350 KB | three r187 tree-shaken |
| GLB del cuarto | ≤ 1.5 MB | geometría, sin texturas embebidas |
| Texturas del cuarto | ≤ 8 MB | WebP/PNG, atlas |
| Lightmap + env | ≤ 1.5 MB | 2K + cubemap 512 |
| Audio | ≤ 0.5 MB | v1 es generado, no hay archivos |
| **Total inicial** | **≤ 12 MB** | piloto |
| Índice/hub (si existe) | ≤ 2 MB | no cargar los 6 cuartos |
| Cada cuarto futuro | ≤ 12 MB | lazy load por nivel |

**Gate:** el build emite `dist-v2/build-manifest.json` con tamaños/hashes; el harness suma `transferSize` y compara con el manifiesto. No se acepta “pesa poco” sin número.

### 2.3 Visual y legibilidad (gate duro)

El look es nocturno; la legibilidad no se negocia. Medición sobre capturas 1280×720 con HUD oculto, 5 poses fijas (4 esquinas + centro) y 3 momentos (inicio, medio, results).

| Métrica | Gate |
|---|---:|
| Histograma de luma | p5 ≥ 0.02; **p50 0.12–0.35**; p95 ≤ 0.95 |
| Clipping | ≤ 2 % de píxeles > 0.98; ≤ 5 % < 0.01 |
| Saturación | ≤ 0.5 % de píxeles con saturación > 0.9 (excepto emisivos) |
| Contraste camión vs piso | **≥ 3.0:1** |
| Contraste obstáculo vs piso | **≥ 2.5:1** |
| Contraste tren vs fondo | **≥ 3.0:1** |
| DOF (CoC) | camión ≤ 1.0 px; próximo obstáculo ≤ 1.5 px; pared lejana 4–8 px |
| Bloom | ≤ 1 % de highlights clipeados; halo ≤ 40 px; HUD no afectado |
| Grano | σ ≤ 3/255 en áreas planas |
| Vignette | esquinas ≤ 20 % de oscurecimiento |
| Texto HUD | **≥ 4.5:1** |
| Temperatura | key 2700 K ± 300; fill 6500 K ± 700 |

**Método de contraste:** pase de IDs de QA (cada héroe con color plano único) o bounding box proyectado; se muestrea dentro del objeto y en un anillo de fondo; se calcula ratio de luminancia. Es un hook de QA, no gameplay.

### 2.4 Paridad de gameplay (gate duro)

La v1 es el oráculo. Se corre el mismo input scripted en v1 y v2 (9 obstáculos, 3 surges, 1 rescate, win) y se comparan trazas.

| Métrica | Tolerancia |
|---|---:|
| Eventos de clear | 9/9; tiempos ± 0.10 s |
| `train.s` en cada clear | ± 0.10 u |
| Path del camión | ± 0.05 u por muestra (cada 0.25 s) |
| Bola / hull | hull ≥ 3.34 u; bola no penetra props/piso |
| Score | ± 1 % |
| Medallas / contratos | exactos |
| Cámara | 0 frames fuera del caparazón; 0 frames con vacío |
| NaN / errores | 0 |

**Regla:** si una diferencia es intencional (ej. se cambió la física), se documenta y se actualiza la traza con aprobación del owner. No se “tolera” una diferencia no explicada.

### 2.5 Tiers de calidad

| Tier | Resolución | Sombras | Post | Texturas | Target |
|---|---|---|---|---|---|
| **High** | 1280×720 DPR 1 | 2048 + 1024 | bloom + DOF full | 2K | 60 fps M4 |
| **Medium** | 1280×720 DPR 1 | 1024 + 512 | bloom/DOF half-res | 1K | 60 fps M4 |
| **Low** | 1280×720 DPR 0.75 | 1 luz 1024 | vignette/grano | 512 | ≥ 30 fps |

El default es High; el juego detecta `devicePixelRatio`/`WEBGL_debug_renderer_info` y baja a Medium si el frame time de los primeros 3 s supera 20 ms. Low es fallback manual, no automático.

---

## 3. Slices

Cada slice cierra con **una compuerta, una evidencia JSON y capturas**. Sin eso no está Done. `Escribe` = DEV (código) · `Arte` = STUDIO (Blender/Draw Things) · `Revisa` = CRITIC; el owner aprueba look en los puntos marcados. Todos los slices heredan el contrato de §2 (performance, payload, legibilidad, paridad, cero errores); cada gate lista solo lo específico del slice.

**Alcance del build:** el piloto expone **solo Toy Bedroom**. L2–L6 y el ending del Garden quedan en el artefacto v1; no se portan, no se muestran como cards falsas y no se rehacen en este plan. El v2 es una prueba de look y de pipeline, no el juego completo.

### LV-00 · Contrato y banco de pruebas (2 U DEV)

- **Objetivo:** congelar v1; medir baseline; grabar trazas de paridad; fijar presupuestos/tiers; crear el esqueleto de carpetas.
- **Depende:** —.
- **Escribe:** DEV 2 U · **Revisa:** CRITIC.
- **Gate:**
  1. `dist/rescue-express-v1.html` sha256 `0f6a5e69…` sin cambios; smoke full-run v1 PASS.
  2. `docs/look-v2/LV-00-baseline.json` con: v1 median/p95/draws/bytes; benchmark three; GPU/OS/Chromium flags.
  3. Traza v1 de L1 grabada y replayable (9 eventos + path samples + score/hull).
  4. Presupuestos y tiers de §2 escritos; ningún “TBD” en las tablas de gate.
  5. Esqueleto `src-v2/`, `assets-v2/`, `tools-v2/`, `docs/look-v2/` creado; **0 líneas de juego cambiadas**.
- **Riesgo:** medir con vsync y creer que hay 60 fps de margen. Se mide sin vsync y se reporta el p95.

### LV-01 · Renderer swap + graybox jugable (5 U DEV)

- **Objetivo:** fork v2; `ThreeView`; cargar el GLB actual como graybox; conservar todo el gameplay; cámara/sombras/materiales planos; L1 jugable de punta a punta.
- **Depende:** LV-00.
- **Escribe:** DEV 5 U · **Revisa:** CRITIC.
- **Gate:**
  1. `src/index.html` y `dist/` intactos; el **diff funcional** de `src-v2/` contra `src/index.html` es solo la frontera de render/GLB.
  2. Full run: 9/9 obstáculos, clear, RESULTS; **0 errores, 0 NaN**.
  3. Paridad §2.4: 9/9 eventos, tiempos ± 0.1 s, score ± 1 %, hull ≥ 3.34.
  4. 60 fps: p95 ≤ 16.7 ms sin vsync; draws ≤ 1.100 (no regresión vs v1; el merge entra en LV-02); tris ≤ 300k; 0 frames > 50 ms post-load.
  5. 5 capturas fijas 1280×720; cámara 0 frames fuera/vacío; cutaway básico.
  6. **0 GL crudo fuera de three** (grep `gl.` en `src-v2/` solo en QA readPixels); `progLit`/`shFBO` inactivos.
- **Riesgo:** que el GL crudo del boot pise el estado de three. Se elimina/guarda al boot; el gate lo busca. También: mapeo de `alpha`/`flatLayer` a `renderOrder`/`transparent`.

### LV-02 · Look del cuarto + look-dev board (5 U DEV + 5 U arte)

- **Objetivo:** aprobar el look en un board barato y después construir el cuarto real en Blender (metros, PBR, UVs, bakes), con rig de noche, lightmap y cutaway. Jugable.
- **Depende:** LV-01.
- **Escribe:** DEV 5 U · **Arte:** 5 U · **Revisa:** CRITIC · **Aprueba:** owner.
- **Gate:**
  1. **Look-dev board aprobado:** 5 esferas de material (madera, tela, yeso/pintura, plástico, metal), 3 estudios de luz (key/fill/rim), 3 grados de post; el owner elige uno y se escribe en `docs/look-v2/LOOK-DECISIONS.md`. Sin esta firma no se modela el cuarto completo.
  2. Cuarto nuevo 4.64 × 3.84 × 2.20 m, layout 1:20, UVs, PBR, GLB ≤ 1.5 MB, texturas ≤ 8 MB.
  3. Histograma/contraste §2.3 en 5 poses; camión/obstáculo/tren legibles.
  4. 60 fps; draws del cuarto ≤ 120; draws totales ≤ 400 (rampa); tris ≤ 150k; 0 errores.
  5. Cutaway: 4 esquinas, 0 frames con vacío, 0 frames con muro tapando; plinto/backdrop cubre el corte.
  6. `ASSETS.md` con filas de cuarto/texturas (fuente, licencia, fecha, bytes, dónde se usa).
- **Riesgo:** construir el cuarto antes de aprobar el look (por eso el board primero); bake de luz que doble-brighta; color management; cutaway con PBR.

### LV-03 · Post cinematográfico (3 U DEV)

- **Objetivo:** HDR + ACES + bloom + DOF + vignette + grano + grading; tiers. Se retira el `#vignette` CSS de la v1 para no duplicar el efecto.
- **Depende:** LV-02.
- **Escribe:** DEV 3 U · **Revisa:** CRITIC.
- **Gate:**
  1. Post ≤ 4 ms de delta; 60 fps p95.
  2. DOF: CoC camión ≤ 1.0 px, próximo obstáculo ≤ 1.5 px, pared lejana 4–8 px; foco sigue al camión; debug CoC visible.
  3. Bloom solo en prácticos/especulares; ≤ 1 % highlights clipeados; HUD intacto.
  4. Grano σ ≤ 3/255; vignette ≤ 20 %; histograma §2.3.
  5. 0 errores; 5 capturas; aprobación del owner sobre el grado.
- **Riesgo:** DOF que esconde obstáculos; bloom que lava la noche; doble tonemap (OutputPass + renderer).

### LV-04 · Vida ambiental (2 U DEV + 1 U arte)

- **Objetivo:** polvo en la luz, rayos por la ventana, cortinas con movimiento suave, plantas, flicker de lámpara.
- **Depende:** LV-03.
- **Escribe:** DEV 2 U · **Arte:** 1 U · **Revisa:** CRITIC.
- **Gate:**
  1. 300–600 partículas; ≤ 4 px; solo visibles en la luz; overdraw ≤ 2.5×.
  2. 3–5 rayos; visibles en la ventana; sin aliasing ni “cono” duro.
  3. Cortinas 1–2 cm de amplitud, 4–6 s; plantas sutiles; sin clipping con muebles.
  4. Flicker ≤ 3 %; sin parpadeo a 10 Hz.
  5. 60 fps; draws totales ≤ 300 (rampa); post delta sin cambios; 0 errores; 5 capturas.
- **Riesgo:** overdraw; polvo que parece nieve; rayos que parecen conos de cartón.

### LV-05 · Hero props (4 U DEV + 4 U arte)

> **Ejecutado en dos partes, slice cerrado.** `LV-05a` = camión + locomotora + vagón (`docs/look-v2/LV-05a-gate-evidence.json`); `LV-05b` = 5 clases de obstáculo + 2 rescatables (`docs/look-v2/LV-05b-gate-evidence.json`, 19/19 PASS). Cierre medido: **195 draws** totales p95 (rampa 290 → 195, presupuesto 250), **95 draws** de héroes, 9 GLB en **2.80 MB** / 97 892 tris autorales, **5/5 clases legibles a 720p**, paridad 9/9, p95 **3.9 ms**. Decisión outline/rim registrada con A/B: **rim ON (0.28), outline OFF**; el rim queda apagado por defecto hasta la aprobación del owner. Notas: `docs/look-v2/LV-05b-NOTES.md`.

- **Objetivo:** camión, tren, 5 clases de obstáculo y rescatables como GLBs PBR estilizados; contact shadows; decisión de outline/rim.
- **Depende:** LV-04.
- **Escribe:** DEV 4 U · **Arte:** 4 U · **Revisa:** CRITIC · **Aprueba:** owner.
- **Gate:**
  1. 5/5 clases legibles a 720p en 1 s (test de silueta + revisión owner/CRITIC).
  2. PBR en héroes; texturas ≤ 4 MB; GLBs ≤ 3 MB; tris ≤ 120k; draws de héroes ≤ 120; draws totales ≤ 250 (cierre de rampa).
  3. Hull 2.6 + 0.74 intacto; bola no penetra; contact shadows bajo tren/camión.
  4. Outline/rim: decisión del owner registrada; si se enciende, conteo/px por objeto y 0 shells abiertos; si no, la legibilidad se sostiene sin él.
  5. 60 fps; 0 errores; 5 capturas.
- **Riesgo:** que el estilo “toy” no pegue con el cuarto fotorreal; siluetas que se pierden de noche; hull.

### LV-06 · Rebrand de UI (3 U DEV + 2 U arte)

- **Objetivo:** HUD, menús, logo y stage select con la identidad noche/cuento; una sola card real del Bedroom; lógica y textos en inglés intactos.
- **Depende:** LV-05.
- **Escribe:** DEV 3 U · **Arte:** 2 U · **Revisa:** CRITIC · **Aprueba:** owner.
- **Gate:**
  1. 0 solapes a 1280×720 y 700×360; texto ≥ 4.5:1.
  2. Navegación INTRO→TITLE→HOWTO→SELECT→PLAY→RESULTS→SELECT sin callejones.
  3. Una card con thumbnail del cuarto real; **no** 5 cards falsas.
  4. Logo en vocabulario rescue/resorte/tren; cero militar; aprobación del owner.
  5. 0 strings de juego fuera de inglés; 0 errores; 60 fps.
- **Riesgo:** HUD ilegible sobre noche; fuentes; thumbnail que no coincide con el cuarto.

### LV-07 · QA del piloto + entrega + fallback (3 U DEV)

- **Objetivo:** RUNBOOK-v2 completo, soak, payload, build reproducible, video y v1 fallback.
- **Depende:** LV-06.
- **Escribe:** DEV 3 U · **Revisa:** CRITIC.
- **Gate:**
  1. Todas las compuertas de `RUNBOOK-v2.md` PASS con evidencia cruda; 0 errores.
  2. Performance/payload/memoria §2.1–2.2.
  3. Soak 10 min: sin leak > 10 %, sin NaN, sin degradación > 10 %.
  4. Build dos veces → mismos hashes de manifiesto; `npm ci && npm run build:v2` un comando.
  5. v1 fallback: hash `0f6a5e69…` intacto y full-run (incluido ending) PASS.
  6. Video 30–60 s; 5 capturas finales; `ASSETS.md` completo.
- **Riesgo:** regresión tardía; payload; que el fallback se haya tocado sin querer.

---

## 4. Presupuesto técnico de texturas y materiales

### 4.1 Fuente por necesidad

| Necesidad | Fuente recomendada | Por qué | Gate |
|---|---|---|---|
| Superficies del cuarto (madera, yeso, tela, alfombra) | **Blender procedural → bake** | Cohesión, tileable, reproducible, sin licencia externa | costura 0; densidad; color |
| Héroes (camión, tren, juguetes) | **Blender model + bake** | Control de silueta/normales; estilo | silueta; tris; textura |
| Desgaste/grunge genérico | Blender bake o **CC0** | Control; CC0 solo si una superficie no llega | licencia; tile |
| Páginas de cuento, logo, carteles, menús | **Draw Things + vector** | 2D emocional; no PBR | owner; licencia |
| Fondo de ventana/cielo | Draw Things/Blender | Matte 2D | sin costuras |
| Iconos HUD | SVG | Nitidez/peso | contraste |

**Regla:** ~80 % Blender bake, ~15 % Draw Things (solo 2D), ~5 % CC0 (excepción). **Draw Things no produce texturas PBR tileables**: sus imágenes no garantizan escala, costura ni neutralidad; usarlo para PBR es un riesgo de look y de tiempo. CC0 (Poly Haven/ambientCG) se permite con URL, hash y licencia en `ASSETS.md`; nada de terceros sin licencia.

### 4.2 Presupuesto de texturas del piloto

| Asset | Resolución | Formato | MB | Nota |
|---|---|---:|---:|---|
| Piso madera (tile 1 m, 4× repeat) | 1024² tile | WebP q90 + PNG normal | 0.35 + 0.45 | UV world-scale |
| Pared pintada/yeso (tile) | 1024² tile | WebP + PNG normal | 0.30 + 0.40 | normal sutil |
| Alfombra/tela | 1024² | WebP + PNG normal | 0.30 + 0.45 | weave |
| Cama/muebles (atlas) | 2048² | WebP + PNG normal + ORM | 1.0 + 0.8 + 0.2 | 6–8 props |
| Props/juguetes (atlas) | 2048² | WebP + PNG normal + ORM | 0.9 + 0.7 + 0.2 | 5 clases + rescates |
| Lightmap del cuarto | 2048² | WebP/PNG sRGB | 1.2 | bake Cycles |
| Carteles/decals | 1024² | WebP | 0.3 | 2D |
| Env cubemap | 6×512² | WebP | 0.2 | PMREM |
| **Total texturas** | | | **~7.7 MB** | presupuesto 8 MB |

Con GLB 1.5 MB + audio 0.5 MB + JS 0.35 MB, el initial queda **~10 MB**, dentro del gate de 12 MB. Los normales van en PNG/WebP lossless (la compresión lossy de normales produce artefactos); albedo/ORM en WebP q90.

### 4.3 Qué se hornea en Blender y qué se hace en runtime

| Tarea | Blender (bake) | Runtime (three) |
|---|---|---|
| Geometría, UVs, bevels, LOD | Sí | Carga/merge/instancing |
| Albedo / roughness / metalness | Sí | Sample |
| Normal / AO | Sí | Sample + tangents |
| Luz estática (indirecta + lámpara) | Sí → lightmap | `lightMap` |
| Sombras dinámicas (camión/tren) | — | Shadow maps |
| Reflexiones | Env cubemap | PMREM |
| Polvo / rayos | — | Points/meshes |
| Cortinas | Forma/UV | Vertex sway |
| Grado/grano/vignette | — | Post |
| Logo/páginas | Draw Things/vector | DOM/textura |

**Lightmap:** bake de Cycles a 2048², 128–256 samples con denoise, en sRGB 8-bit con exposición clampeada. La luz directa de la lámpara va horneada; las sombras dinámicas las aportan las luces reales. Para no doble-contar, la lámpara real-time baja su diffuse y aporta sombra/specular; el lightmap lleva el diffuse estático. Se verifica con A/B (lightmap solo vs lightmap + luces) y histograma. Si el resultado queda plano, se evalúa RGBM/HalfFloat en `LV-03` (no antes).

### 4.4 Recetas de material

| Material | Albedo | Roughness | Metalness | Normal/AO | Nota |
|---|---|---:|---:|---|---|
| Piso madera | marrón cálido, veta sutil | 0.55–0.70 | 0 | grain + AO | clearcoat 0–0.1 |
| Pared pintada | crema/azul desaturado | 0.85 | 0 | yeso + AO | sin blowout |
| Alfombra/tela | lana con patrón | 0.95 | 0 | weave + AO | sheen 0–0.2 |
| Sábanas | crema | 0.90 | 0 | pliegues | sheen leve |
| Plástico juguete | saturado | 0.35–0.45 | 0 | smudge roughness | clearcoat 0.2–0.4 |
| Metal (bola/cadena/lámpara) | acero/latón | 0.25–0.35 | 1 | scratches | env esencial |
| Vidrio/ventana | — | — | — | — | fake reflection; **sin transmission** |
| Emisivos | lámpara/guirnalda | — | — | — | solo bloom |

### 4.5 Color management (reglas)

- Albedo/emisivo: **sRGB**. Normal/ORM: **linear**. Lightmap: **sRGB**. Env: PMREM lineal.
- ACES vía `OutputPass`; **un solo tonemap**. `renderer.outputColorSpace = SRGBColorSpace`.
- Exposición: se ajusta por histograma (§2.3), no por un número heredado. La v1 usaba 0.9; el v2 no lo hereda.
- Gray card: 18 % gris lineal debe caer ~0.46 sRGB; se mide una vez y se registra.
- No se aplica filtro CSS al canvas; el HUD queda fuera del grade (legibilidad).

### 4.6 Pipeline y validación

- Blender 5.3.0; scripts `assets-v2/blender/build_bedroom.py` y `bake_room.py`; export GLB en **metros**, `+Y up`, `export_apply=True`; texturas separadas en `assets-v2/textures/bedroom/`.
- Nombres: `ROOM_*`, `PROP_*`, `HERO_*`, `FX_*`; LOD `_LOD0/_LOD1`.
- Validación por script: conteo de nodos/meshes/tris, bounds, UVs presentes, materiales, tamaño de texturas; **diff de nodos entre exports** (idempotencia).
- `ASSETS.md` en la raíz: una fila por asset con fuente, autor, licencia, fecha, hash, bytes, dónde se usa. Los generados también se registran.
- `ASSETS.md` no existe hoy en el repo (verificado); `LV-02` lo crea.

---

## 5. Qué sobrevive de la v1 y qué se rehace

### 5.1 Sobrevive sin tocar

| Pieza | Dónde vive | Por qué |
|---|---|---|
| Reglas de gameplay (tren 14/6 s, surges 8–15 %, strain, boost, cargas, bola/hull, 5 obstáculos, rescates, contratos, medallas) | `src/index.html`; GDD §6/§12 | Validado por 13 compuertas; es el producto |
| Datos de L1 (ruta 229.8 u, 9 obstáculos, speeds, drops, rescates, contrato) | `LEVELS`; RE-03/05 | Se re-coordinan solo si el cuarto cambia; paridad |
| Cámara `11.5/6.2/50/15/1.6` | `CONFIG`; GDD §13 | Identidad de encuadre; se escala a metros (D-0) |
| Contrato del cuarto, medallas, RESULTS/FAIL/PAUSE | `src/index.html`; GDD §8/§12 | Lógica y textos; solo se reskinna |
| Timing del tren y contrato del ending (0 texto, silueta, caja de música, relocation) | `src/index.html`; GDD §16 | Historia; el ending visual se rehace en M5 |
| Audio 5 estados + sfx | `MusicSys`/`AudioSys` | Fuera del alcance del piloto; se reusa |
| UI/screens/inglés | DOM de `src/index.html` | Se reskinna, no se reescribe |
| Harness QA (Playwright, RUNBOOK, evidencia JSON) | `assets/*.cjs`, `docs/rescue-express-v1/RUNBOOK-v1.md` | Método probado; se adapta |
| Artefacto v1 | `dist/rescue-express-v1.html` | Fallback/rollback |

### 5.2 Se rehace

| Pieza | Por qué |
|---|---|
| Renderer | three.js r187 + PBR + post; el hand-rolled se retira |
| Materiales/luz | Naturalismo nocturno; PBR, IBL, shadow maps |
| Cuarto | Blender en metros, PBR, UVs, bakes; el GLB actual es graybox |
| Héroes | Camión, tren, obstáculos y rescatables como GLBs estilizados |
| Post/FX | DOF, bloom, grano, vignette, grading, polvo, rayos, cortinas |
| HUD/menús/logo | Rebrand noche/cuento; una card real |
| Build/pipeline | Vite + three + assets; `dist-v2/` |
| Outline | Se retira como pass global; experimento por objeto en LV-05 |

### 5.3 Invariantes v1 que se retiran (look, no contrato)

- `exposure 0.9`, `sunDir [-8,-10,-6]`, `shadowMap 2048` fijo, cielo de día en interiores.
- Paleta v16 como rol por superficie (sobrevive el teal/azul del tren como marca).
- Outline 2.5 px / conteo 296 como gate global.
- Single-file y “sin fuentes” como restricciones de entrega.

### 5.4 Invariantes nuevos (contrato v2)

- Performance/payload/legibilidad/color/paridad de §2.
- v1 hash intacto; 0 GL crudo fuera de three; sim/UI/audio sin cambios.
- Cutaway: 0 frames con vacío; 0 frames con muro tapando.
- `ASSETS.md` completo; licencias permitidas.

### 5.5 Política de fallback

`src/index.html` y `dist/` quedan congelados. Cada slice verifica el hash de v1. Si el v2 no pasa una compuerta, se entrega v1; no se “arregla” v1 para tapar v2. El menú v2 puede enlazar “Classic” al artefacto v1.

---

## 6. Riesgos

### 6.1 Top-5

| # | Riesgo | Prob. | Impacto | Por qué duele | Mitigación | Gate |
|---|---|---|---|---|---|---|
| R1 | **Peso web** | Alta | Alto | Texturas 2K + GLB + 6 cuartos pueden inflar la carga y romper la promesa “web y liviano” | Carga por cuarto, atlas, WebP/KTX2, 1K donde alcance, budget gate, loading screen, cache HTTP | ≤ 12 MB piloto; ≤ 12 MB/cuarto; índice ≤ 2 MB |
| R2 | **PBR en GPU integrada** | Media | Alto | PBR + 2 sombras + bloom + DOF puede bajar de 60 fps en equipos distintos al M4 | Benchmark 4 ms; ≤ 250 draws; ≤ 300k tris; post half-res; 2 luces con sombra; tiers; fallback v1 | p95 ≤ 16.7 ms; post ≤ 4 ms; draws/tris |
| R3 | **Carga de texturas** | Alta | Medio | Decode/upload y muchas requests producen hitch al entrar al nivel | Preload/decode antes de jugar; atlas; WebP; KTX2 si hace falta; mipmaps/aniso; `initTexture`; no generar texturas grandes en runtime | load ≤ 3 s; 0 frames > 50 ms post-load; VRAM ≤ 180 MB |
| R4 | **DOF barato / ilegible** | Media | Alto | El blur puede esconder el próximo obstáculo o verse como smear | CoC art-directed; foco en camión; clamp; half-res con upsample; debug CoC; gate de contraste; DOF off en Low | CoC camión ≤ 1 px; obstáculo ≤ 1.5 px; contraste ≥ 3:1 |
| R5 | **Regresión de gates** | Media | Alto | El swap de renderer puede cambiar timing/orden y el look puede tapar bugs de gameplay | Traza de paridad v1; v1 congelada; gates de gameplay en cada slice; CRITIC | 9/9 eventos; ± 0.1 s; score ± 1 %; hull ≥ 3.34 |

### 6.2 Riesgos secundarios

| # | Riesgo | Mitigación | Gate |
|---|---|---|---|
| R6 | Color management (sRGB/linear/ACES) | Texturas correctas, un solo tonemap, gray card, histograma | p50 0.12–0.35; sin clipping |
| R7 | Shadow acne / bias en metros | `normalBias` 0.02–0.05, bias -0.0005, cámara de sombra ajustada, PCFSoft | 0 parches en 5 capturas |
| R8 | Outline/normal maps | Outline solo por objeto con normales limpias; sin outline en cuarto | 0 shells abiertos; conteo/px |
| R9 | Blender no idempotente | Export por script, diff de nodos, `.blend` versionado | diff 0 inesperado |
| R10 | Scope creep (6 cuartos, audio, gameplay) | Piloto solo Bedroom; audio out; no new gameplay; re-estimar tras LV-07 | checklist de alcance |

---

## 7. Estimación por slices

`1 U` = un ciclo DEV cerrado con gate y evidencia. **No son días.**

| Slice | DEV U | Arte U | Total | Depende | ¿Jugable? |
|---|---:|---:|---:|---|---|
| LV-00 · Contrato y banco | 2 | 0 | 2 | — | No (banco) |
| LV-01 · Renderer swap + graybox | 5 | 0 | 5 | LV-00 | **Sí** |
| LV-02 · Look del cuarto + board | 5 | 5 | 10 | LV-01 | **Sí** |
| LV-03 · Post | 3 | 0 | 3 | LV-02 | **Sí** |
| LV-04 · Vida ambiental | 2 | 1 | 3 | LV-03 | **Sí** |
| LV-05 · Hero props | 4 | 4 | 8 | LV-04 | **Sí** |
| LV-06 · Rebrand UI | 3 | 2 | 5 | LV-05 | **Sí** |
| LV-07 · QA + entrega + fallback | 3 | 0 | 3 | LV-06 | **Sí** |
| **Total piloto** | **27** | **12** | **39** | | |

**Lectura honesta:**

- **Primer jugable:** `LV-01`, 5 U DEV. Es un graybox con el gameplay intacto; prueba el renderer, no el look.
- **Look aplicado:** `LV-02`, 12 U DEV + 5 U art (incluido el banco de `LV-00`). Es el primer frame que el owner puede juzgar como “v2”.
- **Look completo:** `LV-05`, 21 U DEV + 10 U art. Héroes incluidos.
- **Piloto cerrable:** `LV-07`, 27 U DEV + 12 U art.
- **Rango:** 27–30 U DEV y 12–16 U art si el pipeline de Blender exige cirugía (+20–30 % arte), si se adopta KTX2 (+1 U) o si la frontera GL pide más trabajo (+2 U). No se promete un número único.
- **No incluido:** los 5 cuartos restantes ni el ending del Garden (M5): ~4 U DEV + 4 U art por cuarto, +6 U para Garden/ending; audio re-caracterizado (2 U opcional); marketing.

---

## 8. Reglas de ejecución

1. **v1 congelada:** no se edita `src/index.html` ni `dist/`; se verifica el hash en cada slice.
2. **Un slice, una compuerta, una evidencia.** Sin JSON + capturas, no está Done.
3. **Renderer swap, no gameplay rewrite.** La simulación, la UI y el audio no se tocan; si un cambio de gameplay es inevitable, se declara y se re-mide la paridad.
4. **Cero GL crudo fuera de three.** La única excepción es `readPixels` de QA; el grep es gate.
5. **Paridad antes que belleza.** Ningún slice visual pasa sin la traza de paridad.
6. **Los presupuestos son gates, no aspiraciones.** Si no entra el peso o el frame time, se recorta contenido/calidad; no se sube el gate.
7. **El owner aprueba referencias, look board, héroes y logo antes de producirlos.** el equipo de arte elige y muestra; la dirección firma.
8. **CRITIC revisa sustancia; el owner revisa look.** No se mezclan.
9. **Piloto solo Bedroom.** No se portan L2–L6, no se rehace el ending, no se re-caracteriza audio en este plan.
10. **Todo asset se registra** en `ASSETS.md`; sin licencia no entra.
11. **Fallback siempre vivo:** si v2 falla, se entrega v1; no se rompe el artefacto congelado.
12. **Sin fechas:** solo U y gates.

---

## 9. Evidencia a registrar

| Slice | Archivo | Cifras que se escriben |
|---|---|---|
| LV-00 | `docs/look-v2/LV-00-baseline.json` | v1 hash, median/p95, draws, bytes; benchmark three; GPU/flags |
| LV-01 | `docs/look-v2/LV-01-gate-evidence.json` | 9/9, tiempos, score, hull, draws, tris, p95, errores, 5 shots |
| LV-02 | `docs/look-v2/LV-02-gate-evidence.json` | board aprobado, GLB bytes, texturas MB, draws, tris, histograma, contraste, 5 shots |
| LV-03 | `docs/look-v2/LV-03-gate-evidence.json` | post delta, CoC, bloom, grano, vignette, histograma |
| LV-04 | `docs/look-v2/LV-04-gate-evidence.json` | partículas, overdraw, shafts, sway, flicker, p95 |
| LV-05 | `docs/look-v2/LV-05a-gate-evidence.json` + `LV-05b-gate-evidence.json` | 5/5 clases, silueta, hull, GLB/texturas MB, draws, tris, outline decision (05b cierra el slice) |
| LV-06 | `docs/look-v2/LV-06-gate-evidence.json` | solapes 0, contraste, navegación, 1 card, inglés, logo |
| LV-07 | `docs/look-v2/LV-07-gate-evidence.json` + `RUNBOOK-v2.md` | todas las gates, soak, payload, build hashes, fallback v1, video |

Capturas: `shots/look-v2/LV-XX/*.png`; video: `shots/look-v2/look-v2-pilot.mp4`.

---

## 10. Decisiones abiertas (para el owner)

1. **Referencias visuales:** El equipo de arte elige 3–5 y las muestra antes de `LV-02`; sin aprobación no se modela. Es la única dependencia externa dura del plan.
2. **Outline:** propuesta = retirar el pass global y probar un rim/outline fino por objeto en `LV-05`; el owner decide con capturas A/B. La legibilidad no puede depender de él.
3. **Audio:** fuera del piloto; se reusa el v1. Si el owner quiere re-caracterización, un slice opcional de audio (2 U) después de `LV-07`.
4. **Garden:** GDD dice día; art-direction dice noche. Propuesta = **amanecer** en M5, que cierra la noche y satisface ambos; se decide con el cuarto.
5. **Entrega:** carpeta `dist-v2/` + assets; single-file opcional solo como artefacto de archivo histórico, no como gate.
6. **Fuentes:** subset OFL para títulos + sistema para HUD; registrar licencia. Si se prefiere cero fuentes, el HUD usa sistema.
7. **KTX2 vs WebP:** arrancar WebP/PNG; pasar a KTX2 solo si el payload o la VRAM no cierran. Decisión en `LV-02` con números.
8. **Cuarto:** nuevo build en metros reusando layout/proporciones; el GLB actual queda como graybox/paridad. No se “actualiza” el GLB viejo a texturas si arrastra UVs/geometría pobres.
9. **Física:** no se adopta motor 3D; se conservan círculos/rectángulos + clamp.
10. **WebGPU:** no; WebGL2 es el target.

---

## 11. Anexo: método del benchmark

- **Máquina:** Mac mini, macOS 27.3 arm64, Apple M4, Chromium headless con `--use-angle=metal --enable-gpu --ignore-gpu-blocklist --disable-frame-rate-limit --disable-gpu-vsync`, viewport 1280×720, DPR 1.
- **Escena:** 150–800 meshes (cajas/cilindros/esferas), `MeshStandardMaterial` con texturas 2K procedurales, luna direccional con sombra 2048, lámpara puntual con sombra 1024, hemisférica; `EffectComposer` con `RenderPass` + `UnrealBloomPass` + `BokehPass` + `OutputPass` (ACES).
- **Sample:** 2.5 s de warmup + 5 s de medición; se reportan avg/mediana/p95 de `requestAnimationFrame`.
- **Resultados (sin vsync):**

| Modo | Meshes | Avg ms | p95 ms | fps aprox. |
|---|---:|---:|---:|---:|
| Base (1 sombra, sin post) | 150 | 1.72 | 3.4 | 580 |
| Full (2 sombras + bloom + bokeh + ACES) | 150 | 3.98 | 6.1 | 251 |
| Full | 400 | 4.31 | 6.8 | 232 |
| Full | 800 | 5.37 | 6.8 | 186 |

- **Lectura:** el renderer no es el cuello de botella a esta escala; el presupuesto de 16.7 ms deja ~12 ms para simulación, UI y margen. Es un proxy sintético, no el juego; sirve para acotar, no para prometer.
- **Comparación v1:** mediana 2.6 ms en gameplay y 1.031 draws; el primer sample tras el start mostró p95 23.1 ms (hitch de carga). El v2 debe mejorar ese hitch con preload/decode, no repetirlo.

---

## 12. Mapa de archivos propuesto (no creado por este plan)

```
src-v2/
  index.html              # fork de v1; renderer swap
  three/view.js           # WebGLRenderer, scene, camera, composer
  three/materials.js      # PBR mapping, texturas, color space
  three/room.js           # GLTFLoader, cuarto, cutaway
  three/fx.js             # polvo, rayos, cortinas
assets-v2/
  blender/build_bedroom.py
  blender/bake_room.py
  rooms/bedroom-v2.glb
  textures/bedroom/*.webp
  refs/
docs/look-v2/
  BUILD-PLAN.md           # este documento
  LOOK-DECISIONS.md
  LV-XX-gate-evidence.json
tools-v2/
  perf.cjs
  parity.cjs
  capture.cjs
dist-v2/
  index.html
  assets/*.js
  assets/*.glb
  assets/textures/*.webp
ASSETS.md                 # raíz; se crea en LV-02
```

---

_Fin del plan. No se implementó nada: el primer código es `LV-00`, y ningún slice se dispatcha sin su gate copiado de §3._
