#!/usr/bin/env node
/* tools-v2/lib.cjs — LOOK-V2 test-bank shared plumbing.
 *
 * LV-00 (BUILD-PLAN §3): one reproducible harness for the renderer swap.
 * This file owns: the static server, the Chromium launch flags, the
 * game-ready wait, the draw-call/triangle probe, stats, payload and
 * memory readers, and error collection.
 *
 * No game file is imported or modified here. The probe wraps the public
 * WebGL2 prototype and window.render from the page side; it does not
 * touch gameplay state.
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const VIEWPORT = { width: 1280, height: 720 };
const DPR = 1;

/* Same flags as BUILD-PLAN §11 (the three benchmark) plus no-store.
 * --disable-frame-rate-limit / --disable-gpu-vsync remove the 60 Hz cap;
 * --use-angle=metal keeps the Apple M4 GPU (not SwiftShader). */
const CHROMIUM_FLAGS = [
  '--use-angle=metal',
  '--enable-gpu',
  '--ignore-gpu-blocklist',
  '--disable-frame-rate-limit',
  '--disable-gpu-vsync',
  '--enable-precise-memory-info',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.cjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm',
  '.bin': 'application/octet-stream',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
};

function sha256File(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function rel(p) { return path.relative(ROOT, p).split(path.sep).join('/'); }

/* ------------------------------------------------------------------------ */
/* Static server: same origin for v1 (single HTML) and v2 (folder + assets). */
/* Text is gzip-compressed when the client accepts it, so transferSize is a  */
/* real network number, not the decoded file size.                          */
/* ------------------------------------------------------------------------ */
function startStaticServer(root = ROOT) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
        let file = path.normalize(path.join(root, urlPath === '/' ? '/index.html' : urlPath));
        if (!file.startsWith(root + path.sep) && file !== root) {
          res.writeHead(403); res.end('forbidden'); return;
        }
        let st;
        try { st = fs.statSync(file); } catch { res.writeHead(404); res.end('not found'); return; }
        if (st.isDirectory()) {
          file = path.join(file, 'index.html');
          try { st = fs.statSync(file); } catch { res.writeHead(404); res.end('not found'); return; }
        }
        const ext = path.extname(file).toLowerCase();
        const type = MIME[ext] || 'application/octet-stream';
        const raw = fs.readFileSync(file);
        const compressible = /^(text\/|application\/(json|javascript|wasm)|image\/svg)/.test(type);
        const acceptsGzip = /\bgzip\b/.test(req.headers['accept-encoding'] || '');
        const headers = {
          'Content-Type': type,
          'Cache-Control': 'no-store',
          'Access-Control-Allow-Origin': '*',
        };
        if (compressible && acceptsGzip && raw.length > 1024) {
          const gz = zlib.gzipSync(raw, { level: 9 });
          headers['Content-Encoding'] = 'gzip';
          headers['Content-Length'] = gz.length;
          res.writeHead(200, headers);
          res.end(gz);
        } else {
          headers['Content-Length'] = raw.length;
          res.writeHead(200, headers);
          res.end(raw);
        }
      } catch (e) {
        res.writeHead(500); res.end(String(e && e.stack || e));
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, origin: `http://127.0.0.1:${port}`, close: () => new Promise(r => server.close(r)) });
    });
  });
}

function targetUrl(origin, target) {
  if (/^https?:\/\//i.test(target)) return target;
  return origin + '/' + String(target).replace(/^\/+/, '');
}

/* ------------------------------------------------------------------------ */
/* Browser + page                                                            */
/* ------------------------------------------------------------------------ */
async function launchBrowser(opts = {}) {
  const { chromium } = require('playwright');
  const browser = await chromium.launch({
    headless: opts.headless !== false,
    args: CHROMIUM_FLAGS,
  });
  return browser;
}

async function newGamePage(browser) {
  const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: DPR });
  const errors = attachErrorCollectors(page);
  return { page, errors };
}

function attachErrorCollectors(page) {
  const consoleErrors = [];
  const consoleWarnings = [];
  const webglWarnings = [];
  const pageErrors = [];
  page.on('pageerror', e => {
    pageErrors.push(String((e && e.message) || e).split('\n')[0].slice(0, 500));
  });
  page.on('console', m => {
    const text = m.text();
    if (m.type() === 'error') consoleErrors.push(text.slice(0, 500));
    else if (m.type() === 'warning') {
      consoleWarnings.push(text.slice(0, 500));
      if (/webgl|shader|three|gpu|context lost/i.test(text)) webglWarnings.push(text.slice(0, 500));
    }
  });
  return {
    consoleErrors, consoleWarnings, webglWarnings, pageErrors,
    summary() {
      return {
        consoleErrors: consoleErrors.slice(),
        consoleWarningsCount: consoleWarnings.length,
        consoleWarnings: consoleWarnings.slice(0, 20),
        webglWarnings: webglWarnings.slice(),
        pageErrors: pageErrors.slice(),
        totalErrors: consoleErrors.length + pageErrors.length,
      };
    },
  };
}

