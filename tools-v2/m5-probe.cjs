#!/usr/bin/env node
/* tools-v2/m5-probe.cjs — M5-01 probe: boot, enter the playroom, report state.
 * Usage: node tools-v2/m5-probe.cjs [--shot shots/look-v2/M5-01/playroom-probe.png]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady, installProbe, readFrameStats } = require('./lib.cjs');

function arg(n, d) { const i = process.argv.indexOf(n); return i >= 0 ? process.argv[i + 1] : d; }

(async () => {
  const shot = arg('--shot', 'shots/look-v2/M5-01/playroom-probe.png');
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  page.on('console', (m) => { if (m.type() === 'error') console.log('[console]', m.text().slice(0, 240)); });
  page.on('pageerror', (e) => console.log('[pageerror]', String(e && e.stack || e).slice(0, 400)));
  const out = {};
  try {
    await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    out.boot = await page.evaluate(() => ({
      preload: window.__roomPreload, rooms: Object.keys((window.__rooms || {}).rooms || {}),
      room: window.__roomImport && {
        id: window.__roomImport.roomId, nodes: window.__roomImport.nodesTotal,
        tris: window.__roomImport.triangles, meshes: window.__roomImport.meshNodes,
        heights: window.__roomImport.heights, inner: window.__roomImport.inner,
        v2: !!window.__roomImport.v2, v2Error: window.__roomImport.v2Error || null,
        manifest: window.__roomImport.manifest && {
          solids: window.__roomImport.manifest.solids.map((s) => s.id),
          overhead: window.__roomImport.manifest.overhead.map((s) => s.id),
          decor: window.__roomImport.manifest.decor.map((s) => s.id),
          unclassified: window.__roomImport.manifest.unclassified,
        },
      },
      v2Rooms: window.__v2RoomsInfo ? Object.keys(window.__v2RoomsInfo) : null,
    }));
    await page.evaluate(() => startLevel('dust-crossing'));
    await sleep(1800);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(800);
    await installProbe(page);
    await page.evaluate(() => { for (let i = 0; i < 3; i++) render(); });
    out.play = await page.evaluate(() => ({
      screen: G.screen, level: G.level.data.id, look: G.level.data.look,
      glb: isGLBRoom(), roomId: GLB_ROOM.roomId,
      bounds: window.__bounds,
      clamp: [GLB_ROOM.clampXMin, GLB_ROOM.clampXMax, GLB_ROOM.clampZMin, GLB_ROOM.clampZMax],
      inner: GLB_ROOM.inner, plinth: GLB_ROOM.plinth,
      solids: (GLB_ROOM.manifest && GLB_ROOM.manifest.solids || []).map((s) => s.id),
      unclassified: (GLB_ROOM.manifest && GLB_ROOM.manifest.unclassified) || [],
      roomInfo: window.__v2RoomInfo,
      v2Room: window.__v2Room && window.__v2Room.id,
      cars: G.car.pos.slice(), carY: G.car.pos[1],
      trainY: L1_FLAT.trainY, truckY: L1_FLAT.truckY, rugTop: L1_FLAT.rugTop,
      cam: G.cam.pos.slice(),
      obstacles: obstacles.length, convoy: convoy.length,
    }));
    out.frame = await readFrameStats(page);
    await page.screenshot({ path: path.join(ROOT, shot) });
    out.errors = errors.summary();
    out.shot = rel(path.join(ROOT, shot));
  } finally {
    console.log(JSON.stringify(out, null, 2));
    await browser.close();
    await server.close();
  }
})();
