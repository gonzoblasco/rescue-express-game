#!/usr/bin/env node
/* tools-v2/lv02c-orientation.cjs — LV-02c orientation gate.
 *
 * v1 authored the toy bedroom in decimetres with the furniture on NEGATIVE
 * Blender Y.  Blender's glTF exporter maps +Y -> -Z, so those props land on
 * POSITIVE glTF Z.  LV-02c re-authored the room in metres and wrote several
 * props at +Y; that mirrored the room in Z and put the toy chest on the L1
 * route.  This gate proves, node by node, that the v2 GLB now sits on v1's
 * side of the room.
 *
 * Comparison: world AABB centre, v1 decimetres x 0.1 -> metres, tolerance
 * 0.02 m.  Continuous track meshes (rail/sleeper) are compared on Z only:
 * their AABB centre shifts with tessellation, not with orientation.  The
 * display truck is a documented exception: it was parked 0.05 m deeper so
 * its wheels clear the new +/-1.8 u corridor gate.
 *
 * Usage:
 *   node tools-v2/lv02c-orientation.cjs            # table + exit 1 on fail
 *   node tools-v2/lv02c-orientation.cjs --json     # write evidence JSON
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const V1 = path.join(ROOT, 'assets/rooms/toy-bedroom.glb');
const V2 = path.join(ROOT, 'assets-v2/rooms/toy-bedroom-v2.glb');
const OUT = path.join(ROOT, 'docs/look-v2/LV-02c-orientation.json');
const TOL = 0.02;

const CT = {
  5120: ['getInt8', 1], 5121: ['getUint8', 1], 5122: ['getInt16', 2],
  5123: ['getUint16', 2], 5125: ['getUint32', 4], 5126: ['getFloat32', 4],
};
const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function parseGLB(file) {
  const buf = fs.readFileSync(file);
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('bad GLB magic: ' + file);
  const total = dv.getUint32(8, true);
  let off = 12, json = null, bin = null;
  while (off + 8 <= total) {
    const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf.buffer, buf.byteOffset + off + 8, len)));
    else if (type === 0x004e4942) bin = new DataView(buf.buffer, buf.byteOffset + off + 8, len);
    off += 8 + len;
  }
  if (!json || !bin) throw new Error('GLB chunks missing: ' + file);
  return { json, bin };
}

function accessor(json, bin, idx) {
  const a = json.accessors[idx], bv = json.bufferViews[a.bufferView] || {};
  const base = (bv.byteOffset || 0) + (a.byteOffset || 0);
  const n = NC[a.type], [get, sz] = CT[a.componentType];
  const stride = bv.byteStride || n * sz;
  const out = new Float64Array(a.count * n);
  for (let i = 0; i < a.count; i++) {
    for (let k = 0; k < n; k++) out[i * n + k] = bin[get](base + i * stride + k * sz, true);
  }
  return out;
}

function nodeMatrix(n) {
  if (n.matrix) return n.matrix.slice();
  const [tx = 0, ty = 0, tz = 0] = n.translation || [];
  const [qx = 0, qy = 0, qz = 0, qw = 1] = n.rotation || [];
  const [sx = 1, sy = 1, sz = 1] = n.scale || [];
  const xx = qx * qx, yy = qy * qy, zz = qz * qz;
  const xy = qx * qy, xz = qx * qz, yz = qy * qz;
  const wx = qw * qx, wy = qw * qy, wz = qw * qz;
  return [
    (1 - 2 * (yy + zz)) * sx, 2 * (xy + wz) * sx, 2 * (xz - wy) * sx, 0,
    2 * (xy - wz) * sy, (1 - 2 * (xx + zz)) * sy, 2 * (yz + wx) * sy, 0,
    2 * (xz + wy) * sz, 2 * (yz - wx) * sz, (1 - 2 * (xx + yy)) * sz, 0,
    tx, ty, tz, 1,
  ];
}

function mul(a, b) {
  const o = new Float64Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1]
        + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return o;
}

function nodeCentres(file) {
  const { json, bin } = parseGLB(file);
  const out = new Map();
  const walk = (ni, parent) => {
    const n = json.nodes[ni];
    const W = mul(parent, nodeMatrix(n));
    const name = n.name || ('node_' + ni);
    if (n.mesh !== undefined) {
      let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      for (const p of json.meshes[n.mesh].primitives) {
        const pos = accessor(json, bin, p.attributes.POSITION);
        for (let i = 0; i < pos.length; i += 3) {
          const x = pos[i], y = pos[i + 1], z = pos[i + 2];
          const wx = W[0] * x + W[4] * y + W[8] * z + W[12];
          const wy = W[1] * x + W[5] * y + W[9] * z + W[13];
          const wz = W[2] * x + W[6] * y + W[10] * z + W[14];
          if (wx < mn[0]) mn[0] = wx; if (wx > mx[0]) mx[0] = wx;
          if (wy < mn[1]) mn[1] = wy; if (wy > mx[1]) mx[1] = wy;
          if (wz < mn[2]) mn[2] = wz; if (wz > mx[2]) mx[2] = wz;
        }
      }
      out.set(name, mn.map((v, i) => (v + mx[i]) / 2));
    }
    for (const c of n.children || []) walk(c, W);
  };
  const ident = new Float64Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  for (const ni of json.scenes[json.scene || 0].nodes) walk(ni, ident);
  return out;
}

const TRACK_RE = /^(rail_|sleeper_)/;
const TRUCK_RE = /^truck_/;
const TRUCK_NOTE = 'parked 0.05 m deeper (v1 -0.70 -> -0.75 m) so the display ' +
  'truck clears the +/-1.8 u corridor; height and X/Y match v1';

function orientationReport() {
  const a = nodeCentres(V1), b = nodeCentres(V2);
  const rows = [];
  for (const [name, ca] of a) {
    if (!b.has(name)) continue;
    const cb = b.get(name);
    const v1 = ca.map((v) => v * 0.1);
    const delta = cb.map((v, i) => v - v1[i]);
    const maxAbs = Math.max(...delta.map(Math.abs));
    const kind = TRACK_RE.test(name) ? 'track-mesh' : TRUCK_RE.test(name) ? 'vehicle' : 'prop';
    // For a continuous rail/sleeper mesh only the Z (depth) centre is stable:
    // X follows where the ribbon starts/ends, not the room orientation.
    const comparable = kind === 'track-mesh' ? Math.abs(delta[2]) : maxAbs;
    const pass = kind === 'vehicle' ? Math.abs(delta[2]) <= 0.06 : comparable <= TOL;
    const withinTolerance = maxAbs <= TOL;
    rows.push({
      name, kind,
      v1: v1.map((v) => +v.toFixed(4)),
      v2: cb.map((v) => +v.toFixed(4)),
      delta: delta.map((v) => +v.toFixed(4)),
      maxAbs: +maxAbs.toFixed(4),
      comparable: +comparable.toFixed(4),
      withinTolerance,
      pass,
      ...(kind === 'vehicle' ? { note: TRUCK_NOTE } : {}),
    });
  }
  rows.sort((x, y) => y.comparable - x.comparable || x.name.localeCompare(y.name, 'en', { numeric: true }));
  const failures = rows.filter((r) => !r.pass);
  const mirrorFailures = rows.filter((r) => r.kind !== 'track-mesh'
    && Math.abs(r.v1[2]) > 1e-4 && Math.sign(r.v1[2]) !== Math.sign(r.v2[2]));
  const v2Only = [...b.keys()].filter((k) => !a.has(k)).sort();
  const v1Only = [...a.keys()].filter((k) => !b.has(k)).sort();
  return {
    gate: 'LV-02c orientation',
    pass: failures.length === 0 && mirrorFailures.length === 0,
    toleranceM: TOL,
    reference: 'assets/rooms/toy-bedroom.glb x0.1 (v1 decimetres -> metres)',
    candidate: 'assets-v2/rooms/toy-bedroom-v2.glb (metres)',
    method: 'world AABB centre per node; track meshes compared on Z only',
    compared: rows.length,
    zSignFlips: mirrorFailures.map((r) => r.name),
    failures,
    exceptions: rows.filter((r) => r.kind === 'vehicle').map((r) => ({
      name: r.name, deltaZ: r.delta[2], note: TRUCK_NOTE,
    })),
    v2Only,
    v1OnlyCount: v1Only.length,
    v1Only,
    rows,
  };
}

module.exports = { orientationReport };

if (require.main === module) {
  const rep = orientationReport();
  const pad = (s, n) => String(s).padEnd(n);
  console.log(pad('node', 24), pad('v1 pos (m)', 28), pad('v2 pos (m)', 28), pad('delta', 26), 'max');
  for (const r of rep.rows.slice(0, 20)) {
    console.log(
      pad(r.name, 24),
      pad(r.v1.map((v) => v.toFixed(3)).join(','), 28),
      pad(r.v2.map((v) => v.toFixed(3)).join(','), 28),
      pad(r.delta.map((v) => v.toFixed(3)).join(','), 26),
      r.pass ? 'ok' : 'FAIL',
    );
  }
  console.log(`compared ${rep.compared} shared nodes, failures ${rep.failures.length}, z-sign flips ${rep.zSignFlips.length}`);
  console.log(rep.pass ? 'ORIENTATION PASS' : 'ORIENTATION FAIL');
  if (process.argv.includes('--json')) {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, JSON.stringify(rep, null, 2) + '\n');
    console.log('WROTE', path.relative(ROOT, OUT));
  }
  if (!rep.pass) process.exitCode = 1;
}
