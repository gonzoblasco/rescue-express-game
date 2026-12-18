#!/usr/bin/env node
/* tools-v2/glb-optimize.cjs — shrink the hero GLBs without changing the look.
 *
 * The Blender export carries two payloads that are wasteful for a toy kit:
 *
 *   1. COLOR_0 as UNSIGNED_SHORT VEC4 (8 B/vertex). Alpha is 1.0 on every
 *      vertex of this kit (the tool asserts it), so the colour is stored as
 *      UNSIGNED_BYTE VEC3 (3 B/vertex, normalized). Max linear error is
 *      1/510; heroes.js already decodes 5121 + normalized.
 *   2. Index accessors as UNSIGNED_INT when they fit 65 536 vertices
 *      (Blender does emit 5123 for this kit, but the transform stays in
 *      case a future asset crosses the line): rewritten to UNSIGNED_SHORT.
 *
 * Geometry, normals and topology are untouched: this is a container win.
 * heroes.js decodes both component types, so no runtime branch is added.
 *
 *   node tools-v2/glb-optimize.cjs [--check]
 *
 * --check reports the projected size and exits 1 if any file still carries
 * a shrinkable payload.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'assets-v2', 'heroes');

const JSON_CHUNK = 0x4e4f534a;
const BIN_CHUNK = 0x004e4942;

function parseGLB(buf) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('not a GLB');
  let off = 12, json = null, bin = null;
  while (off < dv.byteLength) {
    const len = dv.getUint32(off, true);
    const type = dv.getUint32(off + 4, true);
    const chunk = buf.subarray(off + 8, off + 8 + len);
    if (type === JSON_CHUNK) json = JSON.parse(new TextDecoder().decode(chunk));
    else if (type === BIN_CHUNK) bin = chunk;
    off += 8 + len;
  }
  return { json, bin };
}

const align4 = (n) => (n + 3) & ~3;

function writeGLB(json, bin) {
  const jsonBuf = Buffer.from(JSON.stringify(json), 'utf8');
  const jsonLen = align4(jsonBuf.length);
  const binLen = align4(bin.length);
  const total = 12 + 8 + jsonLen + (binLen ? 8 + binLen : 0);
  const out = Buffer.alloc(total);
  out.writeUInt32LE(0x46546c67, 0);
  out.writeUInt32LE(2, 4);
  out.writeUInt32LE(total, 8);
  out.writeUInt32LE(jsonLen, 12);
  out.writeUInt32LE(JSON_CHUNK, 16);
  jsonBuf.copy(out, 20);
  out.fill(0x20, 20 + jsonBuf.length, 20 + jsonLen);
  if (binLen) {
    const b0 = 20 + jsonLen;
    out.writeUInt32LE(binLen, b0);
    out.writeUInt32LE(BIN_CHUNK, b0 + 4);
    bin.copy(out, b0 + 8);
  }
  return out;
}

/* viewIndex -> { kind: 'color'|'index', accessor } */
function plan(json) {
  const views = json.bufferViews || [];
  const accessors = json.accessors || [];
  const out = new Map();
  const claim = (vi, kind, acc) => {
    const prev = out.get(vi);
    if (prev && prev.kind !== kind) throw new Error('mixed payload in bufferView ' + vi);
    if (prev) return false; // same accessor shape already planned
    out.set(vi, { kind, acc });
    return true;
  };

  for (const a of accessors) {
    if (a.bufferView === undefined) continue;
    if (a.type === 'VEC4' && a.componentType === 5123 && a.normalized) {
      claim(a.bufferView, 'color', a);
    } else if (a.type === 'SCALAR' && a.componentType === 5125 &&
               (a.max === undefined || a.max[0] <= 65535)) {
      claim(a.bufferView, 'index', a);
    }
  }
  // one accessor per transformed view (the kit is authored that way)
  for (const [vi, p] of out) {
    const others = accessors.filter((a) => a.bufferView === vi);
    if (others.length !== 1) { out.delete(vi); continue; }
    if (p.kind === 'color' && p.acc.count * 8 !== views[vi].byteLength) out.delete(vi);
    if (p.kind === 'index' && p.acc.count * 4 !== views[vi].byteLength) out.delete(vi);
  }
  return out;
}

