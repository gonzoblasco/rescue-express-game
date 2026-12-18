#!/usr/bin/env node
/* tools-v2/lv07-boot.cjs — LV-07: both artifacts must boot with 0 errors.
 *
 * http : dist/v2/index.html over the static server (versioned assets).
 * file : dist/rescue-express-v2.html from file:// (single file, data shim).
 *
 * Usage: node tools-v2/lv07-boot.cjs [--json out.json]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const {
  ROOT, startStaticServer, targetUrl, launchBrowser, newGamePage,
  waitGameReady, sleep, rel,
} = require('./lib.cjs');

async function boot(browser, url, label) {
  const { page, errors } = await newGamePage(browser);
  const t0 = Date.now();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page, 60000);
    const loadMs = Date.now() - t0;
    const state = await page.evaluate(() => ({
      screen: G.screen,
      lookReady: !!window.__lookReady,
      view: !!window.__lookView,
      room: window.__roomImport ? {
        ready: !!window.__roomImport.ready, v2: !!window.__roomImport.v2,
        v2Url: window.__roomImport.v2Url || null, error: window.__roomImport.error || null,
        v2Error: window.__roomImport.v2Error || null,
      } : null,
      heroes: window.__lv05 ? { ready: !!window.__lv05.ready, error: window.__lv05.error || null } : null,
      lookError: window.__lookError || null,
      cutaway: window.__cutStats ? window.__cutStats.sideCounts : null,
    }));
    const shot = `shots/look-v2/LV-07/boot-${label}.png`;
    await page.screenshot({ path: path.join(ROOT, shot) });
    return { label, url, loadMs, state, shot, errors: errors.summary() };
  } finally {
    await page.close().catch(() => {});
  }
}

async function main() {
  const srv = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const out = { schema: 'lv07-boot/1', artifacts: [] };
  try {
    out.artifacts.push(await boot(browser, targetUrl(srv.origin, 'dist/v2/index.html'), 'http'));
    const fileUrl = 'file://' + path.join(ROOT, 'dist/rescue-express-v2.html');
    out.artifacts.push(await boot(browser, fileUrl, 'file'));
    for (const a of out.artifacts) {
      a.pass = !!(a.state && a.state.screen && a.state.view && a.state.room &&
        a.state.room.ready && a.state.room.v2 && a.errors.totalErrors === 0);
    }
    out.pass = out.artifacts.every(a => a.pass);
  } finally {
    await browser.close().catch(() => {});
    await srv.close().catch(() => {});
  }
  const argOut = process.argv.indexOf('--json');
  if (argOut > 0) fs.writeFileSync(path.join(ROOT, process.argv[argOut + 1]), JSON.stringify(out, null, 2) + '\n');
  for (const a of out.artifacts) {
    console.log(`${a.label.padEnd(5)} ${a.pass ? 'PASS' : 'FAIL'} · ${a.loadMs} ms · screen ${a.state.screen} · ` +
      `room v2 ${a.state.room && a.state.room.v2} · heroes ${a.state.heroes && a.state.heroes.ready} · ` +
      `errors ${a.errors.totalErrors} · ${a.shot}`);
    if (a.errors.totalErrors) console.log('  ', JSON.stringify(a.errors).slice(0, 800));
    if (a.state.lookError) console.log('   lookError', a.state.lookError.slice(0, 400));
    if (a.state.room && a.state.room.v2Error) console.log('   v2Error', a.state.room.v2Error.slice(0, 400));
  }
  console.log('BOOT', out.pass ? 'PASS' : 'FAIL');
  if (!out.pass) process.exitCode = 1;
}
main().catch(e => { console.error(e); process.exit(1); });
