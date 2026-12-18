# RE-08 · Audio de juguete (5 estados + respuestas) — notas de ejecución (2026-12-11)

Base: commit `80df32f` (RE-07). Gate medido: **3/4 PASS objetivos; gate 4 (escucha del owner) PENDIENTE**, declarado como la única compuerta subjetiva del plan.
Evidencia cruda: `docs/rescue-express-v1/RE-08-gate-evidence.json`.
Harness: `assets/re08-audio-gate.cjs` (Playwright 1280×720, `--use-angle=metal`, `--autoplay-policy=no-user-gesture-required`).
Capturas de audio: `shots/re08-audio/*.wav` (12 WAV mono 44,1 kHz / 16 bit).

## Qué se cambió

### Caracterización de juguete (G116/G117)

- **Bus maestro:** se insertó un **low-pass de 3200 Hz** entre `master` y el compresor. Es la única perilla de "agudos fuera": aplica a música y SFX por igual, en vez de perseguir cada sonido. Expuesto en `__audioMix.toneLowpassHz` y `__sfxMap.toneLowpassHz`.
- **Silbato de tren juguete:** murió el acorde sostenido 880+1108,7 Hz con vibrato de 5 Hz. Ahora son **dos "peep" cortos** (830 y 880 Hz, triángulo, ataque .03 s, caída .18 s) con un chiff de aire bandpass 1500 Hz a gain .012. Suena a silbato plástico, no a locomotora de vapor.
- **Claxon de juguete:** no existía. Se agregó `AudioSys.toyHorn()`: 392 Hz square + 415,3 Hz triangle + 196 Hz sine, low-pass 1100 Hz, caída de pitch (×1,02 → ×0,96) y envolvente de .23 s. Se dispara al empezar un nivel (`startLevel`) y al reanudar (`countGo`), que antes era un blip de 990 Hz.
- **Alarma de peligro:** murió la sirena de dos tonos 1480/1976 Hz. Ahora `warnBeep()` es una **campanilla de juguete** (880 y 659,3 Hz, triángulo, tremolo de 18 Hz, .12–.14 s); `cautionPulse` sigue en 196 Hz. No hay sirena en ningún estado.
- **Caja de música al ganar:** el estado `win` usa `MusicSys.musicBoxNote()`: seno fundamental + 2.º parcial (.16) + 3.º parcial (.05), ataque de púa de 7 ms y decaimiento de .95 s; sin hats. `victoryFanfare()` (que suena al entrar a RESULTS) también se re-voceó como arpegio de caja de música (senos, low-pass 2400) en vez del arpegio de sierras tipo metal.
- **Agudos suavizados en el resto:** `clang` bajó de [420, 1150, 2380, 170] a [392, 784, 1568, 196] y el ruido pasó de highpass 2400 a bandpass 900; `clack` de 1800/square a 1200/triangle; el clack de rueda del tren bajó de 2200 a 1600 Hz; los acoplamientos de [1750, 2380] a [1568, 2093]; `hat` de highpass 6200 a bandpass 2800; el shimmer del ending de highpass 6000 a bandpass 2600; `sparkleChime` de 3136 a 2637; `newBestChime` de 2093 a 1568; el shim del intro de 5200 a 2600.

### 5 estados de música (G114/G117)

`MusicSys` tenía **cuatro** estados reales: `menu / play / win / ending` (más `off`). El plan y el GDD piden **cinco**: `menu / play / danger / win / ending`.

- Se agregó el estado **`danger`** a `MusicSys`. `syncMusicState()` lo pide cuando `G.screen==="PLAYING"` y `G.warn.tier===2` (tti < 6 s, el umbral de RE-06), y vuelve a `play` cuando el tier baja. El estado tiene su propio loop: bombo grave, ticking de cuerda (wheelTick), stabs cortos y un motivo de 440/392/349,2 Hz; bpm 124, filtro 2600 Hz. No es una sirena.
- `play` conserva el shuffle de ruedas y el ostinato de cautela; `menu`, `win` y `ending` siguen con sus arreglos.
- Cada cambio deja el log existente: `[Convoy Breaker] music started: <state>`.

