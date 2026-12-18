| Id | Sección | Ítem del GDD | Tipo | Cifras a verificar | Estado | Evidencia | Turno |
|---|---|---|---|---|---|---|---|
| G01 | 1. Concepto | **Género:** puzzle-acción de demolición a contrarreloj (arquetipo: Blast Corps). | ? | — | | | |
| G02 | 1. Concepto | **Dimensión:** 3D, diorama isométrico-orbital con cámara sigue-carril. | ? | — | | | |
| G03 | 1. Concepto | **Destino:** juego propio. | ? | — | | | |
| G04 | 1. Concepto | Sin reglas Revelo: multi-archivo permitido, assets permitidos (con compuertas), QA local sin reloj externo, texto del juego en inglés, documentación en español. | ? | — | | | |
| G05 | 2. Premisa: la noche del rescate | **El marco es un cuento.** Una sola frase lo narra: «El Rescue Express lleva el último paquete a través de la casa, y la casa se portó mal». | ? | — | | | |
| G06 | 2. Premisa: la noche del rescate | Todo el arte, los menús, el HUD y el audio cuentan esa noche. | presentación | — | | | |
| G07 | 2. Premisa: la noche del rescate | **Cuartos = niveles.** Seis cuartos en orden: Bedroom → Playroom → Kitchen → Study → Basement → Garden. | ? | — | | | |
| G08 | 2. Premisa: la noche del rescate | Cada cuarto introduce una regla y retira una muleta (§9); nunca dos niveles con la misma tesis. | ? | 9 | | | |
| G09 | 2. Premisa: la noche del rescate | **Juguetes malportados = obstáculos.** Las cinco clases de obstáculo (§6.d) se presentan como juguetes con conducta propia; nada es "barricada abstracta". | ? | 6 | | | |
| G10 | 2. Premisa: la noche del rescate | **La casa registra tu paso.** El estado del cuarto al terminar (derribos, cascadas, tambores) es el fondo del HUD de resultados. | HUD | — | | | |
| G11 | 2. Premisa: la noche del rescate | El cuarto del nivel siguiente muestra los rastros de que algo pasó ahí la noche anterior: la progresión se lee como una sola casa, no como seis pantallas. | ? | — | | | |
| G12 | 2. Premisa: la noche del rescate | **El paquete se siembra y se revela.** Lo que viaja en el tren se insinúa en L1 (un indicio visible en el dormitorio) y se muestra en el final del Garden. | ? | — | | | |
| G13 | 2. Premisa: la noche del rescate | El paquete mismo es una decisión abierta (§16.1). | ? | 16.1 | | | |
| G14 | 2. Premisa: la noche del rescate | **Re-narrado por mecanismo:** | ? | — | | | |
| G15 | 2. Premisa: la noche del rescate | **Boost = el resorte.** Encajado en el parachoques; drena y se recarga con drops. | ? | — | | | |
| G16 | 2. Premisa: la noche del rescate | **Strain = el reventado.** Chocar mal "revienta" al camión: se para, pierde tiempo, se repara con el kit de strain. | ? | — | | | |
| G17 | 2. Premisa: la noche del rescate | **Rescates = los despertados.** Los juguetes varados fuera de la vía se despiertan y se suben al tren; silenciarlos a propósito (ignorarlos) es una opción, no una falla. | ? | — | | | |
| G18 | 4. Bucle central (checklist) | Level start: cámara presenta el cuarto, tren arranca por la vía (trazada visible), contrato del cuarto aparece arriba. | loop | — | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G19 | 4. Bucle central (checklist) | Camión arrancando adelante del tren, con margen medido por la cámara (dist 11.5, height 6.2, FOV 50, lookAhead 15). | ? | 11.5, 6.2, 50, 15 | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G20 | 4. Bucle central (checklist) | El jugador elige: ruta directa o ramal con precio; demoler el cluster junto (daño de área) o de a uno (tiempo); rescatar o no rescatar. | ? | — | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G21 | 4. Bucle central (checklist) | El tren avanza solo, con warnings a dos niveles (caución ~14 s, peligro ~6 s) y surges de velocidad (+8 % a +15 %, aviso ~2 s). | ? | 14, 6, 8, 15, 2 | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G22 | 4. Bucle central (checklist) | El jugador administra tres recursos: resorte (boost), reventado (strain), cargas de demolición. | ? | — | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G23 | 4. Bucle central (checklist) | Oculares de riesgo: tambores con radio de explosión 9 vs radio de daño 6; surge-weakpoint golpeable una vez; ramales que cobran o pagan. | ? | 9, 6 | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G24 | 4. Bucle central (checklist) | Fin del nivel: el tren llega al final del carril (victoria) o toca un obstáculo en pie (derrota instantánea). | ? | — | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G25 | 4. Bucle central (checklist) | Resultados: el cuarto arrasado tras el HUD, contratos y rescates comprobados, medalla, score y best guardado. | HUD | — | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G26 | 4. Bucle central (checklist) | Re-intento inmediato o siguiente cuarto. | ? | — | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G27 | 4. Bucle central (checklist) | Sin cargas: reinicio corto siempre disponible. | ? | — | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G28 | 4. Bucle central (checklist) | Al terminar el Garden: el final del cuento (revelación del paquete) y créditos como páginas del libro. | ? | — | | | | ? | T2: bucle intacto — 6/6 niveles PLAYING, 0 errores, sin NaN (gate-full + capturas t2_after_all_L1-6) | T2-132 |
| G29 | Movimiento | **W / ↑**: acelerar adelante · **S / ↓**: reversa · **A / ←**: girar izquierda · **D / →**: girar derecha. | ? | — | | | |
| G30 | Movimiento | La conducción responde siempre al primer frame (mismo estándar de respuesta vigente). | ? | — | | | |
| G31 | La bola (herramienta) | **Mouse**: apunta la dirección de la bola. **Clic izq**: golpe de bola. | control | — | | | |
| G32 | La bola (herramienta) | Un golpe fallado deja al camión brevemente comprometido; el tren sigue llegando. | ? | — | | | |
| G33 | La bola (herramienta) | La bola nunca entra al casco: regla de casco vigente (radio de casco = 2.6 m + radio de pieza, restitución 0.4, en juego y en todas las escenas cinemáticas). | ? | 2.6, 0.4 | | | |
| G34 | El resorte, las cargas y el sistema | **Espacio**: boost (el resorte) — ráfaga de conducción/ramado; drena el tanque; se recarga con drops. | ? | — | | | |
| G35 | El resorte, las cargas y el sistema | **E**: carga de demolición — despeja el área alrededor del camión; gastarla en suelo vacío la desperdicia. | ? | — | | | |
| G36 | El resorte, las cargas y el sistema | **Esc**: pausa (congela todo: timers, tren, física, música) / volver una pantalla en menús. | ? | — | | | |
| G37 | El resorte, las cargas y el sistema | Pausa = nada avanza. | ? | — | | | |
| G38 | 6.a El tren (Rescue Express) | Corre solo por la vía fijada y visible; nunca se detiene ni ralentiza por obstáculos. | ? | — | | | |
| G39 | 6.a El tren (Rescue Express) | Si alcanza un obstáculo en pie, el nivel falla al instante; el jugador no negocia con el reloj. | ? | — | | | |
| G40 | 6.a El tren (Rescue Express) | Warning de caución a ~14 s de distancia y de peligro a ~6 s; el HUD muestra la presión en todo momento. | HUD | 14, 6 | | | |
| G41 | 6.a El tren (Rescue Express) | Surge: +8 % a +15 % de velocidad con ~2 s de aviso (audio + HUD). | presentación | 8, 15, 2 | | | |
| G42 | 6.a El tren (Rescue Express) | **Surge-weakpoint (nuevo, economía B):** en cada surge, un punto débil marcado queda expuesto en el tren; un golpe de bola (o carga de área, reutilizando la lógica de tambores: radio + harm) sobre él ralentiza al tren por unos segundos. | ? | — | | | |
| G43 | 6.a El tren (Rescue Express) | Golpeable **una sola vez** por surge. | ? | — | | | |
| G44 | 6.a El tren (Rescue Express) | Ir a buscarlo cobra la limpieza que se abandona; la recompensa es medible (segundos de aliento). | ? | — | | | |
| G45 | 6.b Conducción y ramado | Obstáculos ligeros: se derriban ramando. | ? | — | | | |
| G46 | 6.b Conducción y ramado | Muebles reforzados/estanterías: el ramado rebota, quita impulso y suma reventado. | ? | — | | | |
| G47 | 6.c La bola de demolición | Aporta el +25 % de palanca de score (palanca vigente medida). | HUD | 25 | | | |
| G48 | 6.c La bola de demolición | Derriba cualquier clase; es la respuesta correcta para barrier, widewall y tambores de lejos. | ? | — | | | |
| G49 | 6.c La bola de demolición | El arco del swing completo (wind-up → hook) respeta la regla de casco en juego y en cinemáticas. | ? | — | | | |
| G50 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Roadblock** (juguetes apilados en fila): se limpian ramando. | ? | — | | | |
| G51 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Barrier** (muebles o construcciones reforzadas): exigen bola. | ? | — | | | |
| G52 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Blockade** (bloqueo por capas, cascada): cae por etapas — derribar la clave desmorona el resto; la cadena se ve encadenándose. | ? | — | | | |
| G53 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Drums / tambores** (bidones de juguete o pompas): daño de área con radio 9 y radio de daño 6 — pegarles de cerca cobra reventado y empuje: es la única unidad donde un propio acto se vuelve contra el jugador, y se mantiene. | ? | 9, 6 | | | |
| G54 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Widewall** (estantería de secciones): ocupa secciones de vía; se abre por columnas con la bola. | ? | — | | | |
| G55 | 6.d Obstáculos (cinco clases, cada una con su verbo) | Derribado deja escombro: se atraviesa más lento que suelo limpio. | ? | — | | | |
| G56 | 6.d Obstáculos (cinco clases, cada una con su verbo) | El clear de todo obstáculo de la vía gana el nivel. | ? | — | | | |
| G57 | 6.e El resorte (boost) | Ráfaga de conducción y de ramado; drena el tanque; se recarga con drops de demolición. | ? | — | | | |
| G58 | 6.e El resorte (boost) | Gastarlo en suelo limpio o en barreras reforzadas roba radio de acción para los obstáculos lejanos. | ? | — | | | |
| G59 | 6.f El reventado (strain) | Ramar muebles reforzados de frente suma reventado; llenado deja al camión parado (stall) hasta que se limpia — tiempo que el tren no devuelve. | ? | — | | | |
| G60 | 6.f El reventado (strain) | Derribos limpios con bola no suman reventado. | ? | — | | | |
| G61 | 6.f El reventado (strain) | El kit de strain repara; tiene cooldown y stall vigente, cifras se afinan por nivel sin cambiar la regla. | ? | — | | | |
| G62 | 6.g Cargas de demolición | Drops incluyen: recargas de resorte, kits de reventado, cargas. | ? | — | | | |
| G63 | 6.g Cargas de demolición | **E** detona la carga retenida: despeja el radio alrededor del camión. | ? | — | | | |
| G64 | 6.g Cargas de demolición | Activarla donde hay pocos obstáculos desperdicia el clear potencial (la tesis de L1 se enseña así: cluster de 4 obstáculos dentro del radio de una carga). | ? | 4 | | | |
| G65 | 6.h Rescates en ruta (nuevo, economía B) | 2–3 objetivos rescatables por nivel ("los despertados"): juguetes o mascotas varadas fuera de la vía. | ? | 2, 3 | | | |
| G66 | 6.h Rescates en ruta (nuevo, economía B) | Rescatar cobra **tiempo de adelantamiento** (el tren no espera) pero paga drops y score; ignorarlos llega "seco" y es válido. | HUD | — | | | |
| G67 | 6.h Rescates en ruta (nuevo, economía B) | La contramedida es una decisión de ruta, no un pickup decorativo: van a un costado y a un alto, con entrada y salida explícitas de la vía. | ? | — | | | |
| G68 | 6.i Contratos por cuarto (nuevo, economía B) | Cada nivel declara un contrato opcional visible al empezar (ej.: «rescatá 3», «oro con cadena ×3 en el puente», «sin boost»). | ? | 3, 3 | | | |
| G69 | 6.i Contratos por cuarto (nuevo, economía B) | El contrato en inglés, en inglés del juego; el texto se enlista en la fiche del nivel. | ? | — | | | |
| G70 | 6.i Contratos por cuarto (nuevo, economía B) | Cumplir 1 → plata; cumplir 2 → oro. | ? | 1, 2 | | | |
| G71 | 6.i Contratos por cuarto (nuevo, economía B) | El score deja de ser un registro paralelo y pasa a ser la segunda versión del nivel. | HUD | — | | | |
| G72 | 6.j Ramales con precio (nuevo, economía B) | 1–4 forks por nivel desde L2 (los datos de branch ya existen en `LEVELS`). | ? | 1, 4 | | | |
| G73 | 6.j Ramales con precio (nuevo, economía B) | **Shortcut:** ~10–15 % más corto, sin drops, con 1–2 obstáculos extra. | ? | 10, 15, 1, 2 | | | |
| G74 | 6.j Ramales con precio (nuevo, economía B) | **Detour:** más largo, reparte drops, regreso a la vía más lento. | ? | — | | | |
| G75 | 6.j Ramales con precio (nuevo, economía B) | Coste ≠ 0 y beneficio distinto por ramal: ya no es decorado optativo, es decisión. | ? | 0 | | | |
| G76 | 6.k Score y medallas: tres palancas y contrato | Palancas multiplicativas vigentes: herramienta (+25 % con bola), distancia (hasta +100 % demoler muy adelantado), cadena (×1.5 a ×3 dentro de una ventana de 3 s). | HUD | 25, 100, 1.5, 3, 3 | | | |
| G77 | 6.k Score y medallas: tres palancas y contrato | Cada derribo suma; las cadenas en ventanas de 3 s escalan la suma. | HUD | 3 | | | |
| G78 | 6.k Score y medallas: tres palancas y contrato | Score y medalla se guardan como best por nivel, visibles junto al nuevo resultado. | HUD | — | | | |
| G79 | P1 — El reloj que no negocia (posición) | El tren es la úntica presión real de la partida: presión imparcial, legible, sin tutorial. | pantalla | — | | | |
| G80 | P1 — El reloj que no negocia (posición) | Cada retraso se convierte en riesgo; el fracaso es instantáneo y se entiende en un frame. | ? | — | | | |
| G81 | P2 — Precio por acción, precio por camino | Cada jugada buena cobra algo: resorte, reventado, radio de área, minutos de adelantamiento frente al tren. | ? | — | | | |
| G82 | P2 — Precio por acción, precio por camino | El riesgo/recompensa vive en la ruta (ramales, rescates, weakpoints), no solo en el marcador. | ? | — | | | |
| G83 | P3 — Onboarding con tesis por cuarto | Cada nivel introduce una regla y retira una muleta; nunca dos niveles con la misma tesis (§9). | ? | 9 | | | |
| G84 | P3 — Onboarding con tesis por cuarto | Boost, cargas, rescates, contratos, ramal y weakpoint aparecen la primera vez que el jugador los necesita. | ? | — | | | |
| G85 | P4 — El diorama como argumento | La casa a escala 1:20, el cuento del rescue, los menús como páginas ilustradas y el audio-narrador son parte del diseño, no estilo decorativo. | presentación | 1, 20 | | | | ✓ | T2: héroes a escala autoral (_scl=1; 1 unidad=10 cm; cama 20 = 2 m = 4x truck 4.9); lápiz ~21 cm, libros ~30 cm, zapatillo 28 cm junto a la cama; outline 738/2.5 y cámara sin tocar | T2-132 |
| G86 | P4 — El diorama como argumento | Cada obstáculo en pie se lee como amenaza (drama), no solo como deber (obligación): la fantasía de rescate es mejor que la de destrucción para este gameplay. | ? | — | | | |
| G87 | P5 — Legibilidad de primer vistazo | Qué importa, qué pasa y a qué escala: jerarquía de un vistazo en HUD y menús (mismo outline/ink del diorama). | HUD | — | | | |
| G88 | P5 — Legibilidad de primer vistazo | La escala 1:20 se afirma con referencias humanas sutiles en cada cuarto (el lápiz, el zapatillo). | ? | 1, 20 | | | | ✓ | T2: héroes a escala autoral (_scl=1; 1 unidad=10 cm; cama 20 = 2 m = 4x truck 4.9); lápiz ~21 cm, libros ~30 cm, zapatillo 28 cm junto a la cama; outline 738/2.5 y cámara sin tocar | T2-132 |
| G89 | 8. UI / HUD | **HUD legible de un vistazo:** presión del tren (caución ~14 s / peligro ~6 s / surge), score + cadena, tanque de resorte, kit de reventado, cargas retenidas, contador de rescates, contrato del cuarto. | HUD | 14, 6 | | | |
| G90 | 8. UI / HUD | **Contrato del cuarto:** visible al iniciar, con los 2 objetivos del nivel; en resultados se marca cumplido / no cumplido. | HUD | 2 | | | |
| G91 | 8. UI / HUD | **Resultados:** cuarto arrasado de fondo (la casa registra el paso), medalla ganada, best de score y medalla, contratos, score de rescates; botones Next / Retry / Menu. | pantalla | — | | | |
| G92 | 8. UI / HUD | **Derrota:** «THE TRAIN WAS STOPPED» + Retry inmediato / Menu. | pantalla | — | | | |
| G93 | 8. UI / HUD | Sin casteo adicional. | HUD | — | | | |
| G94 | 8. UI / HUD | **Menús como páginas del cuento:** intro, título, how to play, settings, stage select en 3D con miniaturas fotografíadas del mundo real (T6). | pantalla | — | | | |
| G95 | 8. UI / HUD | Nada de menús "planos" grises: cada pantalla es una página ilustrada. | HUD | — | | | |
| G96 | 8. UI / HUD | El logo sigue la identidad juguete-cuento (T5). | HUD | — | | | |
| G97 | 8. UI / HUD | **How to play** queda como referencia; los controles se repiten en la pausa. | pantalla | — | | | |
| G98 | 8. UI / HUD | **Textos del juego en inglés** (convención vigente y verificada en T4); documentación y comentarios en español. | HUD | — | | | |
| G99 | 9. Niveles (seis cuartos, seis tesis) | Regla rectora: **cada nivel introduce una regla nueva y retira una muleta; nunca dos niveles con el mismo "qué aprendo acá"**. | ? | — | | | |
| G100 | 9. Niveles (seis cuartos, seis tesis) | Los speeds 9.3/9.5/9.6 de L4/L5/L6 son la cifra actual medida; se afina sin cambiar la tesis. | ? | 9.3, 9.5, 9.6 | | | |
| G101 | 9. Niveles (seis cuartos, seis tesis) | Re-juego barato: niveles cortos y diorama + contratos como segunda versión del nivel (lección Angry Birds/Blast Corps). | ? | — | | | |
| G102 | 10. Estilo visual | **Identidad vigente (verdad medida, 2026-12-08):** | presentación | 2026, 12, 08 | | | |
| G103 | 10. Estilo visual | Diorama juguete 1:20, muebles/cuarto como escenografía, camión y tren como juguetes. | presentación | 1, 20 | | | | ✓ | T2: héroes a escala autoral (_scl=1; 1 unidad=10 cm; cama 20 = 2 m = 4x truck 4.9); lápiz ~21 cm, libros ~30 cm, zapatillo 28 cm junto a la cama; outline 738/2.5 y cámara sin tocar | T2-132 |
| G104 | 10. Estilo visual | Paleta v16 con roles por superficie: sand #E8A861, cream #FFF1D6, teal #175E63/#1F7A7A, train blue #2B6FD6, obstacle amber #F2A33C, hazard #E8502A, ink #2A1608, accent #FFD23E. | presentación | — | | | |
| G105 | 10. Estilo visual | Luz: sunDir [-8,-10,-6], exposure 0.9, shadowMap 2048, contact shadows. | presentación | 8, 10, 6, 0.9, 2048 | | | |
| G106 | 10. Estilo visual | T1 aplicado: luz suave (menos contraste direccional) + cielo de día para Garden con nubes simples estilo diorama; interiores conservan clima cálido. **Ningún ajuste de exposición adicional** (lección T130: el próximo regulador de imagen es saturación, no exposición). | presentación | — | | | |
| G107 | 10. Estilo visual | Outline: inverted hull post-lit, ink, 2.5 px @ 720p (escala con alto del buffer), ~738 meshes elegidos por construcción; se excluyen piso pintado, rug, cielo, paredes, long slabs, dust, confetti y UI. | presentación | 2.5, 738 | | | |
| G108 | 10. Estilo visual | Cámara: dist 11.5, height 6.2, FOV 50, lookAhead 15, lateral 1.6; 3 modos + sidestep guard. | presentación | 11.5, 6.2, 50, 15, 1.6, 3 | | | | ✓ | T2: héroes a escala autoral (_scl=1; 1 unidad=10 cm; cama 20 = 2 m = 4x truck 4.9); lápiz ~21 cm, libros ~30 cm, zapatillo 28 cm junto a la cama; outline 738/2.5 y cámara sin tocar | T2-132 |
| G109 | 10. Estilo visual | Relocación de props sobredimensionados en cinemáticas: 11/11 candidatos, restauración exacta, distancia ojo-superficie ≥ 6 m (medida de mínimo 20.7 m durante el ending). | pantalla | 11, 11, 6, 20.7 | | | |
| G110 | 10. Estilo visual | Regla de casco en juego y cinemáticas: 2.6 m + radio de pieza, restitución 0.4. | presentación | 2.6, 0.4 | | | |
| G111 | 10. Estilo visual | **El outline y la paleta son primer plano, no detalle:** la escala 1:20 se *afirma* con referencias humanas sutiles en cada cuarto (el lápiz grande, el zapatillo, la taza), nunca al pie de página. | presentación | 1, 20 | | | | ✓ | T2: héroes a escala autoral (_scl=1; 1 unidad=10 cm; cama 20 = 2 m = 4x truck 4.9); lápiz ~21 cm, libros ~30 cm, zapatillo 28 cm junto a la cama; outline 738/2.5 y cámara sin tocar | T2-132 |
| G112 | 10. Estilo visual | **Menús y logo:** páginas del cuento ilustradas con el pipeline de assets (§15); el logo habla en vocabulario de rescue/resorte, nunca en vocabulario militar. | presentación | 15 | | | |
| G113 | 10. Estilo visual | **Rubro de iluminación nocturna:** la premisa es «la noche del rescate», pero la lectura en pantalla manda: los seis cuartos conservan la exposición 0.9 y la legibilidad vigilada; la noche vive en el encuadre narrativo (menús, transiciones, audio), no en oscurecer el diorama. | presentación | 0.9 | | | |
| G114 | 11. Audio | **Vigente:** 100 % generado, 5 estados (menu / play / danger / win / ending) + sfx. | pantalla | 100, 5 | | | |
| G115 | 11. Audio | Sin archivos externos. | presentación | — | | | |
| G116 | 11. Audio | **Re-balanceo del rediseño:** no solo "menos agresivo" — **caracterización de tren juguete** (T7): silbato, claxon de juguete, caja de música al ganar; agudos fuera, balance, reverb/chorus suaves. | presentación | — | | | |
| G117 | 11. Audio | Los 5 estados narran: menu = portada del libro, play = presión legible sin susto, danger = urgencia de juguete (no de sirena), win = caja de música, ending = cierre del cuento. | pantalla | 5 | | | |
| G118 | 11. Audio | **Respuestas (responses):** cada input responde con sonido: golpe limpio ≠ golpe fallado ≠ rebota ≠ resorte gastado en vacío. | presentación | — | | | |
| G119 | 12. Medallas | **Bronce:** clear del nivel (piso ≥ 1: ya no es bronce = 0; la banda baja de la habilidad tiene un objetivo real) con score sobre el piso declarado por nivel. | HUD | 1, 0 | | | |
| G120 | 12. Medallas | **Plata:** clear + 1 contrato del cuarto cumplido. | ? | 1 | | | |
| G121 | 12. Medallas | **Oro:** clear + 2 contratos del cuarto cumplidos. | ? | 2 | | | |
| G122 | 12. Medallas | El score y la medalla guardan best por nivel y se muestran junto al nuevo resultado. | HUD | — | | | |
| G123 | 12. Medallas | La medalla es la segunda versión del nivel, no un registro paralelo. | ? | — | | | |
| G124 | 13. Arquitectura técnica | **Multi-archivo (rompe el single-HTML):** módulos reales bajo `src/` con separación de responsabilidades, integrados por un build local (bundler mínimo o ES modules servidos por el server local `http://127.0.0.1:8733` — nunca `file://`). | ? | 127.0, 0.1, 8733 | RE-01: el importador GLB vive inline en src/index.html (1 bloque, +267 líneas); la separación en módulos src/scene queda para los próximos slices — no se cierra G124 con RE-01. Servido por http://127.0.0.1:8733 en el gate. | RE-01-v1 |
| G125 | 13. Arquitectura técnica | `src/shading/` — luz (sunDir, exposure, sombras, fill de T1), outline inverted hull, color/luma. | ? | — | | | |
| G126 | 13. Arquitectura técnica | `src/scene/` — cuartos, props, relocation de cinemáticas, sky de día, miniaturas 3D del stage select. | loop | — | RE-01: primer consumidor de src/scene (grupo glbRoomGroup + modo debug ?glbroom=1, 64 meshes del cuarto GLB dibujados por el motor propio). Cifras: meshes importados 118 + 23 excluidos (D-3/D-4), 64 draw calls ≤ 90. | RE-01-v1 |
| G127 | 13. Arquitectura técnica | `src/physics/` — tren, camión, bola y arco, hull rule, escombro, weakpoints. | ? | — | | | |
| G128 | 13. Arquitectura técnica | `src/audio/` — motor de 5 estados + sfx, caracterización juguete. | presentación | 5 | | | |
| G129 | 13. Arquitectura técnica | `src/ui/` — HUD, menús, contrato, resultados, logo. | HUD | — | | | |
| G130 | 13. Arquitectura técnica | `src/game/` — `LEVELS` (vía, obstáculos, forks, drops, rescates, contratos, speeds), scoring, estados de partida. | ? | — | | | |
| G131 | 13. Arquitectura técnica | **Los invariantes medidos no se tocan al migrar** (línea de regresión): exposure 0.9, outline 2.5 px @ 720p con contador, hull 2.6 + radio, relocation con restauración exacta, cámara 11.5/6.2/50/15/1.6, staging ring 62–86 m, 5 de 5 estados de audio con 0 errores en 15 s de juego a 1280×720. | presentación | 0.9, 2.5, 2.6 +, 11.5, 6.2, 50, 15, 1.6, 62, 86, 5, 5, 0, 15, 1280, 720 | | | |
| G132 | 13. Arquitectura técnica | **QA local:** los 13 compuertas del RUNBOOK (`convoy-qa/RUNBOOK.md`) siguen siendo el estándar de verificación por turno; sin reloj externo ni rúbrica de terceros. | ? | 13 | | | |
| G133 | 13. Arquitectura técnica | El agente local ve (capturas) y corre (playwright) cada pieza antes de declarar Done. | ? | — | | | |
| G134 | 14. Pipeline de assets (nuevo) | **Blender — modelos y bakes:** | ? | — | RE-01: toy-bedroom.glb (510.260 B, 142 nodos) parseado y renderizado por el motor WebGL2 propio, sin three.js. Evidencia: docs/rescue-express-v1/RE-01-gate-evidence.json + shots/glb-room-engine.png. | RE-01-v1 |
| G135 | 14. Pipeline de assets (nuevo) | Modelos low-poly 1:20: muebles, juguetes obstáculo, rescates despertados, props de la casa que registra el paso. | ? | 1, 20 | RE-01: 1:10 del GLB ×2,0 horneado en vértices (D-1) = 1 unidad de motor = 5 cm. bb de muros medido 92.8 × 44 × 76.8 (x ±46.4, y 0-44, z −21.4-55.4), exacto a D-1. | RE-01-v1 |
| G136 | 14. Pipeline de assets (nuevo) | Bakes de siluetas (AO/normal para outline-compatible: geometría con normales limpias donde el hull lo pida) y texturas flat en la paleta v16 (roles por superficie). | ? | — | RE-01: outline por flag autoral de nombre (12 flagged: 2 planks fusionados + floor_base + rug/rug_inner + 4 walls + 3 skirts); __outlineCount=52 todo del cuarto, 0 piso/alfombra/muro; px 2.5 @720 intacto. onor = normales promediadas por posición (geoFromTris). ΔE=0 en 11/11 materiales (factores medidos = sRGB puro, paleta v16). | RE-01-v1 |
| G137 | 14. Pipeline de assets (nuevo) | Exporta a formato del build (GLB/binario o geometría embebida según lo que el módulo `src/scene/` consuma); cada asset sale con recuento de bytes y polybudget. | ? | — | RE-01: GLB 510.260 B → triángulos 5.912 ± 0 (5912), 4620 importados + 1292 en nodos excluidos (rail/sleeper/bumper/depot_arch/truck/ball). 56 tablas fusionadas → 2 meshes; 0 errores de consola y 0 warnings en 10 s; frame 16.67 ms vs baseline 16.78 ms (≤ +2.0). | RE-01-v1 |
| G138 | 14. Pipeline de assets (nuevo) | **Draw Things — pintura y emoción del look:** | ? | — | | | |
| G139 | 14. Pipeline de assets (nuevo) | Referencias/pintura de la emoción del look: páginas del cuento para menús (§8), cielo de día con nubes, cartas de transición, logo y variantes. | ? | 8 | | | |
| G140 | 14. Pipeline de assets (nuevo) | No alimenta texturas 3D directas; alimenta 2D (UI/branding) y especificación de color que el modelo 3D ejecuta. | ? | — | | | |
| G141 | 14. Pipeline de assets (nuevo) | **Compuertas de integración (política-assets):** | ? | — | | | |
| G142 | 14. Pipeline de assets (nuevo) | Registro en `ASSETS.md` (una fila por asset: fuente, autor, licencia, fecha, dónde se usa); los generados localmente también se registran. | ? | — | | | |
| G143 | 14. Pipeline de assets (nuevo) | Licencias permitidas solo (CC0, MIT, Apache-2.0, BSD, OFL); servicios de generación con términos leídos antes de gastar. | ? | 2.0 | | | |
| G144 | 14. Pipeline de assets (nuevo) | Un asset entra al build solo si no rompe las invariantes de §13 (outline, hull, relocation, exposure, tamaño de buffer) — verificado por runbook, no por confianza. | ? | 13 | | | |
| G145 | 14. Pipeline de assets (nuevo) | Sin assets de terceros sin licencia; nada de nombres/diseños de terceros. | ? | — | | | |
| G146 | 16. Decisiones abiertas (owner) | **Fantasía del paquete.** ¿Qué viaja en el Rescue Express? | ? | — | | | |
| G147 | 16. Decisiones abiertas (owner) | Opciones planteadas: el regalo favorito perdido del niño · una cinta/juguete con valor sentimental · un juguete roto que va a repararse · no mostrarlo nunca (sugerencia por silueta). | ? | — | | | |
| G148 | 16. Decisiones abiertas (owner) | Impacta L1 (siembra) y el final. | ? | — | | | |
| G149 | 16. Decisiones abiertas (owner) | **Tono del final.** Dulce (caja de música + alba, el cuarto completo en orden) · agridulce (el cuartó arrasado perdura y el paquete lo resarce) · cero texto (solo imagen y audio). | presentación | — | | | |
| G150 | 16. Decisiones abiertas (owner) | Afecta ending scene y T7 (estado ending). | pantalla | — | | | |
| G151 | 16. Decisiones abiertas (owner) | **Dificultad.** ¿Piso de bronce accesible con contratos como desafío para arriba, o curva exigente de base? | ? | — | | | |
| G152 | 16. Decisiones abiertas (owner) | Afecta L1–L3 (onboarding) y la banda baja de score. | HUD | — | | | |
| G153 | 16. Decisiones abiertas (owner) | Sin checkpoints en L6 se mantiene salvo decisión en contrario. | ? | — | | | |
| G154 | 16. Decisiones abiertas (owner) | **Nombre comercial.** El build se llama "Convoy Breaker" (histórico); el cuento pide el nombre del tren como marca (Rescue Express). | ? | — | | | |
| G155 | 16. Decisiones abiertas (owner) | Decisión de marca, no de gameplay. | ? | — | | | |
| G156 | 16. Decisiones abiertas (owner) | **Alcance de T-assets.** Qué recibe Blender vs Draw Things vs lo procedural vigente (por ejemplo: ¿los seis cuartos en modelo Blender o solo los props clave?). | ? | — | | | |

