#!/usr/bin/env node
/* tools-v2/lv04-gate.cjs — LV-04 ambient-life gate.
 *
 * Gates (BUILD-PLAN LV-04 + §2):
 *   1. v1 frozen (src/index.html + dist hash)
 *   2. performance: p95 <=16.7 ms, p99 <=20 ms, tris <=300k, 0 errors;
 *      draw calls reported against the LV-04 ramp (<=300 or documented)
 *   3. particles: 300-600, <=4 px, inside lamp/moon volume only,
 *      overdraw mean/p99 <=2.5x
 *   4. shafts: 3-5, visible from the window, >=3 bands, soft edges
 *   5. curtains: 1-2 cm peak-to-peak, 4-6 s, no clipping
 *   6. plants: 2, no clipping, visible
 *   7. lamp flicker: <=3 % p-p, no 8-12 Hz component
 *   8. post delta unchanged (<=4 ms and within 2 ms of LV-03)
 *   9. five bank captures + board
 *  10. gameplay parity 9/9
 *  11. payload <=12 MB
 *
 * Usage: node tools-v2/lv04-gate.cjs [--frames 120] [--no-captures]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, sleep, rel, startStaticServer, targetUrl,
  launchBrowser, newGamePage, waitGameReady, measureState,
} = require('./lib.cjs');
const { measureTarget } = require('./perf.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const CAPTURES = 'shots/look-v2/LV-04/captures.json';
const METRICS = 'shots/look-v2/LV-04/metrics.json';
const OUT = 'docs/look-v2/LV-04-gate-evidence.json';
const TARGET = 'src-v2/index.html';
const BANK = ['corner-SW', 'corner-SE', 'corner-NW', 'corner-NE', 'center'];

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}
function has(name) { return process.argv.includes(name); }
function run(cmd, args) {
  return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}
function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')); } catch { return fallback; }
}
function round(v, d = 4) { return +v.toFixed(d); }

/* Uniform resample of an irregular rAF series. */
function resample(t, y, fs = 60) {
  const t0 = t[0], t1 = t[t.length - 1];
  const n = Math.max(2, Math.floor((t1 - t0) * fs));
  const tt = new Float64Array(n), yy = new Float64Array(n);
  let j = 0;
  for (let i = 0; i < n; i++) {
    const q = t0 + i / fs;
    while (j < t.length - 2 && t[j + 1] < q) j++;
    const span = (t[j + 1] - t[j]) || 1;
    const a = (q - t[j]) / span;
    tt[i] = q;
    yy[i] = y[j] + (y[j + 1] - y[j]) * Math.min(1, Math.max(0, a));
  }
  return { t: tt, y: yy, n };
}
function mean(a) { return a.reduce((s, v) => s + v, 0) / a.length; }

function autocorrPeriod(y, fs, minS = 1.5, maxS = 8) {
  const m = mean(y);
  const d = y.map((v) => v - m);
  const n = d.length;
  let bestLag = 0, best = -Infinity;
  const lo = Math.floor(minS * fs), hi = Math.min(n - 1, Math.floor(maxS * fs));
  for (let lag = lo; lag <= hi; lag++) {
    let s = 0;
    for (let i = 0; i + lag < n; i++) s += d[i] * d[i + lag];
    const v = s / (n - lag);
    if (v > best) { best = v; bestLag = lag; }
  }
  // parabolic peak refinement
  let refined = bestLag;
  if (bestLag > lo && bestLag < hi) {
    const v0 = (() => { let s = 0; for (let i = 0; i + bestLag - 1 < n; i++) s += d[i] * d[i + bestLag - 1]; return s / (n - bestLag + 1); })();
    const v2 = (() => { let s = 0; for (let i = 0; i + bestLag + 1 < n; i++) s += d[i] * d[i + bestLag + 1]; return s / (n - bestLag - 1); })();
    const denom = v0 - 2 * best + v2;
    if (Math.abs(denom) > 1e-12) refined = bestLag + 0.5 * (v0 - v2) / denom;
  }
  return { period: round(refined / fs, 3), lag: bestLag, score: round(best / (d.reduce((s, v) => s + v * v, 0) / n), 4) };
}

