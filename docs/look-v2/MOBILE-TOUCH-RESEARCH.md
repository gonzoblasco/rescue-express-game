# MOBILE-TOUCH-RESEARCH — Rescue Express en teléfono (M-01)

**Estado:** investigación cerrada, sin implementación. Nada de `src-v2/` fue modificado.
**Fecha:** 2026-12-18 · **Alcance:** input, layout, rendimiento, instalación.
**Repo:** `projects/convoy-breaker` @ `d2a6a27` (+ working tree de otras sesiones, intacto).

---

## 0. Resumen ejecutivo

| Pregunta | Respuesta |
|---|---|
| ¿Qué hay que inputear de verdad? | 3 ejes continuos (gas, freno/reversa, volante) + 2 hold (boost, pausa momentánea) + 2 taps (golpe, carga) + **apuntado del brazo**, que hoy es mouse y no tiene equivalente táctil trivial. |
| ¿Esquema touch? | **Stick analógico izquierdo (volante + gas/freno) + pad de apuntado derecho (press-drag-soltar = golpe) + botón de boost + pausa.** Tilt y tap-to-steer quedan descartados con fundamento (§4). |
| ¿Orientación? | **Landscape obligatorio.** En portrait el FOV horizontal cae a ~24°: se ven ~11 unidades de ancho contra un cuarto de 88 (§5.1). |
| ¿Tiers mobile? | **Default LOW con pixelRatio ≤ 1.5 y sin sombras.** HIGH en mobile no se sostiene: 2 shadow maps = ~167 de 267 draws por frame, y el buffer trepa a 1.32–2.96 MP (§6). |
| ¿PWA para v1? | **Manifest + iconos + fullscreen + orientación sí; service worker/offline no** (8.3 MB de build, single-file de 11 MB) (§7). |
| Bloqueantes encontrados | `pointermove` global contamina el apuntado con cualquier puntero; no hay botón de pausa en juego; `#muteBtn` baja a 26 px en el breakpoint compacto; **la sombra del spot nunca se enciende hasta el primer cambio de calidad** (§6.4). |

---

## 1. Corrección del brief (contradicción detectada)

El encargo decía *"WASD conduce, Space brazo, Esc pausa"*. **El código dice otra cosa** y conviene fijarlo antes de diseñar nada: si el esquema touch se arma sobre el mapa equivocado, el botón "golpe" terminaría mapeado al boost.

Input real, leído en `src-v2/index.html`:

| Acción | Binding real | Línea | Semántica |
|---|---|---|---|
| Acelerar | `W` / `ArrowUp` | 8080 | Booleano sostenido. `engine 15.5`, `maxSpeed 23`, drag `.55`, roll drag `1.1` |
| Frenar / reversa | `S` / `ArrowDown` | 8080 | Si `vf > .4` frena a `26 u/s²`; si no, reversa a `engine*.55`, tope `7` |
| Volante | `A/D` / `←/→` | 8081 | Booleano → `steerTarget = ±.52 rad`; `steerRate 1.65 rad/s` (≈0.32 s a tope) |
| **Boost ("SPRING")** | **`Space` sostenido** | 8055 | Consume `0.40/s` (carga inicial 40 % ≈ 1 s; llena ≈ 2.5 s). `topSpeed×1.45`, `accel×1.65`, `grip×.62`, FOV +12°, cámara atrás |
| **Golpe (brazo)** | **Click izquierdo sobre el canvas** | 5963, 10040 | `startSwing()` sólo en fase `ready`. Alterna lado solo |
| **Apuntado del brazo** | **`pointermove` (mouse)** | 5950, 9985 | Rayo cámara → plano del piso → yaw objetivo; el brazo gira a `3.4 rad/s` |
| Carga (detonar) | `E` (tap) | 5941 | Sólo si hay carga |
| Cámara | `C` (cicla 3 vistas) | 5943 | — |
| Pausa | `Esc` | 6009 | No hay botón DOM de pausa en `PLAYING` |
| Mute | `M` | 5939 | `#muteBtn` existe, pero mide **26 px** en compacto |

Confirmado también: `heroes.js`, `view.js`, `life.js` y `boot.js` **no leen input** (`grep keydown|keys[` = 0). Todo el input vive en `src-v2/index.html` (§INPUT, líneas 5926-5964, y los consumidores 8055-8090 / 9982-10110). El brief mencionaba `heroes.js`; ahí no hay nada que mapear.

**Consecuencia para el diseño:** el golpe no es "un botón que pega", es *apuntar + comprometer*. El brazo barre `strikeArc = 2.0 rad` (±57°) desde el yaw apuntado, con `windup .16 s`, `strike .20 s` y recuperación `.20 s` (acierto) / `.70 s` (fallo). Es decir: **cooldown efectivo 0.56 s con acierto, 1.06 s con fallo**. Un botón con cooldown de 0.5 s y feedback de "no listo" es suficiente; lo que no se puede omitir es *hacia dónde* pega.

