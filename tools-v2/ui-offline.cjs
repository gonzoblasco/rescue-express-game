#!/usr/bin/env node
/* tools-v2/ui-offline.cjs — UI-01: the single file, opened from disk.
 *
 * The slice adds an embedded font pair and an inlined icon set; the promise is
 * that the shipped artifact still works with the network unplugged. This opens
 * dist/rescue-express-v2.html over `file://` — no server, no shim — and fails
 * on the first http(s) request the page makes, on a missing font, on an icon
 * that did not render, or on any console/page error.
 *
 * Usage: node tools-v2/ui-offline.cjs [--file dist/rescue-express-v2.html]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, launchBrowser } = require('./lib.cjs');

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}

(async () => {
  const rel = arg('--file', 'dist/rescue-express-v2.html');
  const file = path.join(ROOT, rel);
  const bytes = fs.statSync(file).size;
  const browser = await launchBrowser();
  const out = { file: rel, bytes, requests: [], external: [], errors: [], fonts: {}, icons: 0 };
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    page.on('pageerror', e => out.errors.push(String(e && e.message || e).split('\n')[0]));
    page.on('console', m => { if (m.type() === 'error') out.errors.push(m.text().slice(0, 300)); });
    page.on('request', r => {
      const u = r.url();
      if (/^https?:/i.test(u)) out.external.push(u);
      if (!/^file:|^data:|^blob:/i.test(u)) out.requests.push(u);
    });
    page.setDefaultTimeout(120000);
    await page.goto('file://' + file, { waitUntil: 'load', timeout: 90000 });
    await page.waitForFunction(() => window.__lookReady === true, null, { timeout: 90000 });
    await sleep(1200);

    /* Fraunces is a story serif: it only downloads when a page actually sets
     * type in it, so the check moves to the field guide (a .storyTitle page)
     * instead of asking a title screen made of canvas art. */
    await page.evaluate(() => setScreen('HOW_TO_PLAY'));
    await sleep(900);
    out.howTo = await page.evaluate(() => {
      const t = document.querySelector('#scr-HOW_TO_PLAY .storyTitle');
      const icons = [...document.querySelectorAll('#scr-HOW_TO_PLAY .howIcon svg')];
      return {
        titleFont: t ? getComputedStyle(t).fontFamily : null,
        icons: icons.length,
        painted: icons.filter(s => s.getBoundingClientRect().width > 0).length,
      };
    });

    out.fonts = await page.evaluate(async () => {
      await document.fonts.ready;
      const faces = [...document.fonts].map(f => ({ family: f.family, weight: f.weight, status: f.status }));
      return {
        faces,
        inter: document.fonts.check('700 16px Inter'),
        fraunces: document.fonts.check('600 20px Fraunces'),
        loaded: document.fonts.status,
      };
    });
    await page.evaluate(() => startLevel('toy-bedroom'));
    await sleep(1200);
    out.icons = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll('svg[data-lucide]')];
      const painted = svgs.filter(s => s.getBoundingClientRect().width > 8);
      const hud = [...document.querySelectorAll('#hud svg[data-lucide]')];
      return { total: svgs.length, painted: painted.length, hud: hud.length,
        hudPainted: hud.filter(s => s.getBoundingClientRect().width > 8).length };
    });
    out.screen = await page.evaluate(() => (typeof G !== 'undefined' ? G.screen : null));
  } finally {
    await browser.close();
  }
  out.pass = out.external.length === 0 && out.requests.length === 0 && out.errors.length === 0 &&
    out.fonts.inter === true && out.fonts.fraunces === true &&
    out.fonts.loaded === 'loaded' && out.howTo.painted === 4 && out.howTo.icons === 4 &&
    out.icons.total === 13 && out.icons.hudPainted >= 7;
  console.log(JSON.stringify(out, null, 2));
  if (!out.pass) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
