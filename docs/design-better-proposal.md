# Propuesta de diseño — Convoy Breaker: ¿cómo puede ser MEJOR? (insumo para GDD v2)

> Este documento NO es el GDD v2. Es la propuesta de diseño para que el owner elija dirección.
> El GDD v1 y el build actual se citan solo como material de análisis, no como biblia.
> Metodología: primero lo que funciona (con hechos), luego lo que está débil (con hechos),
> luego tres propuestas rediseñadas, cada una con riesgo/valor medible y alcanzable de forma local
> (el agente ve y corre el juego, sin dependencia de reloj ni de servicios externos).

---

## 1. Lo que funciona (hechos, no opiniones)

1. **El oponente inagotable ya funciona como presión.** El tren corre solo, con warnings a dos niveles
   (causión ~14 s y peligro ~6 s) y surges de velocidad (+8 % a +15 %) con aviso de ~2 s. El fracaso
   es instantáneo y legible ("THE TRAIN WAS STOPPED"). Esto es exactamente el motor de tensión del
   género: el reloj que no negocia.
2. **El score ya tiene tres palancas multiplicativas reales.** Herramienta (bola +25 % vs ram),
   distancia (hasta +100 % demoler muy adelantado) y cadena (×1.5 a ×3 dentro de una ventana de 3 s).
   Eso da un techo de maestría alto: el jugador bueno y el jugador mediocre no juegan el mismo nivel.
3. **Tambores = riesgo real con precio.** Radio de explosión 9 vs radio de daño 6: pegar a los tambores
   de cerca cuesta strain y empuje. Es la única unidad hoy donde el jugador puede elegir un acto
   que se le vuelve en contra solo.
4. **La identidad de diorama ya está construida y es coherente.** Diorama juguete 1:20, seis cuartos
   como escenografía (Bedroom → Playroom → Kitchen → Study → Basement → Garden), paleta v16 con roles
   por superficie, outline ink invertido, exposure 0.9, audio 100 % generado con cinco estados.
   La escalera de cuartos da progresión visual real sin rediseñar mecánica.
5. **Cinco clases de obstáculo con verbos distintos entre sí.** Roadblock (ram), barrier (bola),
   blockade (por capas con cascada), drums (área + riesgo), widewall (secciones). El build ya tiene
   más profundidad táctica que el GDD v1 describe.
6. **Economía de recursos completa.** Boost con drenaje y drops, strain con cool-down y stall,
   cargas de demolición con daño de área. Hay administración de recursos, no solo demolición.

---

## 2. Lo que está débil (hechos, no opiniones)

1. **Los ramales no son elección real: son pasillos gemelos.** Desde L2 hay 1–4 "forks" por nivel,
   pero en el diseño de los datos shortcut y detour salen y entran en el mismo arc-length
   (comentario del propio build: "shortcut + detour both leave S=235" y rejoin ~S=360/345...).
   Coste cero, beneficio distinto ⇒ no hay decisión, hay decorado optativo.
2. **El piso de la recompensa es "terminar".** Bronze = 0 en los seis niveles. Cualquier clear gana
   medalla; la banda baja de habilidad no tiene objetivo que la empuje, y "ganar" y "ganar bien"
   no se sienten distintos hasta que el jugador descubre el score solo.
