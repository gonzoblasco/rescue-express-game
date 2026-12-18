/* src-v2/room.js — LOOK-V2 room: GLB parse, merged PBR meshes, night rig,
 * cutaway and diorama plinth. The game keeps its own GLB import for the
 * collision manifest/heights; this module is the visual room only.
 */
import * as THREE from '../assets-v2/vendor/three.module.js';
import { materialFromGLTF, NightRig, texturesReady, allTextures } from './materials.js';
import { LifeAmbient } from './three/life.js';

const Z_CENTER = 17 * 0.05; // engine z=17 -> metres
/* ------------------------------------------------------------------ AO */
/* LV-05c. A wall is four quads; a gradient painted on four corners is a
 * bilinear ramp, not a gradient. The wall is therefore subdivided to a target
 * edge length (longest-edge bisection, ~35 cm) so the baked term below can
 * vary smoothly across 4.3 m x 2.2 m. Positions, normals and UVs interpolate
 * linearly. Fixed-depth splitting was the first attempt and cost 93 k
 * triangles on the beveled wall shells; bisecting to a length costs ~4 k and
 * leaves the bevels alone because their edges are already short. */
function subdivideTo(geo, target) {
  const attrs = Object.entries(geo.attributes).map(([name, a]) =>
    ({ name, itemSize: a.itemSize, data: Array.from(a.array) }));
  const posAttr = attrs.find((a) => a.name === 'position');
  const outData = attrs.map((a) => ({ name: a.name, itemSize: a.itemSize, data: [] }));
  const verts = new Array(posAttr.data.length / 3);
  for (let i = 0; i < verts.length; i++) {
    verts[i] = attrs.map((a) => a.data.slice(i * a.itemSize, (i + 1) * a.itemSize));
  }
  const emit = (v) => { for (let k = 0; k < v.length; k++) outData[k].data.push(...v[k]); };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

  const emitTri = (p0, p1, p2, depth) => {
    const d01 = dist(p0[0], p1[0]), d12 = dist(p1[0], p2[0]), d20 = dist(p2[0], p0[0]);
    const longest = Math.max(d01, d12, d20);
    if (longest <= target || depth >= 5) {
      emit(p0); emit(p1); emit(p2);
      return;
    }
    // split the longest edge; the two halves are independent triangles
    let A = p0, B = p1, C = p2, dA = d01, dB = d12, dC = d20;
    if (dB >= dA && dB >= dC) { A = p1; B = p2; C = p0; }
    else if (dC >= dA && dC >= dB) { A = p2; B = p0; C = p1; }
    const mid = A.map((v, vi) => v.map((x, xi) => (x + B[vi][xi]) * 0.5));
    emitTri(A, mid, C, depth + 1);
    emitTri(mid, B, C, depth + 1);
  };

  for (let i = 0; i < verts.length; i += 3) emitTri(verts[i], verts[i + 1], verts[i + 2], 0);
  for (const a of outData) geo.setAttribute(a.name, new THREE.Float32BufferAttribute(a.data, a.itemSize));
  return geo;
}

const smooth01 = (t) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); };

/* Baked plaster AO. Three terms, all measured in room metres:
 *   floor contact  – the wall darkens into the skirting (0.58 at y=0 -> 1 at 0.34)
 *   ceiling shadow – the top of the wall is in the crown shadow (1 -> 0.70)
 *   corner pinch   – two walls meeting occlude the corner (-34 % at the joint)
 * It multiplies albedo, so the light still owns the colour. */
