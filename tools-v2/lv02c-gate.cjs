#!/usr/bin/env node
/* tools-v2/lv02c-gate.cjs — LV-02c regression gate.
 *
 * Adds the two gates LV-02 lacked:
 *   1. orientation: every shared prop node in the v2 GLB sits on v1's side
 *      of the room (world AABB centres, v1 decimetres x 0.1, 0.02 m tol);
 *   2. corridor: no prop world AABB comes within +/-1.8 simulation units of
 *      the LEVELS[0] route centreline (the mirrored toy chest used to sit on
 *      the line).
 * It also folds in the height audit (truck wheels / train on railTop) and
 * the existing LV-02 gate (frozen v1, parity 9/9, perf p95, captures, board,
 * HUD, payload).
 *
 * Usage:
 *   node tools-v2/lv02c-gate.cjs             # run main + heights, then compose
 *   node tools-v2/lv02c-gate.cjs --no-run    # recompose from existing evidence
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { orientationReport } = require('./lv02c-orientation.cjs');
const { corridorReport } = require('./lv02-corridor.cjs');

const ROOT = path.resolve(__dirname, '..');
const MAIN = path.join(ROOT, 'docs/look-v2/LV-02-gate-evidence.json');
const HEIGHTS = path.join(ROOT, 'docs/look-v2/LV-02c-heights.json');
const OUT = path.join(ROOT, 'docs/look-v2/LV-02c-gate-evidence.json');
const OUT_ORIENT = path.join(ROOT, 'docs/look-v2/LV-02c-orientation.json');
const OUT_CORRIDOR = path.join(ROOT, 'docs/look-v2/LV-02-corridor.json');

function run(cmd, args) {
  try {
    execFileSync(cmd, args, { cwd: ROOT, stdio: 'inherit' });
    return true;
  } catch (e) {
    console.error(`[lv02c] ${cmd} ${args.join(' ')} exited ${e.status}`);
    return false;
  }
}

function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}

const noRun = process.argv.includes('--no-run');
if (!noRun) {
  run('node', ['tools-v2/lv02-gate.cjs', '--frames', '60']);
  run('node', ['tools-v2/lv02c-heights.cjs']);
}

const main = readJSON(MAIN, null);
if (!main) {
  console.error('[lv02c] missing LV-02 gate evidence; run without --no-run');
  process.exit(1);
}
const heights = readJSON(HEIGHTS, null);
const orientation = orientationReport();
const corridor = corridorReport();

fs.writeFileSync(OUT_ORIENT, JSON.stringify(orientation, null, 2) + '\n');
fs.writeFileSync(OUT_CORRIDOR, JSON.stringify(corridor, null, 2) + '\n');

const gates = {
  ...main.gates,
  orientation: {
    pass: orientation.pass,
    detail: {
      toleranceM: orientation.toleranceM,
      compared: orientation.compared,
      zSignFlips: orientation.zSignFlips,
      failures: orientation.failures,
      exceptions: orientation.exceptions,
      evidence: path.relative(ROOT, OUT_ORIENT).split(path.sep).join('/'),
      rows: orientation.rows,
    },
  },
  corridor: {
    pass: corridor.pass,
    detail: {
      corridorU: corridor.corridorU,
      corridorM: corridor.corridorM,
      transform: corridor.transform,
      top10: corridor.top10,
      heights: corridor.heights,
      violations: corridor.violations,
      evidence: path.relative(ROOT, OUT_CORRIDOR).split(path.sep).join('/'),
    },
  },
  heights: {
    pass: !!(heights && heights.heights && heights.heights.pass
      && heights.errors && heights.errors.totalErrors === 0),
    detail: heights ? {
      ...heights.heights,
      shots: heights.shots,
      errors: heights.errors,
    } : { error: 'missing docs/look-v2/LV-02c-heights.json' },
  },
};

const evidence = {
  slice: 'LV-02c',
  title: 'room orientation fix (no Z mirror) + corridor gate + height audit',
  date: new Date().toISOString(),
  baseCommit: (() => {
    try { return execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim(); }
    catch { return null; }
  })(),
  target: main.target,
  gates,
  pass: Object.values(gates).every((g) => g.pass),
  summary: Object.fromEntries(Object.entries(gates).map(([k, v]) => [k, v.pass])),
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(evidence, null, 2) + '\n');
console.log(JSON.stringify(evidence.summary, null, 2));
console.log('WROTE', path.relative(ROOT, OUT));
if (!evidence.pass) process.exitCode = 1;