function optimize(buf) {
  const { json, bin } = parseGLB(buf);
  const views = json.bufferViews || [];
  const todo = plan(json);
  if (!todo.size) return { buf, changed: 0, error: 0 };

  const pieces = [];
  let cursor = 0;
  const newViews = views.map((bv, vi) => {
    const start = (bv.byteOffset || 0);
    const len = bv.byteLength;
    const src = bin.subarray(start, start + len);
    const p = todo.get(vi);
    let data = src;
    if (p && p.kind === 'color') {
      const n = p.acc.count;
      data = Buffer.alloc(n * 3);
      for (let i = 0; i < n; i++) {
        const s = i * 8;
        const al = src.readUInt16LE(s + 6);
        if (al !== 65535) throw new Error('alpha < 1 in COLOR_0; refusing to drop A');
        for (let k = 0; k < 3; k++) {
          data[i * 3 + k] = Math.round(src.readUInt16LE(s + k * 2) / 257);
        }
      }
    } else if (p && p.kind === 'index') {
      const n = len / 4;
      data = Buffer.alloc(n * 2);
      for (let i = 0; i < n; i++) data.writeUInt16LE(src.readUInt32LE(i * 4), i * 2);
    }
    const pad = align4(cursor) - cursor;
    if (pad) { pieces.push(Buffer.alloc(pad)); cursor += pad; }
    pieces.push(data);
    const nv = { ...bv, byteOffset: cursor, byteLength: data.length };
    cursor += data.length;
    return nv;
  });

  for (const [, p] of todo) {
    const a = p.acc;
    a.byteOffset = 0;
    if (p.kind === 'color') { a.type = 'VEC3'; a.componentType = 5121; a.normalized = true; }
    else { a.componentType = 5123; }
  }
  const newBin = Buffer.concat(pieces);
  json.bufferViews = newViews;
  if (json.buffers && json.buffers[0]) json.buffers[0].byteLength = newBin.length;
  return { buf: writeGLB(json, newBin), changed: todo.size, error: 0 };
}

function main() {
  const check = process.argv.includes('--check');
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.glb')).sort();
  const manifestPath = path.join(DIR, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  let before = 0, after = 0, pending = 0, errors = 0;
  for (const f of files) {
    const p = path.join(DIR, f);
    const src = fs.readFileSync(p);
    before += src.length;
    let res;
    try { res = optimize(src); } catch (e) { console.error('[glb] ' + f + ': ' + e.message); errors++; after += src.length; continue; }
    after += res.buf.length;
    if (res.changed) pending++;
    if (!check && res.changed) {
      const tmp = p + '.tmp';
      fs.writeFileSync(tmp, res.buf);
      fs.renameSync(tmp, p);
    }
    if (!check) {
      const name = Object.keys(manifest.assets).find((k) => manifest.assets[k].file === f);
      if (name) {
        const a = manifest.assets[name];
        a.bytes = res.buf.length;
        a.sha256 = crypto.createHash('sha256').update(res.buf).digest('hex');
        a.payload = manifest.assets[name].payload || {};
      }
    }
  }
  if (!check) {
    const assets = Object.values(manifest.assets);
    manifest.totalBytes = assets.reduce((s, a) => s + a.bytes, 0);
    manifest.totalTriangles = assets.reduce((s, a) => s + a.triangles, 0);
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  }
  const mb = (n) => (n / 1048576).toFixed(2);
  console.log(`[glb] ${files.length} files  ${mb(before)} MB -> ${mb(after)} MB  ` +
    `(saved ${mb(before - after)} MB)${check ? '  [check only]' : ''}`);
  if (errors) process.exit(1);
  if (check && pending) process.exit(1);
}

main();
