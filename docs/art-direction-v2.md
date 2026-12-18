# Rescue Express — Art Direction v2 (2026-12-11)

> Decisiones del owner en entrevista, esta fecha. **Cambian la dirección visual del GDD v2** (que queda vigente en juego, historia y contrato; esta hoja manda en look y tecnología de render).

## Decisiones cerradas

1. **Estilo: híbrido Sonic-movie.** El mundo (cuarto, materiales, luz) va a realismo fotográfico; las cosas (camión, tren, juguetes, obstáculos) conservan diseño estilizado. La fórmula de la película: objeto cartoon en mundo real.
2. **Alcance: todo.** Mundo + vehículos + props + HUD + menús + logo. Rebrand visual completo de Rescue Express.
3. **Paleta: naturalista.** Materiales y luz naturales (madera real, tela, plástico, metal), color casi fotográfico sin grade fuerte. La paleta v16 deja de ser la referencia de color; sobrevive como identidad de marca donde haga falta (teal del tren).
4. **Hora: NOCHE.** El GDD manda: "el cuarto de los juguetes, la noche del rescate". El naturalismo se logra bajo luz artificial realista (lámparas cálidas, luna por la ventana, sombras profundas).
5. **Cámara/FX: cinematográfico completo.** Depth of field, bloom sutil, vignette, grano fino, grading. La cámara se siente de cine.
6. **Vida ambiental: completa.** Polvo flotando en la luz, rayos por la ventana, telas/cortinas con movimiento suave, plantas.
7. **Piloto: Toy Bedroom primero.** Se aprueba el look en un cuarto antes de tocar los otros cinco.
8. **Tecnología: sin límite de un solo HTML** (owner, 2026-12-11). Libertad para three.js r187, PBR, EffectComposer/post-proceso, texturas (Blender bake / CC0 / Draw Things), bundler y multi-archivo. El juego sigue siendo web y liviano; el presupuesto de performance lo fija el Planner.

## Lo que NO cambia

- Gameplay, contrato del cuarto, medallas (bronce piso), tren/presión/surges, rescates, final agridulce sin texto, paquete solo silueta.
- UI en inglés; reglas de texto del proyecto (sin referencias a la IA, sin "not played by hand").
- v1 (`dist/rescue-express-v1.html`) queda como fallback jugable mientras se construye el look v2.

## Abierto

- Audio: el alcance elegido no menciona audio; se decide con el Planner si la re-caracterización audible acompaña el rebrand.
- Referencias visuales: las elige Kanam y las muestra antes de producir (pedido del owner).