async function waitGameReady(page, timeout = 45000) {
  await page.waitForFunction(
    () => typeof G !== 'undefined' && (window.__lookReady === true || !!(window.__roomImport && window.__roomImport.ready)),
    null,
    { timeout }
  );
  // Let the boot frame settle; the room import is synchronous but the
  // first render compiles programs and uploads buffers.
  await sleep(400);
}

/* ------------------------------------------------------------------------ */
/* Page-side probe: draw calls, triangles, per-render frame stats.           */
/* Wraps WebGL2RenderingContext.prototype draw* methods and window.render.   */
/* Safe to install after boot: every draw goes through the prototype.       */
/* ------------------------------------------------------------------------ */
async function installProbe(page) {
  await page.evaluate(() => {
    if (window.__lookProbeInstalled) return;
    window.__lookProbeInstalled = true;
    const probe = window.__lookProbe = {
      on: false, calls: 0, triangles: 0, points: 0, lines: 0,
      frame: null, rafFrames: [],
    };
    const P = WebGL2RenderingContext.prototype;
    const wrap = (name, fn) => {
      const orig = P[name];
      if (typeof orig !== 'function' || orig.__lookWrapped) return;
      const wrapped = function (...a) {
        if (probe.on) fn.apply(null, a);
        return orig.apply(this, a);
      };
      wrapped.__lookWrapped = true;
      P[name] = wrapped;
    };
    const TRIANGLES = 4, POINTS = 0, LINES = 1;
    wrap('drawArrays', (mode, first, count) => {
      probe.calls++;
      if (mode === TRIANGLES) probe.triangles += count / 3;
      else if (mode === POINTS) probe.points += count;
      else if (mode === LINES) probe.lines += count / 2;
    });
    wrap('drawElements', (mode, count) => {
      probe.calls++;
      if (mode === TRIANGLES) probe.triangles += count / 3;
    });
    wrap('drawArraysInstanced', (mode, first, count, instances) => {
      probe.calls++;
      if (mode === TRIANGLES) probe.triangles += (count / 3) * instances;
    });
    wrap('drawElementsInstanced', (mode, count, type, offset, instances) => {
      probe.calls++;
      if (mode === TRIANGLES) probe.triangles += (count / 3) * instances;
    });
    wrap('drawRangeElements', (mode, start, end, count) => {
      probe.calls++;
      if (mode === TRIANGLES) probe.triangles += count / 3;
    });

    const origRender = window.render;
    if (typeof origRender === 'function' && !origRender.__lookWrapped) {
      const wrapped = function (...args) {
        probe.on = true;
        probe.calls = 0; probe.triangles = 0; probe.points = 0; probe.lines = 0;
        const t0 = performance.now();
        try {
          return origRender.apply(this, args);
        } finally {
          probe.on = false;
          const f = probe.frame = {
            draws: probe.calls,
            triangles: Math.round(probe.triangles),
            points: probe.points,
            lines: probe.lines,
            renderMs: +(performance.now() - t0).toFixed(3),
          };
          if (probe.rafFrames.length < 200000) probe.rafFrames.push(f.draws);
        }
      };
      wrapped.__lookWrapped = true;
      window.render = wrapped;
    }
  });
}

/* Read the last frame's counters. Prefers the v2 contract surface
 * (window.__lookStats) and falls back to the GL probe (v1). */
async function readFrameStats(page) {
  return page.evaluate(() => {
    const s = window.__lookStats;
    if (s && Number.isFinite(s.calls)) {
      return {
        draws: s.calls,
        triangles: s.triangles,
        points: s.points || 0,
        lines: s.lines || 0,
        renderMs: s.renderMs ?? null,
        source: 'window.__lookStats',
        memory: s.memory || null,
      };
    }
    const f = window.__lookProbe && window.__lookProbe.frame;
    if (f) return { ...f, source: 'WebGL2 draw probe' };
    return null;
  });
}

/* ------------------------------------------------------------------------ */
/* Stats                                                                     */
/* ------------------------------------------------------------------------ */
function stats(values) {
  const a = (values || []).filter(v => Number.isFinite(v)).slice().sort((x, y) => x - y);
  if (!a.length) return { n: 0, min: null, p50: null, p90: null, p95: null, p99: null, max: null, mean: null };
  const q = p => +a[Math.min(a.length - 1, Math.max(0, Math.floor(a.length * p)))].toFixed(3);
  return {
    n: a.length,
    min: +a[0].toFixed(3),
    p50: q(0.50),
    p90: q(0.90),
    p95: q(0.95),
    p99: q(0.99),
    max: +a[a.length - 1].toFixed(3),
    mean: +(a.reduce((s, v) => s + v, 0) / a.length).toFixed(3),
  };
}

