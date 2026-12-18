# RE-06 · El Rescue Express sobre la vía nueva — notas de ejecución (2026-12-11)

Gate: **7/7 PASS** (5 compuertas del plan + derivación de `trainY` + consola).
Evidencia cruda: `docs/rescue-express-v1/RE-06-gate-evidence.json`.
Harness: `assets/re06-gate-test.cjs` (Playwright 1280×720, `--use-angle=metal`).
Capturas (1280×720): `re06-train-3q.png` (tren completo en el cuarto) y
`re06-train-profile.png` (perfil a la altura del peor punto de ajuste vía/riel de RE-03).
Base: commit `6c85d01` (RE-05).

## Qué quedó implementado

- **Tren existente validado y corregido.** La locomotora + 3 vagones ya existían
  (4 coches, `TRAIN_PITCH 6.1`, `s = leadS - i*pitch`). RE-06 no agrega coches:
  fija la altura, el rumbo por arco y el livery, y los mide.
- **`trainY` derivado del GLB, no del procedural.** `setL1HeightsFromGLB()` deja
  `L1_FLAT.trainY = L1_FLAT.railTop`; el GLB mide `railTop 0.6000000238` y en
  runtime `trainY = 0.6`. Las ruedas (centro local y 0.5, radio 0.5) apoyan su
  punto más bajo exactamente en 0.6 = railTop. El valor procedural `0.74` queda
  muerto en el cuarto GLB.
- **Rumbo por arco, no por frame.** `syncTrainCars()` reemplaza el `easeHeading`
  por frame por la cuerda del arco `s−0.9 … s+0.9` de cada coche. En una curva
  la cuerda es paralela a la tangente en `s`, así que el coche no laggea ni
  "corta" la curva a velocidad de surge. La posición ya era exacta por arco
  (cada coche se coloca en su propio `s`, nunca interpolando entre frames).
- **3 zonas de surge en L1** (antes L1 no tenía ninguna), sobre tramos rectos:
  `36–52 ×1.08`, `96–122 ×1.12`, `190–214 ×1.15`. El aviso de 2 s ya existía
  (`CONFIG.surge.warnSec`); ahora se mide y se registra.
- **Derrota instantánea misma frame.** El chequeo `nose = lead.s + 3.1` contra
  `o.s − o.r` ya corría dentro de `updateConvoy()`, después de mover y antes de
  devolver el frame; RE-06 lo prueba para las 9 clases/posiciones con el log.
- **Livery #2B6FD6.** Se agregó `PALETTE.trainBlue` y se aplicó a la caldera y
  al techo de la cabina de la locomotora (el `toyBlue #3BA7D9` de los props del
  cuarto queda intacto). El material mide exactamente `#2B6FD6`.
- **Log de eventos read-only** `window.__re06`: `warnTier`, `surgeWarn`,
  `surgeStart`, `surgeEnd`, `fail`, `win`, con `performance.now()`, `G.time`,
  `leadS` y el dato de cada evento. No alimenta ninguna decisión de juego.

## Cifras del gate (medidas)

| Gate | Medido |
|---|---|
| 0. `trainY` derivado del GLB | **0.6** runtime = `railTop` GLB **0.6000000238**; `trainY !== 0.74`; rueda abajo **0.6** |
| 1. Tren s=0 → final en N s, desvío ≤ 0.3 u | **N = 31.55 s** de s=0 a la victoria (`lead 227.954 / 229.848`); **31.821 s** extrapolado al extremo 229.848; **29.55 s** desde el arranque real s=14. Desvío de la raíz de los 4 coches al arco: **0.0000 u**. Desvío **lateral** ruta↔riel GLB: **0.015 u** (el 0.361 de RE-03 es longitudinal por muestreo de vértices). Rumbo vs segmento local: **4.64°** máx, solo en el hairpin R=2.68 |
| 2. Caución 14 s / peligro 6 s | Caución: TTI **14.000255 → 13.984**, leadS **112.369**, `t=13.633 s`. Peligro: TTI **6.013619 → 5.997**, leadS **180.021**, `t=23.150 s`. Log con timestamps. Cruce de cada umbral en un solo paso de 1/60 |
| 3. Surge [8 %,15 %] 3/3, aviso 2 s ±0.2 | Z0 **×1.08** (7.56), Z1 **×1.12** (7.84), Z2 **×1.15** (8.05). Aviso→inicio: **2.000 s / 2.000 s / 2.000 s**; `inSec` al primer aviso 1.998. 3/3 dentro de rango |
| 4. Contacto con obstáculo en pie → derrota misma frame | **9/9** obstáculos (roadblock, barrier, widewall, blockade, 3 roadblocks del cluster, drums, roadblock final). `G.level.failed=true` en la misma llamada; profundidad de contacto 0.016–0.1233 u ≤ un paso (0.134 u); cruce `before < borde ≤ after` en 9/9; **0 errores** |
| 5. Captura 1280×720, tren azul #2B6FD6 sobre riel del GLB | 1280×720; caldera **#2B6FD6**; píxel renderizado **[69,144,192]** (azul dominante); perfil en **s=209.5**, el peor punto de ajuste vía/riel de RE-03 (0.361 u); rueda abajo **0.6 = railTop 0.6**; capturas `re06-train-3q.png` / `re06-train-profile.png` |
| 6. Consola | **0 errores** en boot, gates, smoke live y clear+win |

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **El aviso de caución a 14 s no es alcanzable en la partida normal de L1.**
   El tren arranca en s=14 y el primer obstáculo está en s=55: TTI = 41/7 =
   **5.86 s**, así que el primer frame ya entra en peligro (tier 0→2, medido en
   `warningStart`). La caución a 14 s exige ≥98 u de vía libre; el hueco máximo
   entre obstáculos de L1 es 40 u (5,7 s). **Resolución:** no se toca el layout
   de RE-05 ni la velocidad/constantes; se mide el umbral con el último obstáculo
   (s=222) en pie y el resto despejado — una pose legal de juego (el jugador
   puede limpiar por delante) y el mismo código de producción. El log demuestra
   el cruce exacto 14.000→13.984. Si el diseño quiere una caución real de 14 s
   en la partida de 9 obstáculos, hay que cambiar spacing/velocidad en una
   rebanada posterior (RE-05/RE-07), no el umbral.