function bakeWallAO(geo, side, box) {
  const pos = geo.getAttribute('position');
  const colors = new Float32Array(pos.count * 3);
  const alongX = side === 'left' || side === 'right';
  const a0 = alongX ? box.min.z : box.min.x;
  const a1 = alongX ? box.max.z : box.max.x;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const along = alongX ? z : x;
    const dEnd = Math.min(along - a0, a1 - along);
    const floorAO = 0.58 + 0.42 * smooth01(y / 0.34);
    const ceilAO = 1 - 0.30 * smooth01((y - 1.40) / 0.80);
    const cornerAO = 0.66 + 0.34 * smooth01(dEnd / 0.70);
    // low-frequency tint (±3 %): two incommensurate waves so the wall never
    // reads as one perfectly even value, even when DOF has eaten the grain
    const wobble = 1 + 0.03 * (Math.sin(along * 1.9 + y * 3.1) + Math.sin(y * 5.3 + along * 0.7)) * 0.5;
    const a = Math.min(1, Math.max(0.3, floorAO * ceilAO * cornerAO * wobble));
    colors[i * 3] = a; colors[i * 3 + 1] = a; colors[i * 3 + 2] = a;
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
}

const WALL_RE = /^wall_(front|back|left|right)$/;
const SKIRT_RE = /^skirt_(front|back|left|right)$/;

/* World-space planar UVs for the shells that read as tiled when the GLB UVs
 * are 0..1 per face: the floor planks run along X, the plaster is a 2 m
 * patch per wall, the rug is a 0.9 m patch. Object UVs stay untouched for
 * the toy/furniture meshes. */
function remapUVs(geo, key, matName) {
  const floor = /wood_floor/.test(matName);
  const rug = /carpet/.test(matName);
  let side = null;
  if (key.startsWith('wall_')) side = key.slice(5);
  else if (key.startsWith('skirt_')) side = key.slice(6);
  if (!floor && !rug && !side) return;
  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    if (floor) {
      uv.setXY(i, x / 2.0, z / 0.5);
    } else if (rug) {
      uv.setXY(i, x / 0.9, z / 0.9);
    } else {
      const h = (side === 'left' || side === 'right') ? z : x;
      uv.setXY(i, h / 2.0, y / 2.0);
    }
  }
  uv.needsUpdate = true;
}

/* ------------------------------------------------------------------ GLB */
function parseGLB(buffer) {
  const dv = new DataView(buffer);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('room: bad GLB magic');
  const total = dv.getUint32(8, true);
  let off = 12, json = null, bin = null;
  while (off + 8 <= total) {
    const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, off + 8, len)));
    else if (type === 0x004e4942) bin = new DataView(buffer, off + 8, len);
    off += 8 + len;
  }
  if (!json || !bin) throw new Error('room: missing GLB chunk');
  return { json, bin };
}

const CT = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };
const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function accessor(json, bin, idx) {
  const a = json.accessors[idx], bv = json.bufferViews[a.bufferView] || {};
  const base = (bv.byteOffset || 0) + (a.byteOffset || 0);
  const n = NC[a.type] || 1, ct = a.componentType, sz = CT[ct];
  const stride = bv.byteStride || n * sz;
  const out = new Float32Array(a.count * n);
  for (let i = 0; i < a.count; i++) {
    const p = base + i * stride;
    for (let k = 0; k < n; k++) {
      const q = p + k * sz;
      let v;
      switch (ct) {
        case 5126: v = bin.getFloat32(q, true); break;
        case 5125: v = bin.getUint32(q, true); break;
        case 5123: v = bin.getUint16(q, true); break;
        case 5121: v = bin.getUint8(q); break;
        case 5122: v = bin.getInt16(q, true); break;
        case 5120: v = bin.getInt8(q); break;
        default: throw new Error('room: componentType ' + ct);
      }
      out[i * n + k] = v;
    }
  }
  return out;
}

function nodeMatrix(n) {
  if (n.matrix) return new THREE.Matrix4().fromArray(n.matrix);
  const t = n.translation || [0, 0, 0];
  const q = n.rotation || [0, 0, 0, 1];
  const s = n.scale || [1, 1, 1];
  return new THREE.Matrix4().compose(
    new THREE.Vector3(t[0], t[1], t[2]),
    new THREE.Quaternion(q[0], q[1], q[2], q[3]),
    new THREE.Vector3(s[0], s[1], s[2]),
  );
}

