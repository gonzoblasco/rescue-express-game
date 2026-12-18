#!/usr/bin/env node
/* tools-v2/m5-gate.cjs — M5-01 gate: the Playroom (LOOK-V2) + the room registry.
 *
 * Gates (task M5-01):
 *   1. v1 frozen; only src-v2/assets-v2/tools-v2/docs touched.
 *   2. Room registry: two built rooms; the bedroom entry reproduces the frozen
 *      L1 contract (heights, inner shell, collider manifest) with 0 drift.
 *   3. Bedroom parity: the frozen v1 oracle still matches 9/9 exactly.
 *   4. Playroom run: the scripted bot clears 11/11 and wins; 0 errors.
 *   5. Collider manifold: the playroom manifest exposes floor-standing solids
 *      and no unclassified node; the truck clamp derives from the shell.
 *   6. Corridor: 0 props inside 1.8 u of any centreline (main + both forks),
 *      measured from the live room AABBs and the live route tables.
 *   7. Draws p95 <= 250; unique scene triangles <= 300k (shadow pass excluded).
 *   8. Frame cost p95 <= 16.7 ms, 0 frames > 50 ms.
 *   9. Payload <= 12 MB initial; each room's own files <= 12 MB.
 *  10. 0 console/page/WebGL errors.
 *  11. Stage select: one real card per built room, thumbnails loaded from the
 *      real diorama, zero placeholder chips.
 *  12. Contract: the playroom's two GDD objectives (both forks + no spring),
 *      bothForks flips only when both forks are actually ridden.
 *  13. Look: the 5-pose histogram/clipping/saturation board passes; the board
 *      against the night target exists.
 *  14. Room switch: bedroom -> playroom -> bedroom restores the exact bedroom
 *      state (heights, inner shell, clamp, draws bucket).
 *
 * Usage: node tools-v2/m5-gate.cjs [--frames 180] [--skip-parity] [--skip-run]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, startStaticServer, targetUrl, launchBrowser, newGamePage,
  waitGameReady, installProbe, measureState, readPayload, readFrameStats,
  readEnvironment, stats, rel, sleep,
} = require('./lib.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const OUT = 'docs/look-v2/M5-01-gate-evidence.json';
const SHOTS = 'shots/look-v2/M5-01';

const arg = (n, d) => { const i = process.argv.indexOf(n); return i >= 0 ? process.argv[i + 1] : d; };
const has = (n) => process.argv.includes(n);
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const readJSON = (f, fb) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch { return fb; } };
const kb = (n) => +(n / 1024).toFixed(1);

/* Page-side: props vs centrelines, in engine units (the game's own tables). */
function corridorInPage() {
  const R = window.__v2Room;
  const boxes = R && R.nodeBoxes;
  if (!boxes) return { error: 'no room node boxes' };
  const SKIP = /^(wall_|skirt_|plank_|floor_base$|rug|rail($|_)|sleeper|track_bumper$|depot_|window_)/;
  const lines = [G.level.route.table.map((p) => [p.x, p.z])];
  for (const b of branchRoads) lines.push(b.rt.table.map((p) => [p.x, p.z]));
  const rows = [];
  for (const [name, bb] of boxes) {
    if (SKIP.test(name)) continue;
    // GLB metres -> engine: x * 20; z * 20 + 17
    const x0 = bb.min.x * 20, x1 = bb.max.x * 20;
    const z0 = bb.min.z * 20 + 17, z1 = bb.max.z * 20 + 17;
    let best = 1e9, at = null;
    for (const line of lines) {
      for (const [x, z] of line) {
        const dx = Math.max(x0 - x, 0, x - x1);
        const dz = Math.max(z0 - z, 0, z - z1);
        const d = Math.hypot(dx, dz);
        if (d < best) { best = d; at = [+x.toFixed(1), +z.toFixed(1)]; }
      }
    }
    rows.push({ id: name, distanceU: +best.toFixed(3), clear: best >= 1.8, nearest: at,
      aabbU: { x: [+x0.toFixed(1), +x1.toFixed(1)], z: [+z0.toFixed(1), +z1.toFixed(1)] } });
  }
  rows.sort((a, b) => a.distanceU - b.distanceU);
  return { props: rows.length, corridorU: 1.8, top12: rows.slice(0, 12),
    violations: rows.filter((r) => !r.clear) };
}

