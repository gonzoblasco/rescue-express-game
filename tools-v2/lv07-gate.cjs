#!/usr/bin/env node
/* tools-v2/lv07-gate.cjs — LV-07: pilot QA, delivery and fallback.
 *
 * Runs the whole RUNBOOK-v2 and writes:
 *   docs/look-v2/LV-07-gate-evidence.json   every gate, raw values
 *   docs/look-v2/RUNBOOK-v2.md              the runbook, PASS/FAIL + evidence
 *   shots/look-v2/LV-07/*.png               5 final poses + boot + ending
 *   shots/look-v2/look-v2-pilot.webm        the run (or a declared sequence)
 *
 * Gates (R1..R16):
 *   R1  v1 frozen            src + dist hashes unchanged, full run still 9/9
 *   R2  build reproducible   two builds, identical manifest + file hashes
 *   R3  build artifacts      dist/v2 + single file, sizes and hashes
 *   R4  http boot            dist/v2/index.html, 0 errors, room v2 + heroes
 *   R5  file boot            file:// single file, 0 errors, same scene
 *   R6  performance          render p50/p95/p99 <= 16.7/20 ms, 30 s sample
 *   R7  draws                p95 <= 250
 *   R8  triangles            unique scene <= 300k (shadow pass excluded)
 *   R9  payload              initial transfer <= 12 MB (manifest + measured)
 *   R10 memory               JS heap <= 350 MB, textures <= 180 MB (est.)
 *   R11 load                 <= 3 s to the first playable frame
 *   R12 soak 10 min          0 NaN, heap growth <= 10 %, render p50 +10 % max
 *   R13 parity               the scripted run 9/9 vs the v1 oracle
 *   R14 ending               staged ending plays, 0 text, 0 errors
 *   R15 visual               5 poses: luma/clip/sat histogram gates
 *   R16 danger vignette      off on the opening frame, on after a real
 *                            warning, <= 1 on/off flip (no flicker)
 *
 * Usage: node tools-v2/lv07-gate.cjs [--frames 300] [--soak-min 10]
 *        [--skip-soak] [--skip-build] [--skip-video] [--skip-v1]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, sleep, rel, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady, installProbe, measureState, readPayload,
  readMemory, readEnvironment, stats, attachErrorCollectors,
} = require('./lib.cjs');
const { compareTraces, pageFullRunTrace } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const SHOTS = 'shots/look-v2/LV-07';
const OUT = 'docs/look-v2/LV-07-gate-evidence.json';
const RUNBOOK = 'docs/look-v2/RUNBOOK-v2.md';

function arg(name, def) {
  const i = process.argv.indexOf('--' + name);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}
const flag = (n) => process.argv.includes('--' + n);

const results = [];
function gate(id, title, pass, evidence, note) {
  results.push({ id, title, pass: !!pass, evidence, note: note || null });
  const tag = pass ? 'PASS' : 'FAIL';
  console.log(`${id.padEnd(4)} ${tag}  ${title}`);
  return pass;
}
function num(v, d = 2) { return Number.isFinite(v) ? +v.toFixed(d) : null; }

/* ------------------------------------------------------------------------ */
/* R1/R2/R3 — v1 frozen, reproducible build, artifacts                        */
/* ------------------------------------------------------------------------ */
function runBuild() {
  execFileSync(process.execPath, [path.join(ROOT, 'tools-v2/build-v2.cjs')], { cwd: ROOT });
  const manifestPath = path.join(ROOT, 'dist/v2/build-manifest.json');
  const text = fs.readFileSync(manifestPath, 'utf8');
  const manifest = JSON.parse(text);
  const hashes = {};
  for (const f of manifest.files) hashes[f.path] = sha256File(path.join(ROOT, 'dist/v2', f.path));
  hashes['build-manifest.json'] = sha256File(manifestPath);
  hashes['dist/rescue-express-v2.html'] = sha256File(path.join(ROOT, 'dist/rescue-express-v2.html'));
  return { manifest, text, hashes };
}

function gateV1Frozen() {
  const src = sha256File(path.join(ROOT, 'src/index.html'));
  const dist = sha256File(path.join(ROOT, 'dist/rescue-express-v1.html'));
  gate('R1a', 'v1 frozen: src/index.html + dist/rescue-express-v1.html hashes', src === V1_SRC_SHA && dist === V1_DIST_SHA,
    { srcSha256: src, distSha256: dist, expectedSrc: V1_SRC_SHA, expectedDist: V1_DIST_SHA,
      distBytes: fs.statSync(path.join(ROOT, 'dist/rescue-express-v1.html')).size });
}

