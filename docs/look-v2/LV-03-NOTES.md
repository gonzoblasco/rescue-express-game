# LV-03 · Post cinematográfico — notas

> Fecha: 2026-12-14 · Base: `5891aff` (LV-02c) · Autor: subagente DEV
> Evidencia: `docs/look-v2/LV-03-gate-evidence.json` · Paridad: `docs/look-v2/LV-03-parity.json`
> Board: `shots/look-v2/LV-03/BOARD-before-after.png` · Capturas: `shots/look-v2/LV-03/`

## Qué se construyó

1. **HDR de verdad + un solo tonemap.** `SceneCapturePass` renderiza la escena a un
   `WebGLRenderTarget` HalfFloat con `DepthTexture`. El `WebGLRenderer` y el
   `NightRig` quedan en `NoToneMapping`; el único ACES vive en
   `FinalGradePass`. **No hay `OutputPass`**: no existe un segundo tonemap.
2. **Bloom selectivo** (`BloomPass` propio, dentro del `EffectComposer`): high-pass
   sobre luma HDR (`threshold 2.5`, `knee 1.2`), dos blurs gaussianos separables
   de radio fijo a media resolución (High) / 0.34 (Medium), composición aditiva.
   Los prácticos se empujaron a HDR (lámpara emisiva 6.0, luna 8.0) para que sean
   los únicos que cruzan el umbral; la noche difusa no bloom. Medido: 1.7 % de
   píxeles cambian con el bloom on/off, halo máximo 32.5 px más allá del disco.
3. **DOF con foco siguiendo al camión.** `DofPass` lee el depth buffer, calcula
   CoC en píxeles y hace un gather espiral de 16 taps a resolución completa
   (High) o media (Medium); un composite full-res mezcla nítido/bokeh según CoC.
   El foco se suaviza a 14 s⁻¹ contra la distancia cámara→centro del camión.
   `CocDebugPass` (último pass, solo QA) escribe CoC/maxCoc en gris para medir.
4. **Grading final.** ACES filmic, exposición 0.95, lift frío 0.012, split tone
   teal/amber suave, S-curve 8 %, viñeta radial 0.16 y grano triangular a 24 fps
   con amplitud 2/255. Todo en un solo pass (sin duplicar tonemap).
5. **Tiers.** High: bloom 0.5× + DOF full. Medium: bloom 0.34× + DOF media res.
   Low: sin bloom/DOF, solo grade/viñeta/grano. El juego baja un tier si la
   mediana de los primeros 180 frames supera 20 ms (nunca sube solo).
6. **CSS retirado.** Se eliminaron `#vignette` (regla y div) de `src-v2/index.html`;
   la viñeta vive solo en el post.

## Evidencia medida (no estimada)

| Gate | Resultado |
|---|---|
| Frame p95 @1280×720 | **4.6 ms** (p50 4.0, p99 5.0, 0 frames >50 ms) |
| Post delta (on/off) | **0.6 ms p50** (≤4 ms; p95 no separable en la corrida final) |
| CoC camión / obstáculo / pared | **0–0.09 px / 0–0.50 px / 5.49–5.55 px** |
| Foco sigue al camión | residual máx **0.025 m**; rango objetivo 0.77 m |
| Bloom | **1.69 %** de píxeles; halo **32.5 px**; highlight clip máx **0.72 %** |
| Grano (σ en parche plano) | **0.96/255** (≤3/255) |
| Viñeta | media esquinas 12.6–15.5 %; píxel máx **17.4 %** (≤20 %) |
| Histograma §2.3 (5 poses) | p5 0.084–0.106 · p50 0.209–0.337 · p95 0.606–0.724 · clipHi ≤0.72 % |
| HUD WCAG | **6.69:1** (≥4.5) |
| Paridad | **9/9**, score 4620, hull 3.937, 0 errores |
| Payload | **2.75 MB** transfer / 4.87 MB decoded |
| Errores | **0** consola/pageerror/WebGL warnings |

