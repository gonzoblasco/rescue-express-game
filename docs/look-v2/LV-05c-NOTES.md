# LV-05c — La pared lateral deja de ser un plano pálido

> **Estado:** gate verde (8/8). Aprobación de look del owner: pendiente (§7).
> **Fecha:** 2026-12-14 · **Base:** `4418079` (LV-06) · **Evidencia:** `docs/look-v2/LV-05c-gate-evidence.json`
> **Disparador:** en `LV-06/PLAYING-1280x720.png` la pared del lado de la cámara
> ocupa media pantalla y se lee como un plano gris pálido, sin gradiente ni
> textura. En el target, de noche, esa pared es azul-gris oscura y solo el
> charco de la lámpara la levanta.

---

## 1. Qué pasaba (medido, no supuesto)

La pose PLAYING, con la cámara pegada a la pared del frente (0.24 m), quedaba así
(luma Rec.709 lineal del canvas, mediana de un parche fijo):

| Parche (pared del frente) | Antes |
|---|---:|
| `wall.near` (x 40–200, y 250–420) | **0.140** |
| `wall.mid` (90–280, 300–470) | **0.149** |
| `wall.far` (330–470, 260–380) | **0.202** |
| `wall.high` (420–560, 120–210) | **0.167** |
| dentro del charco (pose `hero`) | 0.180 |

El diagnóstico del pedido era “recibe la luz lunar direccional **y/o** el hemi”.
La atribución por luz dice otra cosa. Apagando una luz por vez sobre la misma
pose (`tools-v2/lv05c-contrib.cjs`, base `4418079`, tabla completa en
`docs/look-v2/LV-05c-attribution-before.json`):

| Luz apagada | Δ luma en `wall.near` | % del total |
|---|---:|---:|
| **moon (direccional)** | **0.1186** | **85 %** |
| `roomFill` (spot) | 0.0076 | 5 % |
| `fill` (direccional frío) | 0.0048 | 3 % |
| hemi | 0.0020 | 1.4 % |
| lamp / glow / spot / bounce | 0.0000 | 0 % |

Es la luna sola. Y el motivo es geométrico: la luna es un `DirectionalLight`,
rayos paralelos sin apertura, y la cara interior de la pared del frente tiene
normal +Z, justo enfrentando la dirección del rayo (incidencia 0.91). Una
direccional no sabe que hay una ventana: ilumina esa pared como si estuviera
afuera. El hemi, que era el sospechoso, aportaba 1.4 %.

### El atajo que no funcionó (y por qué)

El primer intento fue poner las paredes en el layer 1 (la convención “noSun” que
ya usaba `view.js`) y la luna en el layer 0. **No hace nada.** three junta las
luces por cámara, no por receptor: `WebGLRenderer.projectObject` testea
`light.layers.test(camera.layers)` y el shader recorre *todas* las luces del
render state. `light.layers` decide si la luz entra al frame, no a qué objeto
ilumina. El comentario de `view.js` que decía “el key nunca ilumina el layer
noSun” era falso; quedó corregido en este slice para que nadie lo herede.

## 2. Qué se cambió

| Archivo | Cambio |
|---|---|
| `src-v2/materials.js` | La respuesta de la luna sobre el plaster: el término **directo direccional** se pondera por cuán horizontal es la superficie en espacio de mundo (`|N·up|`), 6 % en verticales, 100 % en piso/cama/alfombra. El charco de la lámpara no se toca. |
| `src-v2/materials.js` | `PLASTER_AMBIENT`: el rebote de sala sobre verticales como irradiancia constante en el material (no como luz de escena). Un hemi levantaría el piso con la misma irradiancia que da a las paredes, y el piso fuera del charco tiene que quedar oscuro. |
| `src-v2/materials.js` | `drawPlaster` con estructura real: manchas de hasta 1/5 del tile (2 m), facetas de fratacho con borde claro y oscuro, y grano mineral. Antes eran alpha 0.012–0.02: invisibles a 24 cm. |
| `src-v2/materials.js` | Lámpara 4.0 → 6.0 para que el charco caiga en 0.35–0.55 (ver §3). |
| `src-v2/room.js` | Paredes subdivididas a ~35 cm de arista (bisección por la arista más larga, +1 896 tris en total) y **AO horneado por vértice**: contacto de piso (0.58 → 1.0 a 34 cm), sombra de coronamiento (1.0 → 0.70), pinza de esquina (−34 %) y un tint de baja frecuencia de ±3 %. |
| `src-v2/three/view.js` | Comentario de layers corregido (arriba). Sin cambio de comportamiento. |

