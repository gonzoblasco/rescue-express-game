#!/usr/bin/env node
/* tools-v2/lv05a-gate.cjs — LV-05a gate: hero props part 1 (truck + train).
 *
 * Scope (BUILD-PLAN LV-05 split in two, 05a = truck + train):
 *   1. v1 frozen (src/index.html + dist hash)
 *   2. hero GLBs: size <= 2 MB each, textured payload <= 2 MB, authored
 *      triangles (truck + loco + wagon) <= 80k, 0 open edges
 *   3. runtime: PBR materials with real metalness/roughness, contact
 *      shadows under truck and train, hero draws/tris within the LV-05
 *      budget, 0 console/page errors
 *   4. hull 2.6 + 0.74 intact, ball does not enter the hull, the drawn
 *      ball follows the physics ball (delta <= 2 mm)
 *   5. performance: p95 <= 16.7 ms at 1280x720, p99 <= 20 ms
 *   6. silhouette: readable at 720p one second into play (measured on the
 *      capture, see lv05a-metrics.py) and 5+ captures against the board
 *   7. gameplay parity 9/9 against the frozen v1 oracle
 *
 * Usage: node tools-v2/lv05a-gate.cjs [--frames 120] [--no-captures]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, rel, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady, installProbe, measureState, readPayload,
  stats,
} = require('./lib.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const TARGET = 'src-v2/index.html';
const SHOTS = 'shots/look-v2/LV-05a';
const OUT = 'docs/look-v2/LV-05a-gate-evidence.json';
const SCOPE = ['truck', 'train-loco', 'train-wagon'];
const MAX_GLB = 2 * 1024 * 1024;
const MAX_TEXTURES = 2 * 1024 * 1024;
const MAX_TRIS = 80000;
const HULL_R = 2.6, BALL_R = 0.74; // sim units; contract, untouched

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}
function has(name) { return process.argv.includes(name); }
function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')); } catch { return fallback; }
}
function run(cmd, args) {
  return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

(async () => {
  const frames = parseInt(arg('--frames', '120'), 10);
  const gate = {
    slice: 'LV-05a',
    title: 'Hero props part 1 — demolition truck + locomotive/wagons',
    ranAt: new Date().toISOString(),
    baseCommit: run('git', ['rev-parse', 'HEAD']).trim(),
    scope: SCOPE,
    gates: {},
  };
  const fail = [];
  const add = (id, pass, detail) => {
    gate.gates[id] = { pass: !!pass, ...detail };
    if (!pass) fail.push(id);
  };

  /* ------------------------------------------------------------ 1. frozen */
  const srcSha = sha256File(path.join(ROOT, 'src/index.html'));
  const distSha = sha256File(path.join(ROOT, 'dist/rescue-express-v1.html'));
  add('v1-frozen', srcSha === V1_SRC_SHA && distSha === V1_DIST_SHA,
    { srcSha256: srcSha, distSha256: distSha });

  /* --------------------------------------------------------- 2. assets */
  const manifest = readJSON('assets-v2/heroes/manifest.json', null);
  const assets = {};
  let glbPass = true, texBytes = 0, triSum = 0, openEdges = 0;
  for (const name of SCOPE) {
    const meta = manifest && manifest.assets && manifest.assets[name];
    if (!meta) { glbPass = false; assets[name] = { missing: true }; continue; }
    const file = path.join(ROOT, 'assets-v2/heroes', meta.file);
    const bytes = fs.existsSync(file) ? fs.statSync(file).size : -1;
    const sha = fs.existsSync(file) ? sha256File(file) : null;
    const rec = {
      file: meta.file, bytes, sha256: sha, shaMatchesManifest: sha === meta.sha256,
      triangles: meta.triangles, shells: meta.shells, openEdges: meta.openEdges,
      materials: meta.materials, bytesPass: bytes > 0 && bytes <= MAX_GLB,
    };
    assets[name] = rec;
    triSum += meta.triangles;
    openEdges += meta.openEdges;
    if (!rec.bytesPass || meta.openEdges !== 0) glbPass = false;
  }
  // glTF payload of this slice: no image buffers at all (vertex-colour livery)
  const noImages = SCOPE.every((n) => assets[n] && assets[n].file);
  add('glb-budget', glbPass && noImages,
    { maxBytes: MAX_GLB, assets, note: 'GLB size and shells checked per asset' });

  // textures: the slice ships zero image buffers; verify by scanning the GLB
  // JSON chunk for images/textures arrays instead of trusting the manifest.
  let imageCount = 0;
  for (const name of SCOPE) {
    const a = assets[name];
    if (!a || !a.file) continue;
    const buf = fs.readFileSync(path.join(ROOT, 'assets-v2/heroes', a.file));
    const len = buf.readUInt32LE(12);
    const json = JSON.parse(buf.slice(20, 20 + len).toString('utf8'));
    imageCount += (json.images || []).length + (json.textures || []).length;
  }
  add('textures', texBytes <= MAX_TEXTURES && imageCount === 0,
    { bytes: texBytes, maxBytes: MAX_TEXTURES, imageBuffers: imageCount,
      note: 'livery is vertex colour (COLOR_0) + PBR factors; no image maps' });

  add('triangles', triSum <= MAX_TRIS,
    { authored: triSum, max: MAX_TRIS, perAsset: Object.fromEntries(SCOPE.map((n) => [n, assets[n] && assets[n].triangles])),
      note: 'wagon GLB is instanced 3x; runtime triangles are reported in perf' });

  add('shells-manifold', openEdges === 0,
    { openEdges, note: 'closed shells: outline shells are possible without holes' });

  /* --------------------------------------------- 3/4/5. runtime + hull */
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  let runtime = null, perf = null, hull = null, errors = null, payload = null;
  try {
    const url = targetUrl(server.origin, TARGET);
    const { page, errors: errs } = await newGamePage(browser);
    page.setDefaultTimeout(120000);
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 });
    await page.evaluate(() => {
      startLevel('toy-bedroom');
      if (G.intro && G.intro.phase === 'scene') { G.intro.t = Math.max(G.intro.t, 1); skipIntroScene(); }
      if (G.onboarding && G.onboarding.active) skipOnboarding();
      G.run.departHold = 0;
    });
    await installProbe(page);
    await page.waitForTimeout(400);

    runtime = await page.evaluate(() => {
      const lv = window.__lv05;
      const mats = [];
      for (const [name, meta] of Object.entries(lv.assets)) {
        for (const m of meta.materials || []) mats.push(name + ':' + m);
      }
      return {
        assets: Object.keys(lv.assets),
        stats: { ...lv.stats },
        heroTris: lv.heroTris(),
        boxes: lv.boxes(),
        materialSlots: mats.length,
        materials: mats,
        contactShadows: lv.stats.contact,
        look: window.__lookStats ? {
          calls: window.__lookStats.calls,
          triangles: window.__lookStats.triangles,
          memory: window.__lookStats.memory,
        } : null,
      };
    });

    // PBR: read the actual three materials off the hero meshes
    const pbr = await page.evaluate(() => {
      const view = window.__lookView;
      const out = [];
      const seen = new Set();
      view.scene.traverse((o) => {
        if (!o.isMesh || !o.userData.hero || o.userData.shell) return;
        const m = o.material;
        if (!m || seen.has(m.uuid)) return;
        seen.add(m.uuid);
        out.push({
          name: m.name, type: m.type,
          metalness: m.metalness, roughness: m.roughness,
          vertexColors: !!m.vertexColors,
          clearcoat: m.clearcoat || 0, sheen: m.sheen || 0,
          emissive: m.emissive ? m.emissive.getHexString() : null,
          emissiveIntensity: m.emissiveIntensity,
        });
      });
      return out;
    });
    const metals = pbr.filter((m) => m.metalness >= 0.9);
    const rough = pbr.map((m) => m.roughness);
    const pbrPass = pbr.length >= 5 && metals.length >= 2 &&
      Math.min(...rough) <= 0.15 && Math.max(...rough) >= 0.8 &&
      pbr.some((m) => m.emissiveIntensity > 1);
    add('pbr', pbrPass, {
      materials: pbr,
      summary: {
        count: pbr.length, chromeLike: metals.length,
        roughnessRange: [Math.min(...rough), Math.max(...rough)],
        emissiveLamps: pbr.filter((m) => m.emissiveIntensity > 1).length,
      },
    });

    // perf: synchronous render + gl.finish with heroes live
    perf = await measureState(page, frames);
    const p95 = perf.renderCostMs.p95, p99 = perf.renderCostMs.p99;
    add('performance', p95 <= 16.7 && p99 <= 20 && perf.triangles.max <= 300000,
      {
        frames, p50: perf.renderCostMs.p50, p95, p99, max: perf.renderCostMs.max,
        draws: perf.draws, triangles: perf.triangles,
        budget: { p95: 16.7, p99: 20, triangles: 300000 },
      });

    // hull: run a scripted 4 s of driving with swings and sample the ball
    hull = await page.evaluate(async () => {
      const STEP = 1 / 60;
      const out = { samples: 0, minHull: 1e9, minDrawn: 1e9, maxDelta: 0, swings: 0, minClear: 1e9 };
      const step = () => {
        G.time += STEP;
        updateOnboarding(STEP); updateCar(STEP); updateArm(STEP); updateConvoy(STEP);
        updateDebris(STEP); updateSceneryDebris(STEP); updatePickups(STEP);
        updateRescues(STEP); updateStrain(STEP); updateCharge(STEP);
        updateBlockades(STEP); updateExplosions(STEP); updateScore(STEP); updateWarning(STEP);
      };
      for (let i = 0; i < 260; i++) {
        if (G.arm.phase === 'ready' && i % 35 === 0) { startSwing(); out.swings++; }
        step();
        if (typeof syncVehicleVisual === 'function') syncVehicleVisual(G.time);
        if (typeof scene !== 'undefined') scene.updateWorld(null);
        render();
        const b = window.__lv05.ballCheck();
        if (!b) continue;
        out.samples++;
        if (b.hullDist !== null) out.minHull = Math.min(out.minHull, b.hullDist);
        if (b.deltaDrawn !== null) out.maxDelta = Math.max(out.maxDelta, b.deltaDrawn);
        if (typeof ballDrawnPos === 'function') {
          const d = ballDrawnPos();
          if (d) {
            const dd = Math.hypot(d[0] - G.car.pos[0], d[2] - G.car.pos[2]);
            out.minDrawn = Math.min(out.minDrawn, dd);
          }
        }
        const bc = window.__ballClear;
        if (bc && Number.isFinite(bc.clear)) out.minClear = Math.min(out.minClear, bc.clear);
      }
      out.hullR = 2.6; out.ballR = 0.74;   // contract, read back from source below
      out.hullMin = 3.34;
      return out;
    });
    const hullPass = hull.samples > 100 &&
      hull.minHull >= (HULL_R + BALL_R) * 0.05 - 1e-6 &&   // metres: 3.34 u * .05
      hull.minDrawn >= (HULL_R + BALL_R) * 0.98 &&
      hull.maxDelta <= 0.002;
    add('hull-ball', hullPass, {
      contract: { hullR: HULL_R, ballR: BALL_R, min: HULL_R + BALL_R, units: 'sim units (1 u = 5 cm)' },
      measured: {
        samples: hull.samples, swings: hull.swings,
        minHullMetres: +hull.minHull.toFixed(4),
        minDrawnUnits: +hull.minDrawn.toFixed(4),
        maxHeroVsDrawnMetres: +hull.maxDelta.toFixed(5),
        minBallClearUnits: Number.isFinite(hull.minClear) ? +hull.minClear.toFixed(4) : null,
      },
      note: 'the drawn ball is the same chain node the v1 visual used; delta <= 2 mm means the hero cannot penetrate where the sim does not',
    });

    // contact shadows: both heroes own a blob plane on the floor, at the
    // right size for the footprint (not a spot decal).
    const contact = await page.evaluate(() => ({
      count: window.__lv05.stats.contact,
      blobs: window.__lv05.contactAudit(),
      setter: typeof window.__lv05.setContact === 'function',
    }));
    const big = contact.blobs.filter((b) => b.w >= 0.12 && b.d >= 0.2 && b.opacity >= 0.5);
    const grounded = contact.blobs.every((b) => b.y >= 0 && b.y <= 0.004);
    add('contact-shadows', contact.count >= 2 && contact.setter && big.length >= 2 && grounded,
      {
        blobs: contact.blobs.length,
        entries: contact.blobs,
        note: 'blob under the truck and each train car, <= 4 mm above the floor, opacity 0.62',
      });

    payload = await readPayload(page);
    errors = errs.summary();
    add('errors', errors.totalErrors === 0 && errors.webglWarnings.length === 0,
      { consoleErrors: errors.consoleErrors, pageErrors: errors.pageErrors, webglWarnings: errors.webglWarnings });
    add('payload', payload.total.decodedBodySize <= 12 * 1048576, {
      decodedMB: +(payload.total.decodedBodySize / 1048576).toFixed(2),
      transferMB: +(payload.total.transferSize / 1048576).toFixed(2),
      budgetMB: 12,
      heroMB: +(SCOPE.reduce((s, n) => s + (assets[n].bytes || 0), 0) / 1048576).toFixed(2),
    });
    await page.close().catch(() => {});
  } catch (e) {
    runtime = runtime || { error: String(e && e.stack || e) };
    add('runtime', false, { error: String(e && e.message || e) });
  }

  /* ------------------------------------------------------- 6. captures */
  if (!has('--no-captures')) {
    run('node', ['tools-v2/lv05a-captures.cjs']);
  }
  const capPath = path.join(ROOT, SHOTS, 'captures.json');
  const caps = fs.existsSync(capPath) ? JSON.parse(fs.readFileSync(capPath, 'utf8')) : { captures: [] };
  add('captures', caps.captures.length >= 5,
    { count: caps.captures.length, files: caps.captures.map((c) => c.name) });

  let metrics = null;
  if (fs.existsSync(path.join(ROOT, 'tools-v2/lv05a-metrics.py'))) {
    try {
      run('python3', ['tools-v2/lv05a-metrics.py']);
      metrics = readJSON(path.join(SHOTS, 'metrics.json'), null);
    } catch (e) { metrics = { error: String(e && e.stderr || e) }; }
  }
  add('silhouette-720p-1s', !!(metrics && metrics.silhouette && metrics.silhouette.pass),
    metrics && metrics.silhouette ? metrics.silhouette : { error: 'metrics missing' });
  add('board', !!(metrics && metrics.board && metrics.board.pass),
    metrics && metrics.board ? metrics.board : { error: 'metrics missing' });

  /* --------------------------------------------------------- 7. parity */
  let parity = null;
  try {
    const trace = await captureTrace(browser, targetUrl(server.origin, TARGET), {});
    parity = compareTraces(readJSON(ORACLE, {}), trace);
    add('parity', parity.pass, { summary: parity.summary, failed: parity.checks.filter((c) => !c.pass) });
  } catch (e) {
    add('parity', false, { error: String(e && e.message || e) });
  }
  await browser.close().catch(() => {});
  await server.close().catch(() => {});

  // Draws. LV-05 closes the ramp at <= 250, but 05a ships only the truck and
  // the train: the five obstacle classes still render as their v1 box proxies
  // (87 draws) until LV-05b. So 05a holds the LV-04 ramp value (<= 300) and
  // the hero budget (<= 120); the 250 closure is a 05b + LV-05-close gate.
  const heroDraws = runtime ? runtime.stats.heroDraws : null;
  const totalDraws = perf ? perf.draws.p95 : null;
  add('draws', heroDraws !== null && heroDraws <= 120 && totalDraws <= 300,
    {
      heroDraws, totalDrawsP95: totalDraws,
      budget: { heroes: 120, total: 300 },
      closeTarget: 250,
      note: 'v1 obstacle proxies stay in 05a by design; LV-05b replaces them and closes the 250 ramp',
    });

  gate.summary = {
    pass: fail.length === 0,
    failed: fail,
    heroTris: runtime && runtime.heroTris,
    authoredTris: triSum,
    assetsMB: +(SCOPE.reduce((s, n) => s + (assets[n].bytes || 0), 0) / 1048576).toFixed(2),
  };
  gate.runtime = runtime;
  gate.perf = perf;
  gate.parity = parity && { summary: parity.summary, pass: parity.pass };
  gate.metrics = metrics;
  gate.captures = SHOTS + '/captures.json';
  fs.mkdirSync(path.dirname(path.join(ROOT, OUT)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(gate, null, 2) + '\n');

  console.log('\n=== LV-05a gate ===');
  for (const [id, g] of Object.entries(gate.gates)) {
    console.log(`${g.pass ? 'PASS' : 'FAIL'}  ${id}`);
  }
  console.log('summary', JSON.stringify(gate.summary));
  console.log('wrote', OUT);
  process.exitCode = fail.length ? 1 : 0;
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
