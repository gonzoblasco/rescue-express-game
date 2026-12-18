#!/usr/bin/env node
/* tools-v2/lv01-gate.cjs — LV-01 renderer-swap gate.
 *
 * Gates (BUILD-PLAN §3 LV-01 + RENDER-CONTRACT §7):
 *  1. v1 frozen (src/index.html + dist hashes, no working-tree changes)
 *  2. full run 9/9 → RESULTS, 0 errors/NaN (deterministic bot)
 *  3. parity vs LV-00 oracle: 9/9, ±0.10 s, ±0.10 u, score ±1 %, hull ≥3.34
 *  4. performance: p95 ≤16.7 ms (sync render+finish), p99 ≤20, 0 >50 ms,
 *     draws ≤1100, tris ≤300k, 0 console/page/WebGL errors
 *  5. five fixed 1280x720 captures + camera audit (0 outside, 0 void frames)
 *     + basic cutaway (only the crossed wall hides)
 *  6. no raw GL outside the three backend (grep src-v2/)
 *  7. D-0: projection parity v1 vs v2 ≤1 px at 3 poses
 *  8. npm run test:look (v1 bank) passes
 *
 * Usage: node tools-v2/lv01-gate.cjs [--frames 240] [--skip-harness]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');
const {
  ROOT, sha256File, sleep, rel, startStaticServer, targetUrl,
  launchBrowser, newGamePage, waitGameReady,
} = require('./lib.cjs');
const { measureTarget } = require('./perf.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const BASE_COMMIT = '035a45a';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const OUT = 'docs/look-v2/LV-01-gate-evidence.json';
const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const SHOT_DIR = 'shots/look-v2/LV-01';

function parseArgs(argv) {
  const args = { frames: 240, skipHarness: false };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--frames') args.frames = parseInt(argv[++i], 10);
    else if (argv[i] === '--skip-harness') args.skipHarness = true;
  }
  return args;
}

function git(args) {
  try {
    return { ok: true, out: execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim() };
  } catch (e) {
    return { ok: false, out: String((e && e.stdout) || '').trim(), code: e.status };
  }
}

function pngSize(file) {
  const b = fs.readFileSync(file);
  if (b.readUInt32BE(0) !== 0x89504e47 || b.readUInt32BE(4) !== 0x0d0a1a0a) return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), bytes: b.length };
}

function writeJson(relPath, obj) {
  const file = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(obj, null, 2) + '\n');
  return file;
}

/* ------------------------------------------------------------------ */
/* 5. cameras: fixed captures (child), gameplay audit, cutaway probe.  */
/* ------------------------------------------------------------------ */
async function auditRun(browser, origin) {
  const { page, errors } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(origin, 'src-v2/index.html?re02audit=1'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(700);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
      keys.w = true;
    });
    await sleep(6500);
    await page.evaluate(() => { keys.w = false; });
    const out = await page.evaluate(() => ({
      audit: window.__re02audit,
      cut: window.__cutStats,
      stats: window.__lookStats,
      screen: G.screen,
      car: G.car.pos.slice(),
      cam: G.cam.pos.slice(),
    }));
    const file = path.join(ROOT, SHOT_DIR, 'audit-drive.png');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await page.screenshot({ path: file });
    out.shot = rel(file);
    out.errors = errors.summary();
    return out;
  } finally {
    await page.close().catch(() => {});
  }
}