## RE-02 · evidencia (2026-12-10)

Gate 16/16 PASS. Evidencia cruda: `docs/rescue-express-v1/RE-02-gate-evidence.json`;
notas y contradicciones plan↔datos: `docs/rescue-express-v1/RE-02-NOTES.md`.

| Gate | Medido |
|---|---|
| 1. buildBedroom en runtime | 0 (`typeof buildBedroom === "undefined"`); 5 capturas 1280×720 (4 esquinas + centro) |
| 1. Cuarto GLB runtime | 118 importados + 23 excluidos = 141; 5.912 tris; 64 draw calls; muros 92,8 × 44 × 76,8 |
| 2. Alturas | floor 0; rug 0,28; sleeper 0,50; rail 0,60; `truckY 0` (desvío 0 cm); `__tyreGaps 0/0/0/0`; `trainY 0,60 = railTop` |
| 3. 30 s scripted | 1.860 frames; `minWall +0,0017`; x ±41,4; z −16,4…27,88; y 0; finite |
| 4. Vuelta completa | 2.451 frames; 0 con ojo fuera del plinto; 0 px de vacío (audit magenta 64×36); lados front/right/left cortados |
| 5. Consola + bounds | 0 errores; `boundX 46 → 44,0` registrado junto al viejo; clamp de centro ±41,4 |