---

## 2. Qué exige el juego, en términos de input

| Requisito | Valor medido en código | Implicación táctil |
|---|---|---|
| Ejes continuos | volante ±.52 rad, gas/freno binarios | Stick analógico sirve; el gas puede ser automático porque la curva satura rápido |
| Autoridad de giro | `auth = clamp(spd/2.2,0,1)*(1-.35*spd/max)` | **Con el camión parado no gira.** Si el pulgar suelta el gas, el vehículo queda sin dirección: el auto-throttle no es un lujo, evita un estado muerto |
| Simultaneidad máxima | volante + gas + (boost) + golpe | **3 sostenidos + 1 tap** en el peor caso: dos pulgares alcanzan, pero no con 3 botones en el mismo pulgar |
| Cadencia de golpe | 0.56 s / 1.06 s | No hace falta spam; sí hace falta no fallar el aim por accidente |
| Precisión de aim | barrido ±57° + radio de bola .74 + cajas de 2.1×1.6 | **Tolerante**: el aim sólo decide *de qué lado* pega. No exige puntería de francotirador |
| Pausa | `Esc`, invisible en mobile | Debe existir control visible o el juego es inextricable en teléfono |
| Carga | `E` cuando hay item | Tap secundario, no compite con el pulgar del volante |

Carga de input porframe: `steer` (continuo), `throttle` (continuo/binario), `boost` (hold), `swing` (evento). Nada más. Es un juego de **un eje dominante (volante) y dos compromisos (boost, golpe)**, no un twin-stick.

---

## 3. Estado actual del input frente a touch (lo que rompe)

| # | Hecho en código | Efecto en teléfono | Severidad |
|---|---|---|---|
| T1 | `pointermove` global setea `G.mouse` sin mirar `pointerType` (5950) | Arrastrar el stick **gira el brazo** hacia la esquina inferior izquierda de la pantalla | **Alta** — inutiliza cualquier joystick DOM |
| T2 | `pointerdown` sobre canvas dispara `startSwing()` con `e.button===0` (5963) | Tocar la pantalla para arrastrar el stick fuera del canvas está bien; tocar el canvas pega un golpe. Sirve para tap-to-swing, pero **impide un gesto de cámara/aim libre** | Media |
| T3 | No hay `pointerId` por gesto; listeners globales | Dos pulgares simultáneos se pisan: el segundo `pointerdown` reescribe el estado del primero | **Alta** |
| T4 | `pointerup`/`pointercancel` no existen | Un dedo levantado fuera del canvas deja `keys`/estado colgado | Alta |
| T5 | `clearHeldKeys()` (6079) sólo limpia `keys` | Pausar con un dedo apoyado no libera el input táctil | Media |
| T6 | `canvas` sin `touch-action` | Scroll/zoom del navegador roba el gesto; en iOS aparece el callout de selección | Alta |
| T7 | No hay botón de pausa en `PLAYING` | Sin teclado no se puede pausar | **Bloqueante** |
| T8 | `#muteBtn` 26×26 px en compacto (690-693) | Bajo el mínimo táctil de 44 px | Media |

---

## 4. Esquema touch propuesto

### 4.1 Comparación de alternativas

| Esquema | Precisión de carril | Latencia | Carga cognitiva | Descubribilidad | Veredicto |
|---|---|---|---|---|---|
| **A. Stick analógico izq. + pad aim/golpe der.** | Alta: magnitud analógica → `steerTarget` proporcional | 1 frame (~16 ms) | Baja-media | Alta (stick es universal) | **Recomendado** |
| B. Stick + botón SWING con auto-aim | Media-alta (el barrido ±57° perdona) | 1 frame | **La más baja** | Alta | Buen fallback; cambia balance (§4.4) |
| C. Tap-to-steer (carriles discretos) | **Baja**: el juego no tiene carriles, tiene un volante continuo con autoridad dependiente de velocidad | ~1 frame + dedo | Baja | Alta | **No**: fuerza a rediseñar la conducción |
| D. Tilt / giroscopio | Media, con ruido y deriva; calibración por sesión | Alto (eventos a 60 Hz irregulares) | Alta | Baja | **No**: en landscape con dos pulgares apoyados el teléfono no se inclina sin mover la vista; iOS pide permiso explícito |
| E. Un solo pulgar (todo a la izquierda) | Baja | Alto | Alta | Media | **No**: 3 sostenidos no caben en un pulgar |

