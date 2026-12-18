# Rescue Express

A toy-train rescue game that runs in the browser: drive a small demolition truck through a child's bedroom at night, clear the track before the toy train arrives, and rescue the stranded toys.

The look is a deliberate hybrid: a photoreal, cinematic night room (PBR materials, warm practical lamp, cold moonlight, depth of field, film grain) with stylized toys living inside it.

## Play

- **Online:** the GitHub Pages build is published from `dist/v2/`.
- **Locally, no server:** open `dist/rescue-express-v2.html` (self-contained, GLB embedded).
- **Locally, with server:** `npx serve dist/v2` (or any static server).

Controls: **WASD** to drive, **Space** to swing the wrecking arm, **Esc** to pause.

## What's in the game

- Two rooms built in Blender and imported at runtime: **Toy Bedroom** and **Playroom**.
- Toy-cast obstacles (book rows, block towers, a drum kit), a wrecking arm with a physical ball, and a train that never stops.
- A room contract with two objectives, bronze/silver/gold medals, and a bittersweet, text-free ending.
- Cinematic post-processing: single ACES tone map, selective bloom, depth of field that always keeps gameplay obstacles in focus, vignette, grain.

## Tech

- Custom game simulation (the original hand-rolled WebGL2 engine is kept as a frozen fallback) rendered through **three.js r187** with PBR materials and an `EffectComposer` post chain.
- Rooms and hero props authored procedurally in **Blender 5.3** (Python scripts, no manual modeling), exported as GLB with baked PBR maps.
- Deterministic build: `npm run build:v2` produces `dist/v2/` plus a self-contained `dist/rescue-express-v2.html`, with a SHA-256 manifest and byte-identical output across runs.

## Build

```bash
npm install
npm run build:v2      # dist/v2 + dist/rescue-express-v2.html
npm run test:look     # harness gates
```

## Known issues

- Some small floor props are decorative and can be driven through; furniture solids collide correctly.
- In the ending tableau the truck overlaps the wrecking ball in one pose.
- Truck/floor luminance contrast is low by design of the night palette; the truck separates from the floor by hue, not luminance.

## License

MIT — see [LICENSE](LICENSE).
