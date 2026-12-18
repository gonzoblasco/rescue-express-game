#!/usr/bin/env node
/* tools-v2/parity.cjs — LOOK-V2 gameplay parity bank.
 *
 * LV-00 (BUILD-PLAN §2.4): the frozen v1 (dist/rescue-express-v1.html) is
 * the oracle. The bot drives the real game with real inputs (keys +
 * startSwing()) on a fixed 1/60 s step and records:
 *   - 9 clear events (kind, s, mode, clear time, train.s at clear)
 *   - path samples every 0.25 s
 *   - 3 surge starts, rescue count, score, medal/contracts, hull stats
 *   - NaN / pageerror / console errors
 *
 * v2 is compared against the saved oracle trace with the §2.4 tolerances.
 *
 * Usage:
 *   node tools-v2/parity.cjs --target <path|url> --out trace.json [--runs 2] [--shot]
 *   node tools-v2/parity.cjs --target <path|url> --oracle docs/look-v2/LV-00-trace-v1.json
 */
'use strict';
const fs = require('fs');
const path = require('path');
const {
  ROOT, sleep, rel, startStaticServer, targetUrl,
  launchBrowser, newGamePage, waitGameReady,
} = require('./lib.cjs');

const TOL = {
  eventTimeSec: 0.10,
  trainS: 0.10,
  pathUnits: 0.05,
  scorePct: 0.01,
};

