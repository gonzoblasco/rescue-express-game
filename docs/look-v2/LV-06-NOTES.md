# LV-06 — Rebrand de UI (noche / cuento)

> **Estado:** implementado y medido. Gate `LV-06` **PASS (14/14)**.
> **Aprobación de look del owner: pendiente** (§4).
> **Base:** `3c3b50d` (LV-05b). **Evidencia:** `docs/look-v2/LV-06-gate-evidence.json`.

## 1. Qué cambió

Solo piel: CSS, arte de logo (canvas), iconos de línea y la card del stage
select. **Cero cambios de lógica, textos de juego o gameplay.** `src/index.html`
y `dist/` siguen con sus hashes de la v1.

| Pieza | Antes (v1/RE-09) | Ahora (LOOK-V2) |
|---|---|---|
| HUD | Placas “toy” marrón claro, borde crema 6 px, remaches, amarillo caramelo | Placas de papel/madera noche (`#121A1E`), grano real, hairline de latón, tipografía limpia, iconos de línea |
| Páginas | Papel crema, lomo teal, botones amarillos | Papel azul-noche con grano, halo de lámpara cálido, luna fría, filete de latón, serif de libro + sans de UI |
| Logo | Cartel teal con letras gruesas y contorno de tinta | Wordmark serif `RESCUE EXPRESS`, reglas de latón, tren de juguete, vía de madera, resorte de parachoques y luna |
| Stage select | Card marrón con thumbnail del cuarto v1 **de día** | Una sola card, thumbnail **fotografiado del render v2 nocturno real** (`__re09PhotoPose`), marco de latón |
| Menores | Cinco chips “COMING SOON” | Una frase; **cero cards falsas** |

### Tokens de identidad

- **Noche:** `--night0 #070B0D` → `--night3 #1B262B`; placas `#121A1E`.
- **Papel:** `--paper #F1E8D6`; secundario `--paper2 #D8CCB4`.
- **Latón:** `--brass #C9A15A`; highlight `--brassHi #E3C68A`.
- **Luz:** lámpara `--lamp #FFB46B`; luna `--moon #A9C4FF`.
- **Tipo:** títulos `Iowan Old Style / Palatino / Georgia` (serif, sin versalitas
  forzadas); UI `Avenir Next / Helvetica / sistema`. Sin fuentes externas.
- **Textura:** tile PNG 32×32 de grano (3.6 KB; 4.8 KB como data URI) + vetas verticales
  tenues en las placas. No hay imágenes de UI que cargar.

## 2. Compuertas medidas

| Gate | Resultado |
|---|---|
| v1 congelada | `src` `8070bea4…` · `dist` `0f6a5e69…` intactos |
| 0 solapes 1280×720 y 700×360 | **0** en 14 chequeos (7 pantallas × 2 tamaños); `fits-window` 0 fallas |
| Texto ≥ 4.5:1 | **120** textos medidos sobre píxeles; **mínimo 5.86:1** (`RESCUES`, 700×360); 0 fallas |
| Navegación sin callejones | INTRO→TITLE→HOWTO→SETTINGS→SELECT→PLAY→RESULTS→SELECT: **9/9 transiciones** en ambos tamaños; 0 pantallas sin salida |
| Una card real | `1` card · `0` chips · thumb `800×450` WebP 29 646 B, `naturalWidth 800`, cargada |
| Logo rescue, cero militar | `RESCUE EXPRESS`; motivos tren/vía/resorte/luna; **0** palabras prohibidas (arte y UI) |
| Inglés | **0** strings fuera de inglés en 14 pantallas/tamaños |
| 60 fps | render **p95 3.9 ms** (p50 3.5, p99 4.1), rAF p95 5.8 ms |
| Paridad 9/9 | 9/9 eventos, Δclear 0 s, Δtrain 0 u, Δpath 0 u, hull mín 3.937, score 4620, silver, 0 NaN |
| Errores | **0** consola / pageerror / WebGL en todo el recorrido |

## 3. Capturas

`shots/look-v2/LV-06/` — 1280×720 y 700×360 de INTRO, MAIN_MENU (TITLE),
HOW_TO_PLAY, SETTINGS, LEVEL_SELECT, PLAYING (HUD) y RESULTS; más PAUSED.
`BOARD-lv06.png` junta target + título + HUD + select + results + how-to.
El thumbnail fuente queda en `LV-06/stage-thumb-source.png`.

## 4. Lo que el owner debe mirar (firma de look)

1. **Noche de página:** ¿el papel azul-noche con halo de lámpara se lee como
   “cuento antes de dormir” o pedimos más textura/madera?
2. **Logo:** ¿`RESCUE EXPRESS` + tren + resorte + luna alcanza como marca, o
   querés el motivo más grande? (Hoy: 530 px de ancho, 32 px hasta el primer
   botón.)
3. **HUD:** ¿la densidad a 700×360 es la correcta? Las placas son más oscuras
   que la escena para garantizar 4.5:1; ¿pedimos menos opacidad?
4. **Card:** el thumbnail es el cuarto v2 real desde `[0,34,-17]` mirando
   `[0,2,14]`, FOV 46. ¿Es el ángulo que querés para la card?

## 5. Decisiones y límites

- **RESULTS** no es una página centrada: usa la **misma placa nocturna** sobre
  el cuarto destruido (diseño RE-07) para no tapar el diorama. Comparte papel,
  filete, serif y botones con las páginas; es la excepción de layout, no de
  identidad.
- El stage select muestra **una** sala construida. Las otras cinco se nombran
  en una frase; no hay arte de relleno.
- El logo es **canvas 2D en código**, no un asset: se re-encoda a cualquier
  tamaño sin pérdida y no suma payload.
- Se mantiene el comportamiento de teclado/ratón y las clases que el JS lee
  (`toyPlate`, `segBar`, `plate`, `storyPage`, `medal`, `met`, `fail`).
- El gate vive en `tools-v2/lv06-gate.cjs`; las capturas se rehacen con
  `node tools-v2/lv06-gate.cjs`.