Notas que cierran ítems de esta tabla: G126 (bedroomGroup = GLB en runtime), G131 (cámara
11,5/6,2/50/15/1,6 intacta; guard desactivado solo en el cuarto GLB; staging ring re-medido),
G135 (L1_FLAT medido del GLB; interior 88×72; muros 2,4), G137 (64 draw calls; 0 errores;
0 vacío) y G144 (GLB runtime sin romper invariantes).

## RE-03 · evidencia (2026-12-10)

Gate 16/16 PASS (runtime) + 5/5 PASS (geometría offline). Evidencia cruda:
`docs/rescue-express-v1/RE-03-gate-evidence.json` + `RE-03-geometry.json`;
notas y contradicciones plan↔datos: `docs/rescue-express-v1/RE-03-NOTES.md`.

| Gate | Medido |
|---|---|
| 1. Desvío centro de vía GLB vs `routeAt(s)` | 24 muestras s=0…229,848; **máx 0,361 u ≤ 0,5** |
| 2. Durmiente bajo cada muestra | **24/24** (punto dentro de la huella 2D de `sleeper_bed`) |
| 3. Holgura a muebles | **mín 4,171 u** (cama) ≥ 1,2; escritorio 19,988; estantería 21,22; baúl 7,348 |
| 3b. Fix tablones | 53 tablas, x ∈ [−46,40, 46,40], **0** sobre el muro oeste |
| 6. Corredor libre de props | 10 props de piso; **mín AABB 2,45 u** ≥1,8; 0 dentro del corredor; `block_0`/`block_3`/`Torus.001` reubicados en Blender |
| 4. Tren completa y gana | lead 14,117 → 227,850 (L−2), 30,57 s, 1.834 frames; `won=true`; `minWall +1,145`; `carMinS −4,183`; 0 errores; finito |
| 5. Capturas | 5/5 1280×720 (depot/overview/turn/floor/finish) |
| Alturas | sleeperTop 0,50; railTop 0,60; `trainY = railTop`; `truckY 0`; medidos del GLB (`rep.track`) |
| Vía procedural | muerta en L1: `railwayGroup` 0 hijos / hidden; `railStations` null |
| GLB / importador | 131 nodos, 130 meshes, 13.292 tris, 11 materiales; 122 importados + 8 excluidos (truck/ball); 71 draw calls; RE-01 `?glbroom=1` 0 errores/0 warnings, outline 2,5 px, 16,67 ms vs 16,76 baseline |
| Idempotencia export | node diff **0** entre dos exports; JSON/posiciones/normales idénticos; BIN difiere solo por permutación de índices |