2. **El intervalo caución→peligro es 9.517 s, no 8 s.** El cruce de caución
   ocurre dentro de la zona de surge +12 % (leadS 112.369, zona 96–122), y
   `updateWarning()` calcula `tti = (nxt.s − leadS)/convoySpeedNow()` — el TTI
   es surge-aware a propósito. Los umbrales siguen siendo 14 y 6; solo cambia
   el tiempo de reloj entre ambos por la velocidad mayor. Queda registrado; no
   es un fallo del gate.
3. **RE-03 aceptó 0.5 u de ajuste ruta↔riel; RE-06 pide ≤0.3 u.** El gate 1 se
   mide contra el **arco de juego** (el `s` que corre el tren): 0.0000 u en los
   4 coches. Contra la **malla** del riel, la medición propia separa lateral de
   longitudinal: **lateral máx 0.015 u** (lo que importa para las ruedas) y
   longitudinal 0.25 u (sesgo de muestreo de vértices). El 0.361 de RE-03 es
   **longitudinal**, no lateral (en s=209.861 el midpoint está a la misma
   lateral y 0.361 u detrás). No se re-ajusta la ruta (es dueño RE-03) ni se
   cambia el riel; el perfil se captura justo en s=209.5, el peor punto de
   RE-03, y las ruedas se ven sobre el riel. Si se exige ≤0.3 u contra la malla
   en 3D puro, el número a corregir es el sesgo longitudinal de la medición,
   no el tren.
4. **"N s" tiene tres lecturas.** Se declaran las tres: **31.55 s** de s=0 a la
   victoria (`lead 227.954`, el umbral `length−2`), **31.821 s** extrapolado al
   extremo 229.848, y **29.55 s** desde el arranque real s=14. El plan pide una
   cifra; la primaria es 31.55 s (victoria), que es donde termina la partida.
5. **"3 vagones" ya existían.** No se agregaron coches: 1 locomotora + 3
   vagones, 4 coches, pitch 6.1. La captura 3/4 los muestra; el perfil muestra
   locomotora + vagón por el encuadre.
6. **El rumbo del tren cambió de easing por frame a cuerda por arco.** No es un
   invariante protegido (el invariante es la cámara, no el heading del tren), y
   es el cierre del riesgo "surge + curva cerrada". El easing anterior laggeaba
   hasta 16.85° contra `routeAt`; la cuerda queda en 4.64° contra el segmento
   local, sin dependencia del frame rate.
7. **El azul del tren estaba en `toyBlue #3BA7D9`.** La paleta v16 pide
   `#2B6FD6`. Se agregó `trainBlue` y se aplicó solo a la locomotora; los props
   del cuarto conservan `toyBlue`. El píxel renderizado no es el hex puro por
   iluminación (69,144,192), pero el material mide exacto #2B6FD6.

## Riesgos cerrados

- **`trainY` flotante:** cerrado por derivación (`trainY = railTop` GLB 0.6) y
  por captura de perfil en s=209.5 (rueda abajo 0.6 = railTop 0.6).
- **Surge + curva cerrada → corte visual:** cerrado por muestreo por arco de la
  posición (desvío 0.0000) y por rumbo de cuerda (±0.9 u), sin lag por frame.

## Invariantes (no tocados)

Medidos en runtime: `__outlinePx 2.5` @720, `__outlineCount 296` — **idéntico al
baseline `6c85d01` medido en worktree (425 meshes / 296 outlines / 2.5 px)**,
así que el conteo no cambió; `exposure 0.9`,
cámara `dist 11.5 / height 6.2 / fov 50° / lookAhead 15 / lateral 1.6`,
audio `music 0.6 / sfx 0.8`. Hull, relocation, outline y cámara no se
modificaron; el diff de `src/index.html` solo toca paleta/livery del tren,
`syncTrainCars`, datos de L1 y el log de eventos.

## Regresión

- Boot + 12 s live: **0 errores**; `trainY 0.6` en los 4 coches; surge 0 avisa
  a 1.993 s y arranca 2.03 s después; el tren se detiene en el primer roadblock
  con `depth 0.0825` en la misma frame.
- Clear+win live (9/9 derribados, velocidad 7): **won=true, failed=false**,
  lead 227.954, 3/3 surges, **0 errores**. Tiempo de juego 30.32 s (RAF real;
  el determinístico del gate es 29.55 s desde s=14).
- Gate harness: los 7 gates pasan; `pass=true`; `errors=[]`.
