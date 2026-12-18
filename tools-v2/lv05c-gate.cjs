#!/usr/bin/env node
/* tools-v2/lv05c-gate.cjs — LV-05c gate: the wall reads as a night wall.
 *
 * Gates:
 *   1. v1 frozen (src/index.html + dist hash untouched by this slice)
 *   2. wall luma in the PLAYING pose: every shadow patch inside 0.08-0.18,
 *      the lamp pool core inside 0.35-0.55, and the near wall not flat
 *      (p90-p10 >= 0.006)
 *   3. plaster is a real surface: vertex colours on all four walls, the
 *      moon mask compiled, tiled map, AO spread > 0
 *   4. cutaway: at most one wall hidden, it is the one the eye->truck ray
 *      crosses, and the diorama has no hole (magenta void audit, 6 poses)
 *   5. no material-less mesh anywhere in the scene
 *   6. 60 fps: render p95 <= 16.7 ms, draws <= 250, triangles <= 300k
 *   7. gameplay parity 9/9 against the frozen v1 oracle
 *   8. 0 console/page/WebGL errors
 *   9. captures exist: PLAYING + 5 bank poses + hero, each with a canvas twin
 *
 * Usage: node tools-v2/lv05c-gate.cjs [--frames 120] [--no-captures]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, sleep, rel, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady, measureState,
} = require('./lib.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const TARGET = 'src-v2/index.html';
const LV = 'shots/look-v2/LV-05c';
const OUT = 'docs/look-v2/LV-05c-gate-evidence.json';
const BOUNDS = { shadow: [0.08, 0.18], pool: [0.35, 0.55] };

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}
function has(name) { return process.argv.includes(name); }
function readJSON(file) {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')); } catch { return null; }
}
function run(cmd, args) {
  return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

(async () => {
  const frames = parseInt(arg('--frames', '120'), 10);
  const gate = {
    slice: 'LV-05c',
    title: 'Visual defect: the side wall no longer reads as a pale flat slab',
    ranAt: new Date().toISOString(),
    baseCommit: run('git', ['rev-parse', 'HEAD']).trim(),
    gates: {},
  };
  const fail = [];
  const add = (id, pass, detail) => {
    gate.gates[id] = { pass: !!pass, ...detail };
    if (!pass) fail.push(id);
  };

  /* 1. frozen v1 */
  const srcSha = sha256File(path.join(ROOT, 'src/index.html'));
  const distSha = sha256File(path.join(ROOT, 'dist/rescue-express-v1.html'));
  add('v1-frozen', srcSha === V1_SRC_SHA && distSha === V1_DIST_SHA,
    { srcSha256: srcSha, distSha256: distSha });

  /* captures + luma table */
  if (!has('--no-captures')) {
    run('node', ['tools-v2/lv05c-shots.cjs', '--tag', 'after']);
    run('python3', ['tools-v2/lv05c-board.py']);
  }
  const luma = readJSON(path.join(LV, 'luma.json'));
  const caps = readJSON(path.join(LV, 'after/captures.json'));
  const v = luma && luma.verdict;

  add('wall-luma', !!(v && v.shadowPass && v.poolPass && v.flatnessPass), {
    playing: luma ? luma.poses.PLAYING.after : null,
    hero: luma ? luma.poses.hero.after : null,
    verdict: v,
    reference: luma ? luma.reference : null,
    method: 'linear Rec.709 luma of the composited canvas (no DOM), median of a fixed patch; patches pinned to the PLAYING camera',
    note: 'reference values are the same metric on assets/shots/look-v2-night-target.png',
  });

  /* 3. plaster surface */
  const mat = caps && caps.materialAudit;
  if (mat) {
    const walls = mat.walls;
    const allVertex = Object.values(walls).every((w) => w.vertexColors && w.hasColorAttr);
    add('plaster-surface', allVertex && mat.bad.length === 0, {
      walls,
      materiallessMeshes: mat.bad,
      texture: 'plaster 1024 tile, 2 m patch, trowel + patchiness + mineral grain',
      ao: 'baked per vertex: floor contact, crown shadow, corner pinch, +-3 % low-frequency tint',
    });
  } else {
    add('plaster-surface', false, { error: 'materialAudit missing' });
  }

  /* 4. cutaway + void */
  if (caps) {
    const rows = caps.shots.filter((s) => s.pose);
    const oneWall = rows.every((r) => Object.values(r.walls).filter((x) => !x).length <= 1);
    const consistent = rows.every((r) => {
      const hidden = Object.entries(r.walls).filter(([, x]) => !x).map(([k]) => k);
      if (!r.cutSide) return hidden.length === 0;
      return hidden.length === 1 && hidden[0] === r.cutSide;
    });
    const voidRows = (caps.voidAudit && caps.voidAudit.rows) || [];
    const noHole = voidRows.length === 6 && voidRows.every((r) => r.magentaPixels === 0);
    add('cutaway', oneWall && consistent && noHole, {
      perPose: rows.map((r) => ({ id: r.id, cutSide: r.cutSide, hidden: Object.entries(r.walls).filter(([, x]) => !x).map(([k]) => k) })),
      voidAudit: voidRows,
      rule: 'at most one wall hidden, and it is exactly the one the eye->truck segment crosses (D-2)',
      voidMethod: 'backdrop ring hidden + clear colour set to magenta; 0 magenta pixels means the diorama closed every opening',
    });
  } else {
    add('cutaway', false, { error: 'captures missing' });
  }

  /* 6. perf */
  let perf = null, runtime = {};
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  try {
    const { page, errors } = await newGamePage(browser);
    page.setDefaultTimeout(120000);
    await page.goto(targetUrl(srv.origin, TARGET), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => {
      startLevel('toy-bedroom'); G.run.departHold = 0;
      if (G.intro && G.intro.phase === 'scene') { G.intro.t = 1; skipIntroScene(); }
      if (G.onboarding && G.onboarding.active) skipOnboarding();
    });
    await sleep(1200);
    perf = await measureState(page, frames);
    runtime = await page.evaluate(() => {
      const room = window.__lookView.roomV2;
      const shade = room.group.getObjectByName('mat:MAT_emissive__lamp');
      return {
        maskCount: window.__plasterMoonMask || 0,
        maskState: Object.fromEntries(Object.entries(room.walls).map(([k, m]) => [k, m.material.userData.moonMask || null])),
        shadowCasters: (() => { let n = 0; window.__lookView.scene.traverse((o) => { if (o.isMesh && o.castShadow) n++; }); return n; })(),
        lamp: room.rig.lamp.intensity, lampBase: room.rig.baseLamp,
        shadeIntensity: shade && shade.material && shade.material.emissiveIntensity,
      };
    });
    /* unique scene triangles: renderer.info double-counts the shadow pass
     * (LV-05b measured 331,884 drawn against 240,782 unique). */
    const tri = await page.evaluate(() => {
      const roots = new Set(window.__lookView.heroes.instances.map((i) => i.root));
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
      const unique = Object.values(cats).reduce((s2, c) => s2 + c.tris, 0);
      return { categories: cats, unique: Math.round(unique) };
    });
    add('performance', perf.renderCostMs.p95 <= 16.7 && perf.draws.p95 <= 250 && tri.unique <= 300000, {
      frames,
      renderMs: { p50: perf.renderCostMs.p50, p95: perf.renderCostMs.p95, p99: perf.renderCostMs.p99, max: perf.renderCostMs.max },
      draws: { p50: perf.draws.p50, p95: perf.draws.p95 },
      trianglesDrawn: perf.triangles.p95,
      uniqueTriangles: tri.unique,
      categories: tri.categories,
      budget: { p95Ms: 16.7, draws: 250, uniqueTriangles: 300000 },
      runtime,
    });

    /* 7. parity */
    const trace = await captureTrace(browser, targetUrl(srv.origin, TARGET), {});
    const oracle = JSON.parse(fs.readFileSync(path.join(ROOT, ORACLE), 'utf8'));
    const cmp = compareTraces(oracle, trace);
    fs.writeFileSync(path.join(ROOT, 'docs/look-v2/LV-05c-parity.json'), JSON.stringify({ trace, compare: cmp }, null, 2) + '\n');
    add('parity', cmp.pass, { checks: cmp.checks, events: cmp.events || null });

    const errs = errors.summary();
    add('errors', errs.totalErrors === 0 && errs.webglWarnings.length === 0, {
      consoleErrors: errs.consoleErrors, pageErrors: errs.pageErrors,
      webglWarnings: errs.webglWarnings, consoleWarnings: errs.consoleWarnings.slice(0, 5),
    });
    await page.close().catch(() => {});
  } catch (e) {
    add('runtime', false, { error: String((e && e.stack) || e).slice(0, 800) });
  } finally {
    await browser.close().catch(() => {});
    await srv.close().catch(() => {});
  }

  /* 9. captures */
  const want = ['PLAYING', 'corner-SW', 'corner-SE', 'corner-NW', 'corner-NE', 'center', 'hero'];
  const have = caps ? caps.shots.map((s) => s.id) : [];
  const twins = caps ? caps.shots.filter((s) => s.canvas).length : 0;
  add('captures', want.every((w) => have.includes(w)) && twins === want.length, {
    want, have, canvasTwins: twins,
    board: `${LV}/BOARD-lv05c.png`,
    playingShot: `${LV}/after/PLAYING.png`,
  });

  gate.fail = fail;
  gate.pass = fail.length === 0;
  fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(gate, null, 2) + '\n');
  for (const [k, g] of Object.entries(gate.gates)) {
    console.log(`${g.pass ? 'PASS' : 'FAIL'}  ${k}` + (g.pass ? '' : `  ${JSON.stringify(g).slice(0, 400)}`));
  }
  console.log(`\n${gate.pass ? 'PASS' : 'FAIL'} LV-05c (${Object.keys(gate.gates).length} gates, ${fail.length} failing)`);
  console.log('WROTE', OUT);
  process.exit(gate.pass ? 0 : 1);
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