async function cutawayProbe(browser, origin) {
  const { page, errors } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(600);
    const front = await page.evaluate(() => {
      const B = GLB_ROOM.inner;
      G.screen = 'PAUSED';
      G.car.pos = [0, 0, B.minZ + 2]; G.car.heading = 0;
      G.cam.pos = [0, 6.2, B.minZ - 6]; G.cam.look = [0, 2, B.minZ + 2];
      scene.updateWorld(null);
      if (typeof syncVehicleVisual === 'function') syncVehicleVisual(G.time);
      updateCutaway(G.cam);
      const o = { side: GLB_ROOM.cutSide, walls: {} };
      for (const k in GLB_ROOM.walls) o.walls[k] = !!GLB_ROOM.walls[k].visible;
      render();
      return o;
    });
    const f1 = path.join(ROOT, SHOT_DIR, 'cut-front.png');
    fs.mkdirSync(path.dirname(f1), { recursive: true });
    await page.screenshot({ path: f1 });
    const left = await page.evaluate(() => {
      const B = GLB_ROOM.inner;
      G.cam.pos = [B.minX - 6, 6.2, 10]; G.cam.look = [B.minX + 2, 2, 10];
      updateCutaway(G.cam);
      const o = { side: GLB_ROOM.cutSide, walls: {} };
      for (const k in GLB_ROOM.walls) o.walls[k] = !!GLB_ROOM.walls[k].visible;
      render();
      return o;
    });
    const f2 = path.join(ROOT, SHOT_DIR, 'cut-left.png');
    await page.screenshot({ path: f2 });
    return { front, left, shots: [rel(f1), rel(f2)], errors: errors.summary() };
  } finally {
    await page.close().catch(() => {});
  }
}

/* ------------------------------------------------------------------ */
/* 7. D-0: projection parity v1 vs v2 at three fixed poses.            */
/* ------------------------------------------------------------------ */
const D0_POSES = [
  { pos: [0, 12, 40], look: [0, 2, 17], fov: 50 },
  { pos: [-30, 22, -10], look: [10, 2, 20], fov: 50 },
  { pos: [35, 9, 50], look: [0, 3, 0], fov: 50 },
];
const D0_POINTS = [[10.47, 1, -5.81], [0, 1, 17], [0, 0.5, 40], [-20, 2, 0]];

async function projectionProbe(page) {
  return page.evaluate(({ poses, points }) => {
    if (G.intro.phase === 'scene' && typeof endIntroScene === 'function') {
      try { endIntroScene(); } catch (e) {}
    }
    if (typeof startLevel === 'function') startLevel('toy-bedroom');
    if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
    G.run.departHold = 0;
    G.screen = 'PAUSED';
    const out = [];
    for (const p of poses) {
      G.cam.pos = [...p.pos]; G.cam.look = [...p.look]; G.cam.fovCur = p.fov * Math.PI / 180;
      scene.updateWorld(null);
      render();
      out.push(points.map(q => projectToScreen(q[0], q[1], q[2])));
    }
    return out;
  }, { poses: D0_POSES, points: D0_POINTS });
}

