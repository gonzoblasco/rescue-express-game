# LOOK V2 · Toy Bedroom de noche — desglose de materiales y luces

> **Target:** `assets/shots/look-v2-night-target.png` (1920×1080, Cycles, 160 spp + OIDN)
> **Base:** `assets/blender/build_toy_bedroom.py` — formas intactas (141 objetos, ~5.9k tris). Solo se agregó una ventana en la pared del fondo para el frame de estilo; el GLB del juego y `src/index.html` no se tocaron.
> **Escala:** 1 unidad Blender = 10 cm. Interior 44×36 u = 4.4×3.6 m.
> **Lectura:** el frame es un *target de look*, no gameplay. El mundo (cuarto) busca ser fotoreal; las cosas (camión, tren, juguetes) siguen estilizadas. La geometría es la v1: la piel que falta (folds, veta fina, desgaste) tiene que venir de normal maps / bake en el motor.

---

## 1. Rig de luz

La idea es una sola key cálida motivada (la lámpara de escritorio), una fill fría por la ventana (luna) y rebotes muy tenues que separan el frente de la escena de la oscuridad. El contraste es alto; las sombras son suaves pero profundas.

| Luz | Tipo | Posición (u) | Potencia Blender | Color (aprox.) | Tamaño | Rol |
|---|---|---|---|---|---|---|
| `lamp_key` | Point | (11.3, −14.1, 6.7) | 650 W | `(1.0, 0.58, 0.28)` ≈ 2400–2700 K | radio 1.6 u | **Key cálida**. Está en la boca de la pantalla, 1.2 u sobre el escritorio. |
| `lamp_shade` | Emisión | — | strength 3.0 | `#FFB05A` | — | Práctico visible: la pantalla brilla y alimenta el bloom. |
| `moon_fill` | Rect area | (−10, −19.8, 13.4) | 2300 W | `(0.5, 0.68, 1.0)` ≈ 7500 K | 9.4 × 7.0 u | **Fill fría**. Softbox justo afuera de la ventana, inclinada ~45° hacia la cama. El marco y los parteluces proyectan la cruz de sombra. |
| `floor_pool` | Area | (−1, 3, 2.2) | 850 W | `(1.0, 0.83, 0.64)` ≈ 3200 K | 12 u | Rebote cálido del piso sobre la vía del primer plano. Sin esto la vía desaparece en la sombra de la cama. |
| `floor_bounce` | Area (up) | (4, −2, 0.7) | 70 W | `(1.0, 0.66, 0.4)` | 26 u | Rebote tenue del piso bajo los objetos. |
| `bed_fill` | Area | (4, −5, 5) | 130 W | `(1.0, 0.68, 0.45)` | 3.5 u | Rebote cálido sobre la ropa de cama; separa la sábana del fondo. |
| `door_spill` | Area | (−19.4, −4.5, 4.2) | 230 W | `(0.45, 0.6, 0.95)` | 6 u | Spill frío sobre la puerta del depósito; evita que el tercio derecho sea un bloque negro. |
| `duck_fill` | Area | (−8.5, 12.5, 4.5) | 55 W | `(1.0, 0.8, 0.62)` | 5 u | Fill suave al peluche del primer plano. |
| `moon_ambient` | Area (up) | (0, −2, 1) | 18 W | `(0.5, 0.66, 1.0)` | 18 u | Piso frío; mantiene las sombras azules, no negras. |
| World | Background + Volume | — | 0.35 × `#101A2C`; density 0.002 | — | — | Ambiente nocturno + haze mínimo para el haz. |

**Notas de implementación web (three.js r187):**

- **Lámpara:** `PointLight` con `decay = 2`, `distance ≈ 8`, `shadow.mapSize 1024`, más un material `emissive` en la pantalla. La potencia de Blender no es portable: calibrar contra el frame con `renderer.toneMappingExposure`.
- **Luna:** un `RectAreaLight` da la suavidad correcta pero **no proyecta sombras** en three.js. Para la cruz de la ventana usar un `SpotLight` afuera (penumbra ~0.4, `castShadow`, near/far ajustados) y sumar un `RectAreaLight`/`AmbientLight` muy bajo como relleno; o directamente **bakear** el haz y la sombra de los parteluces en un lightmap. El `moon_fill` del frame es un área porque Cycles sí la sombrea.
- **Rebotes:** `HemisphereLight` (sky frío / ground cálido) + los fills de área. En runtime conviene un lightmap/irradiance bake; los rebotes dinámicos son caros y ruidosos.
- **Ventana:** si el piloto adopta la ventana, el cuarto necesita el hueco + marco + parteluces con `castShadow`; si no, el haz se puede falsificar con un cono aditivo (depth fade) y una mancha de luz proyectada.
- **Volumen:** el frame usa `Volume Scatter` (0.002) solo para que el haz tenga cuerpo. En el motor: **no** volumétrico real; un mesh de cono/haz con blending aditivo y un `fog` exponencial muy bajo. El polvo flotante, si va, en partículas baratas.

