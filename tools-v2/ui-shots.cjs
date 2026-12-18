#!/usr/bin/env node
/* tools-v2/ui-shots.cjs — UI-01 (lucide + GSAP + self-hosted fonts).
 *
 * Captures the two surfaces the slice touches, at both gate viewports, under a
 * fixed tag, so the before/after pair is the same pose and can be diffed:
 *
 *   shots/look-v2/UI-01/<tag>-menu-<size>.png   MAIN_MENU, settled (no hover)
 *   shots/look-v2/UI-01/<tag>-hud-<size>.png    PLAYING on toy-bedroom, 1.2 s in
 *
 * No game file is modified. The screen is driven the same way a player would
 * reach it (Space + Escape for the intro, then startLevel for the HUD pose).
 *
 * Usage: node tools-v2/ui-shots.cjs --tag before|after
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, waitGameReady } = require('./lib.cjs');

const SIZES = [
  { id: '1280x720', width: 1280, height: 720 },
  { id: '700x360', width: 700, height: 360 },
];
const OUT = 'shots/look-v2/UI-01';

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}

(async () => {
  const tag = arg('--tag', 'before');
  fs.mkdirSync(path.join(ROOT, OUT), { recursive: true });
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const out = { tag, ranAt: new Date().toISOString(), shots: [], errors: [] };
  try {
    for (const size of SIZES) {
      const page = await browser.newPage({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1 });
      const errs = [];
      page.on('pageerror', e => errs.push(String(e && e.message || e).split('\n')[0]));
      page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
      page.setDefaultTimeout(120000);
      await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
      await waitGameReady(page);
      await sleep(900);

      // INTRO -> intro scene -> TITLE, like a player skipping
      await page.keyboard.press('Space');
      await sleep(1100);
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => typeof G !== 'undefined' && G.screen === 'MAIN_MENU', null, { timeout: 12000 });
      // let any entry motion finish; the shot is the settled page
      await sleep(1400);
      await page.mouse.move(2, 2); // no hover on a button
      await sleep(120);
      let file = path.join(OUT, `${tag}-menu-${size.id}.png`);
      await page.screenshot({ path: path.join(ROOT, file) });
      out.shots.push({ surface: 'menu', size: size.id, file: rel(path.join(ROOT, file)) });

      await page.evaluate(() => { startLevel('toy-bedroom'); });
      await sleep(1200);
      await page.evaluate(() => {
        if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
        G.run.departHold = 0;
      });
      await sleep(1400);
      file = path.join(OUT, `${tag}-hud-${size.id}.png`);
      await page.screenshot({ path: path.join(ROOT, file) });
      out.shots.push({ surface: 'hud', size: size.id, file: rel(path.join(ROOT, file)) });

      out.errors.push({ size: size.id, errors: errs });
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  const evidence = path.join(ROOT, `docs/look-v2/UI-01-shots-${tag}.json`);
  fs.writeFileSync(evidence, JSON.stringify(out, null, 2) + '\n');
  const bad = out.errors.reduce((n, e) => n + e.errors.length, 0);
  console.log(JSON.stringify({ ok: bad === 0, tag, shots: out.shots.length, errors: bad, evidence }, null, 2));
  if (bad) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