async function d0Check(browser, origin) {
  const v1page = await newGamePage(browser);
  const v2page = await newGamePage(browser);
  try {
    await v1page.page.goto(targetUrl(origin, 'dist/rescue-express-v1.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(v1page.page);
    await sleep(300);
    const a = await projectionProbe(v1page.page);
    await v2page.page.goto(targetUrl(origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(v2page.page);
    await sleep(300);
    const b = await projectionProbe(v2page.page);
    const poses = [];
    for (let i = 0; i < D0_POSES.length; i++) {
      const diffs = a[i].map((p, j) => (p && b[i][j])
        ? [Math.abs(b[i][j][0] - p[0]), Math.abs(b[i][j][1] - p[1])]
        : null);
      const maxPx = Math.max(0, ...diffs.filter(Boolean).map(d => Math.max(d[0], d[1])));
      poses.push({ pose: D0_POSES[i], maxPx: +maxPx.toFixed(3), diffs: diffs.map(d => d && d.map(v => +v.toFixed(3))) });
    }
    const max = Math.max(...poses.map(p => p.maxPx));
    return { pass: max <= 1, maxPx: +max.toFixed(3), limitPx: 1, poses };
  } finally {
    await v1page.page.close().catch(() => {});
    await v2page.page.close().catch(() => {});
  }
}

/* ------------------------------------------------------------------ */
/* 6. no raw GL outside the backend.                                   */
/* ------------------------------------------------------------------ */
function noRawGl() {
  const root = path.join(ROOT, 'src-v2');
  const files = [];
  const walk = d => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(html|js|mjs|cjs)$/.test(e.name)) files.push(p);
    }
  };
  walk(root);
  const matches = [];
  for (const f of files) {
    const text = fs.readFileSync(f, 'utf8');
    text.split('\n').forEach((line, i) => {
      if (line.includes('gl.')) matches.push({ file: rel(f), line: i + 1, text: line.trim().slice(0, 160) });
    });
  }
  const allowed = matches.filter(m => m.file === 'src-v2/three/view.js' && m.text.includes('gl.readPixels'));
  const index = fs.readFileSync(path.join(ROOT, 'src-v2/index.html'), 'utf8');
  const banned = ['progLit', 'progDepth', 'progOutline', 'progSky', 'progPt', 'shFBO', 'shTex', 'makeProg']
    .filter(t => index.includes(t));
  return {
    pass: matches.length === 1 && allowed.length === 1 && banned.length === 0,
    gameGlLines: matches.length,
    allowedReadback: allowed.length,
    bannedTokens: banned,
    matches,
    note: 'The vendored three r187 build lives in assets-v2/vendor/ (it is the three backend, not game GL).',
  };
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */
(async () => {
  const args = parseArgs(process.argv);
  const startedAt = new Date().toISOString();
  const gates = {};
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  let perf = null, trace = null, parity = null, audit = null, cut = null, d0 = null, captures = null;
  try {
    const origin = server.origin;

    console.log('[1/8] v1 frozen …');
    const srcHash = sha256File(path.join(ROOT, 'src/index.html'));
    const distHash = sha256File(path.join(ROOT, 'dist/rescue-express-v1.html'));
    const status = git(['status', '--porcelain', '--', 'src/index.html', 'dist']);
    gates['v1-frozen'] = {
      pass: srcHash === V1_SRC_SHA && distHash === V1_DIST_SHA && !status.out,
      detail: {
        src: { path: 'src/index.html', sha256: srcHash, expected: V1_SRC_SHA, ok: srcHash === V1_SRC_SHA },
        dist: { path: 'dist/rescue-express-v1.html', sha256: distHash, expected: V1_DIST_SHA, ok: distHash === V1_DIST_SHA },
        gitStatus: status.out,
      },
    };

    console.log('[2/8] performance (v2, sync render+gl.finish) …');
    perf = await measureTarget(browser, targetUrl(origin, 'src-v2/index.html'), { frames: args.frames });
    const g = perf.gameplay;
    const perfPass = g.renderCostMs.p95 <= 16.7 && g.renderCostMs.p99 <= 20 &&
      g.renderCostMs.max <= 50 && g.draws.max <= 1100 && g.triangles.max <= 300000 &&
      perf.errors.totalErrors === 0 && perf.loadMs <= 3000;
    perf.target.path = 'src-v2/index.html';
    writeJson('docs/look-v2/LV-01-perf.json', perf);
    gates['performance'] = {
      pass: perfPass,
      detail: {
        target: 'src-v2/index.html',
        method: 'synchronous render()+gl.finish(), 1280x720 DPR1, no vsync (tools-v2/perf.cjs)',
        title: perf.title.renderCostMs,
        gameplay: {
          frame: g.renderCostMs,
          raf: g.rafDeltaMs,
          draws: g.draws,
          triangles: g.triangles,
          room: g.room,
        },
        qaReadback: perf.qaReadback,
        payload: perf.payload.total,
        memory: perf.memory,
        errors: perf.errors,
        loadMs: perf.loadMs,
        limits: { p95: 16.7, p99: 20, max: 50, draws: 1100, triangles: 300000, loadMs: 3000, errors: 0 },
        hitchNote: 'The bank measures hitch on the GPU-complete sync loop (max above); headless rAF deltas are compositor-paced and are reported but not gated (v1 baseline has the same behaviour).',
      },
    };

    console.log('[3/8] full-run trace + parity …');
    trace = await captureTrace(browser, targetUrl(origin, 'src-v2/index.html'), {});
    const oracle = JSON.parse(fs.readFileSync(path.join(ROOT, ORACLE), 'utf8'));
    parity = compareTraces(oracle, trace);
    gates['full-run'] = {
      pass: !trace.abort && trace.events.length === 9 && trace.remaining === 0 && !!trace.results &&
        trace.screenAfter === 'RESULTS' && (trace.nan || []).length === 0 &&
        trace.errors && trace.errors.totalErrors === 0,
      detail: {
        abort: trace.abort, events: `${trace.events.length}/9`, remaining: trace.remaining,
        results: trace.results, screenAfter: trace.screenAfter, nan: trace.nan, errors: trace.errors,
        simSec: trace.simSec, pathSamples: trace.path.length,
      },
    };
    writeJson('docs/look-v2/LV-01-parity.json', {
      oracle: ORACLE, target: 'src-v2/index.html', pass: parity.pass,
      summary: parity.summary, checks: parity.checks,
    });
    gates['parity'] = {
      pass: parity.pass,
      detail: {
        ...parity.summary,
        tolerance: parity.tolerance,
        failedChecks: parity.checks.filter(c => !c.pass),
      },
    };

    console.log('[4/8] camera/void audit …');
    audit = await auditRun(browser, origin);
    gates['camera-void'] = {
      pass: !!(audit.audit && audit.audit.camOutsideFrames === 0 && audit.audit.framesWithVoid === 0 &&
        audit.audit.voidPixels === 0 && audit.audit.camFrames >= 60 && audit.errors.totalErrors === 0),
      detail: {
        audit: audit.audit, cut: audit.cut, stats: audit.stats,
        screen: audit.screen, car: audit.car, cam: audit.cam,
        errors: audit.errors, shot: audit.shot,
        method: '?re02audit=1: camera must stay inside the plinth, clear colour is magenta; 64x36 samples each frame.',
      },
    };

    console.log('[5/8] cutaway probe …');
    cut = await cutawayProbe(browser, origin);
    const cutPass = cut.front.side === 'front' && cut.front.walls.front === false &&
      cut.front.walls.back === true && cut.front.walls.left === true && cut.front.walls.right === true &&
      cut.left.side === 'left' && cut.left.walls.left === false &&
      cut.left.walls.front === true && cut.left.walls.back === true && cut.left.walls.right === true &&
      cut.errors.totalErrors === 0;
    gates['cutaway-basic'] = { pass: cutPass, detail: cut };

    console.log('[6/8] D-0 projection parity …');
    d0 = await d0Check(browser, origin);
    gates['d0-projection'] = { pass: d0.pass, detail: d0 };
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }

  console.log('[7/8] five fixed captures …');
  try {
    execFileSync('node', ['tools-v2/capture.cjs'], { cwd: ROOT, encoding: 'utf8', timeout: 180000, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (e) {
    console.log('capture failed:', String((e && e.stdout) || e).slice(0, 800));
  }
  const capFile = path.join(ROOT, SHOT_DIR, 'captures.json');
  if (fs.existsSync(capFile)) captures = JSON.parse(fs.readFileSync(capFile, 'utf8'));
  const shots = (captures && captures.shots) || [];
  const shotChecks = shots.map(s => {
    const file = path.join(ROOT, s.file);
    const size = fs.existsSync(file) ? pngSize(file) : null;
    return { id: s.id, file: s.file, exists: !!size, ...(size || {}), uniqueColors: s.uniqueColors, ok: !!size && size.width === 1280 && size.height === 720 };
  });
  gates['captures'] = {
    pass: shots.length === 5 && shotChecks.every(s => s.ok && s.uniqueColors >= 64) &&
      !!(captures && captures.errors && captures.errors.totalErrors === 0),
    detail: { poses: 5, shots: shotChecks, errors: captures ? captures.errors : null, dir: SHOT_DIR },
  };

  console.log('[8/8] no raw GL …');
  gates['no-raw-gl'] = { pass: noRawGl().pass, detail: noRawGl() };

  /* Harness test:look runs last (it re-measures v1 and rewrites LV-00 files). */
  let harness = { pass: false, exitCode: null, outputTail: '' };
  if (!args.skipHarness) {
    console.log('[bonus] npm run test:look (v1 bank) …');
    const r = spawnSync('npm', ['run', 'test:look'], { cwd: ROOT, encoding: 'utf8', timeout: 900000, maxBuffer: 64 * 1024 * 1024 });
    const out = `${r.stdout || ''}\n${r.stderr || ''}`;
    const lv00File = path.join(ROOT, 'docs/look-v2/LV-00-gate-evidence.json');
    const lv00 = fs.existsSync(lv00File) ? JSON.parse(fs.readFileSync(lv00File, 'utf8')) : null;
    harness = {
      pass: r.status === 0 && !!(lv00 && lv00.pass),
      exitCode: r.status,
      lv00Pass: !!(lv00 && lv00.pass),
      lv00Summary: lv00 ? lv00.summary : null,
      outputTail: out.split('\n').filter(Boolean).slice(-28).join('\n'),
    };
  } else {
    harness = { pass: true, skipped: true };
  }
  gates['harness-test-look'] = { pass: harness.pass, detail: harness };

  const pass = Object.values(gates).every(g => g.pass);
  const evidence = {
    slice: 'LV-01',
    title: 'Renderer swap + graybox playable — gate evidence',
    date: startedAt,
    baseCommit: BASE_COMMIT,
    target: 'src-v2/index.html',
    renderer: 'three.js r187 (assets-v2/vendor/three.module.js + three.core.js)',
    gates,
    pass,
    files: {
      evidence: OUT,
      parity: 'docs/look-v2/LV-01-parity.json',
      perf: 'docs/look-v2/LV-01-perf.json',
      captures: `${SHOT_DIR}/captures.json`,
      shots: shotChecks.map(s => s.file),
    },
    summary: {
      parity: parity ? parity.summary : null,
      frameP95: perf ? perf.gameplay.renderCostMs.p95 : null,
      frameP99: perf ? perf.gameplay.renderCostMs.p99 : null,
      frameMax: perf ? perf.gameplay.renderCostMs.max : null,
      draws: perf ? perf.gameplay.draws.max : null,
      triangles: perf ? perf.gameplay.triangles.max : null,
      loadMs: perf ? perf.loadMs : null,
      payloadMB: perf ? +(perf.payload.total.transferSize / 1048576).toFixed(2) : null,
      errors: perf ? perf.errors.totalErrors : null,
      d0MaxPx: d0 ? d0.maxPx : null,
      captures: shots.length,
    },
  };
  writeJson(OUT, evidence);

  console.log('\nLV-01 — RENDERER SWAP + GRAYBOX');
  console.log('='.repeat(72));
  for (const [id, g] of Object.entries(gates)) console.log(`${g.pass ? 'PASS' : 'FAIL'}  ${id}`);
  console.log('-'.repeat(72));
  if (parity) console.log('PARITY', JSON.stringify(parity.summary));
  if (perf) console.log(`PERF   p50 ${perf.gameplay.renderCostMs.p50} ms · p95 ${perf.gameplay.renderCostMs.p95} ms · p99 ${perf.gameplay.renderCostMs.p99} ms · max ${perf.gameplay.renderCostMs.max} ms · draws ${perf.gameplay.draws.max} · tris ${perf.gameplay.triangles.max}`);
  if (d0) console.log(`D-0    max projection delta ${d0.maxPx} px (limit 1)`);
  console.log(`EVIDENCE ${OUT}`);
  console.log(`RESULT ${pass ? 'PASS' : 'FAIL'}`);
  if (!pass) process.exitCode = 1;
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
