#!/usr/bin/env node
/* temporary hero integration probe */
'use strict';
const { startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');
(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  page.on('console', m => { if (m.type() === 'error') console.log('PAGEERR', m.text()); });
  await page.goto(srv.origin + '/src-v2/index.html');
  await waitGameReady(page);
  await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => { startLevel('toy-bedroom'); });
  await page.waitForTimeout(1400);
  const out = await page.evaluate(() => {
    const v = window.__lookView;
    return {
      lv05: window.__lv05 && { ready: window.__lv05.ready, error: window.__lv05.error, stats: window.__lv05.stats, shells: window.__lv05.shells, rim: window.__lv05.rim, outline: window.__lv05.outline },
      stats: window.__lookStats,
      instances: v.heroes.instances.length,
      visibleInstances: v.heroes.instances.filter(i => i.root.visible).length,
      visibleHeroMeshes: (() => { let n = 0; for (const i of v.heroes.instances) if (i.root.visible) i.root.traverse(o => { if (o.isMesh && o.visible) n++; }); return n; })(),
      blobs: v.heroes.contactShadows.filter(b => b.visible).length,
      car: !!G.car, level: G.level && G.level.id,
    };
  });
  console.log(JSON.stringify({ ...out, errors: errors.summary() }, null, 2));
  await page.screenshot({ path: 'shots/look-v2/LV-05/probe.png' });
  await browser.close(); await srv.close();
})().catch(e => { console.error(e); process.exit(1); });