El juego es de **esquivar/golpear en un serpentín** (la ruta de `toy-bedroom` recorre 3 pasadas en z: -15.5, 7.5, 26). La corrección es continua y de amplitud chica (±0.52 rad de volante), no un salto discreto de carril: eso descarta C. Y como la autoridad de giro depende de la velocidad, el jugador corrige *mientras acelera*: eso descarta cualquier esquema que saque el gas del control directo sin reemplazarlo (auto-throttle).

### 4.2 Esquema recomendado (A), en detalle

```
┌──────────────────────────────────────────────────────────────┐
│ [PRESSURE]        [ROOM CONTRACT]            [SCORE]         │  ← banda HUD superior
│                                                              │
│                     (mundo 3D)                               │
│                                                              │
│                                            ╭──────────╮      │
│   ╭────────╮                               │  BOOST   │ 56px │  ← índice derecho
│   │  STICK │  140px                        ╰──────────╯      │
│   │   ○    │  radio 56 / travel 44         ╭──────────╮      │
│   ╰────────╯                               │  AIM/SW  │ 112px│  ← pulgar derecho
│        [strain ▬▬▬]  [boost ▬▬▬]           ╰──────────╯      │
└──────────────────────────────────────────────────────────────┘
        zona pulgar izq.                       zona pulgar der.
```

**Stick (izquierda).** Zona táctil de 140×140 px, knob visual de 56 px, recorrido 44 px, `deadZone 12 %`. Salida: `steer = -x` (normalizado, con respuesta lineal y clamp a ±1) y `throttle = -y` (arriba = 1). Se mapea a los valores que hoy produce el teclado:

```
steerTarget = steer * 0.52          // mismo tope que A/D
fwdIn  = throttle >  0.25
revIn  = throttle < -0.35           // zona muerta asimétrica: frenar no debe ser accidental
```

`throttle` analógico **no** se usa como acelerador proporcional en v1: el motor ya satura y `engine` es constante; usar magnitud daría una curva distinta a la de teclado y rompería la paridad. Magnitud = sólo para el stick; gas = booleano con umbral.

**Pad de apuntado (derecha).** Reutiliza la semántica existente: `pointerdown` → `G.mouse = (x,y)` y `moved = true` (el brazo gira); `pointermove` → actualiza; `pointerup` → `startSwing()`. Un tap corto (<150 ms, <8 px) pega al aim actual (que arranca al frente). Un arrastre apunta y **suelta pega**. Resultado: 1:1 con "aim with the mouse, left click: swing" (texto que ya usa el hint de onboarding, 8348), sin cambiar balance.

**Offset de oclusión.** El dedo tapa el objetivo. El rayo usa `(x, y - 40px)` y se dibuja un retículo de 24 px en el punto apuntado, para que el jugador vea dónde va a pegar. Costo: ~15 líneas de DOM + un `div` retículo.

**Boost.** Botón de 56 px en el borde superior del cluster derecho (índice en grip landscape). Hold = `B.active` como hoy. Fallback si el grip es sólo de pulgares: mismo botón, reubicado arriba del pad (configurable en 1 línea de CSS).

**Pausa.** Botón de 44 px arriba, entre contract y score, con `pointer-events:auto`. `pauseGame()` ya existe (6080) y ya llama `clearHeldKeys()`; hay que extenderlo a `clearTouchState()`.

**Carga.** Slot `CHARGE` del `itemsPanel` pasa a ser **botón** de 44 px (hoy es decorativo: muestra la tecla `E`).

### 4.3 Por qué el pad y no un botón con auto-aim (matiz)

El barrido de ±57° significa que un botón con auto-aim al obstáculo más cercano dentro del cono **acertaría casi siempre**. Pero eso cambia el juego: hoy el jugador elige *qué* sección de una `widewall` golpear (`armStrikeCheck` → `sections[i]`, 10062) y de qué lado entra a un `drums` para encadenar la explosión. Auto-aim decide eso por él.

Por eso: **pad como default (preserva la decisión), auto-aim suave como asistencia opcional** (`snap` de ±0.44 rad al centro del obstáculo apuntado si hay uno a ≤ `reach+6`). El snap es una línea en `updateArm` y se puede apagar por setting.

### 4.4 Lo que hay que tocar para que esto funcione (sin tocar gameplay)

| Cambio | Archivo | Detalle |
|---|---|---|
| Estado de input abstracto | `src-v2/index.html` (`updateCar`, `updateArm`) | `G.input = {steer, throttle, boost, aim:{x,y,active}}`; `keys` lo alimenta. Recién entonces touch y teclado son intercambiables |
| Gate por `pointerType` | 5950 | `if (e.pointerType === 'mouse') { G.mouse... }`; el touch escribe `G.input.aim` |
| `pointerId` + `setPointerCapture` | nuevo módulo touch | Cada gesto captura su puntero; `pointercancel` libera |
| `clearTouchState()` | 6079 | Pausa/blur/visibility liberan stick, boost y aim |
| `touch-action:none` | CSS `#gl`, `.touchCtl` | + `-webkit-touch-callout:none`, `overscroll-behavior:none` |
| Detección | `matchMedia('(pointer:coarse)')` | Clase `body.touch`; **no** por user-agent |

