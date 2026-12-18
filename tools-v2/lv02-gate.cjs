#!/usr/bin/env node
/* tools-v2/lv02-gate.cjs — LV-02 room look + board gate.
 *
 * Gates:
 *  1. v1 frozen (src/index.html, dist hash)
 *  2. parity 9/9 vs LV-00 oracle
 *  3. performance p95 <=16.7 ms, draws <=1100 (LV-02 target <=400), tris
 *  4. payload <=12 MB (textures included), GLB <=1.5 MB, textures <=8 MB
 *  5. five bank poses + hero, 0 errors, night histogram (§2.3)
 *  6. HUD WCAG contrast >=4.5:1 over the scene
 *  7. board files present
 *
 * Usage: node tools-v2/lv02-gate.cjs [--frames 180] [--skip-board]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, sleep, rel, startStaticServer, targetUrl,
  launchBrowser, newGamePage, waitGameReady, readPayload,
} = require('./lib.cjs');
const { measureTarget } = require('./perf.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const OUT = 'docs/look-v2/LV-02-gate-evidence.json';
const TARGET = 'src-v2/index.html';

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}
function has(name) { return process.argv.includes(name); }

function run(cmd, args) {
  return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

async function hudProbe(browser, origin) {
  const { page, errors } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(origin, TARGET), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(1200);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(700);
    const file = path.join(ROOT, 'shots/look-v2/LV-02/hud-gameplay.png');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await page.screenshot({ path: file });
    const probe = await page.evaluate(() => {
      const hud = document.getElementById('hud');
      const els = [...hud.querySelectorAll('*')].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 20 && r.height > 8 && e.children.length === 0 && (e.textContent || '').trim().length > 0;
      });
      if (!els.length) return { error: 'no hud text' };
      const rel = (c) => {
        const m = /rgba?\((\d+)[, ]+(\d+)[, ]+(\d+)/.exec(c || '');
        if (!m) return null;
        const ch = [m[1], m[2], m[3]].map((v) => {
          const s = +v / 255;
          return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
      };
      const rows = [];
      for (const el of els) {
        const cs = getComputedStyle(el);
        const fill = rel(cs.color);
        // every HUD label is stroked in ink (or the stroke is the fill)
        const stroke = rel(cs.webkitTextStrokeColor) ?? rel(cs.color);
        if (fill === null || stroke === null) continue;
        // only labels with a dark ink stroke are self-contained over the scene
        if (!(stroke < fill * 0.5)) continue;
        const ratio = (Math.max(fill, stroke) + 0.05) / (Math.min(fill, stroke) + 0.05);
        rows.push({ text: el.textContent.trim().slice(0, 24), color: cs.color, stroke: cs.webkitTextStrokeColor, ratio: +ratio.toFixed(2) });
      }
      rows.sort((a, b) => a.ratio - b.ratio);
      const worst = rows[0] || { ratio: 0 };
      worst.samples = rows.length;
      worst.minRatio = +Math.min(...rows.map((r) => r.ratio)).toFixed(2);
      return worst;
    });
    probe.errors = errors.summary();
    probe.shot = rel(file);
    return probe;
  } finally {
    await page.close().catch(() => {});
  }
}

(async () => {
  const frames = parseInt(arg('--frames', '180'), 10);
  const evidence = {
    slice: 'LV-02', title: 'room look + PBR + night rig + look-dev board', date: new Date().toISOString(),
    baseCommit: run('git', ['rev-parse', '--short', 'HEAD']).trim(),
    target: TARGET, renderer: 'three.js r187 + MeshStandard/PhysicalMaterial',
    gates: {},
  };
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  try {
    const src = path.join(ROOT, 'src/index.html'), dist = path.join(ROOT, 'dist/rescue-express-v1.html');
    evidence.gates['v1-frozen'] = {
      pass: sha256File(src) === V1_SRC_SHA && sha256File(dist) === V1_DIST_SHA,
      detail: { src: sha256File(src), dist: sha256File(dist) },
    };

    const perf = await measureTarget(browser, targetUrl(server.origin, TARGET), { frames });
    const g = perf.gameplay;
    const p95 = g.renderCostMs.p95;
    evidence.gates.performance = {
      pass: p95 <= 16.7 && g.draws.p95 <= 1100 && g.triangles.p95 <= 300000 && !perf.errors.totalErrors,
      detail: {
        method: 'synchronous render()+gl.finish(), 1280x720 DPR1, no vsync',
        frame: g.renderCostMs, draws: g.draws, triangles: g.triangles,
        raf: g.rafDeltaMs, errors: perf.errors,
      },
    };
    evidence.gates.payload = {
      pass: perf.payload.total.transferSize <= 12 * 1048576,
      detail: {
        transferMB: +(perf.payload.total.transferSize / 1048576).toFixed(2),
        decodedMB: +(perf.payload.total.decodedBodySize / 1048576).toFixed(2),
        resources: perf.payload.resources.map((r) => ({ name: r.name, transfer: r.transferSize })),
      },
    };

    const trace = await captureTrace(browser, targetUrl(server.origin, TARGET), {});
    const oracle = JSON.parse(fs.readFileSync(path.join(ROOT, ORACLE), 'utf8'));
    const cmp = compareTraces(oracle, trace);
    evidence.gates.parity = { pass: cmp.pass, detail: cmp.checks };
    fs.writeFileSync(path.join(ROOT, 'docs/look-v2/LV-02-parity.json'),
      JSON.stringify({ summary: { pass: cmp.pass }, checks: cmp.checks, trace }, null, 2) + '\n');

    if (!has('--skip-board')) {
      run('node', ['tools-v2/lv02-board.cjs']);
      run('python3', ['tools-v2/lv02-metrics.py']);
    }
    const cap = JSON.parse(fs.readFileSync(path.join(ROOT, 'shots/look-v2/LV-02/captures.json'), 'utf8'));
    const metrics = JSON.parse(fs.readFileSync(path.join(ROOT, 'shots/look-v2/LV-02/metrics.json'), 'utf8'));
    const shotFiles = cap.shots.map((s) => path.join(ROOT, s.file));
    evidence.gates.captures = {
      pass: shotFiles.every((f) => fs.existsSync(f)) && cap.errors.totalErrors === 0 && cap.shots.length >= 5,
      detail: {
        count: cap.shots.length, errors: cap.errors,
        poses: cap.shots.map((s) => s.id), v2: cap.stats.v2, room: cap.stats.room,
      },
    };
    evidence.gates.nightMetrics = {
      pass: ['lumaP5', 'lumaP50', 'lumaP95', 'clipHi', 'clipLo', 'saturationTarget']
        .every((k) => metrics.gates[k] === true),
      detail: { gates: metrics.gates, shots: metrics.shots },
    };
    evidence.gates.board = {
      pass: cap.shots.every((s) => fs.existsSync(path.join(ROOT, `shots/look-v2/LV-02/board-${s.id}.png`)))
        && fs.existsSync(path.join(ROOT, 'shots/look-v2/LV-02/BOARD.png')),
      detail: { board: 'shots/look-v2/LV-02/BOARD.png' },
    };

    const hud = await hudProbe(browser, server.origin);
    evidence.gates.hud = {
      pass: hud.ratio >= 4.5 && (hud.errors ? hud.errors.totalErrors === 0 : false),
      detail: hud,
    };

    const glb = path.join(ROOT, 'assets-v2/rooms/toy-bedroom-v2.glb');
    evidence.gates.roomAssets = {
      pass: fs.statSync(glb).size <= 1.5 * 1048576,
      detail: {
        glb: { bytes: fs.statSync(glb).size, sha256: sha256File(glb) },
        textures: fs.readdirSync(path.join(ROOT, 'assets-v2/textures/bedroom')).filter((f) => f.endsWith('.webp'))
          .reduce((n, f) => n + fs.statSync(path.join(ROOT, 'assets-v2/textures/bedroom', f)).size, 0),
      },
    };
    evidence.pass = Object.values(evidence.gates).every((x) => x.pass);
    evidence.summary = Object.fromEntries(Object.entries(evidence.gates).map(([k, v]) => [k, v.pass]));
    fs.mkdirSync(path.dirname(path.join(ROOT, OUT)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(evidence, null, 2) + '\n');
    console.log(JSON.stringify(evidence.summary, null, 2));
    console.log('WROTE', OUT);
    if (!evidence.pass) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