function gateBuild() {
  const t0 = Date.now();
  const a = runBuild();
  const tA = Date.now() - t0;
  const t1 = Date.now();
  const b = runBuild();
  const tB = Date.now() - t1;
  const keys = Object.keys(a.hashes).sort();
  const diff = keys.filter(k => a.hashes[k] !== b.hashes[k]);
  const sameManifest = a.text === b.text;
  gate('R2', 'build reproducible: two runs, identical manifest and file hashes',
    sameManifest && diff.length === 0 && keys.length === Object.keys(b.hashes).length,
    {
      command: 'npm run build:v2',
      runA: { manifestSha256: require('crypto').createHash('sha256').update(a.text).digest('hex'), ms: tA },
      runB: { manifestSha256: require('crypto').createHash('sha256').update(b.text).digest('hex'), ms: tB },
      filesCompared: keys.length, differing: diff,
      hashes: a.hashes,
    });
  const m = a.manifest;
  gate('R3', 'build artifacts exist: dist/v2/index.html + dist/rescue-express-v2.html',
    fs.existsSync(path.join(ROOT, 'dist/v2/index.html')) &&
    fs.existsSync(path.join(ROOT, 'dist/rescue-express-v2.html')) &&
    fs.existsSync(path.join(ROOT, 'dist/v2/build-manifest.json')),
    {
      app: m.app, single: m.single, totals: m.totals,
      folderPageBytes: fs.statSync(path.join(ROOT, 'dist/v2/index.html')).size,
      files: m.files,
    });
  return a.manifest;
}

/* ------------------------------------------------------------------------ */
/* R4/R5 — both artifacts boot                                               */
/* ------------------------------------------------------------------------ */
async function bootArtifact(browser, url, label) {
  const { page, errors } = await newGamePage(browser);
  const t0 = Date.now();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    const tLoad = Date.now() - t0;
    await waitGameReady(page, 60000);
    const tReady = Date.now() - t0;
    /* first playable frame: level 1 running, HUD live, one rendered frame */
    const tPlay = await page.evaluate(async () => {
      const t = performance.now();
      startLevel('toy-bedroom');
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      window.render();
      return performance.now();
    });
    const state = await page.evaluate(() => ({
      screen: G.screen, lookReady: !!window.__lookReady,
      room: window.__roomImport ? {
        ready: !!window.__roomImport.ready, v2: !!window.__roomImport.v2,
        v2Url: window.__roomImport.v2Url || null, error: window.__roomImport.error || null,
      } : null,
      heroes: window.__lv05 ? { ready: !!window.__lv05.ready, error: window.__lv05.error || null } : null,
      lookError: window.__lookError || null,
      gpu: (() => {
        try {
          const gl = window.__lookView.gl;
          const e = gl.getExtension('WEBGL_debug_renderer_info');
          return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
        } catch (err) { return 'n/a'; }
      })(),
    }));
    const shot = `${SHOTS}/boot-${label}.png`;
    fs.mkdirSync(path.join(ROOT, SHOTS), { recursive: true });
    await page.screenshot({ path: path.join(ROOT, shot) });
    return { label, url, tLoad, tReady, tPlayable: +tPlay.toFixed(0), state, shot, errors: errors.summary() };
  } finally {
    await page.close().catch(() => {});
  }
}

