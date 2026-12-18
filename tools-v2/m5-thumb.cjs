#!/usr/bin/env node
/* tools-v2/m5-thumb.cjs — stage-select thumbnail, playroom.
 *
 * Same rule as LV-06: the card image is a photograph of the real diorama,
 * taken through __re09PhotoPose (not hand art). Writes
 * assets/rooms/thumbs/toy-playroom-v2.webp at 800x450.
 *
 * Usage: node tools-v2/m5-thumb.cjs
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady } = require('./lib.cjs');

const OUT_DIR = path.join(ROOT, 'shots/look-v2/M5-01');
const POSE = { id: 'stage-thumb-playroom', pos: [0, 50, -38], look: [0, 8, 18], fov: 56 };

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  try {
    await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => startLevel('dust-crossing'));
    await sleep(1500);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(700);
    await page.evaluate((p) => {
      window.__re09PhotoPose(p, { hideTruck: false, hideConvoy: true });
      if (typeof updateCutaway === 'function') updateCutaway(G.cam);
      render();
    }, POSE);
    await sleep(200);
    await page.evaluate(() => render());
    const source = path.join(OUT_DIR, 'stage-thumb-source.png');
    await page.screenshot({ path: source });
    const file = path.join(ROOT, 'assets/rooms/thumbs/toy-playroom-v2.webp');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    execFileSync('cwebp', ['-q', '86', '-resize', '800', '450', source, '-o', file],
      { stdio: ['ignore', 'ignore', 'ignore'] });
    console.log(JSON.stringify({ pose: POSE, source: rel(source), file: rel(file),
      bytes: fs.statSync(file).size }, null, 2));
  } finally {
    await browser.close();
    await server.close();
  }
})();
