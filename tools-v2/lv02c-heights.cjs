#!/usr/bin/env node
/* tools-v2/lv02c-heights.cjs — LV-02c height audit + profile captures.
 *
 * Measures, on the real src-v2 game with the v2 room loaded:
 *  - the display truck's wheels against the v2 GLB floor (<= 0.02 m),
 *  - the game truck root vs L1_FLAT.floorTop and the per-wheel tyre gaps,
 *  - the train roots vs L1_FLAT.railTop and the v2 GLB rail top.
 * Also takes side-profile shots of the truck and the lead train car so the
 * contact patches are visible, not just numbers.
 *
 * Writes shots/look-v2/LV-02/profile-truck.png, profile-train.png and
 * docs/look-v2/LV-02c-heights.json.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');
const { corridorReport } = require('./lv02-corridor.cjs');

const U = 0.05; // sim unit -> metres

(async () => {
  const outDir = path.join(ROOT, 'shots/look-v2/LV-02');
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
    await sleep(1200);

    const probe = await page.evaluate(() => {
      const car = G.car.pos.slice();
      const train = typeof trainCars !== 'undefined'
        ? trainCars.map((c) => ({ pos: c.root.pos.slice(), heading: c.root.rot[1] })) : [];
      const h = window.__roomImport && window.__roomImport.heights;
      const gaps = window.__tyreGaps ? window.__tyreGaps.slice() : [];
      return {
        room: window.__roomImport ? { ready: window.__roomImport.ready, heights: h } : null,
        car, heading: G.car.heading,
        train,
        tyreGaps: gaps,
        maxTyreGap: gaps.length ? Math.max(...gaps.map((g) => Math.abs(g))) : null,
      };
    });

    const geo = corridorReport().heights;
    const h = probe.room && probe.room.heights ? probe.room.heights : {};
    const carGapM = Math.abs(probe.car[1] - h.floorTop) * U;
    const trainGapM = Math.abs(h.trainY - h.railTop) * U;
    const trainCarGapM = probe.train.length
      ? Math.max(...probe.train.map((t) => Math.abs(t.pos[1] - h.trainY))) * U : null;
    const v2FloorVsGameM = Math.abs(geo.floorTop - h.floorTop * U);
    const v2RailVsGameM = Math.abs(geo.railTop - h.railTop * U);
    const maxTyreGapM = probe.maxTyreGap === null ? null : probe.maxTyreGap * U;

    const heights = {
      gate: 'LV-02c heights',
      pass: geo.truckGrounded
        && (maxTyreGapM === null || maxTyreGapM <= 0.02)
        && carGapM <= 0.02
        && trainGapM <= 0.02
        && (trainCarGapM === null || trainCarGapM <= 0.02)
        && v2FloorVsGameM <= 0.002
        && v2RailVsGameM <= 0.002,
      units: 'metres unless noted; game heights are sim units x 0.05',
      v2Glb: geo,
      game: {
        floorTop: h.floorTop, rugTop: h.rugTop,
        sleeperTop: h.sleeperTop, railTop: h.railTop,
        truckY: h.truckY, trainY: h.trainY,
        carY: +probe.car[1].toFixed(4),
        carGapM: +carGapM.toFixed(4),
        tyreGapsSim: probe.tyreGaps,
        maxTyreGapM: maxTyreGapM === null ? null : +maxTyreGapM.toFixed(4),
        trainCarsY: probe.train.map((t) => +t.pos[1].toFixed(4)),
        trainGapM: +trainGapM.toFixed(4),
        trainCarGapM: trainCarGapM === null ? null : +trainCarGapM.toFixed(4),
        v2FloorVsGameM: +v2FloorVsGameM.toFixed(4),
        v2RailVsGameM: +v2RailVsGameM.toFixed(4),
      },
      thresholds: { wheelFloorGapM: 0.02, trainRailGapM: 0.02 },
    };

    const poses = [
      {
        id: 'profile-truck',
        // side of the truck (perpendicular to its heading), not behind it
        pos: [
          probe.car[0] + Math.cos(probe.heading) * 20,
          probe.car[1] + 5,
          probe.car[2] - Math.sin(probe.heading) * 20,
        ],
        look: [probe.car[0], probe.car[1] + 1.2, probe.car[2]],
        fov: 52,
        note: 'side profile: all four tyres on the v2 floor',
      },
    ];
    if (probe.train.length) {
      const t = probe.train[0];
      poses.push({
        id: 'profile-train',
        pos: [
          t.pos[0] + Math.cos(t.heading) * 20,
          t.pos[1] + 5,
          t.pos[2] - Math.sin(t.heading) * 20,
        ],
        look: [t.pos[0], t.pos[1] + 1.2, t.pos[2]],
        fov: 52,
        note: 'lead train car on the rail heads (L1_FLAT.railTop)',
      });
    }

    const shots = [];
    for (const pose of poses) {
      const info = await page.evaluate((p) => {
        const r = window.__re09PhotoPose(p, { hideTruck: false });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        render();
        return r;
      }, pose);
      const file = path.join(outDir, `${pose.id}.png`);
      await page.screenshot({ path: file });
      shots.push({ ...pose, file: rel(file), uniqueColors: info.uniqueColors });
      console.log('shot', pose.id, 'colors', info.uniqueColors);
    }

    const result = {
      target: 'src-v2/index.html',
      viewport: { width: 1280, height: 720, dpr: 1 },
      heights,
      shots,
      errors: errors.summary(),
    };
    fs.writeFileSync(path.join(ROOT, 'docs/look-v2/LV-02c-heights.json'), JSON.stringify(result, null, 2) + '\n');
    console.log('heights', JSON.stringify(heights.game));
    console.log('v2Glb', JSON.stringify(heights.v2Glb));
    console.log(heights.pass ? 'HEIGHTS PASS' : 'HEIGHTS FAIL');
    console.log('WROTE docs/look-v2/LV-02c-heights.json');
    if (!heights.pass || errors.summary().totalErrors) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch((e) => { console.error((e && e.stack) || e); process.exit(1); });