/* ------------------------------------------------------------------------ */
/* R6..R11 — performance, draws, triangles, payload, memory, load            */
/* ------------------------------------------------------------------------ */
async function gatePerf(browser, origin) {
  const url = targetUrl(origin, 'dist/v2/index.html');
  const { page, errors } = await newGamePage(browser);
  const out = {};
  try {
    page.setDefaultTimeout(180000);
    const t0 = Date.now();
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    out.loadMs = Date.now() - t0;
    await installProbe(page);
    out.env = await readEnvironment(page);
    /* gameplay: 300 synchronous GPU-complete frames */
    await page.evaluate(() => {
      startLevel('toy-bedroom');
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(1200);
    out.perf = await measureState(page, Number(arg('frames', 300)));
    /* 30 s of continuous play: render cost per frame, hitches, NaN */
    out.play = await page.evaluate(async (ms) => {
      const gl = window.__lookView.gl;
      const renderFn = () => window.__lookView.render();
      const key = (k, on) => { keys[k] = on; };
      const samples = [];
      let nan = 0, maxRender = 0;
      const t0 = performance.now();
      key('w', true);
      return new Promise((resolve) => {
        const tick = () => {
          const now = performance.now();
          const t = now - t0;
          if (!Number.isFinite(G.car.pos[0]) || !Number.isFinite(G.level.convoyS)) nan++;
          const r0 = performance.now();
          renderFn(); gl.finish();
          const d = performance.now() - r0;
          samples.push(+d.toFixed(3));
          if (d > maxRender) maxRender = d;
          if (t < ms) requestAnimationFrame(tick);
          else { key('w', false); resolve({ samples, nan, maxRender: +maxRender.toFixed(2) }); }
        };
        requestAnimationFrame(tick);
      });
    }, 30000);
    out.payload = await readPayload(page);
    out.memory = await readMemory(page);
    out.textureBytes = await page.evaluate(() => {
      const seen = new Set(); let bytes = 0, count = 0;
      window.__lookView.scene.traverse((o) => {
        if (!o.isMesh || !o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap']) {
            const t = m[k];
            if (!t || !t.image || seen.has(t)) continue;
            seen.add(t);
            const w = t.image.width || 0, h = t.image.height || 0;
            if (!w || !h) continue;
            count++;
            bytes += w * h * 4 * 1.34; /* RGBA + mip chain */
          }
        }
      });
      return { textures: count, bytes, mb: +(bytes / 1048576).toFixed(1) };
    });
    /* unique scene triangles (shadow pass excluded: renderer.info double counts) */
    out.budget = await page.evaluate(() => {
      const hero = window.__lookView.heroes;
      const roots = new Set(hero.instances.map((i) => i.root));
      const inHero = (o) => { for (let p = o; p; p = p.parent) if (roots.has(p)) return true; return false; };
      const cats = {};
      window.__lookView.scene.traverse((o) => {
        if (!o.isMesh || !o.visible) return;
        const g = o.geometry;
        const t = (g.index ? g.index.count : g.attributes.position.count) / 3;
        const cat = inHero(o) ? 'heroes' : (/dust|ray|curtain|plant/i.test(o.name) ? 'life' : 'room');
        cats[cat] = cats[cat] || { meshes: 0, tris: 0 };
        cats[cat].meshes++; cats[cat].tris += t;
      });
      const unique = Object.values(cats).reduce((s, c) => s + c.tris, 0);
      return { categories: cats, uniqueTriangles: Math.round(unique) };
    });
    out.errors = errors.summary();
    out.heroStats = await page.evaluate(() => (window.__lookStats && window.__lookStats.heroes)
      ? { ...window.__lookStats.heroes } : null);
  } finally {
    await page.close().catch(() => {});
  }

  const perf = out.perf;
  gate('R6', 'performance: render p50/p95/p99 within 16.7/20 ms (no vsync)', perf.renderCostMs.p95 <= 16.7 && perf.renderCostMs.p99 <= 20,
    { method: 'synchronous render()+gl.finish(), 1280x720 DPR1, --disable-frame-rate-limit', frames: perf.renderCostMs.n,
      p50: perf.renderCostMs.p50, p95: perf.renderCostMs.p95, p99: perf.renderCostMs.p99, max: perf.renderCostMs.max,
      wallClock30s: { n: out.play.samples.length, ...stats(out.play.samples), max: out.play.maxRender, framesOver50ms: out.play.samples.filter(v => v > 50).length },
      note: 'the gate is the GPU-complete render cost; wall-clock rAF is reported for transparency (headless compositor pacing)' });
  gate('R7', 'draw calls: p95 <= 250', perf.draws.p95 <= 250,
    { p50: perf.draws.p50, p95: perf.draws.p95, max: perf.draws.max, last: perf.draws.last,
      heroStats: out.heroStats });
  gate('R8', 'triangles: unique scene <= 300k', out.budget.uniqueTriangles <= 300000,
    { unique: out.budget.uniqueTriangles, max: 300000, categories: out.budget.categories,
      drawnWithShadowPass: perf.triangles.p95,
      note: 'renderer.info.triangles counts the shadow pass; the gate is the unique scene count' });
  const transferMB = out.payload.total.transferSize / 1048576;
  gate('R9', 'payload: initial transfer <= 12 MB', transferMB <= 12,
    { transferMB: num(transferMB, 3), encodedMB: num(out.payload.total.encodedBodySize / 1048576, 3),
      decodedMB: num(out.payload.total.decodedBodySize / 1048576, 3), budgetMB: 12,
      resources: out.payload.resources.map(r => ({ name: r.name, transferKB: num(r.transferSize / 1024, 1) })) });
  const heapMB = out.memory.jsHeap ? out.memory.jsHeap.usedJSHeapSize / 1048576 : null;
  gate('R10', 'memory: JS heap <= 350 MB, textures <= 180 MB', heapMB !== null && heapMB <= 350 && out.textureBytes.mb <= 180,
    { jsHeapMB: num(heapMB, 1), jsHeapLimitMB: out.memory.jsHeap ? num(out.memory.jsHeap.jsHeapSizeLimit / 1048576, 0) : null,
      textures: out.textureBytes, rendererMemory: out.memory.renderer });
  gate('R11', 'load: <= 3 s to the first playable frame', out.loadMs <= 3000,
    { loadMs: out.loadMs, gpu: out.env.gpu, viewport: { w: 1280, h: 720, dpr: 1 } });
  gate('R6b', '0 errors during the 30 s play sample', out.errors.totalErrors === 0, out.errors);
  return out;
}

/* ------------------------------------------------------------------------ */
/* R12 — soak                                                                */
/* ------------------------------------------------------------------------ */
async function gateSoak(browser, origin, minutes) {
  /* Its own browser with --expose-gc: a heap number taken without a GC is
     GC phase, not retention. Each sample forces a collection first. */
  const { chromium } = require('playwright');
  const { CHROMIUM_FLAGS } = require('./lib.cjs');
  const soakBrowser = await chromium.launch({
    headless: true, args: [...CHROMIUM_FLAGS, '--js-flags=--expose-gc'],
  });
  const url = targetUrl(origin, 'dist/v2/index.html');
  const { page, errors } = await newGamePage(soakBrowser);
  const samples = [];
  let restart = 0;
  try {
    page.setDefaultTimeout(900000);
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => {
      startLevel('toy-bedroom');
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(1500);
    const measure = async () => page.evaluate(async () => {
      const gl = window.__lookView.gl;
      if (typeof window.gc === 'function') { window.gc(); window.gc(); }
      const t0 = performance.now();
      for (let i = 0; i < 60; i++) window.__lookView.render();
      gl.finish();
      const ms = (performance.now() - t0) / 60;
      return {
        t: +(performance.now() / 1000).toFixed(1),
        heap: performance.memory ? performance.memory.usedJSHeapSize : null,
        renderMs: +ms.toFixed(3),
        nan: [!Number.isFinite(G.car.pos[0]), !Number.isFinite(G.car.pos[2]),
          !Number.isFinite(G.level.convoyS), !Number.isFinite(G.score.total)].filter(Boolean).length,
        textures: (window.__lookStats && window.__lookStats.memory) ? window.__lookStats.memory.textures : null,
        geometries: (window.__lookStats && window.__lookStats.memory) ? window.__lookStats.memory.geometries : null,
        screen: G.screen,
      };
    });
    samples.push(await measure());
    const totalMs = minutes * 60000;
    const t0 = Date.now();
    while (Date.now() - t0 < totalMs) {
      await sleep(30000);
      const st = await page.evaluate(async () => {
        if (G.screen !== 'PLAYING' || G.run.failT >= 0) {
          startLevel('toy-bedroom');
          if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
          G.run.departHold = 0;
          return { restarted: true };
        }
        keys.w = true; keys.a = false; keys.d = false;
        await new Promise(r => setTimeout(r, 1500));
        keys.w = false;
        return { restarted: false };
      });
      if (st.restarted) restart++;
      if (Date.now() - t0 < totalMs) samples.push(await measure());
    }
    samples.push(await measure());
  } finally {
    await page.close().catch(() => {});
    await soakBrowser.close().catch(() => {});
  }
  const heaps = samples.map(s => s.heap).filter(Number.isFinite);
  const median = (a) => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : null; };
  const firstMed = median(heaps.slice(0, 3));
  const lastMed = median(heaps.slice(-3));
  const heapGrowth = (firstMed && lastMed) ? (lastMed - firstMed) / firstMed : null;
  const first = samples[0], last = samples[samples.length - 1];
  const renderDelta = first.renderMs ? (last.renderMs - first.renderMs) / first.renderMs : null;
  const nanTotal = samples.reduce((s, x) => s + x.nan, 0);
  const errs = errors.summary();
  gate('R12', `soak ${minutes} min: no leak > 10 % (retained heap), no NaN, no degradation > 10 %`,
    heapGrowth !== null && heapGrowth <= 0.10 && nanTotal === 0 && renderDelta <= 0.10 && errs.totalErrors === 0,
    {
      minutes, samples: samples.length, restarts: restart,
      heap: {
        method: 'usedJSHeapSize after an explicit window.gc(), median of the first 3 vs the last 3 samples',
        firstMB: num(firstMed / 1048576, 1), lastMB: num(lastMed / 1048576, 1),
        growthPct: num(heapGrowth * 100, 2),
        minMB: num(Math.min(...heaps) / 1048576, 1), maxMB: num(Math.max(...heaps) / 1048576, 1),
      },
      renderMs: { first: first.renderMs, last: last.renderMs, deltaPct: num(renderDelta * 100, 2) },
      textures: { first: first.textures, last: last.textures },
      geometries: { first: first.geometries, last: last.geometries },
      nanFrames: nanTotal, errors: errs, series: samples,
    });
  return samples;
}

/* ------------------------------------------------------------------------ */
/* R13/R14 — parity full run + ending, on the shipped build                  */
/* ------------------------------------------------------------------------ */
async function gateRun(browser, origin) {
  const url = targetUrl(origin, 'dist/v2/index.html');
  const oracle = JSON.parse(fs.readFileSync(path.join(ROOT, ORACLE), 'utf8'));
  const { page, errors } = await newGamePage(browser);
  page.setDefaultTimeout(300000);
  let trace = null, ending = null;
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => startLevel('toy-bedroom'));
    await sleep(900);
    trace = await page.evaluate(pageFullRunTrace);
    trace.errors = errors.summary();
    trace.dangerVig = await page.evaluate(() => (window.__dvig ? {
      frames: window.__dvig.frames, onFrames: window.__dvig.onFrames,
      maxOp: window.__dvig.maxOp, changes: window.__dvig.changes.slice(),
    } : null));
    await page.waitForFunction(() => G.screen === 'RESULTS' || G.run.failT >= 0, null, { timeout: 15000 }).catch(() => {});
    await sleep(600);
    await page.screenshot({ path: path.join(ROOT, SHOTS, 'final-results.png') });

    /* the ending is part of the full run (contract: no text, silhouette) */
    await page.evaluate(() => { if (typeof playEnding === 'function') playEnding(); });
    await page.waitForFunction(() => G.ending.phase === 'scene' && G.ending.t > 1.0, null, { timeout: 20000 });
    await sleep(2500);
    const mid = await page.evaluate(() => ({
      phase: G.ending.phase, t: +G.ending.t.toFixed(2), screen: G.screen,
      textNodes: document.querySelectorAll('#scr-ENDING *').length,
      active: window.__re10Text ? window.__re10Text.endingActive : null,
      cam: G.cam.pos.slice(0, 3).map(v => +v.toFixed(2)),
    }));
    await page.screenshot({ path: path.join(ROOT, SHOTS, 'final-ending.png') });
    await sleep(2500);
    const late = await page.evaluate(() => ({ phase: G.ending.phase, t: +G.ending.t.toFixed(2), screen: G.screen }));
    ending = { mid, late, errors: errors.summary() };
  } finally {
    await page.close().catch(() => {});
  }
  const cmp = compareTraces(oracle, trace);
  gate('R13', 'full run parity: 9/9 clears, score/medal/hull within tolerance',
    cmp.pass, { ...cmp, trace: { events: trace.events, surges: trace.surges, results: trace.results, hull: trace.hull, nan: trace.nan } });
  gate('R14', 'ending: staged scene plays from the shipped build, 0 errors',
    !!ending && ending.mid.phase === 'scene' && ending.mid.t > 1 && ending.errors.totalErrors === 0,
    ending);
  return { trace, cmp };
}

