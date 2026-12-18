#!/usr/bin/env node
/* tools-v2/lv02-board.cjs — LV-02 look-dev captures + board inputs.
 * Five fixed bank poses (same camera as LV-01 capture.cjs) plus one hero
 * framing for the night target. Writes 1280x720 PNGs to shots/look-v2/LV-02
 * and captures.json with per-shot stats and the projected truck centre.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');

function posesFromBounds(B, car) {
  const x0 = B.innerX[0], x1 = B.innerX[1], z0 = B.innerZ[0], z1 = B.innerZ[1];
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const look = [cx, 8, cz];
  return [
    { id: 'corner-SW', pos: [x0 + 16, 60, z0 + 16], look },
    { id: 'corner-SE', pos: [x1 - 16, 60, z0 + 16], look },
    { id: 'corner-NW', pos: [x0 + 16, 60, z1 - 16], look },
    { id: 'corner-NE', pos: [x1 - 16, 60, z1 - 16], look },
    { id: 'center', pos: [cx + 4, 36, cz - 30], look: [cx - 14, 10, cz - 4], fov: 68 },
    { id: 'hero', pos: [-38, 26, -34], look: [-4, 6, 8], fov: 62, hero: true },
    // LV-02c: the mirrored chest sat at engine (23,10); after the orientation
    // fix that exact spot is clear route.  The chest now lives at (23,24),
    // on v1's side of the room.
    { id: 'chest-old-spot', pos: [0, 22, 10], look: [23, 0, 10], fov: 55,
      note: 'mirrored chest centre; must be clear route', diagnostic: true },
    { id: 'chest-fixed', pos: [0, 22, 34], look: [23, 0, 24], fov: 55,
      note: 'chest at the v1-side position', diagnostic: true },
  ];
}

(async () => {
  const out = 'shots/look-v2/LV-02';
  const outDir = path.join(ROOT, out);
  fs.mkdirSync(outDir, { recursive: true });
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  try {
    const { page, errors } = await newGamePage(browser);
    page.setDefaultTimeout(120000);
    await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(1000);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(500);
    const { bounds, car } = await page.evaluate(() => ({ bounds: window.__bounds, car: G.car.pos.slice() }));
    const poses = posesFromBounds(bounds, car);
    const shots = [];
    for (const pose of poses) {
      const info = await page.evaluate((p) => {
        const r = window.__re09PhotoPose(p, { hideTruck: false });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        render();
        let carScreen = null;
        try { carScreen = projectToScreen(G.car.pos[0], G.car.pos[1], G.car.pos[2]); } catch (e) {}
        return { ...r, carScreen, v2: window.__v2RoomInfo || null, stats: window.__lookStats || null };
      }, pose);
      const file = path.join(outDir, `${pose.id}.png`);
      await page.screenshot({ path: file });
      shots.push({ id: pose.id, pose, file: rel(file), diagnostic: !!pose.diagnostic, ...info });
      console.log(`shot ${pose.id} colors ${info.uniqueColors} car ${info.carScreen ? info.carScreen.map((v) => v.toFixed(0)) : '?'}`);
    }
    const stats = await page.evaluate(() => ({
      look: window.__lookStats, cut: window.__cutStats, v2: window.__v2RoomInfo,
      room: window.__roomImport ? {
        ready: window.__roomImport.ready, meters: window.__roomImport.meters,
        triangles: window.__roomImport.triangles, drawCalls: window.__roomImport.drawCalls,
        heights: window.__roomImport.heights,
      } : null,
    }));
    const outJson = {
      target: 'src-v2/index.html', viewport: { width: 1280, height: 720, dpr: 1 },
      poses, shots, stats, errors: errors.summary(),
    };
    fs.writeFileSync(path.join(outDir, 'captures.json'), JSON.stringify(outJson, null, 2) + '\n');
    console.log('WROTE', rel(path.join(outDir, 'captures.json')));
    if (errors.summary().totalErrors) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