Gate 6 es la enmienda del plan del 2026-12-10 (inventario turn-183): sin el corredor
libre, el manifiesto de colliders de RE-04 bloqueaba el nivel.

Notas que cierran ítems de esta tabla: G38 (vía del cuarto: 24 muestras, holgura,
bumper, estación de salida), G50-G56 (tren sobre la vía nueva: 30,57 s, `won`, sin
contacto con muro/mueble), G137 (GLB 861.796 B, 13.292 tris, 71 draw calls) y G144
(vía nueva sin romper invariantes: outline 2,5 px, cámara y bounds intactos).
La vía procedural de L2-L6 sigue viva hasta que cada sala tenga su GLB (nota 8).

## RE-04 · evidencia (2026-12-11)

Gate 9/9 PASS. Evidencia cruda: `docs/rescue-express-v1/RE-04-gate-evidence.json` +
`RE-04-manifest.json`; notas y contradicciones plan↔datos:
`docs/rescue-express-v1/RE-04-NOTES.md`.

| Gate | Medido |
|---|---|
| 1. F3 = manifiesto | **3 sólidos de piso = 3 outlines** magenta; **1 overhead = 1 outline** cyan; 0 huérfanos (manifest/overhead/scenery); 0 colliders de scenery visibles en L1; `unclassified 0` |
| 1b. Runtime = offline | cama (−20,1, 42,6, 20,1×10); escritorio (29, 48,8, 8×4,2); baúl (23, 24, 3,9×6,5): 3/3 rectángulos idénticos al parser GLB |
| 1c. Clamp de malla | `truckRadius 3,037` (circunradio de 1,65×2,55); centro x ±40,96; z −15,96…49,96 |
| 2. Choques scripted | **6/6** (2 caras por sólido); penetración SAT **0**; centro→rect mín **2,55 ≥ 1,7**; 2 contactos por escenario; finito |
| 3. 60 s input aleatorio | **3.599 frames**; `minWall +0,4417`; penetración máx **0**; 0 NaN; x ∈ [9,99, 40,96]; z ∈ [−15,96, −1,97] |
| 4. Escombro sin collider | 8 piezas; obstáculos F3 9 → 8; manifiesto 3 → 3; overhead 1 → 1; total 14 → 13; atraviesa con `rubbleFactor 0,70`, `along 3,73` |
| 5. Consola | 0 errores |
| 6. Capturas | 5/5 1280×720 (overview, bed-graze, debris-f3, rubble-pass, random60-end) |
| 7. Invariantes importador | `?glbroom=1`: 0 errores; 122 importados + 8 excluidos; 71 draw calls; outline 56 / 2,5 px |

Notas que cierran ítems de esta tabla: G33 (hull/bola intactos; el manifiesto no toca
`hullReflect`), G46 (muebles reforzados: cama/escritorio/baúl rebotan y suman strain con
la respuesta compartida) y G144 (outline 2,5 px, 71 draw calls, cámara
11,5/6,2/50/15/1,6 y audio sin tocar). El manifiesto tiene 3 sólidos de piso + 1 grupo
overhead; el “6/6” del plan se mide como 6 choques scripted (dos caras por sólido), no
como seis muebles distintos (contradicción 1 de RE-04-NOTES.md).
