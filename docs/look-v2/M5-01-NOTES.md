# M5-01 — Playroom (cuarto 4 del pipeline, room 2 of 6) · notas

> 2026-12-14. Cuarto siguiente al piloto Toy Bedroom. Manda `docs/art-direction-v2.md`
> en look/tecnología y `docs/gdd-v2.md` §9 en juego (L2 = primer ramal con precio).
> Evidencia: `docs/look-v2/M5-01-gate-evidence.json`. Capturas: `shots/look-v2/M5-01/`.

## Qué se construyó

### 1. Registro de cuartos (arquitectura)

- `src-v2/rooms/<slug>.json`: un descriptor por cuarto — GLB de colisión (fuente de
  alturas y manifiesto), GLB visual en metros, nodos de anclaje (lámpara/foco/ventana),
  grupos del manifiesto de colliders (regex por nombre), presupuesto de luz, overrides
  de vida ambiental y de héroes, thumbnail y estado (`built`).
- `tools-v2/rooms-registry.cjs` compila los JSON a `src-v2/rooms/registry.js` (módulo ES).
  El dev server sirve módulos como JS, así que el JSON no se importa directo; el
  generador es determinista y `--check` falla si el registro quedó viejo.
- `src-v2/rooms/index.js` compila las regex una vez y expone `forLevel(level)`
  (id explícito → id del nivel → `toy-<look>`). `src-v2/three/boot.js` publica
  `window.__rooms` antes de que arranque el juego clásico.
- **Bedroom migrado sin drift**: misma GLB v1 congelada, mismas alturas
  (0 / 0.28 / 0.5 / 0.6), mismo shell interno (±44, −19..53), mismo clamp
  (±40.96 / −15.96..49.96) y mismo manifiesto (`bed`, `desk`, `toy_chest` + `shelf`
  overhead), verificado en la compuerta `bedroom-contract` y en paridad 9/9.
- Un nivel sin entrada en el registro conserva el cuarto procedural (intacto).

### 2. El cuarto (Blender, metros, PBR)

`assets-v2/blender/build_playroom_v2.py` → `assets-v2/rooms/toy-playroom-v2.glb`
(1.94 MB, 108 568 tris autoral, 85 nodos, 0 texturas: familias PBR + `baseColorFactor`).

- Interior **5.80 × 5.80 × 2.20 m** (el dormitorio es 4.40 × 3.60).
- Piso de tablas, yeso, zócalos, ventana con marco/montantes y **luna** en la pared
  del fondo; cortinas y plantas las aporta `life.js`.
- Muebles: **estantería de juguetes** abierta con tres cajones plásticos, **caja de
  juguetes** con panel y manija, **mesa de juego** con bloques, **cajón grande**,
  **puf**, **lámpara colgante cálida** sobre la mesa, cuadro en la pared, autos,
  crayones, pelota, osito.
- **Vía**: rieles + durmientes de la ruta L2 completa **y de los dos ramales**
  (shortcut y detour), con el mismo contrato de alturas del piloto
  (piso 0, durmiente 0.0125 m, riel 0.030 m), verificado en el build.
- Corredor: el propio script falla si un prop queda a < 1.8 u de cualquier
  centroline (principal o ramales). Hoy: 56 props, mínimo 4.76 u.

### 3. Runtime

- `RoomV2` ahora es **una instancia por cuarto**: cada una tiene su grupo y su
  `NightRig`; sólo la activa se ve. Un grupo invisible también saca sus luces del
  render state de three (sin shadow pass ni costo por fragmento).
- `installRoom(entry)` es **sincrónico**: preload al boot (una fetch por GLB), luego
  `loadLevel` instala alturas/shell/clamp/manifiesto y cambia el cuarto visual.
- `life.js` acepta overrides por cuarto (plano de ventana, cortinas, plantas,
  oclusores, caja de piso). Sin override, el dormitorio usa exactamente los valores
  de LV-04.
- `NightRig` acepta presupuesto de luz por cuarto. **El dormitorio conserva sus
  números medidos**; el playroom sube rango/intensidad porque el cuarto es 60 % más
  grande.
- **Anclas**: el rig del piloto coloca anclas locales en espacio de escena (offset
  conocido de 0.85 m, documentado en `LV-05c-NOTES.md` §7). El playroom opta por
  `anchorSpace: "room"`: sus luces se trasladan con el grupo y la lámpara cae sobre
  su pantalla (delta 8 cm, medido). El piloto no se re-ilumina sin aprobación.