/* ------------------------------------------------------------------ Room */
export class RoomV2 {
  constructor(view, entry) {
    this.view = view;
    this.entry = entry || null;
    this.id = (entry && entry.id) || 'toy-bedroom';
    this.ready = false;
    this.active = false;
    this.group = new THREE.Group();
    this.group.name = 'room-v2:' + this.id;
    this.group.position.set(0, 0, Z_CENTER);
    this.group.visible = false;
    view.scene.add(this.group);
    this.walls = {};
    this.skirts = {};
    this.inner = null;
    this.anchors = {};
    this.stats = null;
    this.rig = null;
  }

  /* M5-01: one instance per registry room; only the active one renders. An
   * invisible group also drops its night rig from three's light list, so the
   * idle room costs no shadow pass and no per-fragment light. */
  activate(on) {
    this.active = !!on;
    this.group.visible = !!on;
    if (this.rig && this.rig.group) this.rig.group.visible = !!on;
  }

  async load(arrayBuffer) {
    const { json, bin } = parseGLB(arrayBuffer);
    const byMat = new Map();
    const nodeBoxes = new Map();
    const world = new THREE.Matrix4();
    const tmp = new THREE.Matrix4();

    const addTri = (key, matName, pos, uv, p0, p1, p2) => {
      let b = byMat.get(key);
      if (!b) {
        b = { matName, positions: [], normals: [], uvs: [], tris: 0 };
        byMat.set(key, b);
      }
      for (const i of [p0, p1, p2]) {
        b.positions.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
        b.uvs.push(uv ? uv[i * 2] : 0, uv ? uv[i * 2 + 1] : 0);
      }
      b.tris++;
    };

    const walk = (node, parent) => {
      const local = nodeMatrix(node);
      const W = new THREE.Matrix4().multiplyMatrices(parent, local);
      const name = node.name || '';
      if (node.mesh !== undefined) {
        const mesh = json.meshes[node.mesh];
        const bb = new THREE.Box3();
        for (const prim of mesh.primitives) {
          const matDef = json.materials[prim.material || 0] || {};
          const matName = matDef.name || 'MAT_plastic__default';
          const pos = accessor(json, bin, prim.attributes.POSITION);
          const nrm = prim.attributes.NORMAL !== undefined
            ? accessor(json, bin, prim.attributes.NORMAL) : null;
          const uv = prim.attributes.TEXCOORD_0 !== undefined
            ? accessor(json, bin, prim.attributes.TEXCOORD_0) : null;
          const idx = prim.indices !== undefined
            ? accessor(json, bin, prim.indices) : null;
          const count = idx ? idx.length : pos.length / 3;
          const nm = new THREE.Matrix3().getNormalMatrix(W);
          const nv = new THREE.Vector3();
          const key = WALL_RE.test(name) || SKIRT_RE.test(name)
            ? name : 'mat:' + matName;
          for (let i = 0; i < count; i += 3) {
            const a = idx ? idx[i] : i;
            const b = idx ? idx[i + 1] : i + 1;
            const c = idx ? idx[i + 2] : i + 2;
            // local -> world
            const v = new THREE.Vector3(pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2]).applyMatrix4(W);
            const v2 = new THREE.Vector3(pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]).applyMatrix4(W);
            const v3 = new THREE.Vector3(pos[c * 3], pos[c * 3 + 1], pos[c * 3 + 2]).applyMatrix4(W);
            bb.expandByPoint(v); bb.expandByPoint(v2); bb.expandByPoint(v3);
            let bucket = byMat.get(key);
            if (!bucket) {
              bucket = { matName, positions: [], normals: [], uvs: [], tris: 0 };
              byMat.set(key, bucket);
            }
            bucket.positions.push(v.x, v.y, v.z, v2.x, v2.y, v2.z, v3.x, v3.y, v3.z);
            if (nrm) {
              for (const vi of [a, b, c]) {
                nv.set(nrm[vi * 3], nrm[vi * 3 + 1], nrm[vi * 3 + 2]).applyMatrix3(nm).normalize();
                bucket.normals.push(nv.x, nv.y, nv.z);
              }
            }
            if (uv) bucket.uvs.push(uv[a * 2], uv[a * 2 + 1], uv[b * 2], uv[b * 2 + 1], uv[c * 2], uv[c * 2 + 1]);
            else bucket.uvs.push(0, 0, 1, 0, 0, 1);
            bucket.tris++;
          }
        }
        if (!nodeBoxes.has(name)) nodeBoxes.set(name, bb);
      }
      for (const child of node.children || []) walk(json.nodes[child], W);
    };

    const sceneNodes = json.scenes[json.scene || 0].nodes;
    const ident = new THREE.Matrix4();
    for (const ni of sceneNodes) walk(json.nodes[ni], ident);
    // LV-04 needs the authored node boxes (window panes, furniture) to place
    // ambient life without guessing coordinates.
    this.nodeBoxes = nodeBoxes;

    let tris = 0;
    for (const [key, bucket] of byMat) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(bucket.positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(bucket.uvs, 2));
      remapUVs(geo, key, bucket.matName);
      if (bucket.normals.length === bucket.positions.length) {
        geo.setAttribute('normal', new THREE.Float32BufferAttribute(bucket.normals, 3));
      } else {
        geo.computeVertexNormals();
      }
      geo.computeBoundingSphere();
      const matDef = (json.materials || []).find((m) => m.name === bucket.matName) || {};
      const pbr = matDef.pbrMetallicRoughness || {};
      const factor = pbr.baseColorFactor || [0.8, 0.8, 0.8, 1];
      const side = key.startsWith('wall_') ? key.slice(5) : key.startsWith('skirt_') ? key.slice(6) : null;
      const isWall = key.startsWith('wall_') && side;
      let baked = false;
      if (isWall) {
        geo.computeBoundingBox();
        const b = geo.boundingBox;
        subdivideTo(geo, 0.35);
        bakeWallAO(geo, side, b);
        geo.computeBoundingSphere();
        baked = true;
      }
      const material = materialFromGLTF(bucket.matName, factor, matDef.emissiveFactor, {
        vertexColors: baked,
        wallAmbient: this.entry && this.entry.light ? this.entry.light.wallAmbient : undefined,
      });
      const mesh = new THREE.Mesh(geo, material);
      mesh.name = key;
      // Only the back wall casts: it holds the window, so the moon beam gets
      // its window shape instead of lighting the room through a solid slab.
      mesh.castShadow = key === 'wall_back' || !/^(wall_|skirt_)/.test(key);
      mesh.receiveShadow = true;
      this.group.add(mesh);
      tris += bucket.tris;
      if (side && key.startsWith('wall_')) this.walls[side] = mesh;
      if (side && key.startsWith('skirt_')) this.skirts[side] = mesh;
      if (key === 'wall_back') this._backWall = mesh;
    }

    // inner bounds from the wall buckets (local metres)
    let inner = null;
    for (const side of ['front', 'back', 'left', 'right']) {
      const w = this.walls[side];
      if (!w) continue;
      w.geometry.computeBoundingBox();
      const b = w.geometry.boundingBox;
      inner = inner || { minX: -9, maxX: 9, minZ: -9, maxZ: 9 };
      if (side === 'left') inner.minX = b.max.x;
      if (side === 'right') inner.maxX = b.min.x;
      if (side === 'front') inner.minZ = b.max.z;
      if (side === 'back') inner.maxZ = b.min.z;
    }
    this.inner = inner;
    this.outer = inner ? {
      minX: inner.minX - 0.12, maxX: inner.maxX + 0.12,
      minZ: inner.minZ - 0.12, maxZ: inner.maxZ + 0.12,
    } : { minX: -2.32, maxX: 2.32, minZ: -1.92, maxZ: 1.92 };

    // anchors (local metres)
    const centerOf = (name) => {
      const b = nodeBoxes.get(name);
      return b ? b.getCenter(new THREE.Vector3()) : null;
    };
    const A = (this.entry && this.entry.anchors) || {};
    const v3 = (arr, fallback) => new THREE.Vector3(
      (arr && arr[0]) !== undefined ? arr[0] : fallback[0],
      (arr && arr[1]) !== undefined ? arr[1] : fallback[1],
      (arr && arr[2]) !== undefined ? arr[2] : fallback[2],
    );
    const lampNode = (A.lamp && A.lamp.node) || 'lamp_shade';
    const lampOff = (A.lamp && A.lamp.offset) || [0, 0, 0];
    const lamp = centerOf(lampNode) || v3(A.lampFallback, [1.13, 0.86, -1.7]);
    const focusName = A.focus || 'mattress';
    const bed = centerOf(focusName) || v3(A.focusFallback, [-1.0, 0.15, 0.8]);
    // The v2 GLB has no window_sill node; the window lives on the +z back
    // wall and is authored as a left jamb + a horizontal muntin.
    const winBox = new THREE.Box3();
    for (const n of (A.windowNodes || ['window_left', 'window_muntin_h', 'window_right', 'window_sill'])) {
      const b = nodeBoxes.get(n);
      if (b) winBox.union(b);
    }
    const win = winBox.isEmpty()
      ? v3(A.windowFallback, [-0.98, 1.9, 1.86])
      : winBox.getCenter(new THREE.Vector3());
    this.anchors = {
      lamp: lamp.clone().add(new THREE.Vector3(lampOff[0], lampOff[1], lampOff[2])),
      bed: bed.clone().add(new THREE.Vector3(0, 0.05, 0)),
      window: win,
    };

    this.buildDiorama();
    await texturesReady();
    for (const t of allTextures()) {
      try { this.view.renderer.initTexture(t); } catch (e) {}
    }
    try { this.view.renderer.compile(this.view.scene, this.view.camera); } catch (e) {}
    this.rig = new NightRig(this.view, this.anchors, this.entry, this.group.position);
    const shade = this.group.getObjectByName('mat:MAT_emissive__lamp');
    if (shade && shade.material) {
      this.rig.shadeMat = shade.material;
      this.rig.shadeBase = shade.material.emissiveIntensity || 6.0;
    }
    // LV-04: dust in the lamp/moon volumes, window shafts, curtains, plants.
    this.life = new LifeAmbient(this);
    this.ready = true;
    this.stats = {
      ready: true, tris, draws: this.group.children.length,
      materials: byMat.size, walls: Object.keys(this.walls),
      life: this.life.summary(),
      inner, anchors: {
        lamp: this.anchors.lamp.toArray().map((v) => +v.toFixed(3)),
        bed: this.anchors.bed.toArray().map((v) => +v.toFixed(3)),
        window: this.anchors.window.toArray().map((v) => +v.toFixed(3)),
      },
    };
    window.__v2RoomsInfo = window.__v2RoomsInfo || {};
    window.__v2RoomsInfo[this.id] = this.stats;
    window.__v2RoomInfo = this.stats;
    return this.stats;
  }

  buildDiorama() {
    const o = this.outer, m = 0.7, bot = -0.10, top = 0.0, h = top - bot;
    const wood = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.72, metalness: 0 });
    const add = (x0, x1, z0, z1) => {
      if (x1 - x0 < 0.01 || z1 - z0 < 0.01) return;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, h, z1 - z0), wood);
      mesh.position.set((x0 + x1) / 2, bot + h / 2, (z0 + z1) / 2);
      mesh.receiveShadow = true;
      this.group.add(mesh);
    };
    add(o.minX - m, o.maxX + m, o.maxZ - 0.02, o.maxZ + m);
    add(o.minX - m, o.maxX + m, o.minZ - m, o.minZ + 0.02);
    add(o.minX - m, o.minX + 0.02, o.minZ, o.maxZ);
    add(o.maxX - 0.02, o.maxX + m, o.minZ, o.maxZ);
    // backdrop ring: hides the void behind the cut wall
    const back = new THREE.MeshBasicMaterial({ color: 0x0b1420, side: THREE.BackSide });
    const bh = 6.0;
    const ring = (x0, x1, z0, z1) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, bh, z1 - z0), back);
      mesh.position.set((x0 + x1) / 2, bh / 2 - 0.1, (z0 + z1) / 2);
      this.group.add(mesh);
    };
    ring(o.minX - m - 0.1, o.maxX + m + 0.1, o.maxZ + m, o.maxZ + m + 0.1);
    ring(o.minX - m - 0.1, o.maxX + m + 0.1, o.minZ - m - 0.1, o.minZ - m);
    ring(o.minX - m - 0.1, o.minX - m, o.minZ - m, o.maxZ + m);
    ring(o.maxX + m, o.maxX + m + 0.1, o.minZ - m, o.maxZ + m);

    // night sky + moon outside the window: the hole is real, so the target
    // frame's moon reads from inside instead of the clear colour.
    const w = this.anchors.window || new THREE.Vector3(-0.95, 1.85, -1.86);
    const skyZ = (this.outer ? this.outer.maxZ : 1.92) + 0.20;
    const sky = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 2.4),
      new THREE.MeshBasicMaterial({ color: 0x0e1e38, side: THREE.DoubleSide }),
    );
    sky.position.set(w.x, w.y - 0.05, skyZ);
    this.group.add(sky);
    const moon = new THREE.Mesh(
      new THREE.CircleGeometry(0.22, 44),
      // LV-03: HDR practical (linear ~8) so the selective bloom sees the
      // moon and ACES keeps it as the brightest night source.
      new THREE.MeshBasicMaterial({ color: new THREE.Color(8.0, 7.6, 7.0), side: THREE.DoubleSide }),
    );
    moon.position.set(w.x + 0.12, w.y + 0.18, skyZ - 0.02);
    this.group.add(moon);
  }

  /* Wall cutaway: hide only the first wall crossed by eye -> truck. */
  update(camM, carM, dt) {
    if (!this.ready || !this.inner) return;
    if (this.rig) {
      this.rig.follow(carM);
      this.rig.update(dt);
    }
    if (this.life) this.life.update(dt);
    const I = this.inner;
    const ex = camM.x, ez = camM.z - Z_CENTER;
    const tx = carM.x, tz = carM.z - Z_CENTER;
    const hits = [];
    const add = (side, t) => { if (t > 0 && t < 1) hits.push({ side, t }); };
    if (ex < I.minX && tx > I.minX) { const t = (I.minX - ex) / (tx - ex), z = ez + (tz - ez) * t; if (z >= I.minZ && z <= I.maxZ) add('left', t); }
    if (ex > I.maxX && tx < I.maxX) { const t = (I.maxX - ex) / (tx - ex), z = ez + (tz - ez) * t; if (z >= I.minZ && z <= I.maxZ) add('right', t); }
    if (ez < I.minZ && tx !== ex && tz > I.minZ) { const t = (I.minZ - ez) / (tz - ez), x = ex + (tx - ex) * t; if (x >= I.minX && x <= I.maxX) add('front', t); }
    if (ez > I.maxZ && tz < I.maxZ) { const t = (I.maxZ - ez) / (tz - ez), x = ex + (tx - ex) * t; if (x >= I.minX && x <= I.maxX) add('back', t); }
    hits.sort((a, b) => a.t - b.t);
    const side = hits.length ? hits[0].side : null;
    if (side === this._cutSide) return;
    this._cutSide = side;
    for (const k in this.walls) this.walls[k].visible = k !== side;
    for (const k in this.skirts) this.skirts[k].visible = k !== side;
    const S = window.__cutStats || (window.__cutStats = { frames: 0, sideCounts: {}, changes: 0 });
    S.changes = (S.changes || 0) + 1;
  }
}
