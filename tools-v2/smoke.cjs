#!/usr/bin/env node
/* tools-v2/smoke.cjs — quick LV-01 boot smoke for src-v2 (not a gate).
 * Usage: node tools-v2/smoke.cjs [--target src-v2/index.html] [--shot shots/look-v2/smoke.png]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, newGamePage } = require('./lib.cjs');

(async () => {
  const args = { target: 'src-v2/index.html', shot: 'shots/look-v2/LV-01-smoke.png' };
  for (let i = 2; i < process.argv.length; i++) {
    const a = process.argv[i];
    if (a === '--target') args.target = process.argv[++i];
    else if (a === '--shot') args.shot = process.argv[++i];
  }
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  try {
    const { page, errors } = await newGamePage(browser);
    page.setDefaultTimeout(90000);
    const url = targetUrl(server.origin, args.target);
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await page.waitForFunction(() => typeof G !== 'undefined', null, { timeout: 45000 });
    await page.waitForFunction(() => window.__lookReady === true, null, { timeout: 45000 });
    await sleep(800);
    const title = await page.evaluate(() => ({
      look: !!window.__lookStats, stats: window.__lookStats,
      room: window.__roomImport ? {
        ready: window.__roomImport.ready, error: window.__roomImport.error || null,
        nodesTotal: window.__roomImport.nodesTotal, meshNodes: window.__roomImport.meshNodes,
        triangles: window.__roomImport.triangles, drawCalls: window.__roomImport.drawCalls,
        heights: window.__roomImport.heights,
      } : null,
      screen: G.screen,
      canvas: { w: canvas.width, h: canvas.height },
      view: !!window.__lookView,
      lookError: window.__lookError || null,
      outlineCount: window.__outlineCount, outlinePx: window.__outlinePx,
    }));
    const shot = path.isAbsolute(args.shot) ? args.shot : path.join(ROOT, args.shot);
    fs.mkdirSync(path.dirname(shot), { recursive: true });
    await page.screenshot({ path: shot });
    console.log(JSON.stringify({ title, errors: errors.summary(), shot: rel(shot) }, null, 2));
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
