# RE-01 · Importador GLB — notas de ejecución (2026-12-08)

Gate: **14/14 PASS** — evidencia cruda en `RE-01-gate-evidence.json`, captura `shots/glb-room-engine.png`.
Harness: `assets/glb-import-test.cjs` (Playwright, `--use-angle=metal`; el compositor headless por
defecto emite 4 warnings "GPU stall due to ReadPixels" que EXISTEN también en el build 130 sin GLB,
medido). Uso: `python3 -m http.server 8733` + `NODE_PATH=.../preflight/node_modules node
assets/glb-import-test.cjs http://127.0.0.1:8733/src/index.html shots/glb-room-engine.png`.

## Cifras del gate

| Gate | Medido |
|---|---|
| Nodos / meshes / triángulos del GLB | 142 / 141 / **5912 ± 0** |
| Importados (D-3/D-4 excluyen 23) | **118 meshes, 4620 tris** + 1292 tris en excluidos |
| Materiales | 11 (mapa completo en el JSON) |
| BB de muros (escala ×2 horneada, D-1) | **92.8 × 44 × 76.8** (x ±46.4, y 0…44, z −21.4…55.4) |
| BB completo | 100.35 × 45.6 × 76.8 (sobresaliente: ver hallazgo de tablas) |
| Draw calls del cuarto | **64** (≤ 90; 56 tablas → 2 meshes) |
| Outline | `__outlineCount` 52, todo del cuarto, 0 foráneos; 12 meshes floorados por `noOutline`; `__outlinePx` 2.5 @720 intacto |
| Consola 10 s con el cuarto solo | 0 errores, 0 warnings |
| Color | ΔE76 = **0.00 en 11/11** contra la paleta v16 |
| Frame @1280×720 | 16.67 ms (GLB) vs 16.78 ms baseline procedural (≤ +2.0) |

## Decisiones medidas (contradicciones con el plan, anotadas)

1. **Color: los `baseColorFactor` de este GLB ya son sRGB, no lineal.** El plan gate 3 asume
   `baseColorFactor` lineal → hex sRGB. Medido: los factores EXACTOS de la paleta v16 como
   fracciones sRGB (MAT_teal=#175E63, MAT_amber=#F2A33C, MAT_wood=#C98A4B, MAT_blue=#2B6FD6…),
   porque `hex_to_rgb` de `build_toy_bedroom.py` no linealiza. La conversión lineal→sRGB del spec
   aclararía los colores y rompería el ΔE ≤ 3 (ΔE≈26 vs 0). Se implementa mapeo IDENTIDAD; el ΔE
   real por material queda en `__roomImport.colors`. Si el pipeline Blender se corrige (export
   lineal), el importador necesita el flag de conversión de vuelta.
2. **141 "meshes importados" no es alcanzable con D-3/D-4.** El plan pide 141 importados y a la
   vez excluye rail/sleeper/bumper/depot_arch (D-3) y truck/ball (D-4): 23 mesh-nodos. Se reportan
   los dos números: 141 nodos parseados, 118 importados + 23 excluidos por nombre (contados en
   `__roomImport.excludedNames`: sleeper 11, truck_wheel 4, ball 2, rail 2, truck_body/cab/bumper/depot_arch 1 c/u).

## Hallazgo de datos para RE-02/RE-03

**5 tablas del piso sobresalen del muro oeste** (`plank_r0_x202`, `plank_r3_x201`, `plank_r6_x223`,
`plank_r9_x194`, `plank_r12_x212`, minX −25.14…−26.69 raw vs muro −23.2): el generador mantiene
`_w = max(_seg - _gap, 1.0)` en el borde (build_toy_bedroom.py), así que el último segmento corta
hasta 7 u motor (×2) fuera de la pared, por donde salía la vía. No es un bug del importador: es
dato autoral. RE-03 re-autora la vía en esa zona; recortar o re-modelar esas 5 tablas en Blender.

## Invariantes respetados

Outline pass, hull, relocation, exposure (0.9), cámara (11.5/6.2/50/15/1.6) y audio sin tocar. El
modo debug congela el loop asignando `G.screen="PAUSED"` directo y compone una pose cenital propia
(por encima de los muros, sin cutaway D-2 que es de RE-02); `outlineEligible` solo ganó el
early-return `m.noOutline` (cierre del riesgo R3 del plan). Único cambio de producción: el
importador + `glbRoomGroup` quedan MUERTOS sin `?glbroom=1` (el grupo nace invisible y nada los
monta en el juego normal — verificado: el gate corre sobre la rama de debug).