Nada de `src/index.html`, `dist/` ni UI. La v1 sigue congelada (hash en el gate).

### La regla que se aplicó

Una cara interior no ve la ventana. La luna existe **solo dentro del cono del
ventanal**; el piso, la cama y la alfombra lo reciben, las cuatro paredes no.
Lo que levanta una pared es la lámpara (2700 K) y nada más. Eso es lo que el
target muestra y lo que ahora mide el gate.

## 3. Luma antes / después vs target

Canvas (sin DOM), luma Rec.709 lineal, mediana de parche fijo. Los parches están
fijados a la cámara PLAYING, así que significan la misma pared en todas las
corridas.

| Parche | Antes | Después | Target | Banda |
|---|---:|---:|---:|---|
| `wall.near` | 0.140 | **0.118** | 0.088 (pared en sombra, target) | 0.08–0.18 ✅ |
| `wall.mid` | 0.149 | **0.126** | — | ✅ |
| `wall.far` | 0.202 | **0.177** | — | ✅ |
| `wall.low` | 0.146 | **0.118** | — | ✅ |
| `wall.high` | 0.167 | **0.152** | — | ✅ |
| `wall.pool_shoulder` | 0.210 | 0.178 | — | referencia, no gate |
| charco, núcleo (pose `hero`) | 0.180 | **0.372** | 0.365 | 0.35–0.55 ✅ |
| charco, zona ancha | 0.180 | 0.321 | — | ✅ |
| pared lejos de la lámpara (`hero`) | 0.010 | **0.077** | 0.052 (esquina oscura) | contexto |
| piso (PLAYING) | 0.219 | 0.219 | — | sin cambio |

`flatnessSpread` del parche cercano: **0.0136** (p90−p10). El gate pide ≥0.006:
antes era un valor casi constante, ahora hay gradiente real.

Hue: la pared cercana pasa de `[99, 105, 126]` (lavanda, B +27 sobre R) a
`[101, 96, 100]` (gris neutro con B +4), y el charco a `[182, 141, 113]` contra
`[196, 151, 122]` del target. Esa es la separación frío/cálido que pedía el
brief: la sombra se va al azul-gris y la lámpara sola levanta el cálido.

## 4. Cutaway y agujeros

- Seis poses (5 del banco + hero), todas con `≤1` pared oculta y **exactamente**
  la que cruza el segmento ojo→camión (regla D-2 de RE-02). En las cinco poses
  del banco la cámara está adentro y no se oculta ninguna; en `hero` se oculta
  `front`, como corresponde.
- Auditoría de vacío: se esconde el anillo de backdrop y se pinta el clear color
  de magenta. **0 píxeles magenta en 921 600 × 6 poses**: no hay hueco.
- Auditoría de material: **0 meshes sin material** en la escena. Las cuatro
  paredes reportan `vertexColors: true` + atributo `color` presente.

## 5. Compuertas

| Compuerta | Resultado |
|---|---|
| v1 congelada | `src` `8070bea4…` · `dist` `0f6a5e69…` intactos |
| Luma de pared | sombra 0.118–0.177 (banda 0.08–0.18) · charco 0.372 (banda 0.35–0.55) · spread 0.0136 |
| Superficie plaster | 4/4 paredes con AO horneado; 0 meshes sin material; máscara de luna `applied` en 8 materiales |
| Cutaway | 6/6 poses: ≤1 pared oculta, la correcta; 0 px de vacío |
| Performance | render p95 **3.3 ms** (budget 16.7) · 203 draws (budget 250) · 240 942 triángulos únicos (budget 300 k) |
| Paridad | **9/9** eventos, Δclear 0 s, Δtrain 0 u (oráculo v1) |
| Errores | **0** consola / pageerror / WebGL |
| Capturas | PLAYING + 5 poses + hero, cada una con su gemela de canvas |

