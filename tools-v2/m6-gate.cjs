#!/usr/bin/env node
/* tools-v2/m6-gate.cjs — M5-02 gate: the Kitchen (LOOK-V2) + its per-surface
 * luma gate.
 *
 * Gates (task M5-02):
 *   1. v1 frozen; only src-v2/assets-v2/tools-v2/docs touched.
 *   2. Room registry: three built rooms; the kitchen descriptor compiles and
 *      the bedroom entry still reproduces the frozen L1 contract.
 *   3. Bedroom parity: the frozen v1 oracle still matches 9/9 exactly.
 *   4. Kitchen install: heights, inner shell, clamp, manifest, visual room.
 *   5. Collider manifold: floor-standing solids, no unclassified node.
 *   6. Corridor: 0 props inside 1.8 u of any centreline (main + both forks).
 *   7. Draws p95 <= 250; unique scene triangles <= 300k.
 *   8. Frame cost p95 <= 16.7 ms, 0 frames > 50 ms.
 *   9. Payload <= 12 MB initial; each room's own files <= 12 MB.
 *  10. 0 console/page/WebGL errors.
 *  11. Stage select: one real card per built room, kitchen thumb loaded.
 *  12. Contract (GDD §9 L3): rescue both toys; clear the widewall with the
 *      arm (no ram, plain or boosted) — and a boosted ram must *fail* it.
 *  13. Look: the per-surface luma gate (wall shadow / pool / floor / spread)
 *      and the whole-frame board pass; BOARD.png exists.
 *  14. Room switch: kitchen -> bedroom -> kitchen restores state.
 *
 * Usage: node tools-v2/m6-gate.cjs [--frames 180] [--skip-parity] [--skip-run]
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
const OUT = 'docs/look-v2/M5-02-gate-evidence.json';
const SHOTS = 'shots/look-v2/M5-02';

const arg = (n, d) => { const i = process.argv.indexOf(n); return i >= 0 ? process.argv[i + 1] : d; };
const has = (n) => process.argv.includes(n);
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const readJSON = (f, fb) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch { return fb; } };

/* Page-side: props vs centrelines, in engine units (the game's own tables). */
function corridorInPage() {
  const R = window.__v2Room;
  const boxes = R && R.nodeBoxes;
  if (!boxes) return { error: 'no room node boxes' };
  const SKIP = /^(wall_|skirt_|plank_|floor_base$|rug|rail($|_)|sleeper|track_bumper$|depot_|window_|backsplash_|upper_cabinet_|hood_|lamp_|clock)/;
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
    slice: 'M5-02', title: 'Kitchen in LOOK-V2 + per-surface luma gate (fifth slice, room 3 of 6)',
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
  const kit = reg.find((r) => r.id === 'toy-kitchen');
  const regSrc = fs.readFileSync(path.join(ROOT, 'src-v2/rooms/registry.js'), 'utf8');
  let registryFresh = false;
  try { run('node', ['tools-v2/rooms-registry.cjs', '--check']); registryFresh = true; } catch { registryFresh = false; }
  add('registry', roomFiles.length >= 3 && !!bed && !!play && !!kit &&
    /toy-kitchen/.test(regSrc) && registryFresh &&
    bed.status === 'built' && play.status === 'built' && kit.status === 'built' &&
    kit.heroes && kit.heroes.obstacles && kit.heroes.obstacles.widewall === 'obstacle-kitchen-potwall',
    { files: roomFiles, ids: reg.map((r) => r.id), registryFresh,
      kitchenGlb: kit && kit.collision.path, kitchenLevel: kit && kit.levelId,
      kitchenSkins: kit && kit.heroes });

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
        inner: window.__roomImport.inner,
        clamp: [GLB_ROOM.clampXMin, GLB_ROOM.clampXMax, GLB_ROOM.clampZMin, GLB_ROOM.clampZMax],
        solids: (window.__roomImport.manifest.solids || []).map((s) => s.id),
        overhead: (window.__roomImport.manifest.overhead || []).map((s) => s.id),
        unclassified: window.__roomImport.manifest.unclassified,
      },
    }));
    gate.measurements.boot = boot;
    add('registry-live', boot.rooms.length === 3 && boot.preload.length === 3 &&
      boot.preload.every((r) => r.rep && r.visual),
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

    /* ---------------------------------------------- 4. kitchen install */
    await page.evaluate(() => startLevel('canyon-run'));
    await sleep(1500);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(600);
    const kitState = await page.evaluate(() => ({
      level: G.level.data.id, look: G.level.data.look, glb: isGLBRoom(), roomId: GLB_ROOM.roomId,
      inner: GLB_ROOM.inner,
      clamp: [GLB_ROOM.clampXMin, GLB_ROOM.clampXMax, GLB_ROOM.clampZMin, GLB_ROOM.clampZMax],
      heights: { floorTop: L1_FLAT.floorTop, sleeperTop: L1_FLAT.sleeperTop, railTop: L1_FLAT.railTop },
      manifest: {
        solids: (GLB_ROOM.manifest.solids || []).map((s) => ({ id: s.id, y0: s.y0, y1: s.y1, hw: s.hw, hd: s.hd })),
        overhead: (GLB_ROOM.manifest.overhead || []).map((s) => s.id),
        decor: (GLB_ROOM.manifest.decor || []).map((s) => s.id),
        unclassified: GLB_ROOM.manifest.unclassified || [],
      },
      room: window.__v2RoomsInfo && window.__v2RoomsInfo['toy-kitchen'],
      activeV2: window.__v2Room && window.__v2Room.id,
      rescues: G.rescue, contracts: contractDefs().map((c) => ({ id: c.id, short: c.short })),
      obstacles: obstacles.length, convoy: convoy.length,
    }));
    gate.measurements.kitchen = kitState;
    const solidsOk = kitState.manifest.solids.length >= 4 &&
      kitState.manifest.solids.every((s) => s.y0 >= -0.75 && s.y1 > 3 && s.hw > 2 && s.hd > 2);
    add('kitchen-install', kitState.glb && kitState.roomId === 'toy-kitchen' &&
      kitState.inner.minX === -59 && kitState.inner.maxX === 59 &&
      kitState.inner.minZ === -35 && kitState.inner.maxZ === 69 &&
      kitState.activeV2 === 'toy-kitchen' && !!kitState.room &&
      kitState.heights.floorTop === 0 && kitState.heights.sleeperTop === 0.25 &&
      kitState.heights.railTop === 0.6 && kitState.obstacles === 13 &&
      kitState.rescues.total === 2 && kitState.contracts.length === 2,
      { inner: kitState.inner, clamp: kitState.clamp, heights: kitState.heights,
        v2: kitState.activeV2, roomStats: kitState.room && {
          tris: kitState.room.tris, draws: kitState.room.draws, materials: kitState.room.materials,
        }, rescues: kitState.rescues, contracts: kitState.contracts, obstacles: kitState.obstacles });
    add('collider-manifold', solidsOk && (kitState.manifest.unclassified || []).length === 0 &&
      kitState.manifest.solids.length >= 6,
      { solids: kitState.manifest.solids, decor: kitState.manifest.decor,
        overhead: kitState.manifest.overhead, unclassified: kitState.manifest.unclassified });

    /* ------------------------------------------------- 5. corridor gate */
    const corridor = await page.evaluate(corridorInPage);
    gate.measurements.corridor = corridor;
    add('corridor', corridor.props > 0 && corridor.violations.length === 0,
      { props: corridor.props, corridorU: corridor.corridorU, violations: corridor.violations,
        worst: corridor.top12 });

    /* --------------------------------------- 6. perf, draws, triangles */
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

    /* -------------------------------------------------- 7. L3 contract */
    const contract = await page.evaluate(() => {
      const before = contractDefs().map((c) => ({ id: c.id, met: contractMet(c) }));
      // rescue both toys by driving the centre onto each rescue
      for (const r of rescueItems) {
        if (r.done) continue;
        G.car.pos[0] = r.x; G.car.pos[2] = r.z;
        updateRescues(1 / 60);
      }
      const rescued = G.rescue.count;
      // arm clear: only the wrecking arm may clear a widewall under wallNoRam
      const wall = obstacles.find((o) => o.kind === 'widewall' && o.standing);
      let arm = null;
      if (wall) {
        demolishWallSection(wall, 20, [0, 1], { fromArm: true, allLayers: true });
        arm = { cleared: !!(G.wall && G.wall.cleared), ramContacts: G.wall && G.wall.ramContacts,
          standing: wall.standing, sections: wall.sections.map((s) => s.down) };
      }
      const afterArm = contractDefs().map((c) => ({ id: c.id, met: contractMet(c) }));
      // now the negative: reset the wall bookkeeping and clear it with a boost
      const wall2 = obstacles.find((o) => o.kind === 'widewall');
      let boost = null;
      if (wall2) {
        for (const s of wall2.sections) s.down = false;
        wall2.standing = true;
        G.wall = { cleared: false, ramContacts: 0 };
        demolishWallSection(wall2, 20, [0, 1], { fromBoost: true, allLayers: true });
        boost = { cleared: G.wall.cleared, ramContacts: G.wall.ramContacts,
          met: contractMet({ id: 'wallNoRam' }) };
      }
      return { before, rescued, total: G.rescue.total, arm, afterArm, boost };
    });
    gate.measurements.contract = contract;
    const rescueC = contract.afterArm.find((c) => c.id === 'rescueAll');
    const wallC = contract.afterArm.find((c) => c.id === 'wallNoRam');
    add('contract', contract.before.length === 2 &&
      !contract.before.find((c) => c.id === 'rescueAll').met &&
      contract.rescued === contract.total && contract.total === 2 &&
      !!rescueC && rescueC.met &&
      !!contract.arm && contract.arm.cleared && contract.arm.ramContacts === 0 &&
      !!wallC && wallC.met &&
      !!contract.boost && contract.boost.cleared && contract.boost.ramContacts > 0 &&
      contract.boost.met === false,
      { before: contract.before ?? contract.before, rescued: contract.rescued,
        total: contract.total, arm: contract.arm, afterArm: contract.afterArm,
        negativeControl: contract.boost,
        gdd: 'L3 — rescue both toys; clear the wide wall without ramming it' });

    /* ------------------------------------------- 8. stage select cards */
    const stage = await page.evaluate(() => {
      // reload the kitchen state after the contract test mutated the run
      startLevel('canyon-run');
      if (typeof setScreen === 'function') setScreen('LEVEL_SELECT');
      return true;
    });
    await page.waitForFunction(() => {
      const im = [...document.querySelectorAll('.lsThumb')];
      return im.length >= 3 && im.every((i) => i.complete);
    }, null, { timeout: 8000 }).catch(() => {});
    await sleep(400);
    const stageState = await page.evaluate(() => ({
      cards: document.querySelectorAll('#lsGrid .lsCard').length,
      soon: document.querySelectorAll('#lsSoon .soonChip').length,
      thumbs: [...document.querySelectorAll('.lsThumb')].map((i) => ({
        src: i.getAttribute('src'), complete: i.complete, w: i.naturalWidth, h: i.naturalHeight })),
      ids: [...document.querySelectorAll('#lsGrid .lsCard')].map((c) => c.dataset.room),
      report: window.__re09Stage,
    }));
    gate.measurements.stage = stageState;
    add('stage-cards', stageState.cards === reg.length && stageState.soon === 0 &&
      stageState.thumbs.length === reg.length && stageState.thumbs.every((t) => t.complete && t.w > 0) &&
      stageState.thumbs.some((t) => /toy-kitchen-v2\.webp$/.test(t.src || '')) &&
      stageState.thumbs.some((t) => /toy-playroom-v2\.webp$/.test(t.src || '')) &&
      stageState.thumbs.some((t) => /toy-bedroom-v2\.webp$/.test(t.src || '')),
      { cards: stageState.cards, expected: reg.length, soon: stageState.soon,
        thumbs: stageState.thumbs, ids: stageState.ids });

    /* --------------------------------------------------- 9. payload */
    const payload = await readPayload(page);
    const roomBytes = (r) => {
      const files = [r.collision.path, r.visual.path, r.thumb];
      const uniq = [...new Set(files)];
      const per = uniq.map((f) => ({ file: f, bytes: fs.existsSync(path.join(ROOT, f)) ? fs.statSync(path.join(ROOT, f)).size : 0 }));
      return { files: per, bytes: per.reduce((s, x) => s + x.bytes, 0) };
    };
    const rb = roomBytes(bed), rp = roomBytes(play), rk = roomBytes(kit);
    gate.measurements.payload = {
      initialTransfer: payload.total,
      pages: payload.resources.length,
      bedroom: { bytes: rb.bytes, mb: +(rb.bytes / 1048576).toFixed(2), files: rb.files },
      playroom: { bytes: rp.bytes, mb: +(rp.bytes / 1048576).toFixed(2), files: rp.files },
      kitchen: { bytes: rk.bytes, mb: +(rk.bytes / 1048576).toFixed(2), files: rk.files },
    };
    add('payload', payload.total.transferSize <= 12 * 1048576 && rb.bytes <= 12 * 1048576 &&
      rp.bytes <= 12 * 1048576 && rk.bytes <= 12 * 1048576,
      { initialMB: +(payload.total.transferSize / 1048576).toFixed(2), limitMB: 12,
        bedroomMB: +(rb.bytes / 1048576).toFixed(2), playroomMB: +(rp.bytes / 1048576).toFixed(2),
        kitchenMB: +(rk.bytes / 1048576).toFixed(2) });

    /* ------------------------------------------------ 10. room switch */
    const switchBack = await page.evaluate(() => {
      startLevel('toy-bedroom');
      return {
        level: G.level.data.id, glb: isGLBRoom(), roomId: GLB_ROOM.roomId,
        inner: GLB_ROOM.inner,
        clamp: [GLB_ROOM.clampXMin, GLB_ROOM.clampXMax, GLB_ROOM.clampZMin, GLB_ROOM.clampZMax],
        heights: { floorTop: L1_FLAT.floorTop, rugTop: L1_FLAT.rugTop, sleeperTop: L1_FLAT.sleeperTop, railTop: L1_FLAT.railTop },
        v2: window.__v2Room && window.__v2Room.id,
        v2visible: window.__v2Room && window.__v2Room.group.visible,
      };
    });
    await sleep(700);
    const switchDraws = await readFrameStats(page);
    const backToKitchen = await page.evaluate(() => {
      startLevel('canyon-run');
      return {
        level: G.level.data.id, roomId: GLB_ROOM.roomId, v2: window.__v2Room && window.__v2Room.id,
        inner: GLB_ROOM.inner,
        heights: { floorTop: L1_FLAT.floorTop, sleeperTop: L1_FLAT.sleeperTop, railTop: L1_FLAT.railTop },
      };
    });
    await sleep(600);
    gate.measurements.switchBack = { bedroom: switchBack, draws: switchDraws && switchDraws.draws, kitchen: backToKitchen };
    add('room-switch', switchBack.glb && switchBack.roomId === 'toy-bedroom' &&
      switchBack.v2 === 'toy-bedroom' && switchBack.v2visible &&
      JSON.stringify(switchBack.inner) === JSON.stringify({ minX: -44, maxX: 44, minZ: -19, maxZ: 53 }) &&
      switchBack.heights.rugTop === 0.28 &&
      backToKitchen.roomId === 'toy-kitchen' && backToKitchen.v2 === 'toy-kitchen' &&
      JSON.stringify(backToKitchen.inner) === JSON.stringify({ minX: -59, maxX: 59, minZ: -35, maxZ: 69 }),
      { state: switchBack, draws: switchDraws && switchDraws.draws, kitchenAgain: backToKitchen });

    /* ------------------------------------------------ 11. look gates */
    const metrics = readJSON(SHOTS + '/metrics.json', null);
    add('look-surfaces', !!metrics && metrics.pass === true,
      { pass: metrics && metrics.pass, failures: metrics && metrics.failures,
        gates: metrics && metrics.gates,
        bands: metrics && metrics.bands, summary: metrics && metrics.summary,
        frames: metrics && metrics.frames, frameGates: metrics && metrics.frameGates });
    add('look-board', fs.existsSync(path.join(ROOT, SHOTS, 'BOARD.png')),
      { board: rel(path.join(ROOT, SHOTS, 'BOARD.png')),
        bytes: fs.existsSync(path.join(ROOT, SHOTS, 'BOARD.png')) ? fs.statSync(path.join(ROOT, SHOTS, 'BOARD.png')).size : 0 });

    /* -------------------------------------------- 12. kitchen full run */
    let runRep = null;
    if (!has('--skip-run')) {
      const runPage = await newGamePage(browser);
      try {
        await runPage.page.goto(url, { waitUntil: 'load', timeout: 60000 });
        await waitGameReady(runPage.page);
        await runPage.page.evaluate(() => startLevel('canyon-run'));
        await sleep(900);
        const trace = await runPage.page.evaluate(require('./parity.cjs').pageFullRunTrace, { boost: true });
        await runPage.page.waitForFunction(() => G.screen === 'RESULTS' || G.run.failT >= 0,
          null, { timeout: 8000 }).catch(() => {});
        await sleep(400);
        const state = await runPage.page.evaluate(() => ({
          screen: G.screen, won: G.level.won, failed: G.level.failed,
          standing: obstacles.filter((o) => o.standing).length,
          score: G.score.total, medal: G.results && G.results.medal,
          contracts: G.results && G.results.contracts, time: G.run.time,
          wall: G.wall && { cleared: G.wall.cleared, ramContacts: G.wall.ramContacts },
        }));
        runRep = { events: (trace.events || []).length, kinds: (trace.events || []).map((e) => e.kind),
          abort: trace.abort, state, errors: runPage.errors.summary() };
      } finally { await runPage.page.close().catch(() => {}); }
    }
    // Informative, not a gate (the M5-02 gate list does not include a
    // scripted full run): the L2 bot's swing cadence is tuned for L2's
    // obstacle order and 8.0 u/s; at L3's 8.7 the train catches it on the
    // second obstacle (a barrier that must be swung, not rammed). The level
    // data is unchanged from v1 and the shared sim is covered by the
    // bedroom parity gate.
    gate.measurements.scenarioRun = runRep;
    gate.measurements.scenarioRunNote =
      'informative: scripted L2 bot, no wall/rescue strategy; it clears the '
      + 'first two obstacles and is caught by the train at s~95. Not a room '
      + 'gate (v1 level data unchanged; sim parity is gated on the bedroom).';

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
    kitchenDrawsP95: gate.measurements.perf && gate.measurements.perf.draws.p95,
    kitchenUniqueTris: gate.measurements.triangles && gate.measurements.triangles.uniqueTriangles,
    kitchenFrameP95: gate.measurements.perf && gate.measurements.perf.renderCostMs.p95,
    corridorWorstU: gate.measurements.corridor && gate.measurements.corridor.top12[0] && gate.measurements.corridor.top12[0].distanceU,
    initialPayloadMB: gate.measurements.payload && +(gate.measurements.payload.initialTransfer.transferSize / 1048576).toFixed(2),
    scenarioRun: gate.measurements.scenarioRun && {
      events: gate.measurements.scenarioRun.events,
      won: gate.measurements.scenarioRun.state.won,
      time: gate.measurements.scenarioRun.state.time },
    bedroomParity: gate.measurements.parity && gate.measurements.parity.summary,
    lookSurfaces: gate.gates['look-surfaces'] && gate.gates['look-surfaces'].pass,
  };

  fs.mkdirSync(path.dirname(path.join(ROOT, OUT)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(gate, null, 2) + '\n');
  console.log(`M5-02 ${gate.pass ? 'PASS' : 'FAIL'} · ${fail.length ? 'failed: ' + fail.join(', ') : 'all gates green'}`);
  console.log(JSON.stringify(gate.summary, null, 2));
  console.log('WROTE', OUT);
  if (!gate.pass) process.exitCode = 1;
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
