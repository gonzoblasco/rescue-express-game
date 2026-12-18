# UI stack decision (2026-12-18)

Owner opened the stack: PixiJS, Tailwind, es-module-shims, lucide, GSAP, web fonts are available.
Decision below is per piece, with the cost that justifies it.

## Adopted

- **lucide** — replaces 12 hand-drawn inline SVGs in the HUD/menus with one consistent icon set, imported per icon (tree-shaken). Zero visual risk, small bundle delta.
- **GSAP** — menu/page transitions, logo reveal and ending beats. CSS keyframes cannot orchestrate sequences with overlap/stagger cleanly. Use the core only (no plugins), tree-shaken.
- **Web fonts, self-hosted** — story serif (Fraunces) for narrative surfaces, UI sans (Inter) for HUD/controls, both SIL OFL, subset and embedded so the single-file build keeps working offline. No Google Fonts at runtime.

## Rejected (with reason)

- **PixiJS** — 2D renderer. The game is 3D (three.js) with a DOM HUD; a second renderer adds complexity without covering anything three doesn't. Revisit only if a 2D mini-game or a canvas-based HUD becomes necessary.
- **Tailwind** — the UI is bespoke (storybook pages, brass rules, layered plates). Migrating is a rewrite for little gain. Acceptable for brand-new screens built from scratch.
- **es-module-shims** — the build bundles with esbuild; a shim would exist for import maps we do not use. Revisit only if the dev flow moves to import maps.

## Gates for the UI slice

1. 0 console/page errors; navigation unchanged (9/9 per viewport).
2. Text contrast ≥ 4.5:1 still measured on pixels.
3. Bundle delta reported; single-file build still opens from `file://`.
4. p95 frame time unchanged (UI must not touch the render loop).
5. Icons: no hand-drawn leftovers; fonts: no network font requests.