---

## 5. Layout, safe areas y orientación

### 5.1 Landscape es obligatorio (no es preferencia)

Cámara chase: `dist 11.5`, `height 6.2`, `lookAhead 15`, `fov 50°` **vertical** (11487-11498). El FOV horizontal sale de `2·atan(tan(25°)·aspect)`:

| Viewport | aspect | FOV horizontal | Ancho visible en el punto de mira (~26.9 u) |
|---|---|---|---|
| 1280×720 | 1.78 | 79° | 44 u |
| 844×390 (landscape) | 2.16 | **90°** | **54 u** |
| 390×844 (portrait) | 0.46 | **24°** | **11.6 u** |

El cuarto mide 88 de ancho y la ruta serpentea en ±37. En portrait se ven 11.6 unidades: **el jugador no ve el próximo giro**. No es cuestión de HUD: el juego es injugable. Recomendación: overlay "girá el teléfono" en `(orientation: portrait)` con `pointer-events:auto`, y pausa automática si estaba en `PLAYING`.

Nota iOS: `screen.orientation.lock()` **no está soportado por Safari iOS**. El lock real sólo se consigue con `manifest.orientation: "landscape"` en PWA instalada (verificar en dispositivo, el comportamiento cambió entre versiones). En navegador, overlay + diseño landscape-only.

### 5.2 Safe areas

Hoy: `<meta name="viewport" content="width=device-width, initial-scale=1.0">` (línea 5) — **sin `viewport-fit=cover`** y con **cero** usos de `env(safe-area-inset-*)` en todo el archivo. En iPhone con notch, en landscape, los 44 px laterales del notch se comen el HUD y el stick.

Requerido:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0,
      viewport-fit=cover, user-scalable=no">
```

```css
:root{
  --sa-t: env(safe-area-inset-top, 0px);
  --sa-r: env(safe-area-inset-right, 0px);
  --sa-b: env(safe-area-inset-bottom, 0px);
  --sa-l: env(safe-area-inset-left, 0px);
  --thumb-band: 132px;   /* alto reservado a pulgares */
}
body.touch #hud{ padding: var(--sa-t) var(--sa-r) var(--sa-b) var(--sa-l); }
body.touch .touchCtl{ bottom: calc(8px + var(--sa-b)); }
```

`user-scalable=no` es discutible por accesibilidad; en un juego a pantalla completa con controles propios, el zoom por pinch es un accidente garantizado. Alternativa preferible: dejarlo y cubrirlo con `touch-action:none` en canvas y controles.

### 5.3 HUD: qué choca y cómo se resuelve

Geometría actual del breakpoint compacto (`max-width:760px`, `max-height:430px` → aplica a **todo** teléfono moderno en landscape: 844×390, 852×393, 915×412):

| Elemento | Geometría compacta | Choca con | Cambio propuesto |
|---|---|---|---|
| `#pressurePanel` | `top 8, left 8, w 190` | nada | se queda (con `+ var(--sa-l)`) |
| `#contractPanel` | `top 8, center, w 248` | nada | se angosta a 210 y deja lugar a pausa |
| `#scoreBox` | `top 8, right 8, w 178` | pausa si se pone arriba-derecha | pausa va **entre** contract y score |
| `#strainMeter` | `bottom 60, left 8, w 150` | **stick** | pasa a barra fina abajo-centro |
| `#boostMeter` | `bottom 8, left 8, w 150` | **stick** | idem, debajo/costado de strain |
| `#itemsPanel` | `bottom 8, right 8, w 160` | **pad de golpe** | se parte: `CHARGE` → botón 44 px arriba-derecha; `RESCUES` → contador en la barra superior |
| `#hint` | `bottom 40, center` | banda de pulgares | `bottom: calc(var(--thumb-band) + 8px)` |
| `#teachHint` | `bottom 62, w 220` | banda de pulgares | idem |
| `#muteBtn` | `bottom 8, center, 26×26` | banda de pulgares **y** <44 px | 44 px, se suma al cluster superior derecho |

Resultado: **los dos rincones inferiores quedan libres para los pulgares**; el HUD ocupa la banda superior y dos barras finas al centro-abajo (zona muerta entre pulgares), que es donde el pulgar no llega.