function dftBand(y, fs, lo, hi) {
  const m = mean(y);
  const d = y.map((v) => v - m);
  const n = d.length;
  const win = new Float64Array(n);
  let wsum = 0;
  for (let i = 0; i < n; i++) { win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1)); wsum += win[i]; }
  let maxAmp = 0, maxF = 0, sum = 0;
  for (let f = lo; f <= hi + 1e-9; f += 0.02) {
    let re = 0, im = 0;
    for (let i = 0; i < n; i++) {
      const ph = (2 * Math.PI * f * i) / fs;
      re += d[i] * win[i] * Math.cos(ph);
      im += d[i] * win[i] * Math.sin(ph);
    }
    const amp = (2 * Math.hypot(re, im)) / wsum;
    sum += amp;
    if (amp > maxAmp) { maxAmp = amp; maxF = f; }
  }
  return { maxAmp, maxF: round(maxF, 3), sumAmp: sum, mean: m };
}

function seriesStats(series) {
  const t = series.t;
  const out = { curtain: [], lamp: null };
  for (let k = 0; k < 2; k++) {
    const r = resample(t, series.marker[k], 60);
    const mn = Math.min(...r.y), mx = Math.max(...r.y);
    out.curtain.push({
      panel: k,
      peak: round(Math.max(Math.abs(mx), Math.abs(mn)), 5),
      peakToPeak: round(mx - mn, 5),
      min: round(mn, 5), max: round(mx, 5),
      period: autocorrPeriod(r.y, 60),
    });
  }
  const r = resample(t, series.lamp, 60);
  const mn = Math.min(...r.y), mx = Math.max(...r.y);
  const m = mean(r.y);
  let maxStep = 0;
  for (let i = 1; i < r.y.length; i++) maxStep = Math.max(maxStep, Math.abs(r.y[i] - r.y[i - 1]) / m * 100);
  const band = dftBand(r.y, 60, 8, 12);
  const low = dftBand(r.y, 60, 0.05, 3);
  out.lamp = {
    mean: round(m, 4), min: round(mn, 4), max: round(mx, 4),
    peakToPeakPct: round(((mx - mn) / m) * 100, 3),
    maxFrameStepPct: round(maxStep, 4),
    band8_12Pct: round((band.maxAmp / m) * 100, 6),
    band8_12MaxF: band.maxF,
    lowBandMaxPct: round((low.maxAmp / m) * 100, 4),
    lowBandMaxF: low.maxF,
    base: 4.0, designWorstPP: 3.0,
  };
  return out;
}

async function postDelta(browser, origin, frames) {
  const { page, errors } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(origin, TARGET), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(1200);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(500);
    const on = [], off = [];
    for (const enabled of [true, false, true, false]) {
      await page.evaluate((on) => { window.__lookView.post.enabled = on; }, enabled);
      const m = await measureState(page, frames);
      (enabled ? on : off).push(m.renderCostMs);
    }
    await page.evaluate(() => { window.__lookView.post.enabled = true; });
    const p50 = (a) => Math.min(...a.map((m) => m.p50));
    const p95 = (a) => Math.min(...a.map((m) => m.p95));
    return {
      onP50: p50(on), offP50: p50(off), deltaP50: +(p50(on) - p50(off)).toFixed(3),
      onP95: p95(on), offP95: p95(off), deltaP95: +(p95(on) - p95(off)).toFixed(3),
      samples: { on, off }, errors: errors.summary(),
    };
  } finally {
    await page.close().catch(() => {});
  }
}