function onePercentLow(values) {
  const a = (values || []).filter(v => Number.isFinite(v)).slice().sort((x, y) => y - x);
  if (!a.length) return null;
  const n = Math.max(1, Math.ceil(a.length * 0.01));
  return +(a.slice(0, n).reduce((s, v) => s + v, 0) / n).toFixed(3);
}

/* ------------------------------------------------------------------------ */
/* Per-state measurement                                                     */
/* ------------------------------------------------------------------------ */
async function measureState(page, frames = 180) {
  const data = await page.evaluate(async (n) => {
    const gl = (window.__lookView && window.__lookView.gl) || canvas.getContext('webgl2');
    const renderFn = (window.__lookView && typeof window.__lookView.render === 'function')
      ? () => window.__lookView.render()
      : window.render;
    const frameStats = () => {
      const s = window.__lookStats;
      if (s && Number.isFinite(s.calls)) return { draws: s.calls, triangles: s.triangles };
      const f = window.__lookProbe && window.__lookProbe.frame;
      return f ? { draws: f.draws, triangles: f.triangles } : null;
    };
    // The QA readback (shadowWatch) is measured separately; disable it for
    // the frame-time sample so the gate is the render layer, not a 1x1 stall.
    const savedShadowWatch = window.shadowWatch;
    window.shadowWatch = () => {};
    // Warm up shader/program uploads and the GPU queue.
    for (let i = 0; i < 24; i++) renderFn();
    gl.finish();

    const sync = [], draws = [], triangles = [];
    for (let i = 0; i < n; i++) {
      const t0 = performance.now();
      renderFn();
      gl.finish();                       // GPU-complete: this is the frame cost
      sync.push(performance.now() - t0);
      const f = frameStats();
      if (f) { draws.push(f.draws); triangles.push(f.triangles); }
    }

    // Wall-clock rAF pacing, measured with the QA pixel readback disabled.
    // Headless Chromium's compositor paces this; it is reported for
    // transparency, but the gate uses the synchronous render cost above.
    const raf = [];
    await new Promise(resolve => {
      let prev = null, k = 0;
      const f = t => {
        if (prev !== null) raf.push(t - prev);
        prev = t;
        if (++k <= 120) requestAnimationFrame(f); else resolve();
      };
      requestAnimationFrame(f);
    });
    window.shadowWatch = savedShadowWatch;

    return { sync, draws, triangles, raf, last: frameStats() };
  }, frames);

  return {
    renderCostMs: stats(data.sync),
    rafDeltaMs: stats(data.raf.slice(2)),
    rafOnePercentLow: onePercentLow(data.raf.slice(2)),
    draws: { ...stats(data.draws), last: data.draws.length ? data.draws[data.draws.length - 1] : null },
    triangles: { ...stats(data.triangles), last: data.triangles.length ? data.triangles[data.triangles.length - 1] : null },
  };
}

/* ------------------------------------------------------------------------ */
/* Payload + memory + environment                                            */
/* ------------------------------------------------------------------------ */
async function readPayload(page) {
  return page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const resources = performance.getEntriesByType('resource').map(r => ({
      name: r.name.split('/').slice(-1)[0] || r.name,
      url: r.name,
      transferSize: r.transferSize || 0,
      encodedBodySize: r.encodedBodySize || 0,
      decodedBodySize: r.decodedBodySize || 0,
      durationMs: +(r.duration || 0).toFixed(1),
    }));
    const total = {
      transferSize: nav.transferSize || 0,
      encodedBodySize: nav.encodedBodySize || 0,
      decodedBodySize: nav.decodedBodySize || 0,
    };
    for (const r of resources) {
      total.transferSize += r.transferSize;
      total.encodedBodySize += r.encodedBodySize;
      total.decodedBodySize += r.decodedBodySize;
    }
    return {
      navigation: {
        transferSize: nav.transferSize || 0,
        encodedBodySize: nav.encodedBodySize || 0,
        decodedBodySize: nav.decodedBodySize || 0,
      },
      resources,
      total,
    };
  });
}