`LV-06` re-corrido con el cuarto nuevo: **PASS 14/14** (contraste, solapes,
navegación, performance, paridad, 0 errores). El thumbnail del stage select se
re-fotografió (`__re09PhotoPose`) para que la card no muestre el cuarto viejo.

## 6. Lo que se ve en el PNG de gameplay

El canvas mide 0.118 en la pared cercana, pero el **PNG con HUD** mide 0.191 y
se ve rosado. La diferencia es DOM, no render: `#dangerVig` es un gradiente
radial `rgba(232,50,15,.55)` que con `tier===2` corre a opacidad 0.65–1.0, y al
inicio del nivel el tier es 2 (DANGER). Suma **+0.06–0.09 de luma y un cast
rojo** sobre media pantalla.

No se tocó: es UI de LV-06 y es feedback de gameplay. Queda anotado como
candidato (§7), porque un vignette rojo al 55 % sobre el 52 % del frame es mucho
para un estado que dura los primeros segundos de cada partida.

`shots/look-v2/LV-05c/board-PLAYING-dom.png` pone los tres frames al lado:
PNG antes | PNG después (mismos overlays) | canvas después. La diferencia entre
el segundo y el tercero es exactamente el overlay.

## 7. Hallazgos que no se arreglaron (fuera de alcance)

1. **El rig nocturno está 0.85 m corrido en z.** `RoomV2.anchors` está en
   coordenadas locales del cuarto, pero `NightRig` las usa como coordenadas de
   escena; el grupo del cuarto está en `z = +0.85`. Medido
   (`tools-v2/lv05c-space.cjs`): la pantalla de la lámpara está en `z 2.32` y la
   `PointLight` en `z 1.55`. Consecuencia: el charco no está centrado en la
   lámpara (queda corrido ~0.8 m sobre la misma pared) y `roomFill`/`bounce`
   también están corridos. Arreglarlo mueve el charco pegado a la lámpara y pide
   re-tunear intensidades: es un slice propio, no un fix de la pared.
2. **`#dangerVig`** (§6).
3. `view.js` mantiene `o.layers.set(m.noSun ? 1 : 0)` y `key.layers.set(0)`.
   Son inertes para iluminación (solo afectan visibilidad por cámara, y la
   cámara tiene los dos layers). Se dejaron como están para no tocar el backend
   en un slice de look; el comentario ya dice la verdad.

## 8. Reproducir

```bash
node tools-v2/lv05c-shots.cjs --tag after     # PLAYING + 5 poses + hero (+ gemelas canvas)
python3 tools-v2/lv05c-board.py               # tabla de luma + BOARD-lv05c.png
node tools-v2/lv05c-gate.cjs                  # 8 compuertas -> docs/look-v2/LV-05c-gate-evidence.json
node tools-v2/lv05c-tune.cjs                  # barrido del ambiente horneado sobre la pose fija
node tools-v2/lv05c-contrib.cjs               # atribución por luz (una por vez)
```

El “antes” se capturó del commit base en un worktree limpio
(`forks/convoy-breaker-base`), con el mismo script y las mismas poses.

## 9. Evidencia

- `shots/look-v2/LV-05c/BOARD-lv05c.png` — target | antes | después (hero, corner-SW, center) + la fila PLAYING.
- `shots/look-v2/LV-05c/board-PLAYING-dom.png` — PNG antes | PNG después | canvas después (§6).
- `shots/look-v2/LV-05c/before/`, `after/` — 7 poses, PNG con HUD y canvas limpio.
- `shots/look-v2/LV-05c/luma.json` — la tabla completa, parche por parche.
- `docs/look-v2/LV-05c-attribution-{before,after}.json` — atribución por luz.
- `docs/look-v2/LV-05c-gate-evidence.json`, `LV-05c-parity.json`.
