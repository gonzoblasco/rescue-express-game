#!/usr/bin/env node
/* tools-v2/lv05b-gate.cjs — LV-05b gate: obstacle classes + rescue toys.
 *
 * Closes the LV-05 slice (05a = truck + train, 05b = the other 7 assets):
 *   1. v1 frozen (src + dist hashes)
 *   2. GLB budget: 9 assets, total <= 3 MiB, 0 open edges, sizes match manifest
 *   3. textures <= 4 MiB (the kit ships vertex colour, 0 image buffers)
 *   4. authored hero triangles <= 120k; scene unique triangles <= 300k
 *   5. runtime PBR: paper / painted wood / plastic / toy metal / chrome
 *   6. draws: total p95 <= 250 (ramp closed) and hero draws <= 120
 *   7. hull 2.6 + 0.74 intact, ball follows the sim, no penetration
 *   8. 5/5 obstacle classes + 2 toys legible at 720p (silhouette test)
 *   9. outline/rim decision recorded with its draw cost
 *  10. 0 console/page/WebGL errors, 60 fps p95 <= 16.7 ms, payload <= 12 MB
 *  11. gameplay parity 9/9 against the frozen v1 oracle
 *  12. no v1 proxy left drawing under a hero
 *
 * Usage: node tools-v2/lv05b-gate.cjs [--frames 180] [--no-captures]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady, installProbe, measureState, readPayload,
} = require('./lib.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const TARGET = 'src-v2/index.html';
const SHOTS = 'shots/look-v2/LV-05b';
const OUT = 'docs/look-v2/LV-05b-gate-evidence.json';
const SCOPE = ['truck', 'train-loco', 'train-wagon', 'obstacle-roadblock',
  'obstacle-barrier', 'obstacle-widewall', 'obstacle-blockade',
  'obstacle-drums', 'rescue-toy'];
const CLASSES = ['roadblock', 'barrier', 'widewall', 'blockade', 'drums'];
const MAX_GLB_TOTAL = 3 * 1048576;
const MAX_GLB_ONE = 2 * 1048576;
const MAX_TEXTURES = 4 * 1048576;
const MAX_TRIS = 120000;
const MAX_SCENE_TRIS = 300000;
const HULL_R = 2.6, BALL_R = 0.74;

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
  const frames = parseInt(arg('--frames', '180'), 10);
  const gate = {
    slice: 'LV-05b',
    title: 'Hero props part 2 — 5 obstacle classes + 2 rescue toys (closes LV-05)',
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

  /* --------------------------------------------------------- 2/3/4. assets */
  const manifest = readJSON('assets-v2/heroes/manifest.json', null);
  const assets = {};
  let glbPass = true, totalBytes = 0, triSum = 0, openEdges = 0, imageCount = 0;
  for (const name of SCOPE) {
    const meta = manifest && manifest.assets && manifest.assets[name];
    if (!meta) { glbPass = false; assets[name] = { missing: true }; continue; }
    const file = path.join(ROOT, 'assets-v2/heroes', meta.file);
    const bytes = fs.existsSync(file) ? fs.statSync(file).size : -1;
    const sha = fs.existsSync(file) ? sha256File(file) : null;
    const buf = fs.existsSync(file) ? fs.readFileSync(file) : null;
    let imgs = 0, idxType = null;
    if (buf) {
      const len = buf.readUInt32LE(12);
      const json = JSON.parse(buf.slice(20, 20 + len).toString('utf8'));
      imgs = (json.images || []).length + (json.textures || []).length;
      imageCount += imgs;
      const prim = json.meshes && json.meshes[0] && json.meshes[0].primitives && json.meshes[0].primitives[0];
      const ia = prim && prim.indices !== undefined ? json.accessors[prim.indices] : null;
      idxType = ia ? ia.componentType : null;
      const ca = prim && prim.attributes && prim.attributes.COLOR_0 !== undefined
        ? json.accessors[prim.attributes.COLOR_0] : null;
      assets[name] = {
        file: meta.file, bytes, sha256: sha, shaMatchesManifest: sha === meta.sha256,
        triangles: meta.triangles, shells: meta.shells, openEdges: meta.openEdges,
        materials: meta.materials, yaw: meta.yaw || 0,
        bytesPass: bytes > 0 && bytes <= MAX_GLB_ONE,
        imageBuffers: imgs,
        indexComponentType: idxType,
        colorComponentType: ca ? ca.componentType + '/' + ca.type : null,
      };
    } else {
      assets[name] = { file: meta.file, missing: true };
    }
    totalBytes += Math.max(0, bytes);
    triSum += meta.triangles;
    openEdges += meta.openEdges;
    if (!assets[name].bytesPass || meta.openEdges !== 0 || !assets[name].shaMatchesManifest) glbPass = false;
  }
  add('glb-budget', glbPass && totalBytes <= MAX_GLB_TOTAL, {
    maxTotalBytes: MAX_GLB_TOTAL,
    totalBytes, totalMB: +(totalBytes / 1048576).toFixed(3),
    maxOneBytes: MAX_GLB_ONE,
    assets,
    note: 'vertex colours are UNSIGNED_BYTE VEC3 (lossless container rewrite of the 16-bit export)',
  });
  add('textures', imageCount === 0 && 0 <= MAX_TEXTURES, {
    bytes: 0, maxBytes: MAX_TEXTURES, imageBuffers: imageCount,
    note: 'livery is COLOR_0 + PBR factors; paper/wood/plastic/metal differ by material, not by map',
  });
  add('triangles-authored', triSum <= MAX_TRIS, {
    authored: triSum, max: MAX_TRIS,
    perAsset: Object.fromEntries(SCOPE.map((n) => [n, assets[n] && assets[n].triangles])),
    note: 'authored count; the wagon is instanced 3x and the roadblock 5x at runtime',
  });
  add('shells-manifold', openEdges === 0, { openEdges,
    note: 'closed shells: an outline shell would have no holes (see outline-decision)' });

  /* --------------------------------------------- 5..11. runtime + gates */
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  let runtime = null, perf = null, hull = null, errors = null, payload = null,
    pbr = null, budget = null, leaks = null;
  try {
    const url = targetUrl(server.origin, TARGET);
    const { page, errors: errs } = await newGamePage(browser);
    page.setDefaultTimeout(180000);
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
      return {
        assets: Object.keys(lv.assets),
        stats: { ...lv.stats },
        heroTris: lv.heroTris(),
        boxes: lv.boxes(),
        contactShadows: lv.stats.contact,
        look: window.__lookStats ? {
          calls: window.__lookStats.calls,
          triangles: window.__lookStats.triangles,
          memory: window.__lookStats.memory,
        } : null,
      };
    });
    const assetOk = SCOPE.every((n) => runtime.assets.includes(n));

    /* PBR: every asset family must resolve to a real physical material */
    pbr = await page.evaluate(() => {
      const view = window.__lookView;
      const out = [], seen = new Set();
      view.scene.traverse((o) => {
        if (!o.isMesh || !o.userData.hero || o.userData.shell) return;
        const m = o.material;
        if (!m || seen.has(m.uuid)) return;
        seen.add(m.uuid);
        out.push({
          name: m.name, type: m.type, metalness: m.metalness, roughness: m.roughness,
          vertexColors: !!m.vertexColors, clearcoat: m.clearcoat || 0, sheen: m.sheen || 0,
          emissive: m.emissive ? m.emissive.getHexString() : null,
          emissiveIntensity: m.emissiveIntensity,
        });
      });
      return out;
    });
    const names = pbr.map((m) => m.name);
    const has = (fam) => names.some((n) => n.includes(fam));
    const rough = pbr.map((m) => m.roughness);
    const metals = pbr.filter((m) => m.metalness >= 0.9);
    const pbrPass = pbr.length >= 8 && metals.length >= 2 &&
      has('paper') && has('wood') && has('plastic') && has('metal') && has('chrome') &&
      Math.min(...rough) <= 0.15 && Math.max(...rough) >= 0.8 &&
      pbr.some((m) => m.emissiveIntensity > 1) &&
      pbr.every((m) => m.vertexColors);
    add('pbr', pbrPass, {
      summary: {
        count: pbr.length, chromeLike: metals.length,
        families: ['paper', 'wood', 'plastic', 'metal', 'chrome'].map((f) => [f, has(f)]),
        roughnessRange: [Math.min(...rough), Math.max(...rough)],
        emissiveLamps: pbr.filter((m) => m.emissiveIntensity > 1).length,
        allVertexColored: pbr.every((m) => m.vertexColors),
      },
      materials: pbr,
    });

    /* no v1 proxy may keep drawing under a hero */
    leaks = await page.evaluate(() => {
      const view = window.__lookView;
      const audit = (node) => {
        let vis = 0, total = 0;
        const walk = (n) => {
          if (n.geo) { const o = view.meshMap.get(n); if (o) { total++; if (o.visible) vis++; } }
          for (const c of n.children || []) walk(c);
        };
        walk(node);
        return { vis, total };
      };
      // measured at level start: a demolished prop is *supposed* to show its
      // v1 debris, so the audit must not run after the hull/drive test.
      const obs = obstacles.map((o) => ({ kind: o.kind, ...audit(o.node), standing: !!o.standing }));
      let rv = 0, rt = 0;
      for (const r of rescueItems) { const a = audit(r.node); rv += a.vis; rt += a.total; }
      return { obstacles: obs, rescue: { vis: rv, total: rt } };
    });
    const leakSum = leaks.obstacles.reduce((s, o) => s + o.vis, 0) + leaks.rescue.vis;
    add('no-v1-proxy-leak', leakSum === 0, {
      totalProxyMeshes: leaks.obstacles.reduce((s, o) => s + o.total, 0) + leaks.rescue.total,
      visibleProxies: leakSum,
      perObstacle: leaks.obstacles,
      rescue: leaks.rescue,
      note: 'v1 debris children and the hidden rubble patches were still drawing; hiddenFor now hides the whole subtree',
    });

    /* perf: synchronous renders with every hero live */
    perf = await measureState(page, frames);
    add('performance', perf.renderCostMs.p95 <= 16.7 && perf.renderCostMs.p99 <= 20,
      { frames, p50: perf.renderCostMs.p50, p95: perf.renderCostMs.p95,
        p99: perf.renderCostMs.p99, max: perf.renderCostMs.max,
        draws: perf.draws, triangles: perf.triangles,
        budget: { p95: 16.7, p99: 20 } });

    /* hull + ball */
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
          if (d) out.minDrawn = Math.min(out.minDrawn, Math.hypot(d[0] - G.car.pos[0], d[2] - G.car.pos[2]));
        }
        const bc = window.__ballClear;
        if (bc && Number.isFinite(bc.clear)) out.minClear = Math.min(out.minClear, bc.clear);
      }
      return out;
    });
    add('hull-ball', hull.samples > 100 &&
      hull.minHull >= (HULL_R + BALL_R) * 0.05 - 1e-6 &&
      hull.minDrawn >= (HULL_R + BALL_R) * 0.98 &&
      hull.maxDelta <= 0.002, {
      contract: { hullR: HULL_R, ballR: BALL_R, min: HULL_R + BALL_R, units: 'sim units (1 u = 5 cm)' },
      measured: {
        samples: hull.samples, swings: hull.swings,
        minHullMetres: +hull.minHull.toFixed(4),
        minDrawnUnits: +hull.minDrawn.toFixed(4),
        maxHeroVsDrawnMetres: +hull.maxDelta.toFixed(5),
        minBallClearUnits: Number.isFinite(hull.minClear) ? +hull.minClear.toFixed(4) : null,
      },
    });

    /* scene triangle attribution (unique, not shadow-pass duplicates) */
    budget = await page.evaluate(() => {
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
    add('scene-triangles', budget.uniqueTriangles <= MAX_SCENE_TRIS, {
      unique: budget.uniqueTriangles, max: MAX_SCENE_TRIS, categories: budget.categories,
      note: 'renderer.info.triangles counts the shadow pass too; this is the unique scene count',
    });

    const draws = perf.draws.p95;
    add('draws', draws <= 250 && runtime.stats.heroDraws <= 120 && assetOk, {
      totalDrawsP95: draws, totalDrawsP50: perf.draws.p50,
      heroDraws: runtime.stats.heroDraws, heroTrisDrawn: runtime.heroTris,
      budget: { total: 250, heroes: 120 },
      ramp: { LV_04: 300, LV_05: 250 },
      note: 'ramp closed: 05a held 290 with v1 obstacle proxies, 05b replaces them with 7 hero assets',
    });

    payload = await readPayload(page);
    errors = errs.summary();
    add('errors', errors.totalErrors === 0 && errors.webglWarnings.length === 0,
      { consoleErrors: errors.consoleErrors, pageErrors: errors.pageErrors, webglWarnings: errors.webglWarnings });
    add('payload', payload.total.decodedBodySize <= 12 * 1048576, {
      decodedMB: +(payload.total.decodedBodySize / 1048576).toFixed(2),
      transferMB: +(payload.total.transferSize / 1048576).toFixed(2),
      budgetMB: 12,
      heroMB: +(totalBytes / 1048576).toFixed(2),
    });
    await page.close().catch(() => {});
  } catch (e) {
    runtime = runtime || { error: String((e && e.stack) || e) };
    add('runtime', false, { error: String((e && e.message) || e) });
  }

  /* ------------------------------------------------------ captures/metrics */
  if (!has('--no-captures')) {
    run('node', ['tools-v2/lv05b-captures.cjs', '--variant', 'default']);
    for (const v of ['rim', 'shell', 'both']) {
      run('node', ['tools-v2/lv05b-captures.cjs', '--variant', v]);
    }
  }
  const capPath = path.join(ROOT, SHOTS, 'captures.json');
  const caps = fs.existsSync(capPath) ? JSON.parse(fs.readFileSync(capPath, 'utf8')) : { captures: [] };
  add('captures', caps.captures.length >= 5, {
    count: caps.captures.length, files: caps.captures.map((c) => c.name),
    variants: ['default', 'rim', 'shell', 'both'],
  });

  let metrics = null;
  try {
    run('python3', ['tools-v2/lv05b-metrics.py']);
    metrics = readJSON(path.join(SHOTS, 'metrics.json'), null);
  } catch (e) {
    metrics = { error: String((e && e.stderr) || e) };
  }
  const perClass = metrics && metrics.classes
    ? Object.fromEntries(CLASSES.map((k) => [k, {
      pass: (metrics.classes[k] || {}).pass,
      box: (metrics.classes[k] || {}).box,
      meanDelta: (metrics.classes[k] || {}).meanDelta,
      interiorLumaStd: (metrics.classes[k] || {}).interiorLumaStd,
      heroRatio: (metrics.classes[k] || {}).heroRatio,
    }])) : null;
  add('classes-legible-720p', !!(metrics && metrics.pass) && metrics.classesPass === 5, {
    reference: metrics && metrics.reference,
    classes: perClass,
    rescue: metrics && metrics.rescue,
    passed: metrics && metrics.classesPass,
    total: CLASSES.length,
    note: 'chase framing, 1 s of view, diff against the same pose with heroes hidden',
  });
  // the live frame: how many classes are actually on screen 1 s into play
  const liveList = (caps.live && caps.live.boxes && caps.live.boxes.list) || [];
  const liveKinds = {};
  for (const it of liveList) {
    if (!it || !it.rect) continue;
    const k = it.kind === 'rescue' ? 'rescue' : it.asset.replace('obstacle-', '');
    const px = Math.max(it.rect.w || 0, it.rect.h || 0);
    liveKinds[k] = Math.max(liveKinds[k] || 0, px);
  }
  add('on-screen-1s', Object.keys(liveKinds).length >= 3, {
    distinctOnScreen: liveKinds, calls: caps.live && caps.live.calls,
    note: 'first second of play; distant props count only when projected on screen',
  });
  add('board', !!(metrics && metrics.board && metrics.board.pass),
    metrics && metrics.board ? metrics.board : { error: 'metrics missing' });

  /* --------------------------------------------------- outline/rim decision */
  const dec = metrics && metrics.decision;
  const ab = metrics && metrics.ab;
  if (dec && ab) {
    const shellOpen = ab.shell && ab.shell.shells > 0 && openEdges === 0;
    const rimFits = ab.rim && ab.rim.heroDraws <= 120 && ab.rim.calls <= 250;
    const shellFits = ab.shell && ab.shell.heroDraws <= 120 && ab.shell.calls <= 250;
    const rimGain = dec.rim && dec.default
      ? +(dec.rim.avgMeanDelta - dec.default.avgMeanDelta).toFixed(4) : null;
    const shellGain = dec.shell && dec.default
      ? +(dec.shell.avgMeanDelta - dec.default.avgMeanDelta).toFixed(4) : null;
    const rimInt = dec.rim && dec.default ? +(dec.rim.avgInterior - dec.default.avgInterior).toFixed(4) : null;
    add('outline-decision', !!dec && rimFits && (shellFits || shellOpen === true), {
      measured: {
        default: { calls: ab.default.calls, heroDraws: ab.default.heroDraws, avgMeanDelta: dec.default.avgMeanDelta, avgInterior: dec.default.avgInterior },
        rim: { calls: ab.rim.calls, heroDraws: ab.rim.heroDraws, avgMeanDelta: dec.rim.avgMeanDelta,
          avgInterior: dec.rim.avgInterior, deltaVsDefault: rimGain },
        shell: { calls: ab.shell.calls, heroDraws: ab.shell.heroDraws, avgMeanDelta: dec.shell.avgMeanDelta,
          deltaVsDefault: shellGain, shells: ab.shell.shells, outlinePx: ab.shell.outlinePx,
          shellsClosed: shellOpen },
      },
      recommendation: {
        rim: 'ON (0.28) — free draws, ' + (rimGain !== null ? (rimGain >= 0 ? '+' : '') + rimGain : '?') +
          ' mean silhouette delta, ' + (rimInt !== null ? (rimInt >= 0 ? '+' : '') + rimInt : '?') + ' interior contrast',
        outline: 'OFF — doubles hero draws (' + ab.default.heroDraws + ' -> ' + ab.shell.heroDraws +
          ') and changes mean delta by ' + (shellGain !== null ? shellGain.toFixed(4) : '?') +
          '; no legibility win to pay for the budget',
        shellsClosed: shellOpen ? 'yes (0 open edges) — safe only if the owner overrides the draw gate' : 'n/a',
      },
      ownerApproval: 'pending — the rim is shipped OFF by default; ?rim=1 turns it on for review',
      note: 'A/B on the same five classes, same poses: default / ?rim=1 / ?outline=shell / both',
    });
  } else {
    add('outline-decision', false, { error: 'metrics missing' });
  }

  /* ------------------------------------------------------------- parity */
  let parity = null;
  try {
    const trace = await captureTrace(browser, targetUrl(server.origin, TARGET), {});
    parity = compareTraces(readJSON(ORACLE, {}), trace);
    add('parity', parity.pass, { summary: parity.summary, failed: parity.checks.filter((c) => !c.pass) });
  } catch (e) {
    add('parity', false, { error: String((e && e.message) || e) });
  }
  await browser.close().catch(() => {});
  await server.close().catch(() => {});

  gate.summary = {
    pass: fail.length === 0,
    failed: fail,
    totalGates: Object.keys(gate.gates).length,
    passedGates: Object.keys(gate.gates).filter((k) => gate.gates[k].pass).length,
    authoredTris: triSum,
    heroTrisDrawn: runtime && runtime.heroTris,
    sceneTris: budget && budget.uniqueTriangles,
    assetsMB: +(totalBytes / 1048576).toFixed(3),
    draws: perf && perf.draws.p95,
    heroDraws: runtime && runtime.stats && runtime.stats.heroDraws,
    classes: metrics && metrics.classesPass,
    p95: perf && perf.renderCostMs.p95,
  };
  gate.runtime = runtime;
  gate.perf = perf;
  gate.parity = parity && { summary: parity.summary, pass: parity.pass };
  gate.metrics = metrics && { pass: metrics.pass, classesPass: metrics.classesPass,
    classes: perClass, rescue: metrics.rescue, board: metrics.board, decision: metrics.decision };
  gate.captures = SHOTS + '/captures.json';
  fs.mkdirSync(path.dirname(path.join(ROOT, OUT)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(gate, null, 2) + '\n');

  console.log('\n=== LV-05b gate ===');
  for (const [id, g] of Object.entries(gate.gates)) {
    console.log(`${g.pass ? 'PASS' : 'FAIL'}  ${id}`);
  }
  console.log('summary', JSON.stringify(gate.summary));
  console.log('wrote', OUT);
  process.exitCode = fail.length ? 1 : 0;
})().catch((e) => { console.error((e && e.stack) || e); process.exit(1); });