/* ------------------------------------------------------------------------ */
/* PAGE-SIDE deterministic bot. Copied from RE-11 (proven 9/9) and extended  */
/* with trace capture. No obstacle is forced; no car position is poked.      */
/* ------------------------------------------------------------------------ */
function pageFullRunTrace(opts) {
  const OPTS = opts || {};
  const STEP = 1 / 60;
  const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
  const routeSOf = (x, z) => {
    const T = G.level.route.table; let best = 1e9, bs = 0;
    for (let i = 1; i < T.length; i++) {
      const a = T[i - 1], b = T[i]; const vx = b.x - a.x, vz = b.z - a.z, vv = vx * vx + vz * vz || 1;
      const t = Math.max(0, Math.min(1, ((x - a.x) * vx + (z - a.z) * vz) / vv));
      const dx = x - (a.x + vx * t), dz = z - (a.z + vz * t), d = dx * dx + dz * dz;
      if (d < best) { best = d; bs = a.s + (b.s - a.s) * t; }
    }
    return bs;
  };
  const at = s => routeAt(G.level.route, Math.max(0, Math.min(G.level.route.length, s)));
  const pathSamples = [];
  const hullTrack = { minBall: Infinity, minDrawn: Infinity, minClear: Infinity, samples: 0 };
  let steps = 0;
  const sampleHull = () => {
    try {
      if (typeof syncVehicleVisual === 'function') syncVehicleVisual(G.time);
      if (typeof scene !== 'undefined') scene.updateWorld(null);
      if (typeof ballWorldPos === 'function') {
        const [bx, bz] = ballWorldPos(G.arm.yaw);
        const hd = Math.hypot(bx - G.car.pos[0], bz - G.car.pos[2]);
        if (Number.isFinite(hd)) { hullTrack.minBall = Math.min(hullTrack.minBall, hd); hullTrack.samples++; }
      }
      if (typeof ballDrawnPos === 'function') {
        const dp = ballDrawnPos();
        if (dp) {
          const dd = Math.hypot(dp[0] - G.car.pos[0], dp[2] - G.car.pos[2]);
          if (Number.isFinite(dd)) hullTrack.minDrawn = Math.min(hullTrack.minDrawn, dd);
        }
      }
      const bc = window.__ballClear;
      if (bc && Number.isFinite(bc.clear)) hullTrack.minClear = Math.min(hullTrack.minClear, bc.clear);
    } catch (e) { /* measurement only */ }
  };
  const step = () => {
    if (G.run.celebrateT >= 0) {
      G.time += STEP; updateCelebration(STEP); updateDebris(STEP); updateSceneryDebris(STEP);
      return;
    }
    if (G.run.failT >= 0) { G.time += STEP; updateFailBeat(STEP); return; }
    G.time += STEP;
    updateOnboarding(STEP); updateCar(STEP); updateArm(STEP); updateConvoy(STEP);
    updateDebris(STEP); updateSceneryDebris(STEP); updatePickups(STEP); updateRescues(STEP);
    updateStrain(STEP); updateCharge(STEP); updateBlockades(STEP); updateExplosions(STEP);
    updateScore(STEP); updateWarning(STEP);
  };
  const stepT = () => {
    step();
    steps++;
    sampleHull();
    if (steps % 15 === 0) {
      pathSamples.push([
        +(steps / 60).toFixed(3),
        +G.car.pos[0].toFixed(3),
        +G.car.pos[2].toFixed(3),
        +G.car.heading.toFixed(4),
      ]);
    }
  };

  startLevelRun();
  if (G.onboarding && G.onboarding.active) skipOnboarding();
  G.run.departHold = 0;
  // Deterministic visual clock: the wall-clock time accumulated before the
  // reset changes the idle sway and would make the drawn-ball hull sample
  // drift between runs. Gameplay is fixed-step; the trace must be exact.
  G.time = 0;
  G._visDt = 0;
  G._bodyRollSm = 0;

  const t0 = G.time;
  if (window.__re06 && typeof window.__re06.reset === 'function') window.__re06.reset();
  if (typeof resetHullStats === 'function') resetHullStats();

  const list = [...obstacles].sort((a, b) => a.s - b.s);
  const mode = o => (o.kind === 'roadblock' && (o.s === 55 || (OPTS && OPTS.ramRoadblocks))) ? 'ram' : 'swing';
  const log = [];
  let abort = null;

  for (const o of list) {
    const tStart = steps / 60, m = mode(o);
    let guard = 0;
    while (guard++ < 6000) {
      const cs = routeSOf(G.car.pos[0], G.car.pos[2]);
      const dist = Math.hypot(o.x - G.car.pos[0], o.z - G.car.pos[2]);
      if (m === 'ram' ? dist <= 4.6 : (cs >= o.s - 8.4 || dist <= 8.2)) break;
      const g = at(o.s - (m === 'ram' ? 2.5 : 5.0));
      const dx = g.x - G.car.pos[0], dz = g.z - G.car.pos[2];
      const err = wrap(Math.atan2(dx, dz) - G.car.heading);
      const sp = Math.abs(G.car.speedF || 0);
      let turn = 0; const h0 = at(cs + 1).heading;
      for (const a of [3, 6, 9, 12]) turn = Math.max(turn, Math.abs(wrap(at(cs + a).heading - h0)));
      let want = turn > 1.9 ? 3.6 : turn > 1.2 ? 4.5 : turn > .6 ? 7 : turn > .3 ? 10 : 14;
      if (Math.abs(err) > .5) want = Math.min(want, 5);
      keys.w = sp < want; keys.s = sp > want + 1.4; keys.a = err > .04; keys.d = err < -.04;
      keys[' '] = !!(OPTS && OPTS.boost) && Math.abs(err) < .25 && sp < want - 1.0 && G.boost.meter > 0.15;
      stepT();
      if (G.run.failT >= 0 || G.screen !== 'PLAYING') {
        abort = { type: 'fail-drive', o: o.kind, steps, car: [...G.car.pos], convoyS: G.level.convoyS };
        break;
      }
    }
    if (abort) break;

    if (m === 'ram') {
      let rg = 0;
      while (o.standing && rg++ < 120) {
        const cs = routeSOf(G.car.pos[0], G.car.pos[2]);
        const g = at(cs + 3.5);
        const err = wrap(Math.atan2(g.x - G.car.pos[0], g.z - G.car.pos[2]) - G.car.heading);
        keys.w = Math.abs(err) < .7; keys.s = false; keys.a = err > .04; keys.d = err < -.04;
        stepT();
        if (G.run.failT >= 0) break;
      }
      keys.w = keys.a = keys.d = false;
      if (o.standing) {
        abort = { type: 'ram-failed', o: o.kind, steps, car: [...G.car.pos], convoyS: G.level.convoyS };
        break;
      }
      log.push({
        kind: o.kind, s: o.s, mode: m, start: +tStart.toFixed(3), clear: +(steps / 60).toFixed(3),
        trainS: +G.level.convoyS.toFixed(3),
        marginM: +((o.s - o.r - 3.1) - (G.level.convoyS + 3.1)).toFixed(2),
      });
      continue;
    }

    let swings = 0, guard2 = 0, missed = false;
    while (o.standing && guard2++ < 900) {
      const cs = routeSOf(G.car.pos[0], G.car.pos[2]);
      const dist = Math.hypot(o.x - G.car.pos[0], o.z - G.car.pos[2]);
      const sp = Math.abs(G.car.speedF || 0);
      if (G.arm.phase === 'ready' && !(o.coolT > 0) && dist <= 10.2 && dist >= 4.2) { startSwing(); swings++; }
      const sf = G.car.speedF || 0;
      if (dist > 5.6) { keys.w = sf < 2.5; keys.s = sf > 3.5; }
      else { keys.w = sf < -0.3; keys.s = sf > 0.8; }
      const dx = o.x - G.car.pos[0], dz = o.z - G.car.pos[2];
      const err = wrap(Math.atan2(dx, dz) - G.car.heading);
      keys.a = err > .06; keys.d = err < -.06;
      stepT();
      if (G.run.failT >= 0) break;
      if (dist > 11) { missed = true; break; }
    }
    keys.w = keys.a = keys.d = keys.s = false;
    if (missed && o.standing) {
      let bg = 0;
      while (Math.hypot(o.x - G.car.pos[0], o.z - G.car.pos[2]) > 6.5 && bg++ < 600) {
        const dx = o.x - G.car.pos[0], dz = o.z - G.car.pos[2];
        const err = wrap(Math.atan2(dx, dz) - G.car.heading);
        const sp = Math.abs(G.car.speedF || 0);
        keys.w = sp < 5; keys.s = sp > 6; keys.a = err > .04; keys.d = err < -.04;
        stepT();
      }
      keys.w = keys.a = keys.d = keys.s = false;
      let sg = 0;
      while (o.standing && sg++ < 300) {
        if (G.arm.phase === 'ready' && !(o.coolT > 0)) { startSwing(); swings++; }
        keys.w = false; keys.s = false; keys.a = keys.d = false;
        stepT();
        if (G.run.failT >= 0) break;
      }
    }
    if (o.standing) {
      abort = {
        type: 'swing-failed', o: o.kind, swings, steps,
        dist: +Math.hypot(o.x - G.car.pos[0], o.z - G.car.pos[2]).toFixed(2),
        car: [...G.car.pos], convoyS: G.level.convoyS,
      };
      break;
    }
    log.push({
      kind: o.kind, s: o.s, mode: m, start: +tStart.toFixed(3), clear: +(steps / 60).toFixed(3), swings,
      trainS: +G.level.convoyS.toFixed(3),
      marginM: +((o.s - o.r - 3.1) - (G.level.convoyS + 3.1)).toFixed(2),
    });
  }

  if (!abort) {
    let fin = 0;
    while (fin++ < 7200) {
      stepT();
      if (G.run.failT >= 0) break;
      if (G.results && G.run.celebrateT < 0) break;
      if (G.screen === 'RESULTS') break;
    }
  }

  const surges = ((window.__re06 && window.__re06.events) || [])
    .filter(e => e.type === 'surgeStart')
    .map(e => ({ zone: e.zone, t: +(e.t - t0).toFixed(3), leadS: e.leadS, mult: e.mult, speed: e.speed }));

  const finite = v => typeof v === 'number' && Number.isFinite(v);
  const nan = [];
  if (!finite(G.car.pos[0]) || !finite(G.car.pos[1]) || !finite(G.car.pos[2])) nan.push('car.pos');
  if (!finite(G.car.heading)) nan.push('car.heading');
  if (!finite(G.level.convoyS)) nan.push('convoyS');
  if (!finite(G.score.total)) nan.push('score');
  if (window.__hullStats) {
    for (const k of ['minBall', 'minDrawn', 'minDebris']) if (!finite(window.__hullStats[k])) nan.push('hull.' + k);
  }

  return {
    schema: 'look-v2-trace/1',
    abort,
    steps,
    simSec: +(steps / 60).toFixed(3),
    events: log,
    surges,
    path: pathSamples,
    results: G.results ? {
      score: G.results.score, medal: G.results.medal, contractsMet: G.results.contractsMet,
      rescues: G.results.rescues, rescueTotal: G.results.rescueTotal,
    } : null,
    score: G.score.total,
    remaining: obstacles.filter(o => o.standing).length,
    convoyS: +G.level.convoyS.toFixed(3),
    screen: G.screen,
    hull: {
      minBall: Number.isFinite(hullTrack.minBall) ? +hullTrack.minBall.toFixed(3) : null,
      minDrawn: Number.isFinite(hullTrack.minDrawn) ? +hullTrack.minDrawn.toFixed(3) : null,
      minClear: Number.isFinite(hullTrack.minClear) ? +hullTrack.minClear.toFixed(3) : null,
      samples: hullTrack.samples,
      cinematic: window.__hullStats ? { ...window.__hullStats } : null,
    },
    ballClear: window.__ballClear ? { ...window.__ballClear } : null,
    nan,
    finalCar: [...G.car.pos],
  };
}

