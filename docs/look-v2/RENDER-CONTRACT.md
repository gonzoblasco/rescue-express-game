# RENDER-CONTRACT — LOOK-V2 · interfaz juego ↔ capa de render

> **Slice:** LV-00 · **Base:** `a36e5b1` · **Vigente para:** `src-v2/` (LV-01 en adelante).
> **Manda:** `docs/look-v2/BUILD-PLAN.md` §1–§2. Este documento no cambia gameplay ni presupuestos:
> fija **qué llama el juego hoy** y **qué debe implementar el backend three.js** para que el juego
> siga leyendo/escribiendo exactamente los mismos datos.
>
> El inventario de §3 está medido sobre `src/index.html` en `a36e5b1`, no inventado. Los conteos
> son reproducibles con `tools-v2/lib.cjs` → `checkContract()` y con los greps indicados.

---

## 1. Alcance y regla de oro

La v2 **reemplaza la capa de render, no el juego**. La simulación, la UI DOM, el audio y el
contrato de gameplay no se tocan. La frontera es:

```
G / simulación / UI / audio  ──>  Node + Mesh + geometría + dust  ──>  RenderBackend (three.js)
                                                    ^
                                     QA hooks: projM/viewM, readPixels, canvas
```

**Regla de oro:** todo símbolo de §3 que el juego llama hoy debe existir con la misma semántica
en `src-v2/`. Si un símbolo desaparece, el cambio se hace en el juego y **se declara**; no se
“arregla” el juego para que calce con el renderer sin pasar por paridad.

**Lo que NO es contrato:** `progLit`, `progDepth`, `progOutline`, `progSky`, `progPt`, `shFBO`,
`shTex`, `drawMesh`, `drawOutlineMesh`, `meshList`, `outlineEligible`, el importador GLB custom.
Son implementación v1 y se retiran en LV-01. El juego no los llama; solo `render()` los usa.

---

## 2. Convenciones

| Tema | Regla |
|---|---|
| Unidades de simulación | 1 u = 1 unidad v1; el render v2 usa **metros** con factor `0.05` (D-0, BUILD-PLAN §1.6) |
| Ejes | Y arriba; cámara mira hacia `G.cam.look`; misma mano que v1 |
| Matrices | Column-major, `Float32Array(16)`, igual que `M4` v1 y `THREE.Matrix4.elements` |
| Rotaciones | Euler `[rx,ry,rz]`; v1 compone **Rz·Ry·Rx**. En three: `rotation.order = 'XYZ'` (misma matriz) |
| Color | `Mesh.color` es `[r,g,b]` 0..1 derivado de un hex **sRGB** (`hexRGB`). v2 convierte sRGB→linear al crear el material y usa ACES/sRGB de salida. v1 no convertía; el gris de paridad no exige igualdad de píxel, el look se fija en LV-02 |
| FOV | `G.cam.fovCur` en **radianes**; `CONFIG.camera.fov = 50°` |
| Viewport | CSS `innerWidth×innerHeight`; canvas físico = CSS × `resize()` pixel ratio; gate a 1280×720 DPR 1 |
| Texturas | Albedo/emisivo/lightmap sRGB; normal/ORM linear; `renderer.outputColorSpace = SRGBColorSpace` |

---

## 3. Inventario del acoplamiento actual (medido en `a36e5b1`)

### 3.1 Grafo de escena y Mesh

