#!/usr/bin/env node
/* tools-v2/lv02-corridor.cjs — LV-02c corridor gate.
 *
 * The LV-02 look room is a separate metres GLB. It must keep the same depth
 * convention as the game route (v1 LEVELS[0]): every room prop must sit at
 * least 1.8 simulation units (0.09 m) from the route centreline, measured on
 * the post-transform world AABBs (glTF metres + the room.js group offset
 * z = 17 * 0.05). A prop that lands on the line (the LV-02c toy chest) fails.
 *
 * Usage:
 *   node tools-v2/lv02-corridor.cjs            # print table, exit 1 on fail
 *   node tools-v2/lv02-corridor.cjs --json     # write evidence JSON only
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const GLB = path.join(ROOT, 'assets-v2/rooms/toy-bedroom-v2.glb');
const SRC = path.join(ROOT, 'src-v2/index.html');
const OUT = path.join(ROOT, 'docs/look-v2/LV-02-corridor.json');

const U = 0.05;              // sim unit -> metres (view.js)
const Z_CENTER = 17 * U;     // room.js group.position.z
const CORRIDOR_U = 1.8;      // sim units each side of the centreline
const CORRIDOR_M = CORRIDOR_U * U;

/* ---------------------------------------------------------------- GLB */
const CT = {
  5120: ['getInt8', 1], 5121: ['getUint8', 1], 5122: ['getInt16', 2],
  5123: ['getUint16', 2], 5125: ['getUint32', 4], 5126: ['getFloat32', 4],
};
const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function parseGLB(file) {
  const buf = fs.readFileSync(file);
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('bad GLB magic');
  const total = dv.getUint32(8, true);
  let off = 12, json = null, bin = null;
  while (off + 8 <= total) {
    const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf.buffer, buf.byteOffset + off + 8, len)));
    else if (type === 0x004e4942) bin = new DataView(buf.buffer, buf.byteOffset + off + 8, len);
    off += 8 + len;
  }
  if (!json || !bin) throw new Error('GLB chunks missing');
  return { json, bin };
}

function accessor(json, bin, idx) {
  const a = json.accessors[idx], bv = json.bufferViews[a.bufferView];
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
  if (n.matrix) return n.matrix.slice(); // column-major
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

function mul(a, b) { // column-major 4x4: out = a * b
  const o = new Float64Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return o;
}

function nodeBounds(file) {
  const { json, bin } = parseGLB(file);
  const nodes = json.nodes;
  const out = new Map();
  const walk = (ni, parent) => {
    const n = nodes[ni];
    const W = mul(parent, nodeMatrix(n));
    if (n.mesh !== undefined) {
      const name = n.name || ('mesh_' + n.mesh);
      const bb = out.get(name) || { min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9] };
      for (const p of json.meshes[n.mesh].primitives) {
        const pos = accessor(json, bin, p.attributes.POSITION);
        for (let i = 0; i < pos.length; i += 3) {
          const x = pos[i], y = pos[i + 1], z = pos[i + 2];
          const wx = W[0] * x + W[4] * y + W[8] * z + W[12];
          const wy = W[1] * x + W[5] * y + W[9] * z + W[13];
          const wz = W[2] * x + W[6] * y + W[10] * z + W[14];
          if (wx < bb.min[0]) bb.min[0] = wx; if (wx > bb.max[0]) bb.max[0] = wx;
          if (wy < bb.min[1]) bb.min[1] = wy; if (wy > bb.max[1]) bb.max[1] = wy;
          if (wz < bb.min[2]) bb.min[2] = wz; if (wz > bb.max[2]) bb.max[2] = wz;
        }
      }
      out.set(name, bb);
    }
    for (const c of n.children || []) walk(c, W);
  };
  const ident = new Float64Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  for (const ni of json.scenes[json.scene || 0].nodes) walk(ni, ident);
  return out;
}

/* -------------------------------------------------------------- route */
function routeFromSource() {
  const src = fs.readFileSync(SRC, 'utf8');
  const idx = src.indexOf('id:"toy-bedroom"');
  if (idx < 0) throw new Error('LV-02 corridor: toy-bedroom level not found');
  const m = /route:\[([\s\S]*?)\],\n\s+\/\/ RE-06/.exec(src.slice(idx));
  if (!m) throw new Error('LV-02 corridor: LEVELS[0].route not found');
  return JSON.parse('[' + m[1] + ']');
}

function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t * t * t;
  return [
    .5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
    .5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
  ];
}

/* Centreline in metres, sampled densely enough that the distance error is
 * far below the 0.09 m gate. The curve matches the engine's Catmull table. */
function routePolylineMetres(pts) {
  const P = [pts[0], ...pts, pts[pts.length - 1]];
  const dense = [];
  for (let i = 1; i < P.length - 2; i++) {
    for (let j = 0; j < 96; j++) dense.push(catmull(P[i - 1], P[i], P[i + 1], P[i + 2], j / 96));
  }
  dense.push(pts[pts.length - 1]);
  return dense.map(([x, z]) => [x * U, z * U]);
}

function pointRectDistance(x, z, bb) {
  const dx = Math.max(bb.min[0] - x, 0, x - bb.max[0]);
  const dz = Math.max(bb.min[2] - z, 0, z - bb.max[2]);
  return Math.hypot(dx, dz);
}

