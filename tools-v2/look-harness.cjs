#!/usr/bin/env node
/* tools-v2/look-harness.cjs — LOOK-V2 test bank / LV-00 gate runner.
 *
 * LV-00 gate (BUILD-PLAN §3):
 *   1. v1 artifact frozen (sha256) + full-run smoke PASS
 *   2. docs/look-v2/LV-00-baseline.json with v1 median/p95/draws/bytes,
 *      the three benchmark, GPU/OS/Chromium flags
 *   3. v1 L1 trace recorded and replayable (9 events + path samples +
 *      score/hull), deterministic across two runs
 *   4. §2 budgets and tiers written, no TBD in the gate tables
 *   5. src-v2/, assets-v2/, tools-v2/, docs/look-v2/ skeleton; 0 game lines
 *      changed vs base commit a36e5b1
 *   plus: the render contract covers every symbol the game calls today.
 *
 * Usage:
 *   node tools-v2/look-harness.cjs test    [--frames 180] [--runs 2]
 *   node tools-v2/look-harness.cjs bench   [--target <path|url>] [--out <json>]
 *   node tools-v2/look-harness.cjs trace   [--target <path|url>] --out <json>
 *   node tools-v2/look-harness.cjs compare --target <path|url> --oracle <json>
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, rel, startStaticServer, targetUrl,
  launchBrowser,
} = require('./lib.cjs');
const { measureTarget, summarize } = require('./perf.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');
const { checkContract } = require('./lib.cjs');

const BASE_COMMIT = 'a36e5b1';
const ORACLE = 'dist/rescue-express-v1.html';
const ORACLE_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE_BYTES = 2169473;
const OUT_DIR = 'docs/look-v2';
const TRACE_FILE = 'docs/look-v2/LV-00-trace-v1.json';
const BASELINE_FILE = 'docs/look-v2/LV-00-baseline.json';
const EVIDENCE_FILE = 'docs/look-v2/LV-00-gate-evidence.json';
const RESULTS_SHOT = 'shots/look-v2/LV-00-v1-results.png';

const THREE_BENCHMARK = {
  source: 'BUILD-PLAN.md §11 (measured on this Mac mini, 2026-12-11)',
  machine: 'Mac mini, macOS 27.3 arm64, Apple M4, Chromium headless',
  flags: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-frame-rate-limit', '--disable-gpu-vsync'],
  scene: '150-800 meshes, MeshStandardMaterial with 2K procedural textures, directional shadow 2048 + point shadow 1024 + hemisphere, EffectComposer: RenderPass + UnrealBloomPass + BokehPass + OutputPass (ACES), 1280x720',
  modes: [
    { name: 'Base (1 shadow, no post)', meshes: 150, avgMs: 1.72, p95Ms: 3.4, fps: 580 },
    { name: 'Full (2 shadows + bloom + bokeh + ACES)', meshes: 150, avgMs: 3.98, p95Ms: 6.1, fps: 251 },
    { name: 'Full', meshes: 400, avgMs: 4.31, p95Ms: 6.8, fps: 232 },
    { name: 'Full', meshes: 800, avgMs: 5.37, p95Ms: 6.8, fps: 186 },
  ],
  note: 'Synthetic proxy, not the game. The v2 gate is measured on the real game with this harness.',
};

function parseArgs(argv) {
  const args = { mode: argv[2] || 'test', target: ORACLE, out: null, oracle: null, frames: 180, runs: 2, headless: true };
  for (let i = 3; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--target') args.target = argv[++i];
    else if (a === '--out') args.out = argv[++i];
    else if (a === '--oracle') args.oracle = argv[++i];
    else if (a === '--frames') args.frames = parseInt(argv[++i], 10);
    else if (a === '--runs') args.runs = parseInt(argv[++i], 10);
    else if (a === '--headless') args.headless = argv[++i] !== 'false';
    else if (a === '--help' || a === '-h') args.help = true;
  }
  return args;
}

function git(args, opts = {}) {
  try {
    return { ok: true, out: execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim() };
  } catch (e) {
    return { ok: false, out: String((e && e.stdout) || '').trim(), err: String((e && e.stderr) || e.message || e).trim(), code: e.status };
  }
}

function checkBudgets() {
  const planPath = path.join(ROOT, 'docs/look-v2/BUILD-PLAN.md');
  const contractPath = path.join(ROOT, 'docs/look-v2/RENDER-CONTRACT.md');
  const plan = fs.existsSync(planPath) ? fs.readFileSync(planPath, 'utf8') : '';
  const contract = fs.existsSync(contractPath) ? fs.readFileSync(contractPath, 'utf8') : '';
  const m = plan.match(/## 2\. Contrato numérico del piloto([\s\S]*?)\n## 3\./);
  const section = m ? m[1] : '';
  const tbd = /\bTBD\b/i.test(section);
  const needs = ['16.7', '250', '300k', '12 MB'];
  const missingPlan = needs.filter(n => !section.includes(n));
  const missingContract = needs.filter(n => !contract.includes(n));
  return {
    pass: !!section && !tbd && missingPlan.length === 0 && missingContract.length === 0,
    planSectionFound: !!section,
    tbd,
    missingPlan,
    missingContract,
    note: 'BUILD-PLAN §2 is the source of the hard gates; RENDER-CONTRACT quotes them so the backend cannot drift.',
  };
}

function checkSkeleton() {
  const dirs = ['src-v2', 'assets-v2', 'tools-v2', 'docs/look-v2'];
  const files = ['src-v2/README.md', 'assets-v2/README.md', 'tools-v2/README.md', 'docs/look-v2/BUILD-PLAN.md', 'docs/look-v2/RENDER-CONTRACT.md'];
  const missingDirs = dirs.filter(d => !fs.existsSync(path.join(ROOT, d)));
  const missingFiles = files.filter(f => !fs.existsSync(path.join(ROOT, f)));
  const gameDiff = git(['diff', '--quiet', BASE_COMMIT, '--', 'src/index.html', 'dist']);
  const gameStatus = git(['status', '--porcelain', '--', 'src/index.html', 'dist']);
  return {
    pass: missingDirs.length === 0 && missingFiles.length === 0 && gameDiff.ok && !gameStatus.out,
    dirs, missingDirs, files, missingFiles,
    gameDiffClean: gameDiff.ok,
    gameWorkingTreeClean: !gameStatus.out,
    gameStatus: gameStatus.out,
  };
}

function checkOracle() {
  const file = path.join(ROOT, ORACLE);
  if (!fs.existsSync(file)) return { pass: false, reason: 'missing', path: ORACLE };
  const bytes = fs.statSync(file).size;
  const sha256 = sha256File(file);
  return {
    pass: bytes === ORACLE_BYTES && sha256 === ORACLE_SHA,
    path: ORACLE, bytes, sha256,
    expected: { bytes: ORACLE_BYTES, sha256: ORACLE_SHA },
  };
}

function frameGate(perf) {
  const p = perf.gameplay.renderCostMs;
  // LV-00 is the baseline slice: it gates measurement validity and the v1
  // ramp (p95, draws, triangles, errors). p99 is reported here and becomes a
  // hard gate from LV-01 on; one OS/GC outlier in a 180-frame sync sample
  // must not invalidate the frozen baseline.
  const ok = p && p.n >= 100 && p.p95 <= 16.7 && perf.gameplay.draws.max <= 1100 &&
    perf.gameplay.triangles.max <= 300000 && perf.errors.totalErrors === 0;
  return {
    pass: !!ok,
    frameP50: p && p.p50, frameP95: p && p.p95, frameP99: p && p.p99,
    drawsMax: perf.gameplay.draws.max, trianglesMax: perf.gameplay.triangles.max,
    errors: perf.errors.totalErrors,
    limits: { p95: 16.7, p99ReportedOnlyAtLV00: 20, p99GateFrom: 'LV-01', draws: 1100, triangles: 300000, errors: 0 },
    method: 'render()+gl.finish() synchronous; GPU-complete. rAF deltas are reported but are compositor-paced in headless Chromium.',
  };
}

function exact(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

function determinism(t1, t2) {
  const events = exact(t1.events, t2.events);
  const path = exact(t1.path, t2.path);
  const surges = exact(t1.surges, t2.surges);
  const results = exact(t1.results, t2.results);
  const hull = exact(t1.hull, t2.hull);
  const score = t1.score === t2.score;
  return {
    pass: events && path && surges && results && hull && score && !t1.abort && !t2.abort,
    events, path, surges, results, hull, score,
    simSec: [t1.simSec, t2.simSec],
    note: 'Two fresh pages, same input; the trace must repeat exactly. A drift means nondeterminism in gameplay or measurement.',
  };
}

function writeJson(relPath, obj) {
  const file = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(obj, null, 2) + '\n');
  return file;
}

/* ------------------------------------------------------------------------ */
/* Commands                                                                  */
/* ------------------------------------------------------------------------ */
async function cmdBench(args) {
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser({ headless: args.headless });
  try {
    const url = targetUrl(server.origin, args.target);
    const perf = await measureTarget(browser, url, { frames: args.frames });
    perf.target.path = /^https?:/i.test(args.target) ? null : args.target;
    if (perf.target.path) {
      const file = path.join(ROOT, perf.target.path);
      perf.target.bytes = fs.statSync(file).size;
      perf.target.sha256 = sha256File(file);
    }
    console.log(summarize(perf));
    if (args.out) console.log(`WROTE ${rel(writeJson(args.out, perf))}`);
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
}

async function cmdTrace(args) {
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser({ headless: args.headless });
  try {
    const url = targetUrl(server.origin, args.target);
    const trace = await captureTrace(browser, url, { shot: args.shot });
    console.log(`trace: ${trace.events.length}/9 events · ${trace.simSec}s sim · score ${trace.results ? trace.results.score : trace.score} · ${trace.path.length} path samples`);
    if (args.out) console.log(`WROTE ${rel(writeJson(args.out, trace))}`);
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
}

async function cmdCompare(args) {
  if (!args.oracle) throw new Error('--oracle <trace.json> is required');
  const oracleFile = path.isAbsolute(args.oracle) ? args.oracle : path.join(ROOT, args.oracle);
  const oracle = JSON.parse(fs.readFileSync(oracleFile, 'utf8'));
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser({ headless: args.headless });
  try {
    const url = targetUrl(server.origin, args.target);
    const trace = await captureTrace(browser, url, {});
    const cmp = compareTraces(oracle, trace);
    console.log(`PARITY ${cmp.pass ? 'PASS' : 'FAIL'}`);
    console.log(JSON.stringify(cmp.summary, null, 2));
    for (const c of cmp.checks.filter(c => !c.pass)) console.log('FAIL', c.id, JSON.stringify(c));
    if (args.out) console.log(`WROTE ${rel(writeJson(args.out, { oracle: rel(oracleFile), target: args.target, pass: cmp.pass, summary: cmp.summary, checks: cmp.checks }))}`);
    if (!cmp.pass) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
}

async function cmdTest(args) {
  const startedAt = new Date().toISOString();
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser({ headless: args.headless });
  const gates = {};
  let perf = null, trace1 = null, trace2 = null, parity = null, contract = null, budgets = null, skeleton = null, oracle = null;
  try {
    const url = targetUrl(server.origin, ORACLE);
    const browserVersion = browser.version();

    oracle = checkOracle();
    gates['oracle-frozen'] = {
      pass: oracle.pass,
      detail: oracle,
    };

    console.error('[1/5] measuring v1 performance …');
    perf = await measureTarget(browser, url, { frames: args.frames });
    perf.target.path = ORACLE;
    perf.target.bytes = oracle.bytes;
    perf.target.sha256 = oracle.sha256;
    perf.target.playwright = require('playwright/package.json').version;
    perf.target.chromium = browserVersion;
    perf.target.node = process.version;
    perf.target.platform = process.platform + ' ' + process.arch;
    const fg = frameGate(perf);
    gates['metrics'] = {
      pass: fg.pass,
      detail: {
        ...fg,
        title: {
          frame: perf.title.renderCostMs,
          raf: perf.title.rafDeltaMs,
          draws: perf.title.draws,
          triangles: perf.title.triangles,
        },
        gameplay: {
          frame: perf.gameplay.renderCostMs,
          raf: perf.gameplay.rafDeltaMs,
          draws: perf.gameplay.draws,
          triangles: perf.gameplay.triangles,
        },
        qaReadback: perf.qaReadback,
        payload: perf.payload.total,
        memory: perf.memory,
        errors: perf.errors,
      },
    };

    console.error('[2/5] recording v1 trace (run 1) …');
    trace1 = await captureTrace(browser, url, { shot: RESULTS_SHOT });
    console.error(`      ${trace1.events.length}/9 events, ${trace1.path.length} path samples, score ${trace1.results && trace1.results.score}`);
    if ((args.runs || 1) > 1) {
      console.error('[3/5] recording v1 trace (run 2, determinism) …');
      trace2 = await captureTrace(browser, url, {});
    } else {
      trace2 = trace1;
    }

    const det = determinism(trace1, trace2);
    gates['trace-replayable'] = {
      pass: det.pass &&
        trace1.events.length === 9 && trace1.path.length >= 100 &&
        trace1.surges.length === 3 && trace1.results &&
        trace1.results.rescues === 1 && trace1.results.rescueTotal === 2 &&
        trace1.hull && trace1.hull.minBall >= 3.34 && trace1.hull.minDrawn >= 3.34 && trace1.hull.minClear >= 0 &&
        trace1.remaining === 0,
      detail: {
        ...det,
        events: trace1.events.length,
        pathSamples: trace1.path.length,
        surges: trace1.surges.length,
        rescues: trace1.results ? trace1.results.rescues : null,
        rescueTotal: trace1.results ? trace1.results.rescueTotal : null,
        score: trace1.results ? trace1.results.score : trace1.score,
        medal: trace1.results ? trace1.results.medal : null,
        remaining: trace1.remaining,
        screenAfter: trace1.screenAfter,
        hull: trace1.hull,
        errors: trace1.errors,
        file: TRACE_FILE,
      },
    };
    gates['full-run-smoke'] = {
      pass: !trace1.abort && trace1.events.length === 9 && trace1.remaining === 0 &&
        !!trace1.results && trace1.screenAfter === 'RESULTS' &&
        trace1.errors.totalErrors === 0 && trace1.nan.length === 0,
      detail: {
        abort: trace1.abort, events: `${trace1.events.length}/9`, remaining: trace1.remaining,
        results: trace1.results, screenAfter: trace1.screenAfter, nan: trace1.nan,
        errors: trace1.errors, shot: RESULTS_SHOT,
      },
    };
    parity = compareTraces(trace1, trace2);
    gates['parity-bank'] = {
      pass: parity.pass,
      detail: parity.summary,
    };

    console.error('[4/5] checking contract + budgets …');
    contract = checkContract();
    gates['contract-covered'] = {
      pass: contract.pass,
      detail: contract,
    };
    budgets = checkBudgets();
    gates['budgets-documented'] = {
      pass: budgets.pass,
      detail: budgets,
    };
    skeleton = checkSkeleton();
    gates['skeleton-clean'] = {
      pass: skeleton.pass,
      detail: skeleton,
    };

    /* ---- evidence + baseline ---- */
    const baseline = {
      slice: 'LV-00',
      title: 'Contract and test bank — v1 baseline',
      generatedAt: startedAt,
      baseCommit: BASE_COMMIT,
      oracle: {
        path: ORACLE, bytes: oracle.bytes, sha256: oracle.sha256,
        expected: oracle.expected, frozen: oracle.pass,
      },
      environment: {
        gpu: perf.environment.gpu,
        vendor: perf.environment.vendor,
        webglVersion: perf.environment.webglVersion,
        platform: perf.target.platform,
        node: perf.target.node,
        playwright: perf.target.playwright,
        chromium: perf.target.chromium,
        userAgent: perf.environment.userAgent,
        viewport: perf.environment.viewport,
        flags: perf.environment.flags,
      },
      loadMs: perf.loadMs,
      metrics: {
        title: {
          frameTimeMs: perf.title.renderCostMs,
          rafDeltaMs: perf.title.rafDeltaMs,
          draws: perf.title.draws,
          triangles: perf.title.triangles,
        },
        gameplay: {
          frameTimeMs: perf.gameplay.renderCostMs,
          rafDeltaMs: perf.gameplay.rafDeltaMs,
          draws: perf.gameplay.draws,
          triangles: perf.gameplay.triangles,
          room: perf.gameplay.room,
        },
        qaReadback: perf.qaReadback,
      },
      payload: perf.payload,
      memory: perf.memory,
      errors: perf.errors,
      trace: {
        file: TRACE_FILE,
        sha256: null,
        events: trace1.events.length,
        pathSamples: trace1.path.length,
        simSec: trace1.simSec,
        surges: trace1.surges.length,
        rescues: trace1.results ? trace1.results.rescues : null,
        score: trace1.results ? trace1.results.score : trace1.score,
        medal: trace1.results ? trace1.results.medal : null,
        contractsMet: trace1.results ? trace1.results.contractsMet : null,
        hull: trace1.hull,
        deterministic: det.pass,
        determinism: det,
      },
      threeBenchmark: THREE_BENCHMARK,
      method: {
        frameTime: 'Synchronous render()+gl.finish() loop after 24 warm-up frames; GPU-complete per-frame cost at 1280x720 DPR 1. This is the gate; it matches the plan baseline scale.',
        rafDelta: 'requestAnimationFrame deltas with shadowWatch disabled; headless Chromium is compositor-paced, so these are reported for transparency only.',
        draws: 'WebGL2 drawArrays/drawElements/instanced/drawRangeElements counted between render() entry and exit; includes shadow pass, main pass, outline pass and dust.',
        triangles: 'Submitted triangles from the same probe; includes shadow and outline passes.',
        payload: 'PerformanceNavigationTiming + PerformanceResourceTiming transferSize/encodedBodySize/decodedBodySize over gzip-enabled local HTTP.',
        memory: 'performance.memory (Chromium, --enable-precise-memory-info) + window.__lookStats.memory when the v2 backend exposes it.',
        errors: 'pageerror + console.error + console.warning matching WebGL/shader/three/GPU during the whole session.',
      },
      shots: [RESULTS_SHOT],
    };
    const traceFile = writeJson(TRACE_FILE, trace1);
    baseline.trace.sha256 = sha256File(traceFile);
    const savedTrace = JSON.parse(fs.readFileSync(traceFile, 'utf8'));
    const replay = compareTraces(savedTrace, trace2);
    gates['trace-file-replay'] = {
      pass: replay.pass,
      detail: replay.summary,
    };
    const evalFile = writeJson(BASELINE_FILE, baseline);
    const evidence = {
      slice: 'LV-00',
      title: 'Contract and test bank — gate evidence',
      date: startedAt,
      baseCommit: BASE_COMMIT,
      target: ORACLE,
      gates,
      pass: Object.values(gates).every(g => g.pass),
      files: {
        baseline: BASELINE_FILE,
        trace: TRACE_FILE,
        evidence: EVIDENCE_FILE,
        contract: 'docs/look-v2/RENDER-CONTRACT.md',
        plan: 'docs/look-v2/BUILD-PLAN.md',
        resultsShot: RESULTS_SHOT,
      },
      summary: {
        frameP50: perf.gameplay.renderCostMs.p50,
        frameP95: perf.gameplay.renderCostMs.p95,
        draws: perf.gameplay.draws.p50,
        triangles: perf.gameplay.triangles.p50,
        payloadMB: +(perf.payload.total.transferSize / 1048576).toFixed(2),
        decodedMB: +(perf.payload.total.decodedBodySize / 1048576).toFixed(2),
        jsHeapMB: perf.memory.jsHeap ? +(perf.memory.jsHeap.usedJSHeapSize / 1048576).toFixed(1) : null,
        errors: perf.errors.totalErrors,
        events: `${trace1.events.length}/9`,
        score: trace1.results ? trace1.results.score : trace1.score,
        medal: trace1.results ? trace1.results.medal : null,
        hullMin: Math.min(trace1.hull.minBall, trace1.hull.minDrawn),
        hullLogical: trace1.hull.minBall,
        pathSamples: trace1.path.length,
        deterministic: det.pass,
      },
    };
    writeJson(EVIDENCE_FILE, evidence);

    /* ---- print ---- */
    console.log('\nLV-00 — CONTRACT AND TEST BANK');
    console.log('='.repeat(72));
    console.log(summarize(perf));
    console.log('-'.repeat(72));
    for (const [id, g] of Object.entries(gates)) {
      console.log(`${g.pass ? 'PASS' : 'FAIL'}  ${id}`);
      if (!g.pass) console.log('      ' + JSON.stringify(g.detail).slice(0, 1200));
    }
    console.log('-'.repeat(72));
    console.log(`TRACE ${TRACE_FILE} · ${trace1.events.length}/9 · ${trace1.path.length} samples · score ${trace1.results ? trace1.results.score : trace1.score} · hull ${Math.min(trace1.hull.minBall, trace1.hull.minDrawn)}`);
    console.log(`BASELINE ${BASELINE_FILE}`);
    console.log(`EVIDENCE ${EVIDENCE_FILE}`);
    console.log(`RESULT ${evidence.pass ? 'PASS' : 'FAIL'}`);
    if (!evidence.pass) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
}

/* ------------------------------------------------------------------------ */
(async () => {
  const args = parseArgs(process.argv);
  if (args.help) {
    console.log('usage: node tools-v2/look-harness.cjs <test|bench|trace|compare> [options]');
    return;
  }
  if (args.mode === 'bench') return cmdBench(args);
  if (args.mode === 'trace') return cmdTrace(args);
  if (args.mode === 'compare') return cmdCompare(args);
  return cmdTest(args);
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
