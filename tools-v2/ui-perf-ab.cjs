#!/usr/bin/env node
/* tools-v2/ui-perf-ab.cjs — UI-01: prove the UI slice does not touch the loop.
 *
 * The gate for this slice is "p95 unchanged". A single absolute number cannot
 * say that: the machine drifts between runs. So this measures the SAME page in
 * two roots, alternating A,B,A,B, and reports the p95 of the render()+finish()
 * loop under the same load:
 *
 *   A = a git worktree of the commit under test (the before side)
 *   B = the working tree (the after side)
 *
 * Both are driven into the same pose (toy-bedroom, depart hold released, 1.4 s
 * settle) with the same probe. The metric is the same one lv06-gate uses.
 *
 * Usage: node tools-v2/ui-perf-ab.cjs --a <rootA> --b <rootB> [--frames 180] [--rounds 2]
 */
'use strict';
const path = require('path');
const fs = require('fs');
const { startStaticServer, targetUrl, launchBrowser, waitGameReady, measureState, sleep } = require('./lib.cjs');

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}

async function measure(root, frames) {
  const server = await startStaticServer(path.resolve(root));
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    const errs = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e).split('\n')[0]));
    page.setDefaultTimeout(120000);
    await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(1200);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(1400);
    const perf = await measureState(page, frames);
    const out = {
      p50: perf.renderCostMs.p50, p95: perf.renderCostMs.p95, p99: perf.renderCostMs.p99,
      rafP95: perf.rafDeltaMs.p95, mean: perf.renderCostMs.mean, frames, errors: errs,
    };
    await page.close();
    return out;
  } finally {
    await browser.close();
    server.close();
  }
}

(async () => {
  const A = arg('--a'), B = arg('--b'), frames = parseInt(arg('--frames', '180'), 10);
  const rounds = parseInt(arg('--rounds', '2'), 10);
  if (!A || !B) throw new Error('usage: --a <rootA> --b <rootB>');
  const runs = { a: [], b: [] };
  for (let i = 0; i < rounds; i++) {
    runs.a.push(await measure(A, frames));
    runs.b.push(await measure(B, frames));
  }
  const med = xs => { const s = [...xs].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  const sum = r => ({
    p95: med(r.map(x => x.p95)), p50: med(r.map(x => x.p50)), p99: med(r.map(x => x.p99)),
    rafP95: med(r.map(x => x.rafP95)),
  });
  const a = sum(runs.a), b = sum(runs.b);
  const report = {
    frames, rounds, a: { root: A, runs: runs.a, median: a }, b: { root: B, runs: runs.b, median: b },
    deltaP95Ms: +(b.p95 - a.p95).toFixed(2),
    deltaPct: +(((b.p95 - a.p95) / a.p95) * 100).toFixed(1),
    pass: Math.abs(b.p95 - a.p95) <= 1.0 && b.p95 <= 16.7,
    errors: [...runs.a, ...runs.b].flatMap(r => r.errors),
  };
  const out = arg('--out', 'docs/look-v2/UI-01-perf-ab.json');
  fs.writeFileSync(out, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
  if (!report.pass) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
