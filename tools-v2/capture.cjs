#!/usr/bin/env node
/* tools-v2/capture.cjs — LV-01 fixed captures (1280x720, UI hidden).
 *
 * Uses the game's own __re09PhotoPose (the supported way to re-photograph a
 * room): it pauses the sim, sets the camera, renders once and returns the
 * measured frame facts (unique colours, outline counters). Five poses cover
 * the four room corners plus a centre/overview shot.
 *
 * Usage: node tools-v2/capture.cjs [--target src-v2/index.html] [--out shots/look-v2/LV-01]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');

function posesFromBounds(B, car) {
  const x0 = B.innerX[0], x1 = B.innerX[1], z0 = B.innerZ[0], z1 = B.innerZ[1];
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const inset = 10, eye = 24;
  const look = [car[0], 2, car[2]];
  return [
    { id: 'corner-SW', pos: [x0 + inset, eye, z0 + inset], look },
    { id: 'corner-SE', pos: [x1 - inset, eye, z0 + inset], look },
    { id: 'corner-NW', pos: [x0 + inset, eye, z1 - inset], look },
    { id: 'corner-NE', pos: [x1 - inset, eye, z1 - inset], look },
    { id: 'center', pos: [cx, eye + 10, cz - 4], look: [cx, 2, cz + 12] },
  ];
}

(async () => {
  const args = { target: 'src-v2/index.html', out: 'shots/look-v2/LV-01' };
  for (let i = 2; i < process.argv.length; i++) {
    const a = process.argv[i];
    if (a === '--target') args.target = process.argv[++i];
    else if (a === '--out') args.out = process.argv[++i];
  }
  const outDir = path.isAbsolute(args.out) ? args.out : path.join(ROOT, args.out);
  fs.mkdirSync(outDir, { recursive: true });

  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  try {
    const { page, errors } = await newGamePage(browser);
    page.setDefaultTimeout(120000);
    await page.goto(targetUrl(server.origin, args.target), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(900);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(700);

    const { bounds, car } = await page.evaluate(() => ({ bounds: window.__bounds, car: G.car.pos.slice() }));
    const poses = posesFromBounds(bounds, car);
    const shots = [];
    for (const pose of poses) {
      const info = await page.evaluate((p) => {
        const r = window.__re09PhotoPose(p, { hideTruck: false });
        // QA re-photographs teleport the camera; run the same cutaway rule
        // the live frame runs before the next render.
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        render();
        return r;
      }, pose);
      const file = path.join(outDir, `${pose.id}.png`);
      await page.screenshot({ path: file });
      shots.push({ id: pose.id, pose, file: rel(file), ...info });
      console.log(`shot ${pose.id} · uniqueColors ${info.uniqueColors} · outline ${info.outlineCount}/${info.outlinePx}`);
    }
    const stats = await page.evaluate(() => ({
      look: window.__lookStats,
      cut: window.__cutStats,
      room: window.__roomImport ? { ready: window.__roomImport.ready, error: window.__roomImport.error || null } : null,
      canvas: { w: canvas.width, h: canvas.height },
    }));
    const out = { target: args.target, viewport: { width: 1280, height: 720, dpr: 1 }, poses, shots, stats, errors: errors.summary() };
    const json = path.join(outDir, 'captures.json');
    fs.writeFileSync(json, JSON.stringify(out, null, 2) + '\n');
    console.log(`WROTE ${rel(json)}`);
    if (errors.summary().totalErrors) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
