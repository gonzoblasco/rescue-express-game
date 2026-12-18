#!/usr/bin/env node
/* tools-v2/perf.cjs — LOOK-V2 performance / payload / memory probe.
 *
 * LV-00 (BUILD-PLAN §2.1-2.2): measures the render layer at 1280x720 DPR 1
 * without vsync. The primary frame-time number is a synchronous
 * render()+gl.finish() loop (GPU-complete). Wall-clock rAF deltas are also
 * recorded, but headless Chromium's compositor paces them; they are not
 * used as the gate. The QA readback cost is measured separately because
 * v1's shadowWatch does two 1x1 readPixels every 250 ms.
 *
 * Usage:
 *   node tools-v2/perf.cjs [--target dist/rescue-express-v1.html]
 *                          [--out docs/look-v2/LV-00-baseline.json]
 *                          [--headless false] [--frames 180]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const {
  ROOT, sha256File, sleep, rel, startStaticServer, targetUrl,
  launchBrowser, newGamePage, waitGameReady, installProbe,
  measureState, readPayload, readMemory, readEnvironment,
  gotoTitle, gotoGameplay, stats,
} = require('./lib.cjs');

const DEFAULT_TARGET = 'dist/rescue-express-v1.html';
const DEFAULT_OUT = 'docs/look-v2/LV-00-baseline.json';

function parseArgs(argv) {
  const args = { target: DEFAULT_TARGET, out: null, headless: true, frames: 180 };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--target') args.target = argv[++i];
    else if (a === '--out') args.out = argv[++i];
    else if (a === '--headless') args.headless = argv[++i] !== 'false';
    else if (a === '--frames') args.frames = parseInt(argv[++i], 10);
    else if (a === '--help' || a === '-h') args.help = true;
    else if (!a.startsWith('-')) args.target = a;
  }
  return args;
}

/* ------------------------------------------------------------------------ */
/* Core measurement (reused by look-harness.cjs)                             */
/* ------------------------------------------------------------------------ */
async function measureTarget(browser, url, opts = {}) {
  const frames = opts.frames || 180;
  const { page, errors } = await newGamePage(browser);
  const result = {
    target: { url, frames },
    environment: null,
    loadMs: null,
    title: null,
    gameplay: null,
    qaReadback: null,
    payload: null,
    memory: null,
    errors: null,
  };
  try {
    const t0 = Date.now();
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    result.loadMs = Date.now() - t0;
    await installProbe(page);
    result.environment = await readEnvironment(page);
    result.environment.viewport = { width: 1280, height: 720, dpr: 1 };
    result.environment.flags = require('./lib.cjs').CHROMIUM_FLAGS;

    await gotoTitle(page);
    result.title = await measureState(page, Math.min(frames, 120));
    result.title.state = 'MAIN_MENU';

    await gotoGameplay(page);
    result.gameplay = await measureState(page, frames);
    result.gameplay.state = 'PLAYING';
    result.gameplay.room = await page.evaluate(() => (window.__roomImport && {
      nodesTotal: window.__roomImport.nodesTotal,
      meshNodes: window.__roomImport.meshNodes,
      triangles: window.__roomImport.triangles,
      materials: window.__roomImport.materials,
      ready: window.__roomImport.ready,
    }) || null);

    // QA readback cost, measured exactly as shadowWatch uses it: render,
    // one 1x1 RGBA read, GPU sync. Delta vs render-only is the hitch.
    const qa = await page.evaluate(async (n) => {
      const gl = (window.__lookView && window.__lookView.gl) || canvas.getContext('webgl2');
      const renderFn = (window.__lookView && typeof window.__lookView.render === 'function')
        ? () => window.__lookView.render()
        : window.render;
      const px = new Uint8Array(4);
      const times = [];
      for (let i = 0; i < 12; i++) { renderFn(); gl.finish(); } // warm
      for (let i = 0; i < n; i++) {
        const t0 = performance.now();
        renderFn();
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        gl.finish();
        times.push(performance.now() - t0);
      }
      return times;
    }, 40);
    result.qaReadback = {
      method: 'render + 1x1 readPixels + gl.finish',
      ms: stats(qa),
    };

    result.payload = await readPayload(page);
    result.memory = await readMemory(page);
    result.errors = errors.summary();
  } finally {
    await page.close().catch(() => {});
  }
  return result;
}

function summarize(perf) {
  const lines = [];
  const fmt = s => s && s.n ? `p50 ${s.p50} ms · p95 ${s.p95} ms · p99 ${s.p99} ms · max ${s.max} ms` : 'n/a';
  lines.push(`TARGET      ${perf.target.url}`);
  lines.push(`GPU         ${perf.environment ? perf.environment.gpu : 'n/a'}`);
  lines.push(`LOAD        ${perf.loadMs} ms to first ready frame`);
  for (const state of ['title', 'gameplay']) {
    const s = perf[state];
    lines.push(`${state.toUpperCase().padEnd(11)} frame ${fmt(s.renderCostMs)}`);
    lines.push(`${''.padEnd(11)} raf   ${fmt(s.rafDeltaMs)} (compositor-paced; reported, not gated)`);
    lines.push(`${''.padEnd(11)} draws ${s.draws.p50} p50 / ${s.draws.p95} p95 / ${s.draws.max} max`);
    lines.push(`${''.padEnd(11)} tris  ${s.triangles.p50} p50 / ${s.triangles.max} max`);
  }
  if (perf.qaReadback) lines.push(`QA READBACK ${fmt(perf.qaReadback.ms)} (render+1x1 read+finish)`);
  if (perf.payload) lines.push(`PAYLOAD     ${(perf.payload.total.transferSize / 1048576).toFixed(2)} MB transfer / ${(perf.payload.total.decodedBodySize / 1048576).toFixed(2)} MB decoded`);
  if (perf.memory && perf.memory.jsHeap) lines.push(`JS HEAP     ${(perf.memory.jsHeap.usedJSHeapSize / 1048576).toFixed(1)} MB used / ${(perf.memory.jsHeap.totalJSHeapSize / 1048576).toFixed(1)} MB total`);
  if (perf.errors) lines.push(`ERRORS      ${perf.errors.totalErrors} console/pageerror · ${perf.errors.webglWarnings.length} WebGL warning(s)`);
  return lines.join('\n');
}

/* ------------------------------------------------------------------------ */
/* CLI                                                                       */
/* ------------------------------------------------------------------------ */
if (require.main === module) {
  (async () => {
    const args = parseArgs(process.argv);
    if (args.help) {
      console.log('usage: node tools-v2/perf.cjs [--target <path|url>] [--out <json>] [--headless false] [--frames N]');
      return;
    }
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
      if (args.out) {
        const out = path.isAbsolute(args.out) ? args.out : path.join(ROOT, args.out);
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, JSON.stringify(perf, null, 2) + '\n');
        console.log(`WROTE ${rel(out)}`);
      }
    } finally {
      await browser.close().catch(() => {});
      await server.close().catch(() => {});
    }
  })().catch(e => { console.error(e && e.stack || e); process.exit(1); });
}

module.exports = { measureTarget, summarize };