| Símbolo | Dónde | Quién lo usa | Obligación v2 |
|---|---|---|---|
| `class Node` | `src/index.html:2143` | todo el juego | conservar la clase y sus campos |
| `Node.add(child)` | `:2145` | construcción de escena | devolver el hijo y setear `parent` |
| `Node.updateWorld(parentWorld)` | `:2146` | `scene.updateWorld(null)` en render y en `relieveLevelScene` | componer `world` con pos/rot/scl; recursivo |
| `node.pos`, `node.rot`, `node.scl` | 258 / 139 / 53 asignaciones | gameplay, cámara, props, arm | mismas referencias mutables (`[x,y,z]`) |
| `node.visible` | 86 asignaciones/lecturas | cutaway, grupos de cuarto, props | subtree invisible no se dibuja ni se recolecta |
| `node.world` | `Float32Array(16)` | `ballDrawnPos`, `_trueWorldBounds`, QA de orbit/cutaway | actualizado por `render()`/`updateWorld` antes de dibujar |
| `node.children`, `node.parent` | 43 / 17 usos | `collect`, bounds, escena | mismos arrays/links |
| `class Mesh extends Node` | `:2152` | 145 `new Mesh(...)` | conservar constructor `(geo, color, emissive=0)` |
| `Mesh.geo` | 145 construcciones; lecturas en `:2457,2488,2495,2570,6367,6786,8199,8654` | bounds, coplanar sweep, outline | objeto `GeoData` con `bb` (alias `bounds`) y `lines` |
| `Mesh.color` | constructor | render | color sRGB 0..1 |
| `Mesh.emissive` | 8 asignaciones dinámicas (chevrons, glow, ending) | render | multiplicador de emisión, no color absoluto |
| `Mesh.cast` | 74 asignaciones | sombras | `castShadow` |
| `Mesh.receive` | 9 asignaciones | sombras v2 (v1 lo ignoraba) | `receiveShadow` |
| `Mesh.alpha` | `locator.alpha=.85`, `glow.alpha=.2` | blending | `transparent`, `opacity`, sin depth write, último |
| `Mesh.shine` / `Mesh.shineExp` | constructor + `setMat` (`:2838-2842`) | especular v1 | mapear a `roughness`/`metalness` (tabla §4.4) |
| `Mesh.steel` | constructor (bola/cadena) | reflejo v1 | `metalness=1` + envMap |
| `Mesh.matKind` / `Mesh.matScale` | `setMat` (`:2838-2842`) | detalle procedural v1 (madera/tela/páginas) | mantener campos; graybox los ignora, LV-02 los mapea a variantes/texturas |
| `Mesh.flatLayer` | `:2155`, `FLAT_ORDER`, `:3812,3829` | orden de capas de piso | `renderOrder`/polygonOffset o piso único (§4.4) |
| `Mesh.floorTex` / `Mesh.floorMap` | `buildPaintedFloor` (`:2439-2449`) | piso pintado | textura canvas + mapa mundo→UV (§4.7) |
| `Mesh.noSun` | muros (`:3106`) | v1 sin sol en paredes | material sin luz direccional / lightmap-only |
| `Mesh.noOutline` | import GLB / ending (`:6494,6526`) | exclusión de outline | excluir del pass de rim si existe |
| `scene` | `:2632` | raíz | misma raíz, `scene.add` sigue funcionando |

### 3.2 Geometría

| Constructor | Dónde | Retorno v1 | Obligación v2 |
|---|---|---|---|
| `geoFromTris(tris, smooth=false)` | `:2048` | `{vao,count,bb}` | `GeoData` no indexado + `bb` |
| `boxGeo(w,h,d,bev=0)` | `:2091` | idem | idem |
| `cylGeo(rTop,rBot,h,seg=8,cap=true)` | `:2120` | idem | idem |
| `planeGeo(w,d,segX,segZ,hFn)` | `:2129` | idem | idem |
| `sphereGeo(r,seg=10,rings=6,smooth=false)` | `:2135` | idem | idem |
| `lineGeo(pts)` | `:2538` | `{vao,count,lines:true}` | `GeoData` con `mode:'lines'`, `lines:true` |

**Atributos v1 por vértice:** `aPos` (0), `aNorm` (1), `aLocal` (2, = posición), `aONorm` (3,
normales promediadas por posición para el outline). La v2 solo necesita `positions` y `normals`;
`outlineNormals` es opcional y solo si LV-05 enciende un rim/outline.

**`GeoData` (contrato v2):**

```js
{
  mode: 'triangles' | 'lines',
  positions: Float32Array,        // 3 floats/vértice, no indexado
  normals: Float32Array,          // 3 floats/vértice
  outlineNormals?: Float32Array,  // opcional (outline/rim)
  bounds: { min:[x,y,z], max:[x,y,z] },
  bb:     { min:[x,y,z], max:[x,y,z] },  // alias exacto: el juego lee m.geo.bb
  lines?: true
}
```

El juego **no** lee `vao` ni `count` (solo el renderer v1). Si el backend conserva `count` como
número de vértices, no molesta; no es contrato.

### 3.3 Entrada de render y globales que el juego lee

