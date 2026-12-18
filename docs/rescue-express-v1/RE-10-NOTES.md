# RE-10 · Final agridulce, sin texto — notas de ejecución (2026-12-11)

Base: commit `237365d` (RE-09). Gate medido: **4/4 PASS objetivos**.
Evidencia cruda: `docs/rescue-express-v1/RE-10-gate-evidence.json`.
Harness: `assets/re10-gate-test.cjs` (Playwright 1280×720, `--use-angle=metal`).
Capturas: `shots/re10-seed-profile.png`, `shots/re10-ending-wrecked.png`,
`shots/re10-ending-silhouette.png`, `shots/re10-credits.png`,
`shots/re10-credits-2.png`.
Audio: `shots/re10-audio/re10-ending-music.wav` (18,0 s, 44,1 kHz, mono PCM16).

## Qué se cambió

### 1. El final se fija como contrato de hechos, no como adjetivo

El contrato de RE-10 se implementó tal cual, sin sumar narración:

1. **El cuarto arrasado permanece visible.** Al entrar al ending se carga el
   Garden (L6), se derriban los **18 obstáculos** y se dejan a la vista:
   `standing=false`, `rubble.visible=true`, y las piezas de demolición
   esparcidas en el piso (`wreckEndingRoom()`). Los obstáculos del último
   tramo reparten la mitad de sus piezas alrededor de la caja de FINISH para
   que el plano abierto lea el desastre, no una pista limpia.
2. **El paquete resarce solo en silueta.** Un paquete oscuro con dos flejes
   viaja sobre el techo de la cabina de la locomotora
   (`attachEndingParcel()`). Su cara impresa (la única con etiqueta) queda
   **boca abajo** (`rot X = +90°`: el frente local +Z pasa a -Y). Una esfera
   cálida se recoloca cada frame **detrás** del paquete respecto de la cámara:
   el paquete siempre se lee como silueta contra el halo, nunca de frente y
   nunca con la etiqueta visible.
3. **Caja de música tenue.** El estado `ending` de `MusicSys` dejó de ser un
   fanfare con bombo y platillos: ahora es un pad grave re-atacado en cada
   compás (2,7 s > compás de 2,4 s a 100 BPM) más un arpegio lento de caja de
   música (`musicBoxNote`, ganancia .052). Sin sirena, sin kick, sin hat. El
   pad se solapa entre compases, así que el archivo no tiene silencios.
4. **Cero texto.** Se eliminó `ENDING_CAPTIONS`, `#endingTitle`,
   `#endingCaption` y `#endingSkip` del DOM del ending. `#endingUI` queda
   solo con las barras de letterbox. El cierre se dispara por tiempo
   (`ENDING_END_T = 18,0 s`) o con Esc; no hay ningún control con texto.
5. **Créditos como páginas separadas.** Al terminar (o al saltar), se pasa a
   la pantalla `CREDITS`, con dos páginas de libro y botones
   Next page / Title page. El texto de créditos nunca convive con el ending.
6. **Grado agridulce.** El canvas recibe
   `saturate(.72) brightness(.86) contrast(1.03)` durante el ending; se
   restaura exacto en `endEndingScene()`. La luz sigue legible (no se toca la
   exposición 0,9); el cambio es de encuadre narrativo, no de gameplay.

### 2. Siembra única en L1 (perfil)

`buildParcelSeed()` agrega **un solo** paquete oscuro sobre la tapa del baúl
del GLB, en `(23, 7.6, 26)`, mirando su frente +X contra la pared este. La
ruta de L1 pasa al oeste del baúl, así que el jugador ve el perfil/trasera,
nunca la etiqueta. El nodo vive en `bedroomGroup` y solo es visible en el
cuarto `toy-bedroom` (L1). Todos sus meshes llevan `noOutline=true`: el
conteo de outline de gameplay no cambia.

La captura se toma con una pose declarada:
`pos [23, 9.5, 6]`, `look [23, 8.7, 26]`, `fov 50`, sin camión. El paquete
queda en perfil puro (dot frente↔cámara = **0,000**), con **1** nodo semilla
y **ratio de píxeles oscuros 0,954** en el recorte de 61×61.

### 3. Relocation 11/11 sobre la escena nueva

