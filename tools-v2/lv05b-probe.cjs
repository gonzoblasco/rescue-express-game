#!/usr/bin/env node
/* tools-v2/lv05b-probe.cjs — LV-05b diagnostic probe.
 * Boots src-v2, starts L1, reports draw calls, hero stats, obstacle/rescue
 * instance counts and console errors. Not a gate; used while building.
 * Usage: node tools-v2/lv05b-probe.cjs [--wait 1200]
 */
'use strict';
const { startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');

(async () => {
  const i = process.argv.indexOf('--wait');
  const wait = i >= 0 ? Number(process.argv[i + 1]) : 1200;
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  await page.goto(srv.origin + '/src-v2/index.html');
  await waitGameReady(page);
  const heroReady = await page.waitForFunction(() => window.__lv05 && (window.__lv05.ready || window.__lv05.error), null, { timeout: 30000 }).then(() => true).catch(() => false);
  const info = await page.evaluate(() => ({
    ready: window.__lv05 && window.__lv05.ready,
    error: window.__lv05 && window.__lv05.error,
    assets: window.__lv05 && Object.keys(window.__lv05.assets || {}),
  }));
  await page.evaluate(() => {
    startLevel('toy-bedroom');
    G.run.departHold = 0;
    if (G.intro && G.intro.phase === 'scene') { G.intro.t = Math.max(G.intro.t, 1); skipIntroScene(); }
    if (G.onboarding && G.onboarding.active) skipOnboarding();
  });
  await page.waitForTimeout(wait);
  const stats = await page.evaluate(() => {
    const hv = window.__lv05 || {};
    const inst = (hv.instancesMeta || null);
    return {
      look: window.__lookStats,
      hero: hv.stats,
      boxes: hv.boxes ? hv.boxes() : null,
      obstacles: (typeof obstacles !== 'undefined') ? obstacles.map((o) => ({ kind: o.kind, standing: !!o.standing, visible: !!(o.node && o.node.visible) })) : null,
      rescues: (typeof rescues !== 'undefined') ? rescues.map((r) => ({ done: !!r.done, visible: !!(r.node && r.node.visible) })) : null,
    };
  });
  const errSum = errors.summary();
  console.log(JSON.stringify({ heroReady, info, stats, errors: errSum }, null, 2));
  await browser.close();
  await srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