| Símbolo | Dónde | Quién lo usa | Obligación v2 |
|---|---|---|---|
| `render()` | `:11411` | `frame()` (`:12121`), capturas QA | conservar nombre/entry point; puede delegar a `view.render()` |
| `resize()` | `:11405` | boot y `addEventListener("resize")` | ajustar canvas físico y cámara |
| `canvas` (`#gl`) | `:1854` | `toDataURL`, `drawImage(canvas,…)`, QA | mismo elemento, context WebGL2, `preserveDrawingBuffer:true` |
| `projM`, `viewM` | `:11408` | `projectToScreen` (`:9593`), `updateAimTarget` (`:9797`), `shadowWatch` (`:12198`) | actualizar tras cada `render()`; column-major |
| `projectToScreen(x,y,z)` | `:9593` | float scores | sigue funcionando con `projM`/`viewM` |
| `updateAimTarget()` | `:9797` | mouse → plano del piso | inversa de VP disponible |
| `sunDir` | `CONFIG.art.sunDir` `:1475` | render v1 | dirección de la luz principal v2 (se reemplaza en LV-02) |
| `CONFIG.art` | `:1473` | `shadowDist`, `shadowMap`, `fogNear/Far`, `exposure` | datos de look; el backend los consume |
| `CONFIG.camera` | `:1472` | near/far/fov/dist/height/lookAhead/lateral | near/far y fov son contrato; dist/height los usa la cámara del juego, no el renderer |
| `CONFIG.quality` | `:1559` | `resize()` pixelRatio | tiers §2.5; el backend respeta `G.settings.quality` |
| `G.cam.pos`, `G.cam.look`, `G.cam.fovCur` | `G` | render | única entrada de cámara |
| `roomLook()`, `isBedroomLevel()`, `roomWallHex()` | juego | clear color indoor | conservar semántica ( indoor = color de muro, sin cielo ) |

### 3.4 Polvo / partículas

| Símbolo | Dónde | Obligación v2 |
|---|---|---|
| `dust` (pos/col/size/alpha/vel/life/max/grow/grav/head) | `:4932` | el juego sigue escribiendo los arrays |
| `DUST_N = 600` | `:4932` | mismo tamaño de pool |
| `spawnPuff(...)` | `:4947` | sin cambios (gameplay) |
| `updateDust(dt)` | `:4959` | **no debe tocar GL**: en v1 sube 4 buffers con `gl.bufferSubData` (`:4980-4983`). En v2 llama `view.uploadParticles(dust)` o equivalente |
| dibujo | `render()` `:11532-11537` | `THREE.Points`, size attenuation, sprite redondo, alpha blend, depthWrite=false |

### 3.5 Texturas de piso pintado

| Símbolo | Dónde | Obligación v2 |
|---|---|---|
| `paintFloorCanvas(look,rt)` | `:2215` | sigue produciendo un canvas 2D (no cambia) |
| `makeFloorTexture(canvas)` | `:2420` | backend crea textura: RGBA8, CLAMP, LINEAR_MIPMAP_LINEAR, mipmaps, anisotropía 16 |
| `buildPaintedFloor(look,rt)` | `:2439` | setea `m.floorTex`, `m.floorMap=[scale,cx,cz,half]`, `m.cast=false` |
| muestreo | shader v1 `uFloorTex/uFloorMap` | v2: UV derivada del mundo XZ; misma fórmula `uv = 0.5 + (world.xz - center) * invScale / (2*half)` |

### 3.6 QA que lee el frame

| Símbolo | Dónde | Obligación v2 |
|---|---|---|
| `gl.readPixels` (1×1 ×2, cada 250 ms) | `shadowWatch` `:12232` | el backend expone `readPixels(x,y,w,h)` sobre el framebuffer por defecto; **no** se elimina el hook |
| `gl.readPixels` (frame completo) | `__re09PhotoPose` `:7563` | idem; `preserveDrawingBuffer` |
| `gl.readPixels` (parche para silueta) | `__re10SampleDark` `:9610` | idem |
| `drawImage(canvas, …)` | `voidAuditTick` `:12095`, `flatColourShare` `:12197` | canvas contiene el último frame al terminar `render()` |
| `window.__outlineCount`, `__outlinePx` | render v1; RE-09 los lee | el backend los setea cada frame; sin outline: `0` y `0` (numéricos, no `undefined`) |
| `window.__lookStats` | **nuevo, contrato v2** | `{calls, triangles, points, lines, renderMs, memory:{geometries,textures,programs}}` actualizado en cada `render()` |

### 3.7 Conteo de acoplamiento GL

Medido en `a36e5b1`: **130 líneas** con `gl.` y **289 ocurrencias**. Clasificación:

| Bucket | Líneas | Qué es | Destino v2 |
|---|---:|---|---|
| Boot | 8 | `getContext`, `enable`, `makeProg` | `ThreeView` |
| Geometría/texturas | 55 | VAOs, buffers, textura de piso, shadow map | `three/*` |
| Render | 54 | shadow pass, sky, lit, outline, dust | `ThreeView.render` |
| Dust upload | 9 | `bufferSubData` en `updateDust` | `Points` (fuera de gameplay) |
| QA readbacks | 3 | `readPixels` (re09/re10/shadowWatch) | wrapper `view.readPixels` o alias `gl` solo ahí |
| Comentario | 1 | `#gl` en el comentario de `__re09PhotoPose` | — |
| **Total** | **130** | | **solo las 3 lecturas QA pueden quedar fuera de `three/`** |

**Gate LV-01:** `grep -n "gl\." src-v2/` solo puede devolver las 3 lecturas QA dentro del wrapper
del backend; `progLit`/`shFBO` inactivos.

---

## 4. Contrato del backend `ThreeView`

### 4.1 Propiedad y ciclo de vida

`ThreeView` es dueño de:

- `WebGLRenderer` (contexto sobre `#gl`, `antialias:true`, `preserveDrawingBuffer:true`),
- `Scene`, `PerspectiveCamera`, `EffectComposer` (LV-03),
- luces y shadow maps,
- el espejo three de cada `Node`/`Mesh`.

API mínima:

```js
class ThreeView {
  constructor(canvas, opts)        // crea renderer/scene/camera
  resize()                         // canvas físico + aspect
  render(state)                    // state = { cam:G.cam, car:G.car, desat:G.run.desat, quality }
  syncNode(node)                   // crea/actualiza el espejo three de un Node
  uploadParticles(dust)            // pos/size/alpha/col → Points
  readPixels(x,y,w,h)              // Uint8Array RGBA del framebuffer por defecto
  dispose()                        // libera geometrías/materiales/texturas
}
```

El juego **no** instancia `ThreeView`; lo hace el boot de `src-v2`. `render()` global queda como
fachada:

```js
function render(){ view.render({ cam:G.cam, car:G.car, desat:G.run.desat, quality:G.settings.quality }); }
```

El boot de v2 setea `window.__lookReady = true` cuando el cuarto y los programas están listos
(equivalente al `__roomImport.ready` de v1). El harness espera `__lookReady` o `__roomImport.ready`.

### 4.2 Grafo de escena

- `Node`/`Mesh` siguen siendo las estructuras que el juego muta. El backend mantiene un
  `THREE.Object3D` por nodo (o un mapa `Node → Object3D`) y sincroniza antes de dibujar:
  `pos→position`, `rot→rotation (order 'XYZ')`, `scl→scale`, `visible→visible`.
- `node.world` se sigue calculando con la misma composición (Rz·Ry·Rx, luego escala, luego
  traslación). `scene.updateWorld(null)` se llama una vez por frame antes de `render()`.
- `collect(scene,out)` debe seguir devolviendo `Mesh` visibles en orden de árbol. El backend
  puede usar su propio recorrido, pero el orden de dibujo de §4.4 debe respetarse.
- No se re-parentan nodos del juego a `THREE.Scene` directamente: el espejo es del backend, el
  árbol de `Node` sigue siendo la verdad.

### 4.3 Geometría

- `geoFromTris` y los constructores devuelven `GeoData` (§3.2). El backend convierte **una vez**
  a `BufferGeometry` (`position`, `normal`; `mode:'lines'` → `LineSegments`) y cachea por objeto
  `GeoData` (no por Mesh) para reusar geometría compartida (`g_ground`, `g_rock`, etc.).
- `computeBoundingBox/Sphere` a partir de `bounds`; no recalcular por frame.
- Escala D-0: en la frontera del backend, `position = sim * 0.05`. La geometría del GLB del cuarto
  ya viene en metros; **no** se escala dos veces. El juego sigue en unidades v1.

### 4.4 Materiales: mapeo exacto