---

## 2. Materiales

Todo es **Principled BSDF** con detalle 100% procedural en Blender (no hay texture maps en el frame). Para el motor web la recomendación es **bakear** ese detalle a mapas PBR: el ruido procedural en runtime es caro, no se ve igual en WebGL y complica el antialiasing.

### 2.1 Tabla de valores

| Superficie | Base color (sRGB) | Metal | Rough | Coat | Sheen | Detalle procedural | Textura web |
|---|---|---|---|---|---|---|---|
| Pared plaster | `#D3C3AC` / `#C4B199` | 0 | 0.94 | — | — | mottle a 2 escalas + bump fino | 1K albedo + normal + AO |
| Piso roble | `#A07145` / `#6B472A` | 0 | 0.40–0.62 | 0.12 | — | veta estirada (noise 1:8), poros, tono por tablón | 1K albedo + normal + ORM, tileable, UV offset por tablón |
| Madera muebles | `#7A5330` / `#4A2F19` | 0 | 0.42–0.58 | 0.08 | — | veta + poros | 512 albedo/normal/ORM |
| Sábana / colchón | `#D8C8AC` | 0 | 0.93 | — | **1.0 / 0.35** | weave + folds + arrugas grandes (bump) | 1K normal + AO; `MeshPhysicalMaterial.sheen` |
| Manta | `#2F4F79` | 0 | 0.90 | — | **0.9 / 0.35** | mismo sistema, folds más marcados | 1K normal; sheen azul |
| Almohadas | `#CBAE86` | 0 | 0.92 | — | **0.8 / 0.35** | folds + fiber | 1K normal |
| Alfombra | `#1F5A5C` / `#B9A689` | 0 | 0.95 | — | **1.0 / 0.30** | checker de tejido + desgaste | 1K albedo + normal; sheen |
| Plástico ABS (bloques, pelota, vaso) | `#D9A92F`, `#1D6A6E`, `#2C5E9E`, `#C67A2A` | 0 | 0.28–0.30 | **0.35–0.40** | — | orange peel muy fino | 256 normal; `clearcoat` |
| Peluche (pato) | `#D8B23C` | 0 | 0.95 | — | **1.0 / 0.32**, tint `#FFE6A0` | fuzz 3 escalas (46/14/180), tufts, variación de fibra | 512 normal fuzz; sheen; opcional shell |
| Metal pintado (camión) | `#195E66` / `#D6A428` | 0.15–0.45 | 0.32–0.34 | **0.5** | — | micro bump | metalness 0.2, clearcoat 0.5 |
| Riel de acero | `#6E675C` | **0.9** | 0.30 | — | — | — | metalness 0.9; env map |
| Goma (ruedas) | `#121212` | 0 | 0.85 | — | — | bump fino | roughness 0.85 |
| Puerta del depósito | `#241A12` | 0 | 0.42 | 0.20 | — | tablas verticales (wave) + veta | 512 albedo + normal |
| Marco de ventana | `#E4D8C0` | 0 | 0.50 | 0.15 | — | pintura | 512 albedo/normal |
| Pantalla de lámpara | `#E3B35A` + emisión `#FFB05A` | 0 | 0.45 | — | — | — | emissive + bloom |
| Libros | `#8C4A3A`, `#2C5B5E`, `#A57A38`, `#3A5578`, `#5C5C3A` | 0 | 0.60 | — | — | papel | atlas 512 + vertex color |

### 2.2 Procedural (Blender) vs baked (web)

**En Blender (target):**
- Veta de madera: `Object/Position → Mapping (0.45, 7, 0.45) → Noise (scale 4, detail 8, distortion 0.55) → ColorRamp` + bump de poros a 55. El piso usa **world position** para que la veta cruce los tablones; los muebles usan object coords.
- Tela: `Noise` fina (weave 120–170) + `Noise` de folds (2–3) + `Noise` de arrugas (1.5), encadenadas en dos `Bump`. El `Sheen` del Principled es lo que vende el algodón a grazing angle.
- Plush: fuzz `Noise 46` con `Detail 6`, strength 0.8 / distance 0.035, más tufts a 14; sheen 1.0.
- Plástico: `Bump` de orange peel 220, strength 0.05.

