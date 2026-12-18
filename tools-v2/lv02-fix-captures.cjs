#!/usr/bin/env node
/* tools-v2/lv02-fix-captures.cjs — LV-02c before/after captures.
 *
 * Two fixed close poses (sim units, same camera helper as the board):
 *  - chest-old-spot: the exact place the mirrored v2 toy chest sat
 *    (engine 23, 10 = world 1.15, 0.50 m), now an empty stretch of route.
 *  - chest-fixed: the same crate at its v1-side position (engine 23, 24).
 * Also records the live height audit (floor/truck wheels/rail/train).
 *
 * Writes shots/look-v2/LV-02/chest-*.png and fix-captures.json.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');

const POSES = [
  { id: 'chest-old-spot', pos: [0, 22, 10], look: [23, 0, 10], fov: 55,
    note: 'exact mirrored chest centre (engine 23,10); must be clear route' },
  { id: 'chest-fixed', pos: [0, 22, 34], look: [23, 0, 24], fov: 55,
    note: 'chest at the v1-side position (engine 23,24), clear of the route' },
];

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
    const heights = await page.evaluate(() => ({
      floorTop: L1_FLAT.floorTop,
      rugTop: L1_FLAT.rugTop,
      truckY: L1_FLAT.truckY,
      truckPosY: +G.car.pos[1].toFixed(4),
      truckDeviation: +Math.abs(G.car.pos[1] - L1_FLAT.floorTop).toFixed(4),
      tyreGaps: window.__tyreGaps ? window.__tyreGaps.slice() : null,
      railTop: L1_FLAT.railTop,
      trainY: L1_FLAT.trainY,
      trainDeviation: +Math.abs(L1_FLAT.trainY - L1_FLAT.railTop).toFixed(4),
      trainCarY: typeof trainCars !== 'undefined' ? trainCars.map((c) => +c.root.pos[1].toFixed(4)) : null,
    }));
    const shots = [];
    for (const pose of POSES) {
      const info = await page.evaluate((p) => {
        const r = window.__re09PhotoPose(p, { hideTruck: false });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        render();
        return { ...r, room: window.__roomImport ? window.__roomImport.heights : null };
      }, pose);
      const file = path.join(outDir, `${pose.id}.png`);
      await page.screenshot({ path: file });
      shots.push({ ...pose, file: rel(file), ...info });
      console.log('shot', pose.id, info.uniqueColors);
    }
    const result = {
      target: 'src-v2/index.html', viewport: { width: 1280, height: 720, dpr: 1 },
      poses: POSES, shots, heights, errors: errors.summary(),
    };
    fs.writeFileSync(path.join(outDir, 'fix-captures.json'), JSON.stringify(result, null, 2) + '\n');
    console.log('heights', JSON.stringify(heights));
    console.log('WROTE', rel(path.join(outDir, 'fix-captures.json')));
    if (errors.summary().totalErrors) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch((e) => { console.error((e && e.stack) || e); process.exit(1); });