### 4 respuestas por input (G118)

| Input | Función | Punto de disparo |
|---|---|---|
| Golpe limpio | `demolish()` | `armStrikeCheck()` / `demolishObstacle()` (swing que acierta) |
| Golpe fallado | `whoosh()` | `updateArm()` → fase `recoverMiss` (swing al aire) |
| Rebote | `bump()` | `collidePlayer()` con `vn < -1.6` (choque sotto umbral) |
| Resorte gastado en vacío | `emptySpring()` (alias `dryClick()`) | input de boost con `meter<=0` y carga detonada sin carga |

`whoosh` ahora es un barrido de ruido 300→1400 Hz con low-pass 1600 y gain .45 (antes highpass 500→2200, gain .22); `emptySpring` es un "clunk" seco de 240→140 Hz + un segundo golpe 640→430 Hz + puff bandpass 1100 Hz; `bump` mantiene el boing 260→110 Hz con LFO de 8 Hz.

## Cifras del gate (medidas)

### Gate 1 · 5/5 estados + 0 errores

Logs capturados en la misma página, en orden:

```
state-menu    -> menu
state-play    -> play
state-danger  -> danger
state-win     -> play   (los obstáculos se limpiaron y el tti salió de peligro)
state-win     -> win
state-ending  -> ending
```

- `states.seen`: `["menu","play","danger","win","ending"]`, `fiveOfFive: true`.
- 15,17 s de juego a 1280×720: **0 pageerror / 0 console.error**.
- Medidor post-compresor: **max 0,7249**, 308 muestras, **0 muestras > 1,0**.
- WAVs de los 5 estados: RMS 0,0135 / 0,0145 / 0,0138 / **0,0123** / 0,0293 → todos audibles (>0,005).

### Gate 2 · 4 respuestas distinguibles

| Respuesta | WAV | Duración | Peak | RMS | Centroide | Dominante |
|---|---|---|---|---|---|---|
| Golpe limpio | `re08-demolish.wav` | 0,305 s | 0,188 | 0,0181 | **129 Hz** | 81 Hz |
| Fallado | `re08-whoosh.wav` | 0,254 s | 0,040 | 0,0027 | **1265 Hz** | 619 Hz |
| Rebote | `re08-bump.wav` | 0,205 s | 0,089 | 0,0085 | **157 Hz** | 75 Hz |
| Resorte vacío | `re08-emptySpring.wav` | 0,165 s | 0,036 | 0,0027 | **246 Hz** | 188 Hz |

- Similitud espectral coseno máxima entre pares: **0,6730** (bump vs emptySpring); el resto ≤ 0,46. Umbral de "no suenan igual": < 0,98.
- Delta mínimo de centroide entre pares: **28 Hz** (demolish vs bump), con forma temporal y contenido armónico distintos.
- Las 4 tienen firma espectral propia y archivo WAV propio; no es una afirmación de oído.

### Gate 3 · `wheelTick` re-verificado (gate 8 del RUNBOOK)

- `wheelTick` se contó durante los 15,17 s: **41 llamadas**, **0 valores no finitos**, rango de volumen **0,08–0,14**, todos dentro de [0,1].
- 0 `pageerror` / 0 `console.error` en la ventana: el `AudioParam` finito del turno 119 no volvió.
- No se cambió el timbre de `wheelTick` (bandpass 1800 Hz/Q 1,1); solo se movió el clack de tren de 2200 a 1600 Hz en `setTrainBed`.

### Gate 4 · Win = caja de música, sin sirena — **PENDIENTE DE ESCUCHA**

- Pre-chequeo objetivo: `__audioMix.winVoice === "musicBox"`, `states` incluye `win` y `ending`, `dangerSiren:false`, `warnHz:[880,659.3]`. El WAV `re08-music-win.wav` tiene centroide 913 Hz / dominante 877 Hz y RMS 0,0123 (capturado con el duck .6 que aplica `winLevel`).
- La escucha subjectiva del owner no se puede auto-certificar. **Queda pendiente**: escuchar `shots/re08-audio/re08-music-win.wav` y las 4 respuestas. Es la única compuerta subjetiva del plan, tal como está declarada.