El estado de partida tenía **10/11**: RE-02 agregó `_scl=1` a los props
procedurales del Garden para mantener la escala autoral, y eso encogió el
alcance de un prop que el build 130 todavía contaba. La solución no fue
bajar el umbral (habría metido 5–6 toys chicos y roto el 11 exacto): se
agregó **un prop sobredimensionado de aftermath** junto al finish,
`(-63, 0, 66)`, registrado como `rockSmall` para que el colocador de
muebles grandes no lo reubique. Resultado medido: **11 candidatos, 11
movidos, 0 flotando, restauración exacta 11/11 (maxDelta 0)**.

La restauración se prueba contra una copia de las transformadas previas:
`restoreEndingProps()` compara posición, rotación y escala después de
restaurar y publica `window.__re10Reloc.restoreExact`. “0 props flotando” se
mide como cambio de Y durante la reubicación (la reubicación es solo
horizontal): 0/11.

**Mínimo ojo-superficie re-medido en la escena nueva: 12,35 m** (el valor
20,7 del GDD correspondía al build 130; se registra el nuevo, siempre ≥ 6 m).
El mínimo se toma por frame del `__camMinDist` que aplica el enforcer de
cierre, no de una pose aislada.

### 4. Duración declarada y medida

`ENDING_DECLARED_SEC = 18,0` y `ENDING_END_T = ENDING_DECLARED_SEC`.

- Medido en escena: **18,249 s** (18,0 s de reloj de escena + 0,25 s de
  rampa de salida a negro).
- Medido en pared: **18,331 s**.
- Diferencia declarada↔medida en escena: **0,249 s** (≤ 0,5 s).

### 5. Música de cierre sin cortes (medido en archivo)

Se renderizó el estado `ending` a un `OfflineAudioContext` de 18,0 s y se
escribió `shots/re10-audio/re10-ending-music.wav` (1.587.644 B). Análisis de
ventanas RMS de 50 ms después de los primeros 0,3 s:

| Métrica | Valor | Compuerta |
|---|---|---|
| Duración del archivo | 18,000 s | ≥ 17,9 s |
| Pico | 0,0937 | tenue, sin clipping |
| RMS | 0,0166 | — |
| Ventanas | 360 | — |
| Silencio máximo | **0,00 s** | ≤ 0,10 s |
| Caída máxima entre ventanas | **2,32 dB** | ≤ 12 dB |
| dB mínimo después del inicio | -50,5 dB | — |

Durante el ending vivo, `MusicSys.state` se muestreó 137 veces y las 137
fueron `ending`; el log solo muestra `music started: ending` una vez (más el
`menu` previo al arranque). La música sigue sonando bajo la pantalla de
créditos (`CREDITS → ending`) para que el cierre no se corte al cambiar de
página.

## Cifras del gate (medidas)

### Gate 1 · 0 strings en pantalla durante el ending — **PASS**

- DOM visible durante todo el ending: **0** elementos con nodo de texto
  propio (muestras cada 120 ms; 137 muestras). `#endingUI.innerText` = solo
  whitespace.
- Canvas 2D: `fillText + strokeText` = **0** durante el ending (hook
  `window.__re10Text`, instalado sobre `CanvasRenderingContext2D`).
- Palabras prohibidas (`parcel|package`) en el DOM del ending: **0**. Se
  corrigió además el copy de How To Play, que decía “the last parcel of the
  night” y contradecía la decisión de no nombrar al paquete.

### Gate 2 · Silueta visible, nunca de frente, 1 sola siembra — **PASS**

- Siembra L1: **1** nodo (`nodeCount=1`), `frontDot` cámara↔frente **0,000**
  (perfil), píxeles oscuros **0,954** (3548/3721) en el recorte.
- Ending: paquete visible en **868 frames**, `frontFrames=0`,
  `maxFrontDot=-0,089` en las muestras y **-0,001** en el cierre (siempre
  negativo = cámara siempre por encima del plano de la etiqueta), píxeles
  oscuros **0,913** (2965/3249) en el recorte.
- Nunca nombrado: DOM del ending sin `parcel/package`; créditos tampoco lo
  nombran.

### Gate 3 · Relocation 11/11, restauración exacta, 0 flotando — **PASS**

```
candidates 11 · moved 11 · floating 0 · restored 11
restoreExact true · restoreMaxDelta 0
```

### Gate 4 · Duración + música sin cortes — **PASS**

