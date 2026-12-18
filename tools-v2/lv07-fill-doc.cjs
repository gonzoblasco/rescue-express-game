#!/usr/bin/env node
/* tools-v2/lv07-fill-doc.cjs — writes the numbers table of LV-07-V2.md from
 * the gate evidence. Run after `npm run gate:v2`; keeps the doc and the raw
 * evidence in sync without hand-copying numbers.
 *
 * Usage: node tools-v2/lv07-fill-doc.cjs
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOC = path.join(ROOT, 'docs/look-v2/LV-07-V2.md');
const EV = path.join(ROOT, 'docs/look-v2/LV-07-gate-evidence.json');
const MAN = path.join(ROOT, 'dist/v2/build-manifest.json');

const ev = JSON.parse(fs.readFileSync(EV, 'utf8'));
const man = JSON.parse(fs.readFileSync(MAN, 'utf8'));
const g = (id) => ev.gates.find((x) => x.id === id) || { evidence: {} };

const perf = g('R6').evidence;
const draws = g('R7').evidence;
const tris = g('R8').evidence;
const pay = g('R9').evidence;
const mem = g('R10').evidence;
const load = g('R11').evidence;
const soak = g('R12').evidence;
const par = g('R13').evidence;
const vis = g('R15').evidence;
const dv = g('R16').evidence;
const boot = g('R4').evidence;
const bootF = g('R5').evidence;
const vid = g('R18').evidence;

const rows = [];
const add = (m, v, gate) => rows.push(`| ${m} | **${v}** | ${gate} |`);
add('Frame time p50 / p95 / p99 (sin vsync)', `${perf.p50} / ${perf.p95} / ${perf.p99} ms`, 'p95 ≤ 16.7 · p99 ≤ 20');
add('Frames > 50 ms en 30 s', `${perf.wallClock30s ? perf.wallClock30s.framesOver50ms : '—'}`, '0');
add('Draw calls p95', draws.p95, '≤ 250');
add('Triángulos únicos de escena', tris.unique.toLocaleString('en-US'), '≤ 300 000');
add('Payload inicial (transfer)', `${pay.transferMB} MB`, '≤ 12 MB');
add('Piso de payload (decoded)', `${pay.decodedMB} MB`, '—');
add('Memoria JS', `${mem.jsHeapMB} MB`, '≤ 350 MB');
add('Texturas (canvas, estimado)', `${mem.textures.mb} MB · ${mem.textures.textures} mapas`, '≤ 180 MB');
add('Carga a primer frame jugable', `${load.loadMs} ms`, '≤ 3000 ms');
add('Soak 10 min · heap retenido', `${soak.heap.firstMB} → ${soak.heap.lastMB} MB (${soak.heap.growthPct > 0 ? '+' : ''}${soak.heap.growthPct} %)`,
  '≤ +10 %');
add('Soak 10 min · render p50', `${soak.renderMs.first} → ${soak.renderMs.last} ms (${soak.renderMs.deltaPct} %)`, '≤ +10 %');
add('Soak · NaN / errores', `${soak.nanFrames} / ${soak.errors.totalErrors}`, '0 / 0');
add('Full run (9/9) · Δtiempo / Δtren / Δpath',
  `${par.summary.maxClearDeltaSec} s / ${par.summary.maxTrainDeltaUnits} u / ${par.summary.maxPathDeltaUnits} u`,
  '≤ 0.10 / 0.10 / 0.05');
add('Full run · score / medalla / hull', `${par.summary.score} / ${par.summary.medal} / ${par.summary.hullMin} u`, 'hull ≥ 3.34');
add('Luma p50 de las 5 poses', `${Math.min(...vis.metrics.filter(m => !/PLAYING/.test(m.file)).map(m => m.luma.p50)).toFixed(3)}–${Math.max(...vis.metrics.filter(m => !/PLAYING/.test(m.file)).map(m => m.luma.p50)).toFixed(3)}`, '0.12–0.35');
add('Saturación máx. de las 5 poses', `${Math.max(...vis.metrics.filter(m => !/PLAYING/.test(m.file)).map(m => m.saturationPct)).toFixed(2)} %`, '≤ 0.5 %');
add('Viñeta de peligro en el frame 1', `${dv.opening.firstFrameOpacity}`, '0');
add('Viñeta · alternancias < 0.5 s', `${dv.scriptedRun.fastFlipsUnder500ms}`, '0');
add('Boot http / file:// (a primer frame)', `${boot.tPlayable} / ${bootF.tPlayable} ms`, '0 errores los dos');
add('Video', `${vid.durationSec} s · ${vid.frames} frames · ${vid.fps} fps`, `≥ 20 s · ${vid.finished ? '9/9' : 'incompleto'}`);
add('App bundle', `${(man.app.bytes / 1024).toFixed(1)} KB (${(man.app.gzipBytes / 1024).toFixed(1)} KB gzip)`, '—');
add('Single file', `${(man.single.bytes / 1048576).toFixed(2)} MB (${(man.single.gzipBytes / 1048576).toFixed(2)} MB gzip)`, '—');

const table = [
  `Medido el ${ev.ranAt} sobre \`dist/v2/index.html\` y \`dist/rescue-express-v2.html\`,`,
  `Apple M4 / ANGLE Metal, 1280×720 DPR 1, sin vsync. ${ev.gates.filter(x => x.pass).length}/${ev.gates.length} compuertas PASS.`,
  '',
  '| Métrica | Valor | Compuerta |',
  '|---|---:|---|',
  ...rows,
].join('\n');

let doc = fs.readFileSync(DOC, 'utf8');
if (!doc.includes('<!-- NUMBERS -->')) throw new Error('marker missing in LV-07-V2.md');
doc = doc.replace('<!-- NUMBERS -->', table);
fs.writeFileSync(DOC, doc);
console.log('LV-07-V2.md numbers filled');