/* ------------------------------------------------------------------------ */
/* Capture                                                                   */
/* ------------------------------------------------------------------------ */
async function captureTrace(browser, url, opts = {}) {
  const { page, errors } = await newGamePage(browser);
  page.setDefaultTimeout(180000);
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(900);
    const trace = await page.evaluate(pageFullRunTrace);
    /* LV-07: the danger-vignette telemetry the run just produced (read-only). */
    trace.dangerVig = await page.evaluate(() => (window.__dvig ? {
      frames: window.__dvig.frames, onFrames: window.__dvig.onFrames,
      maxOp: window.__dvig.maxOp, changes: window.__dvig.changes.slice(),
    } : null));
    // Let the real RESULTS transition settle (setScreen is async).
    await page.waitForFunction(() => G.screen === 'RESULTS' || G.run.failT >= 0, null, { timeout: 8000 }).catch(() => {});
    await sleep(400);
    trace.screenAfter = await page.evaluate(() => G.screen);
    trace.errors = errors.summary();
    if (opts.shot) {
      const file = path.isAbsolute(opts.shot) ? opts.shot : path.join(ROOT, opts.shot);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      await page.screenshot({ path: file }).catch(() => {});
      trace.shot = rel(file);
    }
    return trace;
  } finally {
    await page.close().catch(() => {});
  }
}