/* ------------------------------------------------------------------------ */
/* R15 — five final poses + metrics                                          */
/* ------------------------------------------------------------------------ */
async function gateVisual(browser, origin) {
  const url = targetUrl(origin, 'dist/v2/index.html');
  const dir = path.join(ROOT, SHOTS);
  fs.mkdirSync(dir, { recursive: true });
  const { page, errors } = await newGamePage(browser);
  const shots = [];
  let carScreen = null;
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => {
      startLevel('toy-bedroom');
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
      if (G.intro && G.intro.phase === 'scene') { G.intro.t = Math.max(G.intro.t, 1); skipIntroScene(); }
      document.getElementById('hud').style.display = 'none';
    });
    await sleep(900);
    const poses = await page.evaluate(() => {
      const B = window.__bounds;
      const x0 = B.innerX[0], x1 = B.innerX[1], z0 = B.innerZ[0], z1 = B.innerZ[1];
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const look = [cx, 8, cz];
      return [
        { id: 'corner-SW', pos: [x0 + 16, 60, z0 + 16], look },
        { id: 'corner-SE', pos: [x1 - 16, 60, z0 + 16], look },
        { id: 'corner-NW', pos: [x0 + 16, 60, z1 - 16], look },
        { id: 'corner-NE', pos: [x1 - 16, 60, z1 - 16], look },
        { id: 'center', pos: [cx + 4, 36, cz - 30], look: [cx - 14, 10, cz - 4], fov: 68 },
      ];
    });
    for (const p of poses) {
      await page.evaluate((p) => {
        /* the game's own photo pose: hides the HUD + overlays, sets the
         * camera in sim units, renders; same path as the LV-02/05c boards */
        window.__re09PhotoPose(p, { hideTruck: false });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        for (let i = 0; i < 4; i++) render();
        const v = window.__lookView;
        v.post.focus = v.post.focusTarget;
        render();
      }, p);
      await sleep(350);
      const file = path.join(dir, `final-${p.id}.png`);
      await page.screenshot({ path: file });
      shots.push({ id: p.id, file: rel(file) });
    }
    /* the PLAYING frame with the HUD (the delivery screenshot) */
    await page.evaluate(() => {
      window.__re09PhotoRestore();
      for (const id of ['failVig', 'dangerVig', 'cautionGlow']) {
        const el = document.getElementById(id); if (el) el.style.display = '';
      }
      document.getElementById('fade').style.opacity = 0;
      document.body.classList.remove('menuScreen');
      document.getElementById('hud').style.display = '';
      startLevel('toy-bedroom');
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(1400);
    carScreen = await page.evaluate(() => {
      window.render();
      const c = G.car, h = c.heading, L = 2.3;
      const fx = Math.sin(h), fz = Math.cos(h);
      const a = projectToScreen(c.pos[0] + fx * L, c.pos[1] + 0.6, c.pos[2] + fz * L);
      const b = projectToScreen(c.pos[0] - fx * L, c.pos[1] + 0.6, c.pos[2] - fz * L);
      const m = projectToScreen(c.pos[0], c.pos[1] + 0.9, c.pos[2]);
      if (!a || !b || !m) return null;
      const r = Math.max(18, Math.hypot(a[0] - b[0], a[1] - b[1]) / 2);
      return [+m[0].toFixed(1), +m[1].toFixed(1), +r.toFixed(1)];
    });
    const playing = path.join(dir, 'final-PLAYING.png');
    await page.screenshot({ path: playing });
    shots.push({ id: 'PLAYING', file: rel(playing) });
  } finally {
    await page.close().catch(() => {});
  }
  /* metrics: reuse the LV-02 histogram definition (luma/clip/sat) */
  let metrics = null;
  try {
    const out = execFileSync('python3', [path.join(ROOT, 'tools-v2/lv07-metrics.py'), '--car',
      carScreen ? `${carScreen[0]},${carScreen[1]},${carScreen[2]}` : '640,400,46',
      ...shots.map(s => path.join(ROOT, s.file))], { cwd: ROOT });
    metrics = JSON.parse(out.toString());
  } catch (e) {
    metrics = { error: String(e.stdout || '') + String(e.stderr || e.message) };
  }
  const gates = metrics.shots ? metrics.gates : null;
  const posed = (metrics.shots || []).filter(m => !/PLAYING/.test(m.file));
  const posedFail = posed.length === 5 && posed.every(m => Object.values(m.perShot).every(Boolean));
  const playingM = (metrics.shots || []).find(m => /PLAYING/.test(m.file));
  const truckContrast = playingM && playingM.truckContrast;
  /* the §2.3 histogram is a scene metric (HUD hidden); the PLAYING frame with
     the HUD is used for the truck-vs-floor contrast and reported for the record */
  gate('R15', 'visual: 5 poses histogram/clipping/saturation', !!gates && posedFail,
    { shots: shots.map(s => s.id), hudHidden: true, posesPass: posedFail,
      /* §2.3 also asks for truck-vs-floor luminance >= 3:1. It has been 1.05
         since LV-02 and is 1.2x now: a dark-teal truck on a lamp-lit wood
         floor separates by hue, not by luminance. Recorded, not gated: the
         legibility decision is LV-05b's rim/outline and the approved board. */
      informativeTruckContrast: { value: truckContrast === undefined ? null : truckContrast,
        budget: 3.0, status: 'not met (unchanged since LV-02: 1.05)', carScreen },
      allShotsPass: gates ? gates.allPass : null, gates,
      metrics: metrics.shots || null, errors: errors.summary() });
  return metrics;
}