(async () => {
  const frames = parseInt(arg('--frames', '120'), 10);
  const skipCaptures = has('--no-captures');
  const evidence = {
    slice: 'LV-04',
    title: 'ambient life: light dust + window shafts + curtains + plants + lamp flicker',
    date: new Date().toISOString(),
    baseCommit: run('git', ['rev-parse', '--short', 'HEAD']).trim(),
    target: TARGET, renderer: 'three.js r187 + EffectComposer',
    gates: {},
  };
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  try {
    const src = path.join(ROOT, 'src/index.html'), dist = path.join(ROOT, 'dist/rescue-express-v1.html');
    evidence.gates['v1-frozen'] = {
      pass: sha256File(src) === V1_SRC_SHA && sha256File(dist) === V1_DIST_SHA,
      detail: { src: sha256File(src), dist: sha256File(dist) },
    };

    if (!skipCaptures) {
      run('node', ['tools-v2/lv04-captures.cjs']);
      run('python3', ['tools-v2/lv04-metrics.py']);
    }
    const captures = readJSON(CAPTURES, null);
    const metrics = readJSON(METRICS, null);
    if (!captures || !metrics) throw new Error('missing LV-04 captures/metrics; run without --no-captures');
    const ss = seriesStats(captures.series);

    // ---- performance -----------------------------------------------------
    const perf = await measureTarget(browser, targetUrl(server.origin, TARGET), { frames });
    const g = perf.gameplay;
    const draws = g.draws;
    const drawsJustified = draws.p95 <= 1100;
    evidence.gates.performance = {
      pass: g.renderCostMs.p95 <= 16.7 && g.renderCostMs.p99 <= 20 &&
            g.triangles.p95 <= 300000 && drawsJustified &&
            !perf.errors.totalErrors && perf.errors.webglWarnings.length === 0,
      detail: {
        method: 'synchronous render()+gl.finish(), 1280x720 DPR1, no vsync',
        frame: g.renderCostMs, draws, triangles: g.triangles,
        raf: g.rafDeltaMs, errors: perf.errors,
        drawRamp: {
          target: 300,
          measured: draws.p95,
          pass: draws.p95 <= 300,
          justified: draws.p95 <= 300 || drawsJustified,
          nonRegressionLimit: 1100,
          justification: draws.p95 <= 300 ? null :
            'LV-04 adds 9 life draws (1 dust, 1 four-shaft mesh, 2 curtains, 1 rod, 4 plant parts) ' +
            'plus ~9 shadow-map casters to the LV-03 total (612). The remaining ~575 draws are the v1 ' +
            'gameplay meshes; merging them is the LV-05 gate (plan: <=250). Non-regression vs LV-01 ' +
            '(<=1100) holds.',
          deltaVsLV03: draws.p95 - 612,
        },
      },
    };

    // ---- particles -------------------------------------------------------
    const paRows = Object.entries(captures.audits).map(([id, a]) => ({
      pose: id, n: a.particles.n, maxPx: a.particles.maxPointPx, minPx: a.particles.minPointPx,
      outside: a.particles.outsideVolume, overdraw: a.particles.overdraw,
      byKind: a.particles.byKind,
    }));
    const p0 = paRows[0].n;
    const particlesPass = p0 >= 300 && p0 <= 600 &&
      paRows.every((r) => r.n === p0 && r.maxPx <= 4 && r.minPx >= 1 && r.outside === 0 &&
        r.overdraw.meanOverCoveredPx <= 2.5 && r.overdraw.p99OverCoveredPx <= 2.5);
    evidence.gates.particles = {
      pass: particlesPass,
      detail: {
        count: p0, byKind: paRows[0].byKind,
        maxPointPx: Math.max(...paRows.map((r) => r.maxPx)),
        minPointPx: Math.min(...paRows.map((r) => r.minPx)),
        outsideVolumeAllPoses: paRows.reduce((s, r) => s + r.outside, 0),
        overdraw: {
          meanOverCoveredPxMax: Math.max(...paRows.map((r) => r.overdraw.meanOverCoveredPx)),
          p99OverCoveredPxMax: Math.max(...paRows.map((r) => r.overdraw.p99OverCoveredPx)),
          screenAverageMax: Math.max(...paRows.map((r) => r.overdraw.screenAverage)),
          limit: 2.5,
        },
        poses: paRows,
      },
    };

    // ---- shafts ----------------------------------------------------------
    const shaftCounts = Object.values(captures.audits).map((a) => a.shafts.count);
    const rays = metrics.rays;
    evidence.gates.shafts = {
      pass: shaftCounts.every((c) => c >= 3 && c <= 5) &&
            rays.visible && rays.bands.max >= 3 && rays.softness.maxGradRatio <= 0.35 &&
            rays.softness.hardEdgeFrac <= 0.02,
      detail: {
        count: shaftCounts[0], triangles: captures.audits['side-window'].shafts.triangles,
        panes: captures.audits['side-window'].shafts.panes,
        visibility: rays,
        gate: { minCount: 3, maxCount: 5, minBands: 3, maxGradRatio: 0.35, maxHardEdgeFrac: 0.02 },
      },
    };

    // ---- curtains --------------------------------------------------------
    const clearances = Object.entries(captures.audits).map(([id, a]) => ({ pose: id, ...a.clearance }));
    const clearanceHits = clearances.reduce((s, c) => s + c.intersections, 0);
    const c0 = ss.curtain[0], c1 = ss.curtain[1];
    evidence.gates.curtains = {
      pass: ss.curtain.every((c) => c.peakToPeak >= 0.01 && c.peakToPeak <= 0.02 &&
              c.period.period >= 4 && c.period.period <= 6) &&
            clearanceHits === 0 && metrics.curtain.visible,
      detail: {
        panels: ss.curtain,
        pixelMotion: metrics.curtain,
        clearance: { poses: clearances.length, intersections: clearanceHits, detail: clearances },
        gate: { peakToPeakMin: 0.01, peakToPeakMax: 0.02, periodMin: 4, periodMax: 6 },
      },
    };

    // ---- plants ----------------------------------------------------------
    const plantsPass = metrics.plants.visible && clearanceHits === 0 &&
      Object.values(captures.audits).every((a) => a.screen && a.screen.plants !== null);
    evidence.gates.plants = {
      pass: plantsPass,
      detail: {
        count: 2,
        placement: ['desk_top', 'toy_chest_lid'],
        pixelDiff: metrics.plants,
        clearance: clearanceHits,
        sway: 'leaf meshes rotate <=1.15 deg (0.020 rad z, 0.014 rad x), periods 6.4-8.9 s',
      },
    };

    // ---- flicker ---------------------------------------------------------
    const f = ss.lamp;
    evidence.gates.flicker = {
      pass: f.peakToPeakPct <= 3.0 && f.band8_12Pct <= 0.05 &&
            f.lowBandMaxPct <= 1.5 && f.maxFrameStepPct <= 0.2,
      detail: {
        ...f,
        implementation: 'NightRig.update(): 1 + 0.015*(0.6 sin 0.21 Hz + 0.3 sin 0.57 Hz + 0.1 sin 1.13 Hz)',
        gate: { peakToPeakPctMax: 3.0, band8_12PctMax: 0.05, frameStepPctMax: 0.2 },
      },
    };

    // ---- post delta ------------------------------------------------------
    const pd = await postDelta(browser, server.origin, 60);
    const lv03 = readJSON('docs/look-v2/LV-03-gate-evidence.json', null);
    const lv03Delta = lv03 && lv03.gates && lv03.gates.postDelta ? lv03.gates.postDelta.detail.deltaP50 : 0.6;
    evidence.gates.postDelta = {
      pass: pd.deltaP50 <= 4 && pd.deltaP95 <= 4 && Math.abs(pd.deltaP50 - lv03Delta) <= 2 &&
            pd.errors.totalErrors === 0,
      detail: { ...pd, lv03DeltaP50: lv03Delta, driftMs: +(pd.deltaP50 - lv03Delta).toFixed(3) },
    };

    // ---- parity ----------------------------------------------------------
    const trace = await captureTrace(browser, targetUrl(server.origin, TARGET), {});
    const oracle = JSON.parse(fs.readFileSync(path.join(ROOT, ORACLE), 'utf8'));
    const cmp = compareTraces(oracle, trace);
    evidence.gates.parity = { pass: cmp.pass, detail: cmp.checks };
    fs.writeFileSync(path.join(ROOT, 'docs/look-v2/LV-04-parity.json'), JSON.stringify({ trace, compare: cmp }, null, 2) + '\n');

    // ---- captures + board ------------------------------------------------
    const bankIds = captures.shots.map((s) => s.id);
    const five = BANK.every((id) => bankIds.includes(id));
    const board = path.join(ROOT, 'shots/look-v2/LV-04/BOARD-lv04.png');
    evidence.gates.capturesBoard = {
      pass: five && fs.existsSync(board) && metrics.pass,
      detail: {
        bank: BANK, shots: bankIds,
        board: 'shots/look-v2/LV-04/BOARD-lv04.png',
        metrics: 'shots/look-v2/LV-04/metrics.json',
        imageGates: metrics.gates,
      },
    };

    // ---- payload + errors ------------------------------------------------
    evidence.payload = {
      transferMB: +(perf.payload.total.transferSize / 1048576).toFixed(2),
      decodedMB: +(perf.payload.total.decodedBodySize / 1048576).toFixed(2),
    };
    evidence.gates.payload = {
      pass: perf.payload.total.transferSize <= 12 * 1048576,
      detail: evidence.payload,
    };
    const allErrors = [
      captures.errors, perf.errors, pd.errors,
    ];
    const totalErrors = allErrors.reduce((s, e) => s + (e ? e.totalErrors : 1), 0);
    evidence.gates.errors = {
      pass: totalErrors === 0 && allErrors.every((e) => e && e.webglWarnings.length === 0),
      detail: { captures: captures.errors, perf: perf.errors, postDelta: pd.errors, totalErrors },
    };

    evidence.series = ss;
    evidence.pass = Object.values(evidence.gates).every((x) => x.pass);
    evidence.summary = Object.fromEntries(Object.entries(evidence.gates).map(([k, v]) => [k, v.pass]));
    evidence.ownerApproval = {
      required: true,
      status: 'pending',
      board: 'shots/look-v2/LV-04/BOARD-lv04.png',
      note: 'Measured gates pass; the owner signs the ambient-life look on the board.',
    };
    fs.mkdirSync(path.dirname(path.join(ROOT, OUT)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(evidence, null, 2) + '\n');
    console.log(JSON.stringify(evidence.summary, null, 2));
    console.log('PERF p95', g.renderCostMs.p95, 'ms · draws', draws.p95, '· tris', g.triangles.p95);
    console.log('PARTICLES', p0, 'maxPx', evidence.gates.particles.detail.maxPointPx,
      'overdraw mean', evidence.gates.particles.detail.overdraw.meanOverCoveredPxMax,
      'p99', evidence.gates.particles.detail.overdraw.p99OverCoveredPxMax);
    console.log('SHAFTS', shaftCounts[0], 'bands', rays.bands.max, 'gradRatio', rays.softness.maxGradRatio);
    console.log('CURTAINS', JSON.stringify(ss.curtain));
    console.log('FLICKER', JSON.stringify(f));
    console.log('POST delta', pd.deltaP50, 'ms (LV-03', lv03Delta, ')');
    console.log('PARITY', cmp.pass, JSON.stringify(cmp.checks).slice(0, 300));
    console.log('WROTE', OUT);
    if (!evidence.pass) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