| Campo v1 | `MeshStandardMaterial` v2 | Nota |
|---|---|---|
| `color` [r,g,b] sRGB | `color.setRGB(r,g,b, SRGBColorSpace)` | conversión a linear working space |
| `emissive` (0..1) | `emissive = color * emissive; emissiveIntensity = 1` | v1 suma `uColor*uEmissive`; el emisivo no lleva luz |
| `shine` (0..1) | `roughness = clamp(1 - shine, 0.08, 1)` | punto de partida; A/B en LV-02 |
| `shineExp` | `roughness = clamp(sqrt(2/(shineExp+2)), 0.08, 1)` si no hay `shine` | aproximación Blinn-Phong→GGX |
| `steel` | `metalness=1`, `roughness≈0.28`, `envMap` PMREM | bola/cadena |
| `matKind` 0..3 | graybox: ignorar; LV-02: variante de material/textura | 0 flat, 1 madera, 2 tela, 3 páginas |
| `matScale` | repeat/UV scale de la variante | idem |
| `alpha < 1` | `transparent=true`, `opacity=alpha`, `depthWrite=false`, `renderOrder=1000` | dibujar al final |
| `flatLayer 1..7` | `renderOrder=flatLayer`, `polygonOffset` | o piso único; preservar que una capa superior gana |
| `floorTex`/`floorMap` | `CanvasTexture` sRGB + `MeshStandardMaterial.map` | ver §4.7 |
| `noSun` | material separado sin `DirectionalLight` (lightmap/hemi) | muros |
| `noOutline` | excluir del pass de rim/outline | si LV-05 lo enciende |
| `cast`/`receive` | `castShadow`/`receiveShadow` | sombras |

**Transparencia:** los `Mesh` con `alpha<1` se dibujan después de los opacos, sin escribir depth,
con blending `SRC_ALPHA/ONE_MINUS_SRC_ALPHA` (v1 `render()` líneas 11507-11509).

**Orden de piso:** v1 dibuja primero el piso pintado (`floorTex`), luego los opacos, luego los
translúcidos, luego outline y polvo. La v2 puede reemplazar el piso por una malla bakeada, pero
no puede introducir z-fighting entre alfombra/rails/camas: el orden o el polygonOffset debe
resolverlo, no el azar del depth buffer.

### 4.5 Cámara y frame

- Entrada: `G.cam.pos` (u), `G.cam.look` (u), `G.cam.fovCur` (rad), `CONFIG.camera.near/far` (u).
- Conversión: `pos*0.05`, `look*0.05`, `near*0.05`, `far*0.05`, FOV sin cambio.
- `projM`/`viewM` globales se actualizan con las matrices three (column-major) después de
  `camera.updateMatrixWorld()`; `projectToScreen` y `updateAimTarget` siguen leyéndolas.
- No se agrega shake/look-ahead en el renderer: la cámara ya llega resuelta desde `G.cam`.
- `resize()` usa `Math.min(devicePixelRatio, CONFIG.quality.pixelRatio[G.settings.quality])`,
  igual que v1 (`:11406`).

### 4.6 Luces, sombras y cielo

- v1: un sol direccional fijo (`CONFIG.art.sunDir`), hemisférica, un shadow map 2048 con caja
  `shadowDist=55` centrada en el camión.
- v2: la dirección/focos cambian en LV-02 (noche), pero el **contrato de flags** no:
  `castShadow`/`receiveShadow` de cada `Mesh` mandan; el camión y el tren siguen proyectando.
- Cielo: indoor = `clearColor` del color de muro (`roomWallHex()`); outdoor = sky dome/background.
  `G.run.desat` (0..1) debe seguir desaturando el frame (v1 lo aplica en lit/sky/pt).
- `exposure` deja de ser 0.9 heredado (BUILD-PLAN §0.1); el histograma manda.

### 4.7 Piso pintado

El juego produce un canvas 2D de 4096² (`paintFloorCanvas`) y lo entrega a
`makeFloorTexture(canvas)`. El backend:

1. Crea `CanvasTexture` con `colorSpace = SRGBColorSpace`, `wrapS/T = ClampToEdge`,
   `minFilter = LinearMipmapLinearFilter`, `magFilter = Linear`, `generateMipmaps = true`,
   `anisotropy = min(16, max)`.
2. La UV se calcula por fragmento desde la posición mundo:
   `uv = 0.5 + (world.xz - floorMap.yz) * floorMap.x / (2*floorMap.w)`.
3. El piso se dibuja primero (o se reemplaza por el piso bakeado en LV-02). Si se reemplaza, el
   `Mesh.floorTex` del juego puede quedar sin uso, pero la API no se rompe.

### 4.8 Polvo

