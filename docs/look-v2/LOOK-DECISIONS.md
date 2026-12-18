# LOOK-DECISIONS — Toy Bedroom (LV-02)

> Estado: **candidato por defecto listo para firma del owner**. El board es
> `shots/look-v2/LV-02/BOARD.png` (target MiniMax H3 vs render, 5 poses del
> banco + hero). Sin firma no se modela el resto de los cuartos.

## Decisión propuesta: Candidato A — lámpara cálida + luna fría

| Eje | Valor |
|---|---|
| Key | lámpara de escritorio, 2700 K (`#FFB46B`), `PointLight` decay 2, sin sombra (6 caras) |
| Fill | luna por ventana, 6500 K (`#A9C4FF`), `DirectionalLight` con sombra 2048 y parteluces |
| Rebote | hemisférica frío-arriba / cálido-abajo + point tenue de piso |
| Tono | **LV-03:** ACES filmic en el post (un solo tonemap), exposición 0.95, lift frío 0.012, split tone teal/amber suave. Reemplaza el `AgX` 0.62 del board; el look aprobado no cambia, cambia el mapeo tonal. |
| Materiales | albedo neutro (bake) × baseColorFactor; normales bajas para yeso/madera; sheen 0.45 tela, 1.0 peluche; clearcoat 0.35–0.5 plástico/metal pintado |
| Sombras | PCF 2048 (r187 retiró PCFSoft; ver LV-02-NOTES §1) |
| Ventana | hueco real + marco + parteluces; cielo/luna básicos detrás |

**Por qué:** es la única combinación del target que conserva el contraste
cálido/frío del frame aprobado sin perder legibilidad (HUD 6.69:1, histograma
p50 0.21–0.29). Las tres variables del board (5 esferas de material, 3 estudios
de luz, 3 grados de post) se colapsaron en este candidato porque LV-02 no
incluía post. **LV-03** agrega el grado cinematográfico definitivo (ACES,
bloom selectivo sobre la lámpara/luna, DOF con foco en el camión, viñeta
≤20 %, grano σ≤3/255 y split tone teal/amber); el histograma de las cinco
poses queda en p50 0.21–0.34 y el HUD sigue en 6.69:1.

**Lo que el owner debe mirar:** (1) ¿la relación lámpara cálida / luna fría es
la correcta? (2) ¿el piso de madera tiene la veta y el desgaste suficientes o
subimos el normal? (3) ¿la cama (sábana/manta) lee como tela o como agua?
(4) ¿el peluche necesita más volumen/fuzz?

**Si se aprueba:** se escribe `Aprobado por owner` + fecha acá y se replica en
LV-03..LV-07. Si no, se ajusta la fila correspondiente y se re-captura el board;
no se construyen más cuartos con un look sin firma.

## LV-04 — Vida ambiental (propuesta sobre el candidato A)

| Eje | Valor medido |
|---|---|
| Polvo | **480** motas (200 lámpara / 280 luna), ≤4 px, 0 fuera de los volúmenes; overdraw medio 1.02× (p99 2×) |
| Rayos | **4** prismas superelípticos suaves (224 tris), 4 bandas, gradiente máx/pico 0.08, 0 % hard-edge |
| Cortinas | 2 paneles laterales (no tapan el vidrio), **19.6 mm p-p**, 4.96 s / 5.68 s, 0 clipping |
| Plantas | 2 (escritorio + baúl), sway ≤1.15°, 0 clipping |
| Lámpara | flicker **2.84 % p-p**, 0.21 Hz dominante, banda 8–12 Hz 0.00007 % |
| Performance | p95 **4.9 ms**, 630 draws (LV-03: 612; merge de props = LV-05), post delta 0.8 ms |

**Board:** `shots/look-v2/LV-04/BOARD-lv04.png` (before LV-03 / after LV-04 en
hero, side-window, ventana y lámpara). **Aprobación del owner: pendiente.**
Lo que hay que mirar: (1) ¿la densidad del polvo es la correcta o pedimos más
motas visibles? (2) ¿los rayos tienen la fuerza justa o los queremos más
tenues? (3) ¿las cortinas oscuras funcionan con el target o las queremos más
claras? (4) ¿las plantas se leen como plantas de cuarto infantil?