### 4. Contrato del cuarto (GDD §9, L2)

- `BOTH FORKS` — recorrer el shortcut **y** el detour en la misma partida.
- `NO SPRING` — clear sin usar el resorte (contrato compartido del cuarto).
- Implementación: cada ramal se marca recorrido cuando el centro del camión entra
  a **4.5 u** de su centroline en el **medio del ramal** (25 u de arco recortadas en
  cada punta). El paso más cercano de la ruta principal al medio del detour es
  **6.71 u**, así que una pasada recta no puede acreditar un ramal.
- HUD: `BOTH FORKS n/2`; el test de compuerta teletransporta el camión al medio de
  cada ramal y verifica el flip de `contractMet`.

### 5. Obstáculos

- El sistema de héroes PBR (LV-05) es el que dibuja; los proxies v1 quedan ocultos.
- **Nuevo skin de playroom**: `obstacle-play-drum` (`build_playroom_props_v2.py`,
  150 256 B, 5 140 tris, 4 materiales, 0 aristas abiertas) reemplaza al libro-cuento
  en la clase `barrier` **sólo en este cuarto**, vía `heroes.obstacles.barrier` del
  registro. El collider y la clase no cambian.
- `roadblock` = pila de bloques (ya es vocabulario de playroom), `drums` = batería,
  `blockade` = torre de bloques.
- **Ball pit (widewall)**: el skin existe en el motor, pero L2 **no coloca widewall**
  (GDD §9: widewall es la tesis de L3). No se fuerza un obstáculo extra para lucirlo;
  queda anotado para el cuarto de cocina.

### 6. Stage select

- Las cards salen del registro (`builtRoomList()`), una por cuarto construido.
- La card del playroom usa `assets/rooms/thumbs/toy-playroom-v2.webp`, fotografiada
  del diorama real con `tools-v2/m5-thumb.cjs` (`__re09PhotoPose`), no arte dibujado.
- Cero chips de “próximamente”: los otros cuatro cuartos no existen todavía.

## Medido (compuerta M5-01, 1280×720, M4, sin vsync)

| Métrica | Valor | Límite |
|---|---:|---:|
| p95 frame (playroom) | **3.7–4.2 ms** | 16.7 ms |
| Draw calls p95 | **236–238** | 250 |
| Triángulos únicos (escena) | **290 648** (+5 140 del drum = 295 788) | 300 000 |
| Payload inicial (ambos cuartos) | **7.5 MB** | 12 MB |
| Cuarto playroom (GLB + thumb) | **1.94 MB** | 12 MB |
| Corredor (peor prop) | **4.76 u** | ≥ 1.8 u |
| Corredor violaciones | **0** | 0 |
| Corrida scripted L2 | **11/11, win 45.5 s, 0 standing** | 11/11 |
| Paridad dormitorio vs v1 | **9/9, 0.000 s / 0.000 u / 0.000 u** | 9/9, ±0.1 / ±0.05 |
| Error consola/page/WebGL | **0** | 0 |
| Look (5 poses + centro) | **p50 0.306–0.341** | 0.12–0.35 |
| Contraste camión (PLAYING) | 1.28 informativo | — (piloto: 1.01) |

El frame PLAYING mide p50 **0.358**, igual que el piloto (0.4024): mira al pozo de
luz y se reporta como informativo, no como pose de compuerta.

## Reproducir

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
  -P assets-v2/blender/build_playroom_v2.py
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
  -P assets-v2/blender/build_playroom_props_v2.py
node tools-v2/rooms-registry.cjs
node tools-v2/m5-captures.cjs && node tools-v2/m5-thumb.cjs
python3 tools-v2/m5-metrics.py
node tools-v2/m5-gate.cjs
```

## Abierto

1. **Skin de widewall (ball pit)** para L3: L2 no lo usa; se construye cuando el
   cuarto de cocina necesite la clase.
2. **Anclas del rig del piloto**: el offset de 0.85 m sigue en el dormitorio
   (documentado). Unificarlo cambia el look aprobado de LV-07; requiere OK.
3. **Payload**: los dos cuartos se precargan al boot (7.5 MB). Si entran los seis,
   hay que pasar a carga por nivel con pantalla de carga (el plan ya lo prevé).
4. **Culling de frustum en el cuarto**: 236 draws incluye el cuarto completo; el
   merge por material ya está, pero no hay LOD/instancing de durmientes.