/* ------------------------------------------------------------------------ */
/* Compare                                                                   */
/* ------------------------------------------------------------------------ */
function compareTraces(oracle, candidate, tol = TOL) {
  const checks = [];
  const add = (id, pass, detail) => checks.push({ id, pass: !!pass, ...detail });
  const oE = oracle.events || [], cE = candidate.events || [];

  add('events-count', oE.length === 9 && cE.length === 9,
    { oracle: oE.length, candidate: cE.length, expected: 9 });

  let maxClearDelta = 0, maxTrainDelta = 0, maxClearIdx = -1;
  const nE = Math.min(oE.length, cE.length);
  for (let i = 0; i < nE; i++) {
    const a = oE[i], b = cE[i];
    const sameShape = a.kind === b.kind && a.s === b.s && (a.mode || null) === (b.mode || null);
    const dClear = Math.abs((a.clear ?? 0) - (b.clear ?? 0));
    const dTrain = Math.abs((a.trainS ?? 0) - (b.trainS ?? 0));
    if (dClear > maxClearDelta) { maxClearDelta = dClear; maxClearIdx = i; }
    if (dTrain > maxTrainDelta) maxTrainDelta = dTrain;
    add('event-' + i, sameShape && dClear <= tol.eventTimeSec && dTrain <= tol.trainS, {
      kind: a.kind, s: a.s, mode: a.mode,
      oracleClear: a.clear, candidateClear: b.clear, deltaClear: +dClear.toFixed(3),
      oracleTrainS: a.trainS, candidateTrainS: b.trainS, deltaTrainS: +dTrain.toFixed(3),
    });
  }
  add('events-timing-max', maxClearDelta <= tol.eventTimeSec,
    { maxDeltaSec: +maxClearDelta.toFixed(3), limit: tol.eventTimeSec, atEvent: maxClearIdx });
  add('events-trainS-max', maxTrainDelta <= tol.trainS,
    { maxDeltaUnits: +maxTrainDelta.toFixed(3), limit: tol.trainS });

  const oP = oracle.path || [], cP = candidate.path || [];
  let maxPathX = 0, maxPathZ = 0, maxPathAt = -1;
  const nP = Math.min(oP.length, cP.length);
  for (let i = 0; i < nP; i++) {
    const dx = Math.abs(oP[i][1] - cP[i][1]);
    const dz = Math.abs(oP[i][2] - cP[i][2]);
    if (dx > maxPathX) { maxPathX = dx; maxPathAt = i; }
    if (dz > maxPathZ) maxPathZ = dz;
  }
  add('path-samples', Math.abs(oP.length - cP.length) <= 1 && nP > 0,
    { oracle: oP.length, candidate: cP.length, compared: nP });
  add('path-max-delta', maxPathX <= tol.pathUnits && maxPathZ <= tol.pathUnits,
    { maxDeltaX: +maxPathX.toFixed(4), maxDeltaZ: +maxPathZ.toFixed(4), limit: tol.pathUnits, atSample: maxPathAt });

  const oS = oracle.surges || [], cS = candidate.surges || [];
  const surgeShape = oS.length === cS.length && oS.every((s, i) => s.zone === cS[i].zone && Math.abs(s.t - cS[i].t) <= tol.eventTimeSec);
  add('surges', surgeShape && cS.length === 3,
    { oracle: oS.map(s => ({ zone: s.zone, t: s.t })), candidate: cS.map(s => ({ zone: s.zone, t: s.t })), expected: 3 });

  const oRes = oracle.results || {}, cRes = candidate.results || {};
  add('rescues', oRes.rescues === cRes.rescues && oRes.rescueTotal === cRes.rescueTotal,
    { oracle: oRes.rescues, candidate: cRes.rescues, total: oRes.rescueTotal });

  const scoreDen = Math.max(1, Math.abs(oRes.score || oracle.score || 1));
  const scoreDelta = Math.abs((cRes.score ?? candidate.score) - (oRes.score ?? oracle.score));
  add('score', scoreDelta / scoreDen <= tol.scorePct,
    { oracle: oRes.score ?? oracle.score, candidate: cRes.score ?? candidate.score, deltaPct: +(100 * scoreDelta / scoreDen).toFixed(3), limitPct: tol.scorePct * 100 });

  add('medal-contracts', oRes.medal === cRes.medal && oRes.contractsMet === cRes.contractsMet,
    { oracle: { medal: oRes.medal, contractsMet: oRes.contractsMet }, candidate: { medal: cRes.medal, contractsMet: cRes.contractsMet } });

  const cHull = candidate.hull;
  const hullVals = cHull ? [cHull.minBall, cHull.minDrawn].filter(Number.isFinite) : [];
  const hullMin = hullVals.length ? Math.min(...hullVals) : null;
  add('hull', hullMin !== null && hullMin >= 3.34 - 1e-6,
    { candidateMin: hullMin === null ? null : +hullMin.toFixed(3), oracle: oracle.hull, limit: 3.34 });

  add('clean-run', (candidate.nan || []).length === 0 && !candidate.abort,
    { nan: candidate.nan || [], abort: candidate.abort });

  add('no-errors', !candidate.errors || candidate.errors.totalErrors === 0,
    { errors: candidate.errors || null });

  add('run-complete', candidate.remaining === 0 && !!candidate.results,
    { remaining: candidate.remaining, screen: candidate.screenAfter || candidate.screen, results: candidate.results });

  const pass = checks.every(c => c.pass);
  return {
    pass,
    tolerance: tol,
    summary: {
      events: `${cE.length}/9`,
      maxClearDeltaSec: +maxClearDelta.toFixed(3),
      maxTrainDeltaUnits: +maxTrainDelta.toFixed(3),
      maxPathDeltaUnits: +Math.max(maxPathX, maxPathZ).toFixed(4),
      pathSamples: `${cP.length}`,
      surges: cS.length,
      rescues: cRes.rescues,
      score: cRes.score ?? candidate.score,
      medal: cRes.medal,
      hullMin: Number.isFinite(hullMin) ? +hullMin.toFixed(3) : null,
      errors: candidate.errors ? candidate.errors.totalErrors : null,
      abort: candidate.abort,
    },
    checks,
  };
}