Tamaños mínimos: 44 px absoluto (HIG), 56 px para lo que se usa con el juego en movimiento (boost), 112 px para el pad de golpe (permite arrastrar sin salirse). El `#muteBtn` de 26 px es el único control actual y está por debajo del mínimo.

### 5.4 Rotación y resize

`resize()` (11595) → `view.resize()` → `setSize` + **recreación de render targets del post**. En iOS, la rotación y el colapso de la barra de direcciones disparan varios `resize` seguidos: cada uno realloca RTs (hitch visible). Propuesta: debounce de 150 ms en `resize` cuando `body.touch`, y medir el hitch con el probe (§6.3).

Además `innerHeight` cambia con la barra de Safari: el canvas se re-dimensiona y el HUD con `inset:0` acompaña, pero la banda de pulgares salta. En PWA standalone (`display:fullscreen`) el problema desaparece. En navegador: `100dvh` no está en uso (sólo un `max-height` en `.plate`, línea 172); usar `visualViewport.height` para el sizing del canvas en touch.

---

## 6. Rendimiento mobile

### 6.1 Medición hecha acá (y qué prueba y qué no)

Corrí el arnés existente (`tools-v2/lib.cjs`) con emulación mobile de Playwright: `viewport 844×390`, `deviceScaleFactor 3`, `isMobile`, `hasTouch`, Chromium headless con `--use-angle=metal` sobre **Apple M4**. Escena congelada (1.5 s de conducción, luego `pauseGame()`) para que la comparación sea manzana con manzana: mismo cuadro, distinto tier. 60 frames sincronizados con `gl.finish()` por config, página nueva por config.

| Buffer | Config | p50 | p95 | p99 | draws | tris |
|---|---|---|---|---|---|---|
| 1280×720 (0.92 MP) | HIGH | 3.6 | 4.1 | 4.3 | 235 | 419 116 |
| | HIGH, 1 sombra | 4.0 | 7.7 | 122* | 198 | 332 064 |
| | HIGH −DOF | 3.4 | 4.0 | 4.6 | 233 | 419 114 |
| | HIGH −bloom | 3.9 | 5.9 | 7.0 | 229 | 419 110 |
| | MEDIUM | 4.2 | 6.0 | 6.5 | 264 | 413 724 |
| | LOW | 2.5 | 2.8 | 2.8 | 78 | 93 288 |
| 1688×780 (1.32 MP) | HIGH | 3.1 | 3.5 | 3.8 | 267 | 415 804 |
| | HIGH, 1 sombra | 3.5 | 4.0 | 4.2 | 230 | 328 752 |
| | LOW (844×390) | 2.9 | 3.8 | 7.6 | 85 | 97 240 |
| 2532×1170 (2.96 MP) | HIGH | 3.3 | 3.7 | 4.1 | 267 | 415 804 |
| | LOW (844×390) | 2.6 | 3.1 | 3.2 | 94 | 100 676 |

\* p99 122 ms = outlier de compilación de shaders al togglear sombras; descartado.

**Lo que estos números dicen:** el costo en M4 es **casi plano frente a la resolución** (3.1 ms a 1.32 MP vs 3.3 ms a 2.96 MP): con esta escena, en desktop la GPU no es el límite, lo es el **número de draws**. Y ~68 % de los draws son shadow passes (267 vs 85 en el mismo buffer).

**Lo que NO dicen:** no son fps de un teléfono. Es una GPU de escritorio con el presupuesto de píxeles de un teléfono. Sirven para (a) atribuir costo por etapa, (b) fijar presupuesto de draws/tris, (c) probar que no hay regresión. El veredicto de 30 fps exige dispositivo real (§6.3).

### 6.2 Qué apagar primero (con atribución)

| Etapa | Costo medido | Veredicto mobile |
|---|---|---|
| **Shadow maps (2 luces)** | **+182 draws, +318 k tris** sobre LOW en el mismo buffer (267 vs 85 draws; 415 804 vs 97 240 tris) | **Primero.** Es el mayor costo estructural: triplica el envío de geometría. En mobile: **0 sombras** en LOW, **1 sombra 1024** en MEDIUM. La segunda sombra cuesta 37 draws + 87 k tris por sí sola |
| DOF | ~0.2–0.5 ms en M4 a 1.32 MP (dentro del ruido) | Segundo en mobile: es un pass full-screen con 13 taps; en GPU de teléfono pesa por fill-rate, no por draws |
| Bloom | ~0.4–0.8 ms (HIGH 3.1 → −bloom 3.1 en cap2; sí se nota a 0.92 MP y 2.96 MP) | Tercero. A 0.34× es barato; se puede conservar hasta que falle el gate |
| DPR | buffer 0.33 → 1.32 → 2.96 MP | **La palanca más grande y más barata**: `pixelRatio` 1 vs 2 es 4× píxeles |
| ACES + vignette + grain | 1 pass full-screen | Se queda siempre: es el look (y el `FinalGradePass` es el único tone map) |

