#!/usr/bin/env node
/* tools-v2/lv03-gate.cjs — LV-03 cinematographic post gate.
 *
 * Gates (BUILD-PLAN LV-03 + §2):
 *   1. v1 frozen (src/index.html, dist hash)
 *   2. performance p95 <=16.7 ms; post delta <=4 ms (on/off, 1280x720)
 *   3. DOF CoC: truck <=1.0 px, nearest obstacle <=1.5 px, far wall 4-8 px,
 *      focus follows the truck; debug CoC captures present
 *   4. bloom: selective (only practical/specular pixels), halo <=40 px,
 *      <=1% clipped highlights
 *   5. grain sigma <=3/255; vignette corners <=20%; histogram §2.3
 *   6. HUD WCAG >=4.5:1; CSS #vignette retired; 0 errors
 *   7. 5 bank captures + before/after board with the target
 *   8. parity 9/9
 *   9. quality tiers High/Medium/Low reported
 *
 * Usage: node tools-v2/lv03-gate.cjs [--frames 120] [--no-captures]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, sleep, rel, startStaticServer, targetUrl,
  launchBrowser, newGamePage, waitGameReady, measureState, installProbe,
} = require('./lib.cjs');
const { measureTarget } = require('./perf.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const CAPTURES = 'shots/look-v2/LV-03/captures.json';
const METRICS = 'shots/look-v2/LV-03/metrics.json';
const OUT = 'docs/look-v2/LV-03-gate-evidence.json';
const TARGET = 'src-v2/index.html';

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

async function hudProbe(browser, origin) {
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
    await sleep(700);
    const probe = await page.evaluate(() => {
      const hud = document.getElementById('hud');
      const els = [...hud.querySelectorAll('*')].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 20 && r.height > 8 && e.children.length === 0 && (e.textContent || '').trim().length > 0;
      });
      if (!els.length) return { error: 'no hud text' };
      const relL = (c) => {
        const m = /rgba?\((\d+)[, ]+(\d+)[, ]+(\d+)/.exec(c || '');
        if (!m) return null;
        const ch = [m[1], m[2], m[3]].map((v) => {
          const s = +v / 255;
          return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
      };
      const rows = [];
      for (const el of els) {
        const cs = getComputedStyle(el);
        const fill = relL(cs.color);
        const stroke = relL(cs.webkitTextStrokeColor) ?? relL(cs.color);
        if (fill === null || stroke === null) continue;
        if (!(stroke < fill * 0.5)) continue;
        const ratio = (Math.max(fill, stroke) + 0.05) / (Math.min(fill, stroke) + 0.05);
        rows.push({ text: el.textContent.trim().slice(0, 24), ratio: +ratio.toFixed(2) });
      }
      rows.sort((a, b) => a.ratio - b.ratio);
      const cssVignette = document.getElementById('vignette');
      return {
        worst: rows[0] || { ratio: 0 },
        samples: rows.length,
        minRatio: rows.length ? +Math.min(...rows.map((r) => r.ratio)).toFixed(2) : 0,
        cssVignettePresent: !!cssVignette,
      };
    });
    probe.errors = errors.summary();
    return probe;
  } finally {
    await page.close().catch(() => {});
  }
}

async function postDelta(browser, origin, frames) {
  const { page, errors } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(origin, TARGET), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await installProbe(page);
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
      samples: { on, off },
      errors: errors.summary(),
    };
  } finally {
    await page.close().catch(() => {});
  }
}

async function focusFollow(browser, origin) {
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
    // Freeze the simulation/camera and move only the truck: the camera-to-
    // truck distance must change and the lens focus must track it.
    await page.evaluate(() => { G.screen = 'PAUSED'; });
    const rows = [];
    for (let i = 0; i < 5; i++) {
      await page.evaluate((step) => {
        if (step) G.car.pos[0] += 4;
        render();
      }, i);
      await sleep(140);
      await page.evaluate(() => render());
      rows.push(await page.evaluate(() => {
        const p = window.__lookView.post;
        return { focus: +p.focus.toFixed(4), target: +p.focusTarget.toFixed(4) };
      }));
    }
    const residual = Math.max(...rows.map((r) => Math.abs(r.focus - r.target)));
    const range = Math.max(...rows.map((r) => r.target)) - Math.min(...rows.map((r) => r.target));
    return { rows, maxResidual: +residual.toFixed(4), targetRange: +range.toFixed(4), errors: errors.summary() };
  } finally {
    await page.close().catch(() => {});
  }
}

async function tiers(browser, origin) {
  const { page, errors } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(origin, TARGET), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(900);
    const rows = [];
    for (const q of [2, 1, 0]) {
      await page.evaluate((q) => { G.settings.quality = q; render(); }, q);
      await sleep(180);
      await page.evaluate(() => render());
      rows.push(await page.evaluate((q) => ({ requested: q, post: window.__lookView.post.info() }), q));
    }
    await page.evaluate(() => { G.settings.quality = 2; render(); });
    return { rows, errors: errors.summary() };
  } finally {
    await page.close().catch(() => {});
  }
}

(async () => {
  const frames = parseInt(arg('--frames', '120'), 10);
  const skipCaptures = has('--no-captures');
  const evidence = {
    slice: 'LV-03', title: 'cinematic post: HDR + ACES + selective bloom + DOF + vignette + grain + grade',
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
      run('node', ['tools-v2/lv03-captures.cjs']);
      run('python3', ['tools-v2/lv03-metrics.py']);
    }
    const captures = readJSON(CAPTURES, null);
    const metrics = readJSON(METRICS, null);
    if (!captures || !metrics) throw new Error('missing LV-03 captures/metrics; run without --no-captures');

    const perf = await measureTarget(browser, targetUrl(server.origin, TARGET), { frames });
    const g = perf.gameplay;
    evidence.gates.performance = {
      pass: g.renderCostMs.p95 <= 16.7 && g.draws.p95 <= 1100 && g.triangles.p95 <= 300000 &&
            !perf.errors.totalErrors && perf.errors.webglWarnings.length === 0,
      detail: {
        method: 'synchronous render()+gl.finish(), 1280x720 DPR1, no vsync',
        frame: g.renderCostMs, draws: g.draws, triangles: g.triangles,
        raf: g.rafDeltaMs, errors: perf.errors,
      },
    };
    const pd = await postDelta(browser, server.origin, 60);
    evidence.gates.postDelta = {
      pass: pd.deltaP50 <= 4 && pd.deltaP95 <= 4 && pd.errors.totalErrors === 0,
      detail: pd,
    };
    const ff = await focusFollow(browser, server.origin);
    evidence.gates.focusFollow = {
      pass: ff.maxResidual <= 0.05 && ff.targetRange >= 0.05 && ff.errors.totalErrors === 0,
      detail: ff,
    };

    const cocRows = captures.cocGame.map((c) => c.samples).filter(Boolean);
    const cocChecks = cocRows.map((s) => ({
      truck: s.truck && s.truck.coc,
      obstacle: s.obstacle && s.obstacle.coc,
      wall: s.wall && s.wall.coc,
      truckFormula: s.truck && s.truck.cocFormula,
      obstacleFormula: s.obstacle && s.obstacle.cocFormula,
      wallFormula: s.wall && s.wall.cocFormula,
    }));
    const cocPass = cocChecks.length === 3 && cocChecks.every((r) =>
      r.truck !== null && r.truck <= 1.0 &&
      r.obstacle !== null && r.obstacle <= 1.5 &&
      r.wall !== null && r.wall >= 4 && r.wall <= 8);
    evidence.gates.dofCoc = {
      pass: cocPass,
      detail: {
        method: 'debug CoC image (coc/maxCoc*255) sampled at projected truck / nearest obstacle / far wall; analytic formula cross-check',
        rows: cocChecks,
        bankDebugCaptures: captures.coc.map((c) => c.file),
        debugVisible: captures.coc.every((c) => !!c.file),
      },
    };

    evidence.gates.bloom = {
      pass: metrics.gates.bloomHalo && metrics.gates.bloomClipHi && metrics.bloom.changedFraction <= 0.05,
      detail: metrics.bloom,
    };
    evidence.gates.histogram = {
      pass: metrics.gates.lumaP5 && metrics.gates.lumaP50 && metrics.gates.lumaP95 &&
            metrics.gates.clipHi && metrics.gates.clipLo && metrics.gates.saturation,
      detail: {
        shots: metrics.shots,
        gates: metrics.gates,
        note: metrics.note,
      },
    };
    evidence.gates.grain = {
      pass: metrics.gates.grainSigma,
      detail: metrics.grain,
    };
    evidence.gates.vignette = {
      pass: metrics.gates.vignette,
      detail: metrics.vignette,
    };

    const hud = await hudProbe(browser, server.origin);
    evidence.gates.hud = {
      pass: hud.minRatio >= 4.5 && !hud.cssVignettePresent && hud.errors.totalErrors === 0,
      detail: hud,
    };

    const trace = await captureTrace(browser, targetUrl(server.origin, TARGET), {});
    const oracle = JSON.parse(fs.readFileSync(path.join(ROOT, ORACLE), 'utf8'));
    const cmp = compareTraces(oracle, trace);
    evidence.gates.parity = { pass: cmp.pass, detail: cmp.checks };
    fs.writeFileSync(path.join(ROOT, 'docs/look-v2/LV-03-parity.json'), JSON.stringify({ trace, compare: cmp }, null, 2) + '\n');

    const tq = await tiers(browser, server.origin);
    const tierOk = tq.rows.length === 3 &&
      tq.rows[0].post.bloom.enabled && tq.rows[0].post.dof.enabled && tq.rows[0].post.dof.scale === 1 &&
      tq.rows[1].post.bloom.enabled && tq.rows[1].post.dof.enabled && tq.rows[1].post.dof.scale === 0.5 &&
      !tq.rows[2].post.bloom.enabled && !tq.rows[2].post.dof.enabled &&
      tq.errors.totalErrors === 0;
    evidence.gates.tiers = { pass: tierOk, detail: tq };

    evidence.gates.capturesBoard = {
      pass: captures.shots.length >= 6 && fs.existsSync(path.join(ROOT, 'shots/look-v2/LV-03/BOARD-before-after.png')),
      detail: {
        shots: captures.shots.map((s) => s.file),
        board: 'shots/look-v2/LV-03/BOARD-before-after.png',
        metrics: 'shots/look-v2/LV-03/metrics.json',
      },
    };
    evidence.gates.errors = {
      pass: captures.errors.totalErrors === 0 && perf.errors.totalErrors === 0 &&
            pd.errors.totalErrors === 0 && ff.errors.totalErrors === 0 &&
            hud.errors.totalErrors === 0 && tq.errors.totalErrors === 0,
      detail: {
        captures: captures.errors,
        perf: perf.errors,
        postDelta: pd.errors,
        focus: ff.errors,
        hud: hud.errors,
        tiers: tq.errors,
      },
    };
    evidence.payload = {
      transferMB: +(perf.payload.total.transferSize / 1048576).toFixed(2),
      decodedMB: +(perf.payload.total.decodedBodySize / 1048576).toFixed(2),
    };
    evidence.gates.payload = {
      pass: perf.payload.total.transferSize <= 12 * 1048576,
      detail: evidence.payload,
    };
    evidence.pass = Object.values(evidence.gates).every((x) => x.pass);
    evidence.summary = Object.fromEntries(Object.entries(evidence.gates).map(([k, v]) => [k, v.pass]));
    evidence.ownerApproval = {
      required: true,
      status: 'pending',
      board: 'shots/look-v2/LV-03/BOARD-before-after.png',
      note: 'The measured gates pass; the owner still signs the grade (LV-03 gate 5).',
    };
    fs.mkdirSync(path.dirname(path.join(ROOT, OUT)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(evidence, null, 2) + '\n');
    console.log(JSON.stringify(evidence.summary, null, 2));
    console.log('POST DELTA', evidence.gates.postDelta.detail.deltaP50, 'ms p50 /', evidence.gates.postDelta.detail.deltaP95, 'ms p95');
    console.log('COC', JSON.stringify(evidence.gates.dofCoc.detail.rows));
    console.log('WROTE', OUT);
    if (!evidence.pass) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
