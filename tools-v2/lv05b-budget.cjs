#!/usr/bin/env node
/* tools-v2/lv05b-budget.cjs — scene triangle + draw attribution for LV-05b.
 * Sums *unique visible* triangles (not renderer.info, which counts the
 * shadow pass twice) grouped by category, and reports the draw calls the
 * renderer issued for the frame. Read-only diagnostic.
 */
'use strict';
const { startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');

(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  await page.goto(srv.origin + '/src-v2/index.html');
  await waitGameReady(page);
  await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 });
  await page.evaluate(() => {
    startLevel('toy-bedroom');
    G.run.departHold = 0;
    if (G.intro && G.intro.phase === 'scene') { G.intro.t = Math.max(G.intro.t, 1); skipIntroScene(); }
    if (G.onboarding && G.onboarding.active) skipOnboarding();
  });
  await page.waitForTimeout(1200);
  const out = await page.evaluate(() => {
    const cats = {};
    const hero = window.__lookView.heroes;
    const heroRoots = new Set(hero.instances.map((i) => i.root));
    const inHero = (o) => {
      for (let p = o; p; p = p.parent) if (heroRoots.has(p)) return true;
      return false;
    };
    let calls = [];
    for (let f = 0; f < 20; f++) {
      render();
      calls.push(window.__lookStats.calls);
    }
    window.__lookView.scene.traverse((o) => {
      if (!o.isMesh || !o.visible) return;
      const g = o.geometry;
      const t = (g.index ? g.index.count : g.attributes.position.count) / 3;
      let cat = 'room';
      if (inHero(o)) cat = 'heroes';
      else if (o.userData.shell) cat = 'shells';
      else if (o.isPoints) cat = 'points';
      else if (String(o.name).startsWith('blob') || o.material && /blob/i.test(o.material.name || '')) cat = 'blob';
      else if (o.userData.life || String(o.name).match(/dust|ray|curtain|plant/i)) cat = 'life';
      cats[cat] = cats[cat] || { meshes: 0, tris: 0 };
      cats[cat].meshes++;
      cats[cat].tris += t;
    });
    calls.sort((a, b) => a - b);
    return {
      calls: { p50: calls[10], min: calls[0], max: calls[19] },
      trianglesProcessed: window.__lookStats.triangles,
      unique: cats,
      heroDraws: hero.stats.heroDraws,
      heroTris: hero.stats.heroTris,
    };
  });
  out.errors = errors.summary().totalErrors;
  console.log(JSON.stringify(out, null, 2));
  await browser.close();
  await srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