`updateDust(dt)` sigue siendo gameplay: actualiza posiciones/velocidades/alfa. En v2 **no** sube
buffers GL. El backend lee `dust.pos/size/alpha/col` (600) y actualiza un `BufferAttribute` con
`needsUpdate=true` una vez por frame. Dibujo: `PointsMaterial` (o shader propio) con
`sizeAttenuation`, textura circular suave, `transparent`, `depthWrite=false`, blending normal.

### 4.9 Superficie QA

```js
window.__lookStats = {
  frame: 0,
  calls: 0,          // renderer.info.render.calls
  triangles: 0,      // renderer.info.render.triangles
  points: 0,         // partículas dibujadas
  lines: 0,
  renderMs: 0,       // CPU submit del frame
  memory: { geometries, textures, programs },
};
window.__lookReady = true;  // boot: cuarto + programas listos
```

- Se actualiza al final de cada `render()`, después de `renderer.info.autoReset = false` +
  `renderer.info.reset()` al inicio del frame (para contar sombras/post).
- `readPixels(x,y,w,h)` devuelve `Uint8Array` RGBA del framebuffer por defecto. En three:
  `renderer.getContext().readPixels(...)` inmediatamente después del render (mismo task).
- `canvas` sigue siendo el `#gl`; `preserveDrawingBuffer:true` es obligatorio por los 3 hooks QA.
- `window.__outlineCount` / `window.__outlinePx`: numéricos cada frame. Si no hay outline,
  `0`/`0`. RE-09 no debe crashear.

---

## 5. Invariantes y prohibiciones

1. **El render no muta la simulación.** No escribe `G`, `G.car`, `G.level`, `obstacles`, `keys`,
   `G.arm`, `G.score`, ni `Node.pos/rot/scl` (salvo `node.world`, que es su salida).
2. **El juego no toca three.** `src-v2/index.html` no importa `three` ni llama `renderer.*`;
   solo `ThreeView` y `render()`.
3. **Cero GL crudo fuera de `three/`.** Excepción única: las 3 lecturas QA (`:7563`, `:9610`,
   `:12232`), ya sea a través de `view.readPixels` o de un alias `gl` del contexto usado **solo**
   en esas 3 líneas. Gate: `grep -n "gl\." src-v2/` debe mostrar únicamente esas lecturas.
4. **La API de `Node`/`Mesh` se conserva.** Cambiar `pos` a `THREE.Vector3` rompe 258 call-sites.
5. **La UI/audio no se tocan.** El HUD es DOM; el canvas no lleva filtro CSS de grade (el grade
   vive en el composer, LV-03).
6. **Determinismo:** el render no introduce `Math.random()` ni tiempo propio que afecte la sim.
7. **Fallo de contexto:** `webglcontextlost` se maneja con re-init del view; no se congela el juego.

---

## 6. Presupuestos duros (copiados de BUILD-PLAN §2)

| Métrica | Gate | Método |
|---|---:|---|
| Frame time | **p95 ≤ 16.7 ms**, p99 ≤ 20 ms sin vsync | `perf.cjs`: `render()`+`gl.finish()` |
| Hitch | 0 frames > 50 ms post-load | rAF (informativo en headless) |
| Draw calls | ≤ 1.100 LV-01 · ≤ 400 LV-02 · ≤ 300 LV-04 · **≤ 250 desde LV-05** · cuarto ≤ 120 | `__lookStats.calls` o probe |
| Triángulos | **≤ 300k** | `__lookStats.triangles` |
| Post | ≤ 4 ms delta | toggle on/off |
| Sombras | ≤ 3 ms delta | toggle |
| Memoria | JS ≤ 350 MB; texturas ≤ 180 MB | `performance.memory` + `__lookStats.memory` |
| Carga | ≤ 3 s a primer frame jugable (local) | `performance.now()` |
| Payload inicial | **≤ 12 MB** | manifest + `transferSize` |
| Errores | **0** console/pageerror/WebGL en 60 s | harness |

La rampa de draws es deliberada: el graybox de LV-01 no tiene merge y no puede pretender 250.

---

## 7. Checklist de LV-01 (contrato → código)