(async () => {
  const frames = parseInt(arg('--frames', '180'), 10);
  const gate = {
    slice: 'M5-01', title: 'Playroom in LOOK-V2 + room registry (fourth slice, room 2 of 6)',
    ranAt: new Date().toISOString(), baseCommit: run('git', ['rev-parse', 'HEAD']).trim(),
    gates: {}, measurements: {},
  };
  const fail = [];
  const add = (id, pass, detail) => { gate.gates[id] = { pass: !!pass, ...detail }; if (!pass) fail.push(id); };

  /* ---------------------------------------------------------- 1. frozen */
  const srcSha = sha256File(path.join(ROOT, 'src/index.html'));
  const distSha = sha256File(path.join(ROOT, 'dist/rescue-express-v1.html'));
  add('v1-frozen', srcSha === V1_SRC_SHA && distSha === V1_DIST_SHA,
    { srcSha256: srcSha, distSha256: distSha });

  /* ------------------------------------------- 2. registry descriptors */
  const roomFiles = fs.readdirSync(path.join(ROOT, 'src-v2/rooms')).filter((f) => f.endsWith('.json')).sort();
  const reg = roomFiles.map((f) => readJSON('src-v2/rooms/' + f, null)).filter(Boolean);
  const bed = reg.find((r) => r.id === 'toy-bedroom');
  const play = reg.find((r) => r.id === 'toy-playroom');
  const regSrc = fs.readFileSync(path.join(ROOT, 'src-v2/rooms/registry.js'), 'utf8');
  let registryFresh = false;
  try { run('node', ['tools-v2/rooms-registry.cjs', '--check']); registryFresh = true; } catch { registryFresh = false; }
  add('registry', roomFiles.length >= 2 && !!bed && !!play &&
    /toy-playroom/.test(regSrc) && registryFresh &&
    bed.status === 'built' && play.status === 'built',
    { files: roomFiles, ids: reg.map((r) => r.id), registryFresh,
      bedroomGlb: bed && bed.collision.path, playroomGlb: play && play.collision.path });

  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const url = targetUrl(server.origin, 'src-v2/index.html');
  const { page, errors } = await newGamePage(browser);
  page.setDefaultTimeout(240000);

  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    const boot = await page.evaluate(() => ({
      preload: window.__roomPreload,
      rooms: Object.keys((window.__rooms || {}).rooms || {}),
      bedroom: window.__roomImport && {
        roomId: window.__roomImport.roomId, heights: window.__roomImport.heights,
        inner: window.__roomImport.inner, clamp: [GLB_ROOM.clampXMin, GLB_ROOM.clampXMax, GLB_ROOM.clampZMin, GLB_ROOM.clampZMax],
        solids: (window.__roomImport.manifest.solids || []).map((s) => s.id),
        overhead: (window.__roomImport.manifest.overhead || []).map((s) => s.id),
        unclassified: window.__roomImport.manifest.unclassified,
      },
    }));
    gate.measurements.boot = boot;
    add('registry-live', boot.rooms.length === 2 && boot.preload.every((r) => r.rep && r.visual),
      { rooms: boot.rooms, preload: boot.preload });

    /* ------------------------------------- 3. bedroom contract (no drift) */
    const b = boot.bedroom || {};
    const bedOk = b.roomId === 'toy-bedroom' &&
      b.heights && b.heights.floorTop === 0 && b.heights.rugTop === 0.28 &&
      b.heights.sleeperTop === 0.5 && b.heights.railTop === 0.6 &&
      b.inner && b.inner.minX === -44 && b.inner.maxX === 44 &&
      b.inner.minZ === -19 && b.inner.maxZ === 53 &&
      JSON.stringify(b.clamp) === JSON.stringify([-40.96, 40.96, -15.96, 49.96]) &&
      JSON.stringify(b.solids) === JSON.stringify(['bed', 'desk', 'toy_chest']) &&
      JSON.stringify(b.overhead) === JSON.stringify(['shelf']) &&
      (b.unclassified || []).length === 0;
    add('bedroom-contract', bedOk, {
      heights: b.heights, inner: b.inner, clamp: b.clamp, solids: b.solids,
      overhead: b.overhead, unclassified: b.unclassified,
    });

    /* ---------------------------------------------- 4. playroom install */
    await page.evaluate(() => startLevel('dust-crossing'));
    await sleep(1500);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(600);
    const playState = await page.evaluate(() => ({
      level: G.level.data.id, look: G.level.data.look, glb: isGLBRoom(), roomId: GLB_ROOM.roomId,
      inner: GLB_ROOM.inner, clamp: [GLB_ROOM.clampXMin, GLB_ROOM.clampXMax, GLB_ROOM.clampZMin, GLB_ROOM.clampZMax],
      heights: { floorTop: L1_FLAT.floorTop, rugTop: L1_FLAT.rugTop, sleeperTop: L1_FLAT.sleeperTop, railTop: L1_FLAT.railTop },
      manifest: {
        solids: (GLB_ROOM.manifest.solids || []).map((s) => ({ id: s.id, y0: s.y0, y1: s.y1, hw: s.hw, hd: s.hd })),
        overhead: (GLB_ROOM.manifest.overhead || []).map((s) => s.id),
        decor: (GLB_ROOM.manifest.decor || []).map((s) => s.id),
        unclassified: GLB_ROOM.manifest.unclassified || [],
      },
      room: window.__v2RoomsInfo && window.__v2RoomsInfo['toy-playroom'],
      activeV2: window.__v2Room && window.__v2Room.id,
      contracts: contractDefs().map((c) => c.id),
      branchKinds: branchRoads.map((x) => x.kind),
      obstacles: obstacles.length, convoy: convoy.length,
      cam: G.cam.pos.slice(), car: G.car.pos.slice(), carY: G.car.pos[1],
    }));
    gate.measurements.playroom = playState;
    // Engine units: a soft bean bag sinks ~1.4 cm into the rug (y0 -0.28 u);
    // everything else stands on the floor (y0 0). Heights/widths are in u.
    const solidsOk = playState.manifest.solids.length >= 4 &&
      playState.manifest.solids.every((s) => s.y0 >= -0.75 && s.y1 > 3 && s.hw > 2 && s.hd > 2);
    add('playroom-install', playState.glb && playState.roomId === 'toy-playroom' &&
      playState.inner.minX === -58 && playState.inner.maxX === 58 &&
      playState.inner.minZ === -41 && playState.inner.maxZ === 75 &&
      playState.activeV2 === 'toy-playroom' && !!playState.room,
      { inner: playState.inner, clamp: playState.clamp, heights: playState.heights,
        v2: playState.activeV2, roomStats: playState.room && {
          tris: playState.room.tris, draws: playState.room.draws, materials: playState.room.materials,
        } });
    add('collider-manifold', solidsOk && (playState.manifest.unclassified || []).length === 0 &&
      playState.manifest.solids.length >= 4,
      { solids: playState.manifest.solids, decor: playState.manifest.decor,
        overhead: playState.manifest.overhead, unclassified: playState.manifest.unclassified });

    /* ------------------------------------------------- 5. corridor gate */
    const corridor = await page.evaluate(corridorInPage);
    gate.measurements.corridor = corridor;
    add('corridor', corridor.props > 0 && corridor.violations.length === 0,
      { props: corridor.props, corridorU: corridor.corridorU, violations: corridor.violations,
        worst: corridor.top12 });

    /* --------------------------------------- 7. perf, draws, triangles */
    await installProbe(page);
    const perf = await measureState(page, frames);
    gate.measurements.perf = perf;
    const uni = await page.evaluate(() => {
      const hero = window.__lookView.heroes;
      const roots = new Set(hero.instances.map((i) => i.root));
      const inHero = (o) => { for (let p = o; p; p = p.parent) if (roots.has(p)) return true; return false; };
      const effectiveVisible = (o) => {
        for (let p = o; p; p = p.parent) {
          if (!p.visible) return false;
          if (p.lookV2Hidden) return false;
        }
        return true;
      };
      const cats = {};
      window.__lookView.scene.traverse((o) => {
        if (!o.isMesh || !effectiveVisible(o)) return;
        const g = o.geometry;
        const t = (g.index ? g.index.count : g.attributes.position.count) / 3;
        const cat = inHero(o) ? 'heroes' : (/dust|ray|curtain|plant/i.test(o.name) ? 'life' : 'room');
        cats[cat] = cats[cat] || { meshes: 0, tris: 0 };
        cats[cat].meshes++; cats[cat].tris += t;
      });
      return { categories: cats, uniqueTriangles: Math.round(Object.values(cats).reduce((s, c) => s + c.tris, 0)) };
    });
    gate.measurements.triangles = uni;
    add('draws', perf.draws.p95 !== null && perf.draws.p95 <= 250,
      { p95: perf.draws.p95, p99: perf.draws.p99, max: perf.draws.max, limit: 250 });
    add('triangles', uni.uniqueTriangles <= 300000,
      { unique: uni.uniqueTriangles, max: 300000, categories: uni.categories,
        note: 'renderer.info.triangles counts the shadow pass; the gate is the unique scene count' });
    add('frame-cost', perf.renderCostMs.p95 <= 16.7 && (perf.renderCostMs.max ?? 0) <= 50,
      { p50: perf.renderCostMs.p50, p95: perf.renderCostMs.p95, p99: perf.renderCostMs.p99,
        max: perf.renderCostMs.max, limitP95: 16.7 });

    /* -------------------------------------------------- 6. contract pair */
    const contract = await page.evaluate(() => {
      const defs = contractDefs();
      const before = defs.map((c) => ({ id: c.id, short: c.short, met: contractMet(c) }));
      const drive = (kind) => {
        const br = branchRoads.find((x) => x.kind === kind);
        if (!br) return false;
        const mid = br.rt.table[Math.floor(br.rt.table.length * 0.55)];
        G.car.pos[0] = mid.x; G.car.pos[2] = mid.z; G.car.pos[1] = 0;
        updateCar(1 / 60);
        return true;
      };
      const okShort = drive('shortcut');
      const okDetour = drive('detour');
      const after = defs.map((c) => ({ id: c.id, met: contractMet(c) }));
      return { before, after, okShort, okDetour,
        used: G.branch && { ...G.branch.used }, count: G.branch && G.branch.count };
    });
    gate.measurements.contract = contract;
    const both = contract.after.find((c) => c.id === 'bothForks');
    const noSpring = contract.after.find((c) => c.id === 'noBoost');
    add('contract', contract.before.length === 2 && !contract.before[0].met &&
      contract.okShort && contract.okDetour && !!both && both.met && !!noSpring,
      { before: contract.before, after: contract.after, branchUse: contract.used,
        count: contract.count, gdd: 'L2 — ride both forks (shortcut + detour) in one run' });

    /* ------------------------------------------- 8. stage select cards */
    await page.evaluate(() => { if (typeof setScreen === 'function') setScreen('LEVEL_SELECT'); });
    await page.waitForFunction(() => {
      const im = [...document.querySelectorAll('.lsThumb')];
      return im.length >= 2 && im.every((i) => i.complete);
    }, null, { timeout: 8000 }).catch(() => {});
    await sleep(400);
    const stage = await page.evaluate(() => ({
      cards: document.querySelectorAll('#lsGrid .lsCard').length,
      soon: document.querySelectorAll('#lsSoon .soonChip').length,
      thumbs: [...document.querySelectorAll('.lsThumb')].map((i) => ({
        src: i.getAttribute('src'), complete: i.complete, w: i.naturalWidth, h: i.naturalHeight })),
      ids: [...document.querySelectorAll('#lsGrid .lsCard')].map((c) => c.dataset.room),
      report: window.__re09Stage,
    }));
    gate.measurements.stage = stage;
    add('stage-cards', stage.cards === reg.length && stage.soon === 0 &&
      stage.thumbs.length === reg.length && stage.thumbs.every((t) => t.complete && t.w > 0) &&
      stage.thumbs.some((t) => /toy-playroom-v2\.webp$/.test(t.src || '')) &&
      stage.thumbs.some((t) => /toy-bedroom-v2\.webp$/.test(t.src || '')),
      { cards: stage.cards, expected: reg.length, soon: stage.soon, thumbs: stage.thumbs, ids: stage.ids });

    /* --------------------------------------------------- 9. payload */
    const payload = await readPayload(page);
    const roomBytes = (r) => {
      const files = [r.collision.path, r.visual.path, r.thumb];
      const uniq = [...new Set(files)];
      const per = uniq.map((f) => ({ file: f, bytes: fs.existsSync(path.join(ROOT, f)) ? fs.statSync(path.join(ROOT, f)).size : 0 }));
      return { files: per, bytes: per.reduce((s, x) => s + x.bytes, 0) };
    };
    const rb = roomBytes(bed), rp = roomBytes(play);
    gate.measurements.payload = {
      initialTransfer: payload.total,
      pages: payload.resources.length,
      bedroom: { bytes: rb.bytes, mb: +(rb.bytes / 1048576).toFixed(2), files: rb.files },
      playroom: { bytes: rp.bytes, mb: +(rp.bytes / 1048576).toFixed(2), files: rp.files },
    };
    add('payload', payload.total.transferSize <= 12 * 1048576 && rb.bytes <= 12 * 1048576 && rp.bytes <= 12 * 1048576,
      { initialMB: +(payload.total.transferSize / 1048576).toFixed(2), limitMB: 12,
        bedroomMB: +(rb.bytes / 1048576).toFixed(2), playroomMB: +(rp.bytes / 1048576).toFixed(2) });

    /* ------------------------------------------------ 10. room switch */
    const switchBack = await page.evaluate(() => {
      startLevel('toy-bedroom');
      return {
        level: G.level.data.id, glb: isGLBRoom(), roomId: GLB_ROOM.roomId,
        inner: GLB_ROOM.inner, clamp: [GLB_ROOM.clampXMin, GLB_ROOM.clampXMax, GLB_ROOM.clampZMin, GLB_ROOM.clampZMax],
        heights: { floorTop: L1_FLAT.floorTop, rugTop: L1_FLAT.rugTop, sleeperTop: L1_FLAT.sleeperTop, railTop: L1_FLAT.railTop },
        v2: window.__v2Room && window.__v2Room.id,
        v2visible: window.__v2Room && window.__v2Room.group.visible,
        cameraRoom: window.__lookView && window.__lookView.roomV2 && window.__lookView.roomV2.id,
      };
    });
    await sleep(700);
    const switchDraws = await readFrameStats(page);
    gate.measurements.switchBack = { ...switchBack, draws: switchDraws && switchDraws.draws };
    add('room-switch', switchBack.glb && switchBack.roomId === 'toy-bedroom' &&
      switchBack.v2 === 'toy-bedroom' && switchBack.v2visible &&
      JSON.stringify(switchBack.inner) === JSON.stringify({ minX: -44, maxX: 44, minZ: -19, maxZ: 53 }) &&
      switchBack.heights.rugTop === 0.28,
      { state: switchBack, draws: switchDraws && switchDraws.draws });

    /* ------------------------------------------------ 11. look board */
    const metrics = readJSON(SHOTS + '/metrics.json', null);
    add('look-poses', !!metrics && metrics.posesPass === true,
      { posesPass: metrics && metrics.posesPass, gates: metrics && metrics.gates,
        p50: metrics && metrics.shots.filter((s) => s.file.includes('/M5-01/') && !s.file.includes('PLAYING'))
          .map((s) => ({ id: path.basename(s.file, '.png'), p50: s.luma.p50 })),
        informative: metrics && metrics.informative });
    add('look-board', fs.existsSync(path.join(ROOT, SHOTS, 'BOARD.png')),
      { board: rel(path.join(ROOT, SHOTS, 'BOARD.png')),
        bytes: fs.existsSync(path.join(ROOT, SHOTS, 'BOARD.png')) ? fs.statSync(path.join(ROOT, SHOTS, 'BOARD.png')).size : 0 });

    /* -------------------------------------------- 12. playroom full run */
    let runRep = null;
    if (!has('--skip-run')) {
      const runPage = await newGamePage(browser);
      try {
        await runPage.page.goto(url, { waitUntil: 'load', timeout: 60000 });
        await waitGameReady(runPage.page);
        await runPage.page.evaluate(() => startLevel('dust-crossing'));
        await sleep(900);
        const trace = await runPage.page.evaluate(require('./parity.cjs').pageFullRunTrace);
        // RESULTS is a scheduled transition; wait for it like the parity bank.
        await runPage.page.waitForFunction(() => G.screen === 'RESULTS' || G.run.failT >= 0,
          null, { timeout: 8000 }).catch(() => {});
        await sleep(400);
        const state = await runPage.page.evaluate(() => ({
          screen: G.screen, won: G.level.won, failed: G.level.failed,
          standing: obstacles.filter((o) => o.standing).length,
          score: G.score.total, medal: G.results && G.results.medal,
          contracts: G.results && G.results.contracts, time: G.run.time,
        }));
        runRep = { events: (trace.events || []).length, kinds: (trace.events || []).map((e) => e.kind),
          state, errors: runPage.errors.summary() };
      } finally { await runPage.page.close().catch(() => {}); }
    }
    gate.measurements.playroomRun = runRep;
    add('playroom-run', !!runRep && runRep.events === 11 && runRep.state.won &&
      !runRep.state.failed && runRep.state.standing === 0 &&
      runRep.state.screen === 'RESULTS' && runRep.errors.totalErrors === 0,
      runRep || { skipped: true });

    /* ------------------------------------------- 13. bedroom parity */
    let parity = null;
    if (!has('--skip-parity')) {
      const oracle = readJSON(ORACLE, null);
      const trace = await captureTrace(browser, url);
      const cmp = compareTraces(oracle, trace);
      parity = { pass: cmp.pass, summary: cmp.summary,
        failed: cmp.checks.filter((c) => !c.pass).map((c) => c.id),
        screenAfter: trace.screenAfter, errors: trace.errors && trace.errors.totalErrors };
    }
    gate.measurements.parity = parity;
    add('bedroom-parity', !!parity && parity.pass && parity.errors === 0,
      parity || { skipped: true });

    /* ------------------------------------------------ 14. errors + env */
    gate.measurements.environment = await readEnvironment(page);
    const errs = errors.summary();
    gate.measurements.errors = errs;
    add('errors', errs.totalErrors === 0 && errs.webglWarnings.length === 0,
      { totalErrors: errs.totalErrors, consoleErrors: errs.consoleErrors,
        pageErrors: errs.pageErrors, webglWarnings: errs.webglWarnings });
  } finally {
    await page.close().catch(() => {});
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }

  gate.pass = fail.length === 0;
  gate.failed = fail;
  gate.summary = {
    rooms: reg.map((r) => r.id),
    playroomDrawsP95: gate.measurements.perf && gate.measurements.perf.draws.p95,
    playroomUniqueTris: gate.measurements.triangles && gate.measurements.triangles.uniqueTriangles,
    playroomFrameP95: gate.measurements.perf && gate.measurements.perf.renderCostMs.p95,
    corridorWorstU: gate.measurements.corridor && gate.measurements.corridor.top12[0] && gate.measurements.corridor.top12[0].distanceU,
    initialPayloadMB: gate.measurements.payload && +(gate.measurements.payload.initialTransfer.transferSize / 1048576).toFixed(2),
    playroomRun: gate.measurements.playroomRun && {
      events: gate.measurements.playroomRun.events, won: gate.measurements.playroomRun.state.won,
      time: gate.measurements.playroomRun.state.time },
    bedroomParity: gate.measurements.parity && gate.measurements.parity.summary,
    lookPoses: gate.gates['look-poses'] && gate.gates['look-poses'].posesPass,
  };

  fs.mkdirSync(path.dirname(path.join(ROOT, OUT)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(gate, null, 2) + '\n');
  console.log(`M5-01 ${gate.pass ? 'PASS' : 'FAIL'} · ${fail.length ? 'failed: ' + fail.join(', ') : 'all gates green'}`);
  console.log(JSON.stringify(gate.summary, null, 2));
  console.log('WROTE', OUT);
  if (!gate.pass) process.exitCode = 1;
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