Board: `shots/look-v2/LV-03/BOARD-before-after.png` (target aprobado | LV-02 antes |
LV-03 después, 6 filas). Capturas fijas: `corner-SW`, `corner-SE`, `corner-NW`,
`corner-NE`, `center`, `hero`, más `hud-gameplay.png` y los debug CoC.

**Aprobación del owner: pendiente.** Las compuertas medidas pasan; el grado
cinematográfico (exposición, split tone, fuerza del bloom) se firma mirando el
board, como pide el gate 5 de LV-03.

## Decisiones y límites (LV-03-NOTES)

1. **El DOF usa una banda de foco, no una lente delgada pura.** Con distancias
   reales de gameplay (camión 0.64 m; obstáculo próximo 0.74–1.16 m; pared
   lejana 1.86–2.31 m) una lente delgada no puede cumplir a la vez camión ≤1 px,
   obstáculo ≤1.5 px y pared 4–8 px: el obstáculo está a ~0.2 m del plano de
   foco y la pared a ~1.5 m. Se usa CoC lineal fuera de
   `[0.85·foco, foco+0.35 m]`, que mantiene nítido todo el campo de juego
   (el requisito de §0.1: el DOF nunca esconde un obstáculo) y desenfoca solo el
   fondo. Es una decisión de look/gameplay documentada, no un atajo del gate.
2. **Bloom selectivo por luminancia HDR, no por máscara de objetos.** Un umbral
   2.5 sobre luma lineal deja pasar solo los prácticos (emisivos a 6–8) y los
   especulares metálicos; la difusa nocturna queda por debajo. El costo es que
   un especular muy caliente también bloom (deseado). El faro del camión y la
   luna son los casos visibles.
3. **La lámpara es un disco blanco.** El emisivo 6.0 la clipea a blanco después
   de ACES; el target aprobado también tiene la pantalla de la lámpara como
   fuente casi blanca. Si el owner quiere ver la forma de la pantalla, se baja
   el emisivo y se sube el umbral de bloom en LV-04, no se toca el gate.
4. **Draw calls 602 > 400 de la rampa LV-02.** No es una regresión de LV-03: el
   post no agrega draws de escena; el juego v1 aporta ~575. La rampa real del
   plan se cierra en LV-05 (≤250) cuando se mergean los héroes. LV-03 mantiene
   el gate de no-regresión (≤1100) y reporta el número.
5. **Sin MSAA en el HDR target.** El `antialias:true` del canvas no aplica al
   render target; a 720p las capturas no muestran aliasing problemático y el
   costo de un RT multisample con depth texture no está en el presupuesto.
6. **El contraste camión/piso §2.3 ≥3.0 sigue sin alcanzarse** (residual de
   LV-02, medido por bounding box). El grade y el DOF mejoran la separación
   visual, pero el juguete azul/rojo sobre piso gris no llega a 3.0:1 con esa
   fórmula; el target aprobado tampoco. Se reporta, no se baja el umbral.

## Archivos

- `src-v2/three/post.js` — pipeline (SceneCapture, Bloom, Dof, FinalGrade,
  CocDebug).
- `src-v2/three/view.js` — post en el frame, foco, tiers y auto-fallback.
- `src-v2/materials.js` — `NoToneMapping` en el rig + emisivo HDR de la lámpara.
- `src-v2/room.js` — luna HDR.
- `src-v2/index.html` — CSS vignette retirado + probe `__lv03CocProbe`.
- `assets-v2/vendor/addons/` — EffectComposer, Pass, ShaderPass, MaskPass y
  shaders (MIT, mismo three r187).
- `tools-v2/lv03-captures.cjs`, `lv03-metrics.py`, `lv03-gate.cjs`.
- `docs/look-v2/LV-03-gate-evidence.json`, `LV-03-parity.json`.

## Reproducir

```bash
node tools-v2/lv03-gate.cjs --frames 120
# o por partes
node tools-v2/lv03-captures.cjs
python3 tools-v2/lv03-metrics.py
```