### Agudos y clipping (riesgo del slice)

- Energía > 4 kHz sobre el total, en los 12 WAV: **máximo 0,0022 (0,22 %)**, umbral < 2 %.
- Peak máximo en los 12 WAV: **0,1882**; peak vivo post-compresor: **0,7249**; **0 muestras > 1,0**.
- Todos los WAV son PCM 16 bit; el pico de la señal renderizada nunca llega a 1,0 (sin clipping).

### Invariantes (no tocados)

Medidos al inicio de la partida, 1280×720:
`__outlineCount 296` · `__outlinePx 2,5` · exposure `0,9` · cámara `11,5 / 6,2 / 50° / 15 / 1,6` · audio `music 0,6 / sfx 0,8` · `trainY 0,6 = railTop 0,6`.

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **El plan pide 5 estados, el código tenía 4.** `danger` no era un estado: era una variación de `play` por `tier`. Se agregó un estado real y el mapeo `tier===2 → danger`, con log propio. Sin esto, el gate 1 no podía pasar.
2. **"`wheelTick` re-verificado (gate 8 del RUNBOOK)" no es un test de `wheelTick`.** El gate 8 del RUNBOOK es el barrido de audio de 15 s con 0 pageerror (el bug de `AudioParam` no finito del turno 119). Se midió además el conteo, el rango de volumen y los valores finitos, que es lo que el RUNBOOK puede probar.
3. **"Agudos fuera" no tiene número en el plan.** Se fijó una definición medible: low-pass maestro de 3200 Hz + energía >4 kHz < 2 % del total en cada captura. Es una decisión de implementación, no un dato del GDD.
4. **No existía claxon de juguete.** El GDD lo nombra como carácter, pero no había trigger. Se agregó al inicio de nivel y al reanudar; si el owner prefiere otro momento (surge, rescate), es un cambio de una línea.
5. **La música de `win` no era caja de música.** Era un arpegio de triángulo con hats; el fanfare de RESULTS era un arpegio de sierras. Se re-vocearon ambos. El estado `ending` conserva su fanfarria suave (es el cierre del cuento, no la pantalla de win).
6. **La escucha del owner no se puede sustituir por espectros.** El gate 4 queda `pending-owner` en la evidencia; no se reporta como PASS.
7. **El barrido de 15 s es scripted.** Para que la ventana quede en gameplay y no en FAIL, el harness empuja el convoy hacia atrás cuando el tier llega a 2. No es una partida de supervivencia; es un sweep de audio. El estado final medido es PLAYING, warnTier 2, 0 errores.

## Archivos

- `src/index.html` — bus maestro low-pass; `toyHorn`, `emptySpring`, silbato/peep, campanilla, `musicBoxNote`, estado `danger`, re-voicing de `clang`/`clack`/`hat`/`sparkle`/`victoryFanfare`/`endingFanfare`, trigger del claxon.
- `assets/re08-audio-gate.cjs` — harness de las 4 compuertas + análisis espectral + WAVs.
- `docs/rescue-express-v1/RE-08-gate-evidence.json` — evidencia cruda.
- `shots/re08-play-1280x720.png` — partida con HUD y cuarto real.
- `shots/re08-sweep-1280x720.png` — sweep de 15 s.
- `shots/re08-audio/` — 12 WAV: 4 respuestas + 3 identidades (silbato, claxon, campanilla) + 5 estados.

## Pendiente

- **Escucha del owner (gate 4):** `re08-music-win.wav` (caja de música, sin sirena) y las 4 respuestas (`demolish`, `whoosh`, `bump`, `emptySpring`). Si algo no convence, se ajusta el timbre, no el gate.
- Si el owner quiere que el claxon suene en otro evento, se cambia el trigger sin tocar la caracterización.