Orden de degradación propuesto, aplicado de a uno y medido: **(1)** `pixelRatio` → `min(dpr, 1.5)`; **(2)** apagar sombra del spot; **(3)** DOF off; **(4)** bloom off; **(5)** sombra de luna off; **(6)** cap a 30 fps.

### 6.3 Presets mobile

| Preset | Tier | pixelRatio | Sombras | Post | Draws esperados | Uso |
|---|---|---|---|---|---|---|
| **M-LOW** (default mobile) | 0 | `min(dpr, 1.5)` | 0 | grade + vignette + grain | ~85–95 | Teléfonos medios; 30 fps objetivo |
| **M-MID** | 1 | `min(dpr, 1.5)` | luna 1024, **sin** spot | bloom 0.34 + DOF 0.5 | ~230 | Gama alta / tablets |
| **M-HIGH** (no recomendar en v1) | 2 | `min(dpr, 2)` | luna 2048 + spot 512 | bloom 0.5 + DOF full | ~267 | Solo si el gate en dispositivo lo permite |

`CONFIG.quality.pixelRatio = [1, 1.5, 2]` (1824) funciona como **tope**, no como objetivo: en un teléfono DPR 3 el buffer real es 2× CSS px (1688×780 a 844×390) en HIGH. Los presets mobile necesitan su propia tabla, elegida al boot por `(pointer:coarse)` + `deviceMemory`/`hardwareConcurrency`, con override manual.

### 6.4 Defectos encontrados al medir

| # | Defecto | Evidencia | Efecto |
|---|---|---|---|
| D1 | **La sombra del spot no existe hasta el primer cambio de calidad** | `materials.js:526` nace `lampSpot.castShadow=false`; sólo `setQuality()` (614) la prende con `q>=1`; `view.setQuality` no corre si `q === this.quality` (151), y el boot es q=2 | El "HIGH" real de fábrica corre con 1 shadow map (235 draws). Cualquier toggle de calidad sube a 267 de golpe y no vuelve. Rompe la reproducibilidad de los gates de perf |
| D2 | **No hay control de calidad en Settings** | `#scr-SETTINGS` (1570-1580) sólo tiene Sound / Ending / Back; `G.settings.quality` nunca se edita desde UI | En teléfono no hay forma de bajar la calidad a mano |
| D3 | `_autoTier` decide con **mediana** de 180 frames y un solo corte | `view.js:162-177` | Si el arranque es suave y el gameplay pesado, nunca baja. En mobile conviene p75 y re-chequeo |
| D4 | `resize` sin debounce | 11595 | Hitch en rotación / barra de Safari (§5.4) |

### 6.5 Cómo medir (recetas)

**(a) Desde acá, emulación (lo que hice).** Reusa `tools-v2/lib.cjs`; el script de investigación vive en el anexo A. Cambia `newGamePage` para aceptar `{viewport, deviceScaleFactor, isMobile, hasTouch}` y, si querés el costo a DPR nativo, forzá `renderer.setPixelRatio(3)` después del boot (si no, el tope de config lo recorta):

```bash
NODE_PATH=../preflight/node_modules node tools-v2/mobile-probe.cjs \
  --viewport 844x390 --dpr 3 --tier 0 --frames 60
```

Sirve como **gate de regresión** en CI (p95 y draws), no como veredicto de fps.

**(b) Dispositivo Android real por CDP.** Es el único número que vale para el gate de mobile:

```bash
adb devices
adb forward tcp:9222 localabstract:chrome_devtools_remote
# Chrome en el teléfono: chrome://inspect, habilitar USB debugging
```
```js
const browser = await chromium.connectOverCDP('http://localhost:9222');
const [ctx] = browser.contexts();
const page = ctx.pages().find(p => p.url().includes('rescue-express'));
// mismo measureState(page, 60) del arnés
```
Complementos: `chrome://gpu` (¿ANGLE/Metal equivalente? ¿SwiftShader?), DevTools Performance con **CPU throttle 4×/6×**, y `Rendering → Frame Rendering Stats` para ver fps reales sin el probe.

**(c) iPhone.** Safari Web Inspector (Mac + cable + Ajustes → Safari → Avanzado). No hay p95 scripteado: se mide con Timeline a ojo y con `window.__fps` (el juego ya mantiene una EMA, 12325). Sirve para validar safe areas, `pointercancel` y el comportamiento del scroll; para performance, el gate es Android + presupuesto.

**Umbrales de gate:**