function rectPolylineDistance(bb, poly) {
  let best = Infinity, at = null;
  for (const [x, z] of poly) {
    const d = pointRectDistance(x, z, bb);
    if (d < best) { best = d; at = [x, z]; }
    if (best === 0) break;
  }
  return { d: best, at };
}

/* Props: furniture, toys and the decorative truck. Architecture, floor rugs,
 * the track hardware and the depot portal are not props (the route is drawn
 * on them / they are the shell). */
const PROP_RE = /^(bed_|mattress$|blanket$|pillow_|sheet$|toy_chest|desk_|lamp_|pencil_cup$|shelf_|book_|block_|ball$|ball_cap$|duck_|Torus\.001$|truck_)/;
const GROUP_RE = [
  { id: 'bed', re: /^(bed_|mattress$|blanket$|pillow_|sheet$)/ },
  { id: 'toy_chest', re: /^toy_chest/ },
  { id: 'desk', re: /^(desk_|lamp_|pencil_cup$)/ },
  { id: 'shelf', re: /^(shelf_|book_)/ },
  { id: 'ball', re: /^(ball$|ball_cap$)/ },
  { id: 'duck', re: /^duck_/ },
  { id: 'Torus.001', re: /^Torus\.001$/ },
  { id: 'truck', re: /^truck_/ },
];

function corridorReport() {
  const raw = nodeBounds(GLB);
  const props = new Map();
  for (const [name, bb] of raw) {
    if (!PROP_RE.test(name)) continue;
    // world transform used by room.js: translate z by the group offset
    const wbb = {
      min: [bb.min[0], bb.min[1], bb.min[2] + Z_CENTER],
      max: [bb.max[0], bb.max[1], bb.max[2] + Z_CENTER],
    };
    const group = GROUP_RE.find((g) => g.re.test(name));
    const id = group ? group.id : name;
    const cur = props.get(id);
    if (!cur) props.set(id, { id, nodes: [name], min: wbb.min.slice(), max: wbb.max.slice() });
    else {
      cur.nodes.push(name);
      for (let i = 0; i < 3; i++) {
        cur.min[i] = Math.min(cur.min[i], wbb.min[i]);
        cur.max[i] = Math.max(cur.max[i], wbb.max[i]);
      }
    }
  }
  const poly = routePolylineMetres(routeFromSource());
  const rows = [];
  for (const p of props.values()) {
    const { d, at } = rectPolylineDistance(p, poly);
    rows.push({
      id: p.id,
      nodes: p.nodes.sort(),
      distanceM: +d.toFixed(4),
      distanceU: +(d / U).toFixed(3),
      clear: d >= CORRIDOR_M,
      aabb: { min: p.min.map((v) => +v.toFixed(3)), max: p.max.map((v) => +v.toFixed(3)) },
      nearest: at ? at.map((v) => +v.toFixed(3)) : null,
    });
  }
  rows.sort((a, b) => a.distanceM - b.distanceM);
  const floorTop = Math.max(...[...raw].filter(([n]) => /^plank_/.test(n) || n === 'floor_base').map(([, b]) => b.max[1]), 0);
  const railTop = Math.max(...[...raw].filter(([n]) => /^rail/.test(n)).map(([, b]) => b.max[1]));
  const sleeperTop = Math.max(...[...raw].filter(([n]) => /^sleeper/.test(n)).map(([, b]) => b.max[1]));
  const truckWheelBottom = Math.min(...[...raw].filter(([n]) => /^truck_wheel/.test(n)).map(([, b]) => b.min[1]));
  const truckGap = truckWheelBottom - floorTop;
  return {
    gate: 'LV-02c corridor',
    pass: rows.every((r) => r.clear),
    corridorU: CORRIDOR_U,
    corridorM: CORRIDOR_M,
    transform: `world = glTF metres; z += ${Z_CENTER} (room.js group); route = LEVELS[0] engine x,z * ${U}`,
    routePoints: poly.length,
    heights: {
      floorTop: +floorTop.toFixed(4),
      railTop: +railTop.toFixed(4),
      sleeperTop: +sleeperTop.toFixed(4),
      truckWheelBottom: +truckWheelBottom.toFixed(4),
      truckGap: +truckGap.toFixed(4),
      truckGrounded: Math.abs(truckGap) <= 0.02,
      railAboveFloor: +(railTop - floorTop).toFixed(4),
    },
    top10: rows.slice(0, 10),
    violations: rows.filter((r) => !r.clear),
  };
}

module.exports = { corridorReport };

if (require.main === module) {
  const rep = corridorReport();
  const pad = (s, n) => String(s).padEnd(n);
  console.log(pad('prop', 12), pad('dist m', 8), pad('dist u', 8), 'clear', 'AABB x/z (m)');
  for (const r of rep.top10) {
    console.log(
      pad(r.id, 12), pad(r.distanceM, 8), pad(r.distanceU, 8),
      r.clear ? 'yes' : 'NO ', `x[${r.aabb.min[0]},${r.aabb.max[0]}] z[${r.aabb.min[2]},${r.aabb.max[2]}]`,
    );
  }
  console.log('heights', JSON.stringify(rep.heights));
  console.log(rep.pass ? 'CORRIDOR PASS' : `CORRIDOR FAIL (${rep.violations.length})`);
  if (process.argv.includes('--json')) {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, JSON.stringify(rep, null, 2) + '\n');
    console.log('WROTE', path.relative(ROOT, OUT));
  }
  if (!rep.pass) process.exitCode = 1;
}