3. **Los niveles dejan de enseñar en el tercio medio.** L1 enseña ram/bola/cargas con un cluster
   pensado (4 obstáculos dentro del radio de una carga en #5–8); L2 introduce el ramal; L3 agrega
   la última clase (widewall) y los surges. L4, L5 y L6 no suman ningún verbo nuevo: son el mismo
   nivel re-afinando números (speeds 9.3 / 9.5 / 9.6, umbrales y forks hacia arriba). Cuatro de seis
   niveles son relleno estructural.
4. **La fantasía declarada y la construida se pelean.** El GDD se llama "Convoy Breaker" (romper
   convoyes, fantasy de destrucción) pero el build protege un tren de juguete: HUD "TRAIN CLOSING!",
   fail "THE TRAIN WAS STOPPED", objetivo "clear every toy obstacle... before the train reaches it".
   El nombre promete algo que el juego no es; la fantasía jugada no tiene nombre propio.
5. **El bucle no tiene una decisión por encima del "cuál demuelo primero".** Dado el cluster del
   punto precedente, el resto del nivel se resuelve con la misma respuesta (adelantarse lo más
   posible, limpiar en orden de la ruta, bajar a la ruta si el tren surge). El riesgo/recompensa
   existe en el score pero casi no en el *camino* elegido.
6. **Items del review que apuntan al mismo diagnóstico** (datos, no instrucciones): parpadeo,
   camión encastrado, escala poco convincente, identidad del logo/HUD, menús planos, audio
   agresivo. La mayoría de estos son síntomas de un solo problema de fondo: la lectura en pantalla
   (qué es importante, qué está pasando, a qué escala) gana menos que la simulación. No se
   resuelven uno por uno; se resuelven subiendo el estándar de legibilidad.

---

## 3. ¿Qué hace que este género enganche? (referencias reales de diseño)

- **Blast Corps (Rare, 1997)** es el arquetipo literal de este juego: vehículo imparable en ruta
  fija, demoler a tiempo, el mundo es el reloj. Por qué enganchó: cada nivel es un mini-puzzle
  espacial resuelto con física, y el nivel se *re-juega* para los secretos y las medallas, no para
  pasarlo. Lección: el clear base es el tutorial; el nivel real es el segundo pase.
- **Burnout (Crashbreaker):** el riesgo que se vuelve score. Chocar mal pierde, chocar *bien*
  cobra. Lección: si hay un acto con precio, que se pueda jugar a favor y no solo en contra.
- **Boom Blox (2008):** la demolición en cadena como espectáculo puntuado. Lección: la cadena
  tiene que *verse* encadenándose; si la física no cuenta la historia del combo, el multiplicador
  es solo un número.
- **Angry Birds:** un objetivo legible en una pantalla de diorama, con 3 estrellas como segunda
  versión del nivel. Lección: niveles cortos e interiores diorama + objetivos de score = re-juego
  barato de diseñar.
- **Patrón común:** goal diegético legible (sabés qué estás salvando) + precio por acción
  (cada buena jugada cuesta algo) + score como segundo juego + reinicio inmediato con nivel corto.
  Convoy Breaker ya tiene ~70 % de esto; le faltan el precio del camino y la segunda versión del nivel.

---

## 4. ¿Qué se puede rediseñar mejor? (diagnóstico del corazón)

### 4.1 El bucle central está bien tensionado abajo, mal tensionado arriba
La tensión tren-vs-adelantamiento funciona (el bonus de distancia premia exactamente lo que el tren
castiga). Lo que falta es tensión **entre rutas**, no solo dentro de la ruta:
- Hoy: un camino, obstáculos a ~30 u apart, la respuesta óptima es monótona (adelantarse, limpiar orden).
- Mejorable: decisiones con precio (ramal corto pero pobre vs ramal largo pero rico; demoler el cluster
  junto y comerte el daño de área vs abrirlo de a uno gastando tiempo; salvar objetivo X vs asegurar la ruta).

### 4.2 Los seis niveles enseñan dos y rellenan cuatro
Progresión de verbos real: L1 (3 verbos) → L2 (ramal) → L3 (widewall + surges) → L4/L5/L6 (números).
Regla de diseño para GDD v2: **cada nivel introduce una regla nueva y retira una muleta; nunca dos
niveles con el mismo "qué aprendo acá"**. Con 5 clases de obstáculo + 3 recursos + ramales con precio,
sobra material para 6 niveles donde cada uno tiene una tesis.

### 4.3 La fantasía: "Rescue Express" es la semilla correcta mal contada
El build ya respondió la pregunta solo: no es un convoy militar, es **un tren de juguete**. Esa es la
fantasía más fuerte disponible y nadie la está usando a propósito:
- Es la única fantasía que la identidad diorama sostiene de lleno (cuarto, juguetes, escala 1:20).
- Es legible sin tutorial: "el tren tiene que llegar" lo entiende un niño de 5 años.
- Da un final emocional barato de producir: el tren llega con algo que importa (un paquete, un
  juguete rescatado, el alba del día siguiente).
El nombre "Convoy Breaker" pelea contra eso. El GDD v2 debería nombrar la fantasía de rescate
(la marca "Rescue Express" como nombre del tren, p. ej.) y alinear logo/HUD/menús con el cuento,
no con el vocabulario militar. **Corolario:** la fantasy de rescate es mejor que la de destrucción
para este gameplay, porque cada obstáculo dejado en pie se vuelve *amenaza* (drama) en vez de
simplemente obstáculo (obligación).

### 4.4 La versión más clara y deseable del loop, en una frase
> **"Limpiá la vía del tren de juguete antes de que llegue — y elegí cuánto arriesgás para llegar
> a la medalla de oro, porque la ruta corta cobra y la larga paga."**

El jugador debe poder enunciado el objetivo en 5 segundos (ya casi lo hace), y el score debe ser
la misma carrera contada otra vez, no un registro paralelo.

---

## 5. Tres propuestas de GDD v2 (para que el owner elija)

Las tres mantienen la semilla que funciona: tren imparable + demolición a escala juguete + rescate
del camino, sobre la identidad diorama vigente (paleta v16, outline ink, exposure 0.9, audio generado).

### Propuesta A — Conservadora: "Rescue Express, en orden"
**Qué cambia.** No se agregan mecánicas; se arregla lectura y precio de lo existente:
1. Realinear fantasía y superficie: el tren recibe nombre (Rescue Express) y el logo/HUD/menús pasan
   al tono juguete-cuento; audio re-balanceado (bajar agresividad de los estados danger/warn).
2. Ramales con precio: shortcut ~10–15 % más corto pero sin drops y con 1–2 obstáculos extra;
   detour con drops y regreso a ruta más lento. Decisión real sin código nuevo (los datos de
   branch ya viven en `LEVELS`).
3. Piso de medalla no-cero (bronze > 0) y un objetivo opcional por nivel ("sin stall", "cadena ×3
   en la sección X").
4. Legibilidad de escala en HUD/menús: mismo tratamiento outline/ink del diorama, jerarquía de un
   vistazo; items del review (parpadeo, encastrado, identidad logo) se tratan dentro de este estándar.
5. Cuatro niveles con tesis propia: L4 velocidad pura, L5 lectura de mapa, L6 síntesis + cluster final.

**Por qué es mejor.** Corrige el diagnóstico central (legibilidad y elección sin precio) con el
menor riesgo posible; el bucle no cambia.
**Riesgo/valor.** Riesgo bajo · valor medio-alto (arregla 6 de los 7 puntos del review con un
principio). Alcanzable local: sí, todo en `LEVELS`, CSS/HUD y datos de branch; el agente ve y corre.

### Propuesta B — Ambiciosa: "La ruta cobra, el rescate paga"
**Qué cambia.** Todo lo de A, más dos mecanismos de riesgo/recompensa nuevos:
1. **Rescates en ruta:** 2–3 objetivos rescatables por nivel (juguetes/animales varados fuera de la
   vía). Rescatar cobra tiempo de adelantamiento (el tren no espera) pero paga drops y score; se
   pueden ignorar y llegar seco. La contramedida es una decisión de ruta, no un pickup decorativo.
2. **Contrato por nivel:** cada nivel declara un contrato opcional visible al empezar ("rescatá 3,
   oro con cadena en el puente, sin boost"); cumple uno para plata, dos para oro. El score deja de
   ser un registro y pasa a ser la segunda versión del nivel (re-juego con objetivo distinto).
3. **El surge se puede jugar:** un punto débil marcado por surge, golpeable una única vez, ralentiza
   al tren unos segundos. El riesgo (desviarte de tu limpieza por eso) contra una recompensa medible.
**Por qué es mejor.** Convierte la debilidad estructural ( camino único, elección decorativa) en el
corazón del juego: cada nivel se juega dos veces distinto, y el riesgo/recompensa vive en la ruta
y no solo en el score.
**Riesgo/valor.** Riesgo medio (sistemas nuevos que hay que tunear para no inflar el tiempo) ·
valor alto. Alcanzable localmente: sí — rescates son entidades con pickup + timing, el contrato es
UI de resultados, el weak-point del surge reutiliza la lógica de drums (área + harm); el agente
corre y ve cada pieza. Es ~2× el trabajo de A.

### Propuesta C — De autor: "El cuarto de los juguetes, la noche del rescate"
**Qué cambia.** Abraza de lleno la identidad diorama hasta volverla narrativa, manteniendo el bucle
de B (o el de A, a elección del owner):
1. **El marco es un cuento:** el Rescue Express lleva el último paquete a través de la casa de un
   niño; cada nivel es un cuarto distinto de la casa y los obstáculos son juguetes "portándose
   mal"; al final de cada nivel el cuarto queda destrozado y visible detrás del HUD de resultados
   (la casa registra tu paso, nivel a nivel).
2. **La fantasía de rescate con nombre y rostro:** qué viaja en el tren se revela en el final
   (y se siembra en L1). Cada mecanismo se renarra: el boost es "el resorte", el strain es
   "el reventado", los rescates son "los despertados".
3. **Autoría visual como ventaja competitiva:** outline ink + paleta v16 + exposure 0.9 en primer
   plano; menús/logo como páginas del cuento (no menús "planos" sino páginas ilustradas); la
   escala 1:20 se *afirma* con referencias humanas sutiles en cada cuarto (el lápiz, el zapatillo).
4. **Audio como narrador:** los 5 estados existen; se re-balancéan no solo a "menos agresivo" sino
   a "caracterización de tren juguete" (silbato, claxon de juguete, caja de música al ganar).
**Por qué es mejor.** Es la única de las tres donde la identidad diorama deja de ser estilo y pasa
a ser el argumento de venta del juego, y donde los síntomas del review se resuelven por diseño y
no por parche. Es también la propuesta con final emocional más barato de producir.
**Riesgo/valor.** Riesgo medio-alto (depender de coherencia narrativa que un agente puede mantener
si las tesis se escriben primero en el GDD) · valor alto si el owner quiere que este juego *sea*
algo, no solo funcione. Alcanzable localmente: sí — todo es assets generados, datos de nivel, HTML/CSS
y audio procedural; el agente ve, corre y valida la coherencia visual con el build en mano.

---

## 6. Resumen de decisión

| | A · Conservadora | B · Ambiciosa | C · De autor |
|---|---|---|---|
| Riesgo | bajo | medio | medio-alto |
| Valor | medio-alto | alto | alto (identidad) |
| Núcleo del cambio | legibilidad + precio en ramales | rescate como decisión + contrato por nivel | diorama como cuento |
| Trabajo relativo | 1× | ~2× | ~2–2.5× |
| Tesis en una frase | "El juego que hay, bien leído" | "La ruta cobra, el rescate paga" | "El cuarto de juguetes que se cuenta solo" |

Las tres comparten el mismo diagnóstico de fondo: **el riesgo/recompensa existe en el score pero
casi no en el camino, y la fantasía jugada (tren de juguete) es mejor que la fantasía declarada
(convoy militar)**. A arregla eso con menos código; B lo vuelve mecánica; C lo vuelve argumento.

Recomendación neutra para decidir: si el objetivo del redo es responder los 7 puntos del review,
A alcanza. Si el objetivo es que el juego enganche de verdad (re-juego, decisión), B. Si el objetivo
es que quede como juego con identidad propia, C, pudiendo llevar B dentro.