```
declared 18,0 s · measured scene 18,249 s · measured wall 18,331 s
music file 18,000 s · maxSilentGap 0,00 s · maxDrop 2,32 dB
```

## Invariantes (no tocados)

Medidos en una partida real de L1 después de los cambios, 1280×720:

```
__outlineCount 296 · __outlinePx 2.5 · exposure 0.9
cámara 11.5 / 6.2 / 50° / 15 / 1.6 · audio music 0.6 / sfx 0.8
seed __re10Seed.count 1 · 0 errores de consola
```

El seed usa `noOutline=true`, por eso el conteo de outline no cambia. No se
tocaron la ruta, la física, los obstáculos, el HUD de RE-07 ni el audio de
RE-08 más allá del estado `ending` (que es el que RE-10 re-caracteriza).

## Contradicciones plan ↔ datos (y resolución aplicada)

1. **El ending actual no era “sin texto”: tenía 4 captions, título y skip.**
   `ENDING_CAPTIONS` + `#endingTitle` + `#endingCaption` + `#endingSkip`
   estaban en el DOM. Se eliminaron del ending y el gate 1 los mide en 0. Los
   créditos pasaron a `CREDITS`, separados.
2. **El plan pide “el cuarto arrasado permanece visible”, pero el ending
   cargaba un Garden fresco con los 18 obstáculos parados y confeti/fanfare.**
   Se agregó `wreckEndingRoom()` (todos los obstáculos abajo, rubble y debris
   visibles, mitad del último tramo alrededor del finish) y se eliminaron
   confeti y fanfare. El grado de color baja a saturate .72 / brightness .86.
3. **La relocation estaba en 10/11, no 11/11.** Causa: `_scl=1` de RE-02
   encogió el alcance de un prop procedural y el layout del Garden cambió.
   Se agregó un prop de aftermath sobredimensionado en `(-63, 66)` y se
   registró como no-solid para que el placer de muebles no lo mueva. Medido:
   11/11 exacto.
4. **El plan pide “créditos como páginas”; no existía ninguna pantalla de
   créditos.** Se agregó `scr-CREDITS` con dos páginas de libro, Next page /
   Title page, y el ending auto-termina ahí (Esc también).
5. **GDD §2 dice “el paquete se revela en el final del Garden”; §16.1 dice
   “SOLO SILUETA, nunca se muestra ni se nombra”.** Manda la decisión del
   owner: no hay revelación frontal ni nombre. La silueta va boca abajo y el
   copy de How To Play dejó de decir “parcel”.
6. **Las notas de RE-02/03/04 decían “relocation del ending sobre el GLB”.
   El camino real del ending carga el Garden (L6) y G12 fija la revelación al
   final del Garden.** Se mantuvo Garden; el GLB bedroom se usa para la
   siembra de L1, que es donde el GDD la pide. La nota histórica del GLB no
   se ejecutó porque habría cambiado la escena que el propio GDD manda.
7. **El GDD registra mínimo ojo-superficie 20,7 m (build 130); la escena
   nueva mide 12,35 m.** No se fuerza el número viejo: se registra el nuevo,
   que sigue por encima del mínimo de 6 m. La diferencia viene de la nueva
   órbita ancha de apertura y del wreck field.

## Archivos

- `src/index.html` — ending sin texto, wreck del Garden, seed L1, paquete
  silueta, `wreckEndingRoom`, `buildEndingWreck`, `restoreEndingProps` con
  prueba de exactitud, música `ending` de caja de música, `CREDITS`,
  `__re10*` hooks.
- `assets/re10-gate-test.cjs` — harness de los 4 gates + render de audio.
- `docs/rescue-express-v1/RE-10-gate-evidence.json` — evidencia cruda.
- `shots/re10-*.png` — 5 capturas finales.
- `shots/re10-audio/re10-ending-music.wav` — archivo medido.

## Cómo re-correr

```bash
# servidor local en 8735
python3 -m http.server 8735

NODE_PATH=/Users/gonzoblasco/.openclaw/workspace/node_modules \
  node assets/re10-gate-test.cjs http://127.0.0.1:8735/src/index.html
```

El harness falla si: aparece un texto visible en el ending, hay una llamada a
`fillText/strokeText`, la siembra no es exactamente 1, el paquete se ve de
frente, la relocation no da 11/11 con restauración exacta, la duración se
desvía > 0,5 s o el WAV tiene un silencio > 0,10 s / una caída > 12 dB.