- [ ] `src-v2/index.html` es fork byte a byte de `src/index.html` en `152cdda`; `src/` y `dist/` intactos.
- [ ] `ThreeView` posee renderer/scene/camera; `render()` delega.
- [ ] `Node`/`Mesh` conservan todos los campos de §3.1; `node.world` se actualiza.
- [ ] Los 6 constructores de geometría devuelven `GeoData` con `bb`/`lines`; el juego no cambia.
- [ ] `updateDust` ya no llama GL; el backend sube partículas.
- [ ] `makeFloorTexture` delega en el backend; `floorMap` se respeta.
- [ ] `projM`/`viewM` se actualizan cada frame; `projectToScreen`/`updateAimTarget` dan lo mismo.
- [ ] `window.__lookStats` existe con calls/triangles/memory; `__outlineCount/Px` numéricos.
- [ ] 3 readbacks QA funcionan (o fallan de forma medida, nunca rompen el frame).
- [ ] `grep "gl\." src-v2/` solo devuelve el wrapper QA.
- [ ] `npm run test:look` (v1) sigue PASS; `node tools-v2/look-harness.cjs compare` contra la traza LV-00 da 9/9.

---

## 8. Contrato del banco de pruebas

### 8.1 Traza (`LV-00-trace-v1.json`, schema `look-v2-trace/1`)

```json
{
  "schema": "look-v2-trace/1",
  "events": [{ "kind":"roadblock", "s":55, "mode":"ram", "clear":1.033, "trainS":24.192 }],
  "path": [[0.25, 12.345, -15.678, 1.5708]],
  "surges": [{ "zone":0, "t":2.75, "leadS":36.092 }],
  "results": { "score":4569, "medal":"silver", "contractsMet":1, "rescues":1, "rescueTotal":2 },
  "hull": { "minBall":6.2, "minDrawn":5.9, "minClear":1.2, "samples":1898 },
  "nan": [], "abort": null, "remaining": 0
}
```

- `path` muestrea cada 15 pasos fijos = **0.25 s**.
- `events` debe ser 9/9; `surges` 3; `rescues` 1 de 2; `remaining` 0.
- Comparación §2.4: clear ±0.10 s; trainS ±0.10 u; path ±0.05 u; score ±1 %; medalla/contratos
  exactos; hull ≥ 3.34 u y `minClear ≥ 0`; 0 NaN / 0 errores.

### 8.2 Perf (`LV-00-baseline.json`)

- `metrics.title.frameTimeMs` y `metrics.gameplay.frameTimeMs`: p50/p95/p99 de
  `render()+gl.finish()`.
- `metrics.*.rafDeltaMs`: deltas de rAF (informativo; el compositor headless los marca).
- `metrics.*.draws` / `.triangles`: probe GL o `__lookStats`.
- `payload.total.transferSize` (gzip) y `.decodedBodySize`; `memory.jsHeap`; `errors`.
- `environment`: GPU, vendor, WebGL, OS, Node, Playwright, Chromium, flags, viewport.
- `threeBenchmark`: copia de BUILD-PLAN §11, con fuente; no se re-mide en cada corrida.

### 8.3 Comandos

```bash
npm run bench:look     # perf sobre la v1 congelada
npm run test:look      # suite LV-00 completa (baseline + traza + evidencia)
node tools-v2/look-harness.cjs compare --target src-v2/index.html \
  --oracle docs/look-v2/LV-00-trace-v1.json
```

---

## 9. Decisiones que el contrato deja abiertas (las cierra el slice)

| Tema | Quién | Cuándo |
|---|---|---|
| Outline global vs rim por objeto | owner (LV-05) | después de ver A/B |
| `matKind` procedural → texturas/variantes | STUDIO (LV-02) | look-dev board |
| Piso pintado vs piso bakeado | STUDIO (LV-02) | el `floorMap` se conserva hasta que haya bake |
| Sky indoor/outdoor | LV-02 | noche literal vs cielo |
| `renderer.info` y `__lookStats` | DEV (LV-01) | contrato cerrado acá |

---

## 10. Evidencia de este contrato

- Inventario: `src/index.html` @ `a36e5b1`; 145 `new Mesh(`, 117 `new Node()`, 258 `.pos=`, 139
  `.rot=`, 53 `.scl=`, 130 líneas `gl.` / 289 ocurrencias, 3 `readPixels`.
- `tools-v2/lib.cjs` → `checkContract()` verifica que cada token de §3/§4 aparezca en este
  documento; el harness lo corre en `npm run test:look`.
- La traza y el baseline se generan con el mismo harness y quedan en `docs/look-v2/`.

---

_Fin del contrato. Cualquier símbolo nuevo que el juego empiece a llamar se agrega acá antes de
tocar `src-v2/`. El contrato no se deduce del renderer: se deduce del juego._
