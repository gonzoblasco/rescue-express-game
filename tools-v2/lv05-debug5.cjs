#!/usr/bin/env node
'use strict';
const { startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');
(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page } = await newGamePage(browser);
  await page.goto(srv.origin + '/src-v2/index.html');
  await waitGameReady(page);
  await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => { startLevel('toy-bedroom'); });
  await page.waitForTimeout(800);
  const out = await page.evaluate(() => {
    const H = window.__lookView.heroes;
    const inst = H.instances.find(i => i.assetName === 'train-wagon');
    const rows = [];
    inst.root.traverse(o => {
      if (!o.isMesh) return;
      const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox();
      const b = g.boundingBox;
      rows.push({ mat: o.material.name, color: o.material.color.getHexString(),
        size: [b.max.x-b.min.x, b.max.y-b.min.y, b.max.z-b.min.z].map(n=>+n.toFixed(3)),
        verts: g.attributes.position.count });
    });
    return rows;
  });
  console.log(JSON.stringify(out, null, 2));
  await browser.close(); await srv.close();
})().catch(e => { console.error(e); process.exit(1); });