async function readMemory(page) {
  return page.evaluate(() => {
    const m = performance.memory
      ? {
          usedJSHeapSize: performance.memory.usedJSHeapSize,
          totalJSHeapSize: performance.memory.totalJSHeapSize,
          jsHeapSizeLimit: performance.memory.jsHeapSizeLimit,
        }
      : null;
    const look = window.__lookStats;
    return {
      jsHeap: m,
      renderer: (look && look.memory) || null,
      devicePixelRatio: window.devicePixelRatio,
      canvas: (() => {
        const c = document.getElementById('gl');
        return c ? { width: c.width, height: c.height, cssWidth: c.clientWidth, cssHeight: c.clientHeight } : null;
      })(),
    };
  });
}

async function readEnvironment(page) {
  return page.evaluate(() => {
    const c = document.getElementById('gl');
    const gl = c && (c.getContext('webgl2') || c.getContext('webgl'));
    let gpu = 'n/a';
    try {
      const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
      gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : (gl ? gl.getParameter(gl.RENDERER) : 'n/a');
    } catch (e) { gpu = 'error: ' + e.message; }
    return {
      gpu,
      vendor: (() => { try { const e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR); } catch { return 'n/a'; } })(),
      webglVersion: gl ? gl.getParameter(gl.VERSION) : null,
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      devicePixelRatio: window.devicePixelRatio,
      screen: typeof G !== 'undefined' ? G.screen : null,
    };
  });
}

/* ------------------------------------------------------------------------ */
/* State helpers                                                             */
/* ------------------------------------------------------------------------ */
async function gotoTitle(page) {
  await page.evaluate(() => {
    if (typeof endIntroScene === 'function' && G.intro.phase === 'scene') endIntroScene();
    if (typeof setScreen === 'function') setScreen('MAIN_MENU');
  });
  await sleep(1200);
}

async function gotoGameplay(page) {
  await page.evaluate(() => {
    if (typeof startLevel === 'function') startLevel('toy-bedroom');
  });
  await sleep(1200);
  await page.evaluate(() => {
    if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
    G.run.departHold = 0;
  });
  await sleep(600);
}

/* ------------------------------------------------------------------------ */
/* Contract coverage: every symbol the game calls today must be documented.  */
/* The list is code-derived (see docs/look-v2/RENDER-CONTRACT.md §3-§5) and  */
/* deliberately uses exact backticked tokens, not categories.                */
/* ------------------------------------------------------------------------ */
const CONTRACT_TOKENS = [
  'class Node', 'class Mesh', 'scene.add', 'Node.add', 'updateWorld', 'node.pos', 'node.rot', 'node.scl',
  'node.visible', 'node.world', 'node.children', 'node.parent',
  'geoFromTris', 'boxGeo', 'cylGeo', 'sphereGeo', 'planeGeo', 'lineGeo', 'GeoData',
  'Mesh.geo', 'Mesh.color', 'Mesh.emissive', 'Mesh.cast', 'Mesh.receive', 'Mesh.alpha',
  'Mesh.shine', 'Mesh.shineExp', 'Mesh.steel', 'Mesh.matKind', 'Mesh.matScale', 'Mesh.flatLayer',
  'Mesh.floorTex', 'Mesh.floorMap', 'Mesh.noSun', 'Mesh.noOutline',
  'render()', 'resize()', 'canvas', 'projM', 'viewM', 'projectToScreen', 'updateAimTarget',
  'readPixels', 'drawImage(canvas', 'dust', 'DUST_N', 'spawnPuff', 'updateDust',
  'makeFloorTexture', 'sunDir', 'CONFIG.art', 'CONFIG.camera', 'CONFIG.quality',
  '__lookStats', '__lookReady', '__outlineCount', '__outlinePx', 'preserveDrawingBuffer',
];

function checkContract(docPath = path.join(ROOT, 'docs/look-v2/RENDER-CONTRACT.md')) {
  const doc = fs.existsSync(docPath) ? fs.readFileSync(docPath, 'utf8') : '';
  const missing = CONTRACT_TOKENS.filter(t => !doc.includes(t));
  const src = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');
  const glLines = src.split('\n').filter(l => l.includes('gl.')).length;
  const glOccurrences = (src.match(/gl\./g) || []).length;
  const readPixels = (src.match(/readPixels\(/g) || []).length;
  return {
    pass: !!doc && missing.length === 0,
    doc: rel(docPath),
    tokens: CONTRACT_TOKENS.length,
    missing,
    measured: { glLines, glOccurrences, readPixels },
  };
}

module.exports = {
  ROOT, VIEWPORT, DPR, CHROMIUM_FLAGS,
  sha256File, sleep, rel,
  startStaticServer, targetUrl,
  launchBrowser, newGamePage, waitGameReady,
  installProbe, readFrameStats, stats, onePercentLow, measureState,
  readPayload, readMemory, readEnvironment,
  gotoTitle, gotoGameplay,
  attachErrorCollectors,
  CONTRACT_TOKENS, checkContract,
};
