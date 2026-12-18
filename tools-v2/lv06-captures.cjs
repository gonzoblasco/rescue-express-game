#!/usr/bin/env node
/* tools-v2/lv06-captures.cjs — LV-06 rebrand captures.
 *
 * One shot per menu/HUD state, in two window sizes (1280x720 and 700x360).
 * The states are driven through the game's own API (setScreen, the real
 * results panel), never by faking DOM. The stage-select thumbnail is
 * re-photographed with the game's __re09PhotoPose hook, not drawn.
 *
 * Usage:
 *   node tools-v2/lv06-captures.cjs [--out shots/look-v2/LV-06] [--thumb]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const {
  ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady,
} = require('./lib.cjs');

const SIZES = [
  { id: '1280x720', width: 1280, height: 720 },
  { id: '700x360', width: 700, height: 360 },
];

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}
function has(name) { return process.argv.includes(name); }

async function show(page, screen, opts = {}) {
  await page.evaluate(async ({ screen, results }) => {
    if (typeof setScreen === 'function' && G.screen !== screen) setScreen(screen);
    if (results) {
      G.results = results;
      if (typeof showResultsPanel === 'function') showResultsPanel();
    }
  }, { screen, results: opts.results || null });
  await sleep(opts.wait || 650);
}

async function captureThumb(browser, server, outDir) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
  await waitGameReady(page);
  await page.evaluate(() => { startLevel('toy-bedroom'); });
  await sleep(1600);
  await page.evaluate(() => {
    if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
    G.run.departHold = 0;
  });
  await sleep(700);
  const pose = { id: 'stage-thumb', pos: [0, 34, -17], look: [0, 2, 14], fov: 46 };
  await page.evaluate((p) => {
    window.__re09PhotoPose(p, { hideTruck: false });
    if (typeof updateCutaway === 'function') updateCutaway(G.cam);
    render();
  }, pose);
  const source = path.join(outDir, 'stage-thumb-source.png');
  await page.screenshot({ path: source });
  const file = path.join(ROOT, 'assets/rooms/thumbs/toy-bedroom-v2.webp');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const { execFileSync } = require('child_process');
  execFileSync('cwebp', ['-q', '86', '-resize', '800', '450', source, '-o', file],
    { stdio: ['ignore', 'ignore', 'ignore'] });
  await page.close();
  console.log(`thumb ${rel(file)}`);
  return { pose, source: rel(source), file: rel(file), bytes: fs.statSync(file).size };
}

(async () => {
  const outDir = path.join(ROOT, arg('--out', 'shots/look-v2/LV-06'));
  fs.mkdirSync(outDir, { recursive: true });
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const report = { target: 'src-v2/index.html', sizes: {}, errors: null };
  try {
    if (has('--thumb-only')) {
      report.thumb = await captureThumb(browser, server, outDir);
      const j = path.join(outDir, 'thumb.json');
      fs.writeFileSync(j, JSON.stringify(report, null, 2) + '\n');
      console.log(`WROTE ${rel(j)}`);
      return;
    }
    for (const size of SIZES) {
      const page = await browser.newPage({
        viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1,
      });
      const errs = [];
      page.on('pageerror', e => errs.push(String(e && e.message || e).split('\n')[0]));
      page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
      page.setDefaultTimeout(120000);
      await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
      await waitGameReady(page);
      await sleep(800);

      const shots = [];
      const shot = async (id) => {
        const file = path.join(outDir, `${id}-${size.id}.png`);
        await page.screenshot({ path: file });
        shots.push({ id, file: rel(file) });
        console.log(`shot ${id} ${size.id}`);
      };

      await shot('01-INTRO');

      await show(page, 'MAIN_MENU');
      await shot('02-TITLE');

      await show(page, 'HOW_TO_PLAY');
      await shot('03-HOWTO');

      await show(page, 'SETTINGS');
      await shot('04-SETTINGS');

      await show(page, 'LEVEL_SELECT', { wait: 1700 });
      await shot('05-SELECT');

      const results = {
        score: 18450, medal: 'silver', newBest: true, newMedal: true,
        bestScore: 18450, bestMedal: 'silver',
        contracts: [
          { id: 'rescueAll', label: 'Rescue both toys', met: true },
          { id: 'noSpring', label: 'No spring used', met: false },
        ],
        contractsMet: 1, rescues: 2, rescueTotal: 2,
      };
      await show(page, 'RESULTS', { results, wait: 2200 });
      await shot('06-RESULTS');

      await page.evaluate(() => {
        if (!G.results) return;
        if (typeof startLevel === 'function') startLevel('toy-bedroom');
      });
      await sleep(1000);
      await page.evaluate(() => {
        if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
        G.run.departHold = 0;
      });
      await sleep(900);
      await shot('07-HUD');

      await page.evaluate(() => { if (typeof pauseGame === 'function') pauseGame(); });
      await sleep(500);
      await shot('08-PAUSED');

      report.sizes[size.id] = { shots, errors: errs.slice(0, 20) };
      await page.close();
    }

    /* Re-photograph the real v2 room for the stage card. */
    if (has('--thumb')) report.thumb = await captureThumb(browser, server, outDir);

    const json = path.join(outDir, 'captures.json');
    fs.writeFileSync(json, JSON.stringify(report, null, 2) + '\n');
    console.log(`WROTE ${rel(json)}`);
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