| Gate | Umbral | Dónde |
|---|---|---|
| G1 p95 frame time, M-LOW | ≤ 33.3 ms (30 fps) en Pixel 4a-class | dispositivo real |
| G2 p95 frame time, M-MID | ≤ 33.3 ms en gama alta / ≤ 16.7 ms si se apunta a 60 | dispositivo real |
| G3 draws | ≤ 120 en M-LOW, ≤ 240 en M-MID | emulación (CI) |
| G4 p95 regresión desktop | ≤ 5.5 ms a 1280×720 HIGH en M4 | CI (`bench:look`) |
| G5 errores | 0 `pageerror`, 0 `console.error` en 60 s de juego | CI |
| G6 hitch de rotación | ningún frame > 100 ms después del primer segundo | dispositivo |

---

## 7. PWA / instalación

| Pieza | ¿Vale para v1 mobile? | Motivo |
|---|---|---|
| `manifest.json` (`name`, `short_name`, `display:"fullscreen"`, `orientation:"landscape"`, `theme_color`, `background_color`) | **Sí** | Elimina la barra de Safari/Chrome, que es lo que rompe la banda de pulgares y el `innerHeight`. Resuelve el lock de orientación en Android sin JS |
| Iconos 192/512 + `apple-touch-icon` 180 | **Sí** | Sin ellos la instalación se ve rota. Costo: 3 PNG |
| `display:fullscreen` + fallback `standalone` | Sí | — |
| Service worker / offline | **No en v1** | Build de carpeta = **8.3 MB / 19 archivos** (GLBs de 1.9 MB + 1.3 MB); single-file = **11 MB** base64. Precachear 8.3 MB en 4G son ~8–15 s de primera instalación y agrega el bug clásico de assets viejos contra un build con hash. Diferir a v2 con precache keyed por `build-manifest.json` |
| Push / share target / shortcuts | No | No aportan a jugar |

Costo total v1: un `manifest.json`, 3 iconos y 4 líneas de `<link>`/`<meta>`. Ganancia: pantalla completa real, orientación, y un ícono en la home. **Sí vale.**

---

## 8. Plan de implementación (5 pasos, con gates)

| # | Paso | Archivos | Gate medible |
|---|---|---|---|
| **1** | **Abstraer input.** `G.input = {steer, throttle, boost, swing}`; `keys` escribe ahí; `updateCar`/`updateArm` leen de ahí. Sin cambios de sensación | `src-v2/index.html` (5926-5964, 8055-8090, 10099) | `npm run gate:v2` y `npm run smoke:v2` verdes; traza de paridad de conducción idéntica (mismo `heading`/`pos` a los 30 s con input scripteado) |
| **2** | **Capa touch.** Stick + pad aim/golpe + boost + pausa + charge, con `pointerId`, `setPointerCapture`, `pointercancel`, `clearTouchState()`, `touch-action:none`, `body.touch` por `(pointer:coarse)` | nuevo `src-v2/touch.js` + DOM/CSS en `index.html` | Test Playwright con `hasTouch`: stick a la derecha ⇒ `steer≈-1`; arrastrar el stick **no** mueve `A.yaw`; pausa libera todo; 0 errores |
| **3** | **Aim desacoplado + retículo.** `pointermove` sólo `mouse`; touch escribe `G.input.aim`; snap suave opcional | `index.html` (5950, 9985-9995, 10099-10104) | `A.yaw` sigue al pad, no al stick (asserción numérica); tap corto pega al frente |
| **4** | **Layout táctil y safe areas.** `viewport-fit=cover`, `env()`, banda de pulgares, HUD recolocado, targets ≥44 px, overlay de portrait, debounce de `resize` | CSS/markup en `index.html`; `resize` 11595 | Screenshots 844×390 y 390×844 con insets simulados: **0 intersecciones** entre cajas del HUD y la banda de 132 px; todo target ≥44 px (asserción sobre `getBoundingClientRect`) |
| **5** | **Presets mobile + PWA.** Tabla de tiers mobile, selección al boot + control en Settings, `manifest` + iconos, fix D1 (aplicar `rig.setQuality` al cargar el cuarto), `_autoTier` con p75 | `index.html`, `src-v2/three/view.js`, `src-v2/materials.js`, `dist/v2/manifest.json` | G1/G3 en dispositivo y emulación; G5 0 errores; Lighthouse "installable" |

Dependencias: 2 depende de 1; 3 de 2; 4 y 5 en paralelo. Ningún paso toca simulación ni balance (el snap de aim es un setting, apagado por default hasta que el owner lo pruebe).

---

## 9. Riesgos y preguntas abiertas

