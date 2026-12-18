#!/usr/bin/env node
/* tools-v2/m5-captures.cjs — M5-01 playroom captures + look board inputs.
 *
 * Drives the real scene through the game's own __re09PhotoPose hook (the only
 * supported way to photograph a room): 1 gameplay frame with the HUD, 5 fixed
 * poses for the night-look metrics, 1 top pose for the diorama read, and a
 * target board built from the reference night photograph.
 *
 * Output: shots/look-v2/M5-01/*.png + captures.json
 * Usage: node tools-v2/m5-captures.cjs
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady } = require('./lib.cjs');

const OUT = path.join(ROOT, 'shots/look-v2/M5-01');

const POSES = [
  { id: 'center', pos: [0, 34, -34], look: [0, 6, 17], fov: 50 },
  { id: 'corner-NW', pos: [-46, 30, -34], look: [0, 4, 17], fov: 50 },
  { id: 'corner-NE', pos: [46, 30, -34], look: [0, 4, 17], fov: 50 },
  { id: 'corner-SW', pos: [-46, 30, 66], look: [0, 4, 17], fov: 50 },
  { id: 'corner-SE', pos: [46, 30, 66], look: [0, 4, 17], fov: 50 },
  { id: 'top', pos: [0, 76, 20], look: [0, 0, 17], fov: 55, diagnostic: false },
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  const data = { target: 'src-v2/index.html', room: 'toy-playroom', shots: [] };
  try {
    await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => startLevel('dust-crossing'));
    await sleep(1600);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(900);

    // gameplay frame with the HUD, plus the truck's screen position for the
    // contrast measurement
    const playing = path.join(OUT, 'PLAYING.png');
    const carScreen = await page.evaluate(() => {
      const p = projectToScreen(G.car.pos[0], G.car.pos[1] + 1.2, G.car.pos[2]);
      return p && [Math.round(p[0]), Math.round(p[1])];
    });
    await page.screenshot({ path: playing });
    data.shots.push({ id: 'PLAYING', file: path.relative(ROOT, playing), carScreen,
      source: 'live playroom gameplay (HUD on)' });

    for (const pose of POSES) {
      const file = path.join(OUT, `${pose.id}.png`);
      await page.evaluate((p) => {
        window.__re09PhotoPose(p, { hideTruck: false, hideConvoy: false });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        render();
      }, pose);
      await sleep(220);
      await page.evaluate(() => { render(); });
      await page.screenshot({ path: file });
      data.shots.push({ id: pose.id, file: path.relative(ROOT, file),
        pose, diagnostic: !!pose.diagnostic, source: '__re09PhotoPose' });
    }
    data.errors = errors.summary();
    data.roomStats = await page.evaluate(() => ({
      rooms: window.__v2RoomsInfo || null,
      active: window.__v2Room && window.__v2Room.id,
      import: window.__roomImport && {
        roomId: window.__roomImport.roomId, tris: window.__roomImport.triangles,
        meshes: window.__roomImport.meshNodes, inner: window.__roomImport.inner,
        manifest: window.__roomImport.manifest && {
          solids: window.__roomImport.manifest.solids.map((s) => s.id),
          overhead: window.__roomImport.manifest.overhead.map((s) => s.id),
          decor: window.__roomImport.manifest.decor.map((s) => s.id),
          unclassified: window.__roomImport.manifest.unclassified,
        },
      },
    }));
    fs.writeFileSync(path.join(OUT, 'captures.json'), JSON.stringify(data, null, 2) + '\n');
    console.log(JSON.stringify({ shots: data.shots.map((s) => s.id), errors: data.errors }, null, 2));
  } finally {
    await browser.close();
    await server.close();
  }
})();