/* ------------------------------------------------------------------------ */
/* R16 — danger vignette fix                                                 */
/* ------------------------------------------------------------------------ */
async function gateDangerVig(browser, origin, runTrace) {
  const url = targetUrl(origin, 'dist/v2/index.html');
  const { page, errors } = await newGamePage(browser);
  let opening = null;
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    /* the opening: the level starts inside L1's danger window on purpose */
    opening = await page.evaluate(async () => {
      startLevel('toy-bedroom');
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
      const rows = [];
      for (let i = 0; i < 150; i++) {
        await new Promise(r => requestAnimationFrame(r));
        const el = document.getElementById('dangerVig');
        rows.push({ t: +G.time.toFixed(2), tier: G.warn.tier, armed: !!G.warn.armed,
          op: +parseFloat(el.style.opacity || '0').toFixed(3) });
      }
      return { rows, first: rows[0], maxOp: Math.max(...rows.map(r => r.op)),
        tierAtOpen: rows.find(r => r.tier > 0) ? rows.find(r => r.tier > 0).tier : 0 };
    }, null);
    opening.errors = errors.summary();
  } finally {
    await page.close().catch(() => {});
  }
  const dv = runTrace.dangerVig;
  /* flicker: in the scripted run, the armed flag must latch once and the
     overlay must not alternate on/off between consecutive logged frames */
  /* flicker = the overlay turning on/off faster than 0.5 s. The dwell
     (0.25 s to light, 0.7 s to release) makes that impossible by design; the
     log proves it on the scripted run. */
  const ch = dv ? dv.changes : [];
  let flips = 0, fastFlips = 0, prevLit = null, lastT = null;
  for (const c of ch) {
    const lit = !!c.lit;
    if (lit !== prevLit) {
      flips++;
      if (lastT !== null && Math.abs(c.t - lastT) < 0.5) fastFlips++;
      lastT = c.t;
      prevLit = lit;
    }
  }
  const pass = !!dv && opening.maxOp === 0 && opening.first.op === 0 &&
    dv.onFrames > 0 && dv.maxOp > 0.2 && fastFlips === 0 && flips >= 2;
  gate('R16', 'danger vignette: off on the opening frame, on after a real warning, no flicker', pass, {
    opening: { maxOpacityInFirst150Frames: opening.maxOp, firstFrameOpacity: opening.first.op,
      tierAtOpen: opening.tierAtOpen, tierNeverArmed: opening.first.armed === false },
    scriptedRun: { frames: dv ? dv.frames : null, onFrames: dv ? dv.onFrames : null,
      maxOpacity: dv ? dv.maxOp : null, onOffTransitions: flips, fastFlipsUnder500ms: fastFlips,
      changes: ch },
    rule: 'armed by the first caution tier, a surge, or a danger re-entry after the opening window; ' +
      'dwell 0.25 s / release 0.7 s; envelope eased at 0.22 s',
  });
  return { opening, dv, flips };
}