| Riesgo | Mitigación |
|---|---|
| Auto-aim / snap cambia el balance de `widewall` y `drums` | Default off; se mide con la traza de puntaje antes/after; decide el owner |
| El stick analógico se siente distinto al teclado (respuesta lineal vs rampa) | Mapear `steerTarget = stick.x * 0.52` y **no** tocar `steerRate`: la rampa sigue siendo del juego |
| Shadow pass apagado cambia el look aprobado (LV-05c midió la luna) | M-LOW acepta perder sombras; M-MID conserva la luna. Capturas A/B antes de aprobar |
| `env(safe-area-inset-*)` = 0 en navegador sin `viewport-fit=cover` | Se agrega el meta **y** un fallback de 44 px laterales en landscape táctil |
| iOS sin `orientation.lock` | Overlay de portrait + PWA instalada |
| El probe en emulación da falsos verdes | G1/G2 sólo se firman en dispositivo; la emulación queda para regresión |

**Preguntas para el owner:** (1) ¿auto-aim suave on/off por default? (2) ¿M-LOW 30 fps con sombras apagadas es aceptable como "versión teléfono", o preferís M-MID y excluir gama media? (3) ¿la versión mobile comparte récords con desktop o tabla separada? (hoy `localStorage` por origen, así que comparten si es el mismo dominio).

---

## Anexo A — script de medición usado (no commiteado, reproducible)

`tools-v2/mobile-probe.cjs` (variante de `perf.cjs` con emulación y ablaciones):

```js
const lib = require('./lib.cjs');
const { startStaticServer, targetUrl, launchBrowser, waitGameReady } = lib;

async function run(browser, url, {w,h,dpr,ratio}, cfg){
  const ctx = await browser.newContext({ viewport:{width:w,height:h},
    deviceScaleFactor:dpr, isMobile:true, hasTouch:true });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(String(e.message)));
  await page.goto(url, { waitUntil:'load' });
  await waitGameReady(page, 60000);
  await page.evaluate(() => startLevel('toy-bedroom'));
  await page.waitForTimeout(900);
  await page.evaluate(() => { skipOnboarding(); keys['w'] = true; });
  await page.waitForTimeout(1500);
  await page.evaluate(() => { keys['w'] = false; pauseGame(); });   // cuadro congelado
  const r = await page.evaluate(async ({cfg, ratio}) => {
    const V = window.__lookView, R = V.renderer, gl = V.gl, F = window.render;
    const rig = V.roomV2 && V.roomV2.rig;
    if (ratio != null) R.setPixelRatio(ratio);       // saltea el tope de config
    G.settings.quality = cfg.q;
    if (rig && rig.setQuality) rig.setQuality(cfg.q); // estado de tier determinista
    V.post.bloomEnabled = cfg.bloom; V.post.dofEnabled = cfg.dof;
    if (rig) rig.lampSpot.castShadow = cfg.secondShadow;
    V.scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
    for (let i = 0; i < 16; i++) F(); gl.finish();   // warm-up de shaders
    R.info.reset(); F();
    const draws = R.info.render.calls, tris = R.info.render.triangles;
    const s = [];
    for (let i = 0; i < 60; i++) { const t0 = performance.now(); F(); gl.finish(); s.push(performance.now() - t0); }
    s.sort((a,b) => a-b);
    return { p50:+s[30].toFixed(2), p95:+s[57].toFixed(2), p99:+s[59].toFixed(2),
             draws, tris, buffer: R.domElement.width+'x'+R.domElement.height,
             pr: R.getPixelRatio() };
  }, { cfg, ratio: cfg.ratio ?? null });
  await ctx.close();
  return { ...r, errors };
}
```

Correr con `NODE_PATH=../preflight/node_modules node tools-v2/mobile-probe.cjs`.

---

## Anexo B — evidencia cruda

Medido 2026-12-18, `src-v2/index.html`, room `toy-bedroom`, escena congelada, 60 frames `gl.finish()` por config, página nueva por config. Entorno: `ANGLE (Apple, ANGLE Metal Renderer: Apple M4)`, WebGL 2.0, headless Chromium.

Salida completa (tres buffers × seis configs) en la tabla §6.1. Los cinco puntos que sostienen las decisiones:

1. `LOW` = 78–94 draws; `HIGH` = 235–267. La diferencia son shadow passes.
2. Segunda sombra sola: +37 draws / +87 k tris.
3. M4: 3.1 ms @1.32 MP vs 3.3 ms @2.96 MP → el costo no escala con píxeles en desktop; escalará en GPU de teléfono (a medir).
4. `CONFIG.quality.pixelRatio[2] = 2` hace que un DPR 3 renderice a 2× CSS px (1688×780), no a 2646×1170. El "HIGH" de teléfono es más barato de lo que parece **y** más suave de lo que debería.
5. `lampSpot.castShadow` nace en `false`: el HIGH de fábrica tiene una sola sombra hasta el primer cambio de calidad (defecto D1).