/* ------------------------------------------------------------------------ */
/* CLI                                                                       */
/* ------------------------------------------------------------------------ */
function parseArgs(argv) {
  const args = { target: 'dist/rescue-express-v1.html', out: null, oracle: null, runs: 1, shot: null, headless: true };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--target') args.target = argv[++i];
    else if (a === '--out') args.out = argv[++i];
    else if (a === '--oracle') args.oracle = argv[++i];
    else if (a === '--runs') args.runs = parseInt(argv[++i], 10);
    else if (a === '--shot') args.shot = argv[++i];
    else if (a === '--headless') args.headless = argv[++i] !== 'false';
    else if (a === '--help' || a === '-h') args.help = true;
    else if (!a.startsWith('-')) args.target = a;
  }
  return args;
}

if (require.main === module) {
  (async () => {
    const args = parseArgs(process.argv);
    if (args.help) {
      console.log('usage: node tools-v2/parity.cjs --target <path|url> [--out trace.json] [--runs 2] [--shot shots/look-v2/x.png]');
      console.log('       node tools-v2/parity.cjs --target <path|url> --oracle docs/look-v2/LV-00-trace-v1.json');
      return;
    }
    const server = await startStaticServer(ROOT);
    const browser = await launchBrowser({ headless: args.headless });
    try {
      const url = targetUrl(server.origin, args.target);
      const traces = [];
      for (let i = 0; i < Math.max(1, args.runs); i++) {
        const t = await captureTrace(browser, url, { shot: i === 0 ? args.shot : null });
        traces.push(t);
        console.log(`run ${i + 1}: ${t.events.length}/9 events · ${t.simSec}s sim · score ${t.results ? t.results.score : t.score} · ${t.abort ? 'ABORT ' + JSON.stringify(t.abort) : 'win'} · ${t.path.length} path samples`);
      }
      const trace = traces[0];
      if (args.out) {
        const out = path.isAbsolute(args.out) ? args.out : path.join(ROOT, args.out);
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, JSON.stringify(trace, null, 2) + '\n');
        console.log(`WROTE ${rel(out)}`);
      }
      if (traces.length > 1) {
        const det = compareTraces(traces[0], traces[1]);
        const exact = det.summary.maxClearDeltaSec === 0 &&
          det.summary.maxTrainDeltaUnits === 0 &&
          det.summary.maxPathDeltaUnits === 0 &&
          det.summary.score === traces[1].results?.score &&
          det.summary.hullMin === (traces[1].hull ? Math.min(traces[1].hull.minBall ?? Infinity, traces[1].hull.minDrawn ?? Infinity) : null);
        console.log(`determinism: ${exact ? 'EXACT' : 'DRIFT'} · max clear ${det.summary.maxClearDeltaSec}s · max path ${det.summary.maxPathDeltaUnits}u · pass ${det.pass}`);
      }
      if (args.oracle) {
        const oracle = JSON.parse(fs.readFileSync(path.isAbsolute(args.oracle) ? args.oracle : path.join(ROOT, args.oracle), 'utf8'));
        const cmp = compareTraces(oracle, trace);
        console.log(`PARITY ${cmp.pass ? 'PASS' : 'FAIL'} · ${JSON.stringify(cmp.summary)}`);
        for (const c of cmp.checks.filter(c => !c.pass)) console.log('  FAIL', c.id, JSON.stringify(c));
        if (!cmp.pass) process.exitCode = 1;
      }
    } finally {
      await browser.close().catch(() => {});
      await server.close().catch(() => {});
    }
  })().catch(e => { console.error(e && e.stack || e); process.exit(1); });
}

module.exports = { captureTrace, compareTraces, TOL, pageFullRunTrace };