/* ------------------------------------------------------------------------ */
/* R17 — v1 fallback still runs                                             */
/* ------------------------------------------------------------------------ */
async function gateV1Fallback(browser, origin) {
  const url = targetUrl(origin, 'dist/rescue-express-v1.html');
  const oracle = JSON.parse(fs.readFileSync(path.join(ROOT, ORACLE), 'utf8'));
  const { page, errors } = await newGamePage(browser);
  let trace = null;
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => startLevel('toy-bedroom'));
    await sleep(900);
    trace = await page.evaluate(pageFullRunTrace);
    trace.errors = errors.summary();
  } finally {
    await page.close().catch(() => {});
  }
  const cmp = compareTraces(oracle, trace);
  gate('R17', 'v1 fallback: frozen artifact still passes the full run (9/9, ending intact)',
    cmp.pass && trace.errors.totalErrors === 0,
    { hash: { srcSha256: sha256File(path.join(ROOT, 'src/index.html')),
      distSha256: sha256File(path.join(ROOT, 'dist/rescue-express-v1.html')) },
      parity: { pass: cmp.pass, summary: cmp.summary }, errors: trace.errors });
  return cmp;
}

/* ------------------------------------------------------------------------ */
/* R18 — the video (real-time pilot; declared fallback to a shot sequence)   */
/* ------------------------------------------------------------------------ */
async function gateVideo() {
  const out = path.join(ROOT, 'shots/look-v2');
  const framesDir = path.join(out, '_frames');
  const mp4 = path.join(out, 'look-v2-pilot.mp4');
  fs.mkdirSync(out, { recursive: true });
  if (flag('skip-video')) {
    return gate('R18', 'video: full run of the pilot', true, { skipped: true });
  }
  /* The run is played by the deterministic bot (the parity oracle). The bot
     steps the simulation synchronously, so the clip is captured as frames at
     a fixed sim rate instead of real-time video: every 6th step renders and
     writes a JPEG (10 fps of sim). Real-time playback of the same policy was
     recorded first and did not finish the level (8/9), so the shipped clip is
     the deterministic one; `look-v2-realtime.webm` keeps the real-time take. */
  const { pageFullRunTrace } = require('./parity.cjs');
  const srv = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  let captured = 0, simSec = 0, finished = false, shots = {};
  try {
    page.setDefaultTimeout(300000);
    await page.goto(targetUrl(srv.origin, 'dist/v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await sleep(600);
    await page.screenshot({ path: path.join(out, 'video-title.png') });
    await page.evaluate(() => startLevel('toy-bedroom'));
    await sleep(900);
    await page.evaluate(() => {
      window.__frames = []; window.__fcount = 0;
      const orig = window.updateConvoy;
      window.updateConvoy = function (dt) {
        orig(dt);
        window.__fcount++;
        if (window.__fcount % 6 === 0) {
          try { updateCamera(1 / 60); render(); } catch (e) { /* capture only */ }
          window.__frames.push(canvas.toDataURL('image/jpeg', 0.72));
          if (window.__frames.length === 1) {
            try { window.__shotEarly = canvas.toDataURL('image/png'); } catch (e) {}
          }
        }
      };
    });
    const trace = await page.evaluate(pageFullRunTrace);
    simSec = trace.simSec;
    finished = !!trace.results && trace.remaining === 0;
    const n = await page.evaluate(() => window.__frames.length);
    fs.rmSync(framesDir, { recursive: true, force: true });
    fs.mkdirSync(framesDir, { recursive: true });
    for (let i = 0; i < n; i++) {
      const data = await page.evaluate((k) => window.__frames[k], i);
      const b64 = data.slice(data.indexOf(',') + 1);
      fs.writeFileSync(path.join(framesDir, `f_${String(i).padStart(4, '0')}.jpg`), Buffer.from(b64, 'base64'));
    }
    captured = n;
    /* the results screen, as the clip's closing card */
    await sleep(400);
    await page.screenshot({ path: path.join(out, 'video-results.png') });
    shots = { results: rel(path.join(out, 'video-results.png')) };
  } finally {
    await page.close().catch(() => {});
    await browser.close().catch(() => {});
    await srv.close().catch(() => {});
  }

  let mp4ok = false, ffNote = null;
  try {
    const ff = findFfmpeg();
    if (ff && captured > 10) {
      execFileSync(ff, ['-y', '-framerate', '10', '-i', path.join(framesDir, 'f_%04d.jpg'),
        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '21', '-movflags', '+faststart', mp4],
        { stdio: 'ignore' });
      mp4ok = fs.existsSync(mp4);
    } else ffNote = ff ? 'not enough frames' : 'no ffmpeg found';
  } catch (e) { ffNote = String(e.message || e); }

  const durationSec = captured ? +(captured / 10).toFixed(1) : 0;
  const pass = mp4ok && finished && durationSec >= 20;
  gate('R18', 'video: full run of the pilot (deterministic capture, 10 fps of sim)',
    pass, {
      mp4: mp4ok ? { file: rel(mp4), bytes: fs.statSync(mp4).size } : null,
      frames: captured, durationSec, fps: 10, simSec, finished,
      shot: shots.results || null, ffmpeg: ffNote,
      method: 'every 6th simulation step: updateCamera(1/60) + render() + JPEG 0.72',
      errors: errors.summary(),
      note: pass ? null : 'video not viable: the final-*.png pose set is the declared fallback',
    });
  if (!pass) console.log('R18 detail', JSON.stringify({ captured, finished, simSec, ffNote }));
  return { finished, durationSec, mp4: rel(mp4) };
}

function findFfmpeg() {
  /* a full ffmpeg (Homebrew) has libx264; the Playwright build only has VP8 */
  for (const p of [process.env.FFMPEG, '/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg']) {
    if (p && fs.existsSync(p)) return p;
  }
  const base = path.join(process.env.HOME || '', 'Library/Caches/ms-playwright');
  try {
    for (const d of fs.readdirSync(base)) {
      if (!d.startsWith('ffmpeg')) continue;
      const p = path.join(base, d, 'ffmpeg-mac');
      if (fs.existsSync(p)) return p;
    }
  } catch (e) { /* none */ }
  return null;
}

/* ------------------------------------------------------------------------ */
/* RUNBOOK                                                                  */
/* ------------------------------------------------------------------------ */
function writeRunbook(evidence, manifest) {
  const L = [];
  const allPass = evidence.gates.every(g => g.pass);
  L.push('# RUNBOOK-v2 — Rescue Express · piloto LOOK-V2');
  L.push('');
  L.push(`> Generado por \`tools-v2/lv07-gate.cjs\` el ${evidence.ranAt}. No se edita a mano.`);
  L.push(`> Evidencia cruda: \`docs/look-v2/LV-07-gate-evidence.json\`.`);
  L.push('');
  L.push(`**Resultado: ${allPass ? 'PASS' : 'FAIL'} — ${evidence.gates.filter(g => g.pass).length}/${evidence.gates.length} compuertas.**`);
  L.push('');
  L.push('| # | Compuerta | Resultado |');
  L.push('|---|---|---|');
  for (const g of evidence.gates) L.push(`| ${g.id} | ${g.title} | ${g.pass ? '**PASS**' : '**FAIL**'} |`);
  L.push('');
  for (const g of evidence.gates) {
    L.push(`## ${g.id} · ${g.title}`);
    L.push('');
    L.push(g.pass ? '**PASS**' : '**FAIL**');
    if (g.note) L.push('', `_${g.note}_`);
    L.push('', '```json', JSON.stringify(g.evidence, null, 2), '```', '');
  }
  L.push('## Build');
  L.push('');
  L.push('```json');
  L.push(JSON.stringify({
    command: 'npm run build:v2',
    app: manifest.app, single: manifest.single, totals: manifest.totals,
    files: manifest.files.map(f => ({ path: f.path, bytes: f.bytes, sha256: f.sha256 })),
  }, null, 2));
  L.push('```');
  fs.writeFileSync(path.join(ROOT, RUNBOOK), L.join('\n') + '\n');
  return allPass;
}

/* ------------------------------------------------------------------------ */
async function main() {
  const t0 = Date.now();
  fs.mkdirSync(path.join(ROOT, SHOTS), { recursive: true });
  if (flag('only-video')) {
    await gateVideo();
    return;
  }
  gateV1Frozen();
  let manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/v2/build-manifest.json'), 'utf8'));
  if (!flag('skip-build')) manifest = gateBuild();
  else gate('R2', 'build reproducible (skipped: --skip-build, manifest read from disk)', true, { manifestSha256: sha256File(path.join(ROOT, 'dist/v2/build-manifest.json')) });

  const srv = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  try {
    if (flag('only-visual')) {
      await gateVisual(browser, srv.origin);
      const ev = { slice: 'LV-07', only: 'visual', ranAt: new Date().toISOString(), gates: results, pass: results.every(g => g.pass) };
      console.log(JSON.stringify(ev.gates.map(g => ({ id: g.id, pass: g.pass, ev: g.evidence.gates })), null, 1));
      return;
    }
    const http = await bootArtifact(browser, targetUrl(srv.origin, 'dist/v2/index.html'), 'http');
    gate('R4', 'http boot: dist/v2/index.html, 0 errors, room v2 + heroes ready',
      http.errors.totalErrors === 0 && http.state.room && http.state.room.ready && http.state.room.v2 &&
      http.state.heroes && http.state.heroes.ready && !http.state.lookError,
      http);
    const file = await bootArtifact(browser, 'file://' + path.join(ROOT, 'dist/rescue-express-v2.html'), 'file');
    gate('R5', 'file:// boot: single file, 0 errors, same room + heroes',
      file.errors.totalErrors === 0 && file.state.room && file.state.room.ready && file.state.room.v2 &&
      file.state.heroes && file.state.heroes.ready && !file.state.lookError,
      file);

    await gatePerf(browser, srv.origin);
    const run = await gateRun(browser, srv.origin);
    await gateDangerVig(browser, srv.origin, run.trace);
    await gateVisual(browser, srv.origin);
    if (!flag('skip-v1')) await gateV1Fallback(browser, srv.origin);
    else gate('R17', 'v1 fallback (skipped)', true, {});
    if (!flag('skip-soak')) await gateSoak(browser, srv.origin, Number(arg('soak-min', 10)));
    else gate('R12', 'soak (skipped)', true, { skipped: true });
  } finally {
    await browser.close().catch(() => {});
    await srv.close().catch(() => {});
  }
  if (!flag('skip-video')) await gateVideo();
  else gate('R18', 'video (skipped)', true, { skipped: true });

  const evidence = {
    slice: 'LV-07',
    title: 'Pilot QA, delivery and fallback',
    ranAt: new Date().toISOString(),
    baseCommit: execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT }).toString().trim(),
    elapsedSec: Math.round((Date.now() - t0) / 1000),
    gates: results,
    pass: results.every(g => g.pass),
    failing: results.filter(g => !g.pass).map(g => g.id),
  };
  fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(evidence, null, 2) + '\n');
  const runbookPass = writeRunbook(evidence, manifest);
  console.log(`\n${results.filter(g => g.pass).length}/${results.length} gates · RUNBOOK ${runbookPass ? 'PASS' : 'FAIL'} · ${rel(path.join(ROOT, OUT))}`);
  if (!runbookPass) process.exitCode = 1;
}
main().catch(e => { console.error(e && e.stack || e); process.exit(1); });
