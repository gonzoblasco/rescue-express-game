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
  await page.waitForTimeout(900);
  const out = await page.evaluate(() => {
    const v = window.__lookView;
    const rows = [];
    v.scene.traverse(o => {
      if (!o.isMesh || !o.visible) return;
      const g = o.geometry;
      if (!g.boundingBox) g.computeBoundingBox();
      const b = g.boundingBox;
      const e = o.matrixWorld.elements;
      const sx = Math.hypot(e[0],e[1],e[2]), sy = Math.hypot(e[4],e[5],e[6]), sz = Math.hypot(e[8],e[9],e[10]);
      const size = [ (b.max.x-b.min.x)*sx, (b.max.y-b.min.y)*sy, (b.max.z-b.min.z)*sz ];
      const max = Math.max(...size);
      if (max > 0.35) {
        const c = o.material && o.material.color ? o.material.color.getHexString() : '';
        rows.push({ name: o.name, hero: !!o.userData.hero, shell: !!o.userData.shell, max: +max.toFixed(3), size: size.map(n=>+n.toFixed(3)), color: c, pos: [+e[12].toFixed(2),+e[13].toFixed(2),+e[14].toFixed(2)] });
      }
    });
    return rows;
  });
  console.log(JSON.stringify(out, null, 2));
  await browser.close(); await srv.close();
})().catch(e => { console.error(e); process.exit(1); });