**En el motor (recomendado):**
1. Bakear desde la escena look-dev a **1024** para paredes, piso, sábana/manta, alfombra; **512** para madera de muebles, puerta, peluche, normal de plástico y atlas de libros.
2. Empaquetar **ORM** (AO / Roughness / Metalness) en un solo mapa; albedo en `SRGBColorSpace`, normal/ORM en linear. KTX2/Basis si el presupuesto de descarga lo permite.
3. Un material por familia, no por objeto. Los tablones comparten atlas y varían por UV offset / vertex color.
4. `MeshPhysicalMaterial` para tela/peluche (sheen) y plástico/metal pintado (clearcoat). El resto `MeshStandardMaterial`.
5. Para el piso y las paredes se puede mantener un shader triplanar procedural barato (2–3 octavas) si se quiere evitar el atlas; el bake sigue siendo más fiel y más rápido en mobile.

**Lo que el frame no puede mostrar y el motor sí debe agregar:** normal maps de las arrugas reales de la ropa, biseles suaves en los cantos de los muebles, desgaste en esquinas, polvo/AO de contacto, y el peluche con cartas/shell (el pato del frame es la geometría estilizada v1; el fuzz es solo normal + sheen).

---

## 3. Cámara y post

- **Cámara:** 20 mm full-frame (FOV horizontal ≈ 84°, vertical ≈ 53.6° a 16:9), altura **0.55 m** (POV de juguete), f/2.8, foco a ~2.5 m (la cama). El pato del primer plano queda levemente fuera de foco: es intencional.
  - **Por qué 20 mm y no 35:** el cuarto es un diorama de 4.4×3.6 m. Para tener la vía en el primer plano *y* la cama al fondo desde la puerta, un 35 mm a altura de ojo deja la vía abajo del encuadre; el 20 mm a 0.55 m es el que conserva los tres planos (juguetes / vía / cama-ventana) sin recortar la ventana. El 35 mm queda como opción para un plano medio de la cama.
- **Composición:** desde la entrada del cuarto, la vía cruza el primer plano, la cama al fondo, la ventana con la luna arriba y la lámpara como key a la izquierda. El depósito queda a la derecha como masa oscura.
- **Post (Blender compositor):** Glare Bloom (threshold 1.0, strength 0.6, size 0.6) → ColorBalance Lift `(0.985, 1.0, 1.02)` / Gain `(1.035, 1.0, 0.965)` (teal-amber leve) → Lens Distortion (dispersion 0.01) → viñeta radial (0.30, power 1.8) → grano fino (overlay 0.06, sigma 0.055).
- **Tone mapping:** AgX, look *Medium High Contrast*, exposición 1.15.
- **Web:** `AgXToneMapping` (r187) + `renderer.toneMappingExposure`; `UnrealBloomPass` (threshold ~1.0, strength 0.35–0.6, radius 0.6), viñeta y grano en un shader de post; DOF con `BokehPass` solo en cinemáticas (en gameplay se apaga). La cámara de gameplay puede usar 55–60° vertical; el frame usa el vertical de 20 mm para la composición.

---

## 4. Orden de implementación en el motor

1. **Bake** de la escena look-dev (o reconstrucción de los materiales) a mapas PBR; validar el piso y la ropa de cama primero (son los que más se ven).
2. **Rig de luz**: lámpara (PointLight + emisivo), luna (SpotLight con sombra de ventana + relleno), rebotes (HemisphereLight/lightmap), spill de puerta. Sombras PCFSoft 2048; contacto con AO.
3. **Ventana** (si se adopta): hueco + marco + parteluces `castShadow`; cono de haz aditivo; sin volumétrico real.
4. **Post**: bloom, viñeta, grano, grade, tone mapping.
5. **Validación**: render del mismo encuadre en el motor y diff contra el target (color, contraste, lectura de materiales).

## 5. Riesgos / límites

- La geometría v1 es de cajas; el target es una **dirección de materiales y luz**, no un modelo final. Sin normal maps y biseles, el motor no va a verse fotoreal.
- `RectAreaLight` en three.js no sombrea; la cruz de la ventana necesita SpotLight o bake.
- El `sheen` de three.js depende del env map; sin PMREM el algodón/peluche se ven planos.
- La ventana es arquitectura nueva para el frame; si el piloto no la adopta, la luna tiene que entrar por otro lado o falsificarse.
- El pato es el proxy estilizado del build; el peluche "real" necesita cartas/shell o un normal map más agresivo.

## 6. Reproducir

```bash
# 1. Escena base (GLB scratch, sin tocar el GLB del juego)
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
  -P assets/blender/build_toy_bedroom.py -- --no-render --out /tmp/convoy-look/toy-bedroom-src.glb

# 2. Look-dev: importar el GLB, reasignar materiales, cortar la ventana,
#    montar el rig de la tabla 1 y renderizar 1920x1080 / 160 spp / OIDN.
#    (Script de look-dev fuera del repo; los valores exactos están en esta hoja.)
```

Archivos del commit: `assets/shots/look-v2-night-target.png` + este documento. El GLB del juego y `src/index.html` quedan intactos.
