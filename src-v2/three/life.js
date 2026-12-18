/* src-v2/three/life.js — LV-04 ambient life for the Toy Bedroom.
 *
 * Four measured systems, all local to the room group (metres; the group is
 * translated to the room's engine centre by room.js):
 *
 *  1. Dust in the light — 480 THREE.Points split between the desk-lamp glow
 *     (200) and the four moon panes (280). Every particle is seeded inside
 *     its light volume and its drift is bounded, so none can appear in the
 *     dark. Sizes are metres and the shader clamps the sprite to 4 px.
 *  2. Window shafts — four soft additive prisms, one per glass pane, built
 *     from the authored window boxes and the live moon direction. Alpha is
 *     the view-dependent chord (|n·v|) times a length fade and slow noise;
 *     there is no textured cone and no hard edge.
 *  3. Curtains — two pleated side panels flanking the window (they never
 *     cover the glass, so the moon beam is untouched) plus a rod. Sway is
 *     9.8 mm peak (19.6 mm peak-to-peak) at 5.0 s / 5.6 s.
 *  4. Plants — two low-poly potted plants (desk + toy-chest lid), leaves
 *     swaying <2° at 6.4 s / 7.7 s. The pot is a separate mesh so only the
 *     leaves move.
 *
 * QA hooks live on window.__lv04 and are read by tools-v2/lv04-gate.cjs.
 */
import * as THREE from '../../assets-v2/vendor/three.module.js';

const TAU = Math.PI * 2;
const V3 = THREE.Vector3;

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

function mulberry32(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Ray -> box entry distance (Infinity when there is no forward hit). */
function rayBox(origin, dir, box) {
  let tmin = 0, tmax = Infinity;
  for (const a of ['x', 'y', 'z']) {
    const o = origin[a], d = dir[a];
    if (Math.abs(d) < 1e-9) {
      if (o < box.min[a] || o > box.max[a]) return Infinity;
    } else {
      let t1 = (box.min[a] - o) / d, t2 = (box.max[a] - o) / d;
      if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) return Infinity;
    }
  }
  return tmin > 1e-6 ? tmin : Infinity;
}

function mergeIndexed(geoms) {
  let vc = 0, ic = 0;
  for (const g of geoms) {
    vc += g.attributes.position.count;
    ic += g.index ? g.index.count : g.attributes.position.count;
  }
  const pos = new Float32Array(vc * 3);
  const nrm = new Float32Array(vc * 3);
  const idx = new Uint32Array(ic);
  let vo = 0, io = 0;
  for (const g of geoms) {
    pos.set(g.attributes.position.array, vo * 3);
    if (g.attributes.normal) nrm.set(g.attributes.normal.array, vo * 3);
    const gi = g.index ? g.index.array : null;
    if (gi) {
      for (let k = 0; k < gi.length; k++) idx[io++] = gi[k] + vo;
    } else {
      for (let k = 0; k < g.attributes.position.count; k++) idx[io++] = k + vo;
    }
    vo += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  return out;
}

/* 128 px greyscale weave for the curtain map/bump. Generated once. */
function weaveTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#e7e4de';
  g.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 3) {
    g.fillStyle = 'rgba(92,88,82,0.06)';
    g.fillRect(x, 0, 1, 128);
  }
  for (let y = 0; y < 128; y += 4) {
    g.fillStyle = 'rgba(255,255,255,0.06)';
    g.fillRect(0, y, 128, 1);
  }
  const r = mulberry32(0x5eed);
  for (let i = 0; i < 900; i++) {
    const x = r() * 128, y = r() * 128;
    g.fillStyle = `rgba(70,66,60,${(0.02 + r() * 0.05).toFixed(3)})`;
    g.fillRect(x, y, 1, 1 + r() * 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/* Soft round point sprite, additive, size clamped to 4 px. Positions are in
 * metres, so no scale is applied to the Points object. */
const DUST_VERT = `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uFocal;
  varying float vA;
  varying vec3 vC;
  void main() {
    vA = aAlpha;
    vC = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = max(0.06, -mv.z);
    float nearFade = smoothstep(0.05, 0.22, dist);
    gl_PointSize = clamp(aSize * uFocal / dist, 1.0, 4.0);
    vA *= nearFade;
    gl_Position = projectionMatrix * mv;
  }`;

const DUST_FRAG = `
  precision highp float;
  varying float vA;
  varying vec3 vC;
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float d = length(q);
    float a = smoothstep(0.5, 0.08, d) * vA;
    if (a < 0.008) discard;
    gl_FragColor = vec4(vC * a, a);
  }`;

const SHAFT_VERT = `
  attribute float aT;
  attribute float aPane;
  varying float vT;
  varying float vPane;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vLocal;
  void main() {
    vT = aT;
    vPane = aPane;
    vLocal = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vV = -mv.xyz;
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mv;
  }`;

const SHAFT_FRAG = `
  precision highp float;
  uniform float uTime;
  uniform float uStrength;
  uniform vec3 uColor;
  varying float vT;
  varying float vPane;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vLocal;

  float hash2(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash2(i);
    float b = hash2(i + vec2(1.0, 0.0));
    float c = hash2(i + vec2(0.0, 1.0));
    float d = hash2(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    // Thin-volume approximation: the chord through the prism is proportional
    // to |n.v|, so the beam is brightest through its body and vanishes at the
    // silhouette. Smoothed corner normals keep the four faces seamless.
    float ndv = abs(dot(normalize(vN), normalize(vV)));
    float body = pow(clamp(ndv, 0.0, 1.0), 1.35);
    float along = smoothstep(0.0, 0.055, vT) * (1.0 - smoothstep(0.58, 1.0, vT));
    float n1 = vnoise(vec2(vLocal.x * 2.1 + vLocal.y * 0.8, vLocal.z * 2.1 - uTime * 0.030));
    float n2 = vnoise(vec2(vLocal.z * 4.3 - uTime * 0.022, vLocal.y * 3.1 + 7.0));
    float grain = 0.64 + 0.22 * n1 + 0.14 * n2;
    float gain = 0.86 + 0.14 * sin(vPane * 2.1 + 1.3);
    float a = uStrength * body * along * grain * gain;
    gl_FragColor = vec4(uColor * a, a);
  }`;

export class LifeAmbient {
  constructor(room) {
    this.room = room;
    this.view = room.view;
    this.group = new THREE.Group();
    this.group.name = 'life-ambient';
    room.group.add(this.group);

    this.enabled = true;
    this.time = 0;
    this.boxes = room.nodeBoxes || new Map();
    // M5-01: per-room overrides from the registry (window plane, curtains,
    // plants, occluders). Absent -> the authored Toy Bedroom defaults.
    this.cfg = (room.entry && room.entry.life) || null;
    this.panes = this._windowPanes();
    this.moonDir = this._moonDir();
    this.shaftsInfo = [];
    this.curtains = [];
    this.plants = [];

    this._buildShafts();
    this._buildDust();
    this._buildCurtains();
    this._buildPlants();
    this._installHooks();
  }

  /* ------------------------------------------------------------ window */
  box(name) { return this.boxes.get(name) || null; }

  _windowPanes() {
    const L = this.box('window_left'), R = this.box('window_right');
    const S = this.box('window_sill'), T = this.box('window_top');
    const MH = this.box('window_muntin_h'), MV = this.box('window_muntin_v');
    let x0 = -1.55, x1 = -0.35, y0 = 1.02, y1 = 1.82;
    if (L && R) { x0 = L.max.x; x1 = R.min.x; }
    if (S && T) { y0 = S.max.y; y1 = T.min.y; }
    const mx = MV ? (MV.min.x + MV.max.x) / 2 : (x0 + x1) / 2;
    const my = MH ? (MH.min.y + MH.max.y) / 2 : (y0 + y1) / 2;
    const z = (this.cfg && this.cfg.windowZ) || 1.796; // 4 mm inside the wall face
    const e = 0.006; // skin inset: the glass opening, not the frame
    const gap = 0.020; // dark gap around each muntin
    const panes = [
      { x0: x0 + e, x1: mx - gap, y0: y0 + e, y1: my - gap },
      { x0: mx + gap, x1: x1 - e, y0: y0 + e, y1: my - gap },
      { x0: x0 + e, x1: mx - gap, y0: my + gap, y1: y1 - e },
      { x0: mx + gap, x1: x1 - e, y0: my + gap, y1: y1 - e },
    ];
    return panes.map((p) => ({ ...p, z }));
  }

  _moonDir() {
    const rig = this.room.rig;
    if (rig && rig.moon) {
      return new V3().subVectors(rig.moon.target.position, rig.moon.position).normalize();
    }
    return new V3(-0.18, -0.72, -0.67).normalize();
  }

  _paneLength(pane) {
    const dir = this.moonDir;
    const fb = this.cfg && this.cfg.floorBox;
    const floor = fb
      ? new THREE.Box3(new V3(fb.minX, -1, fb.minZ), new V3(fb.maxX, 0.02, fb.maxZ))
      : new THREE.Box3(new V3(-2.4, -1, -2.0), new V3(2.4, 0.02, 2.0));
    const hitBoxes = [];
    const occ = (this.cfg && this.cfg.occluders)
      || ['mattress', 'bed_frame', 'bed_headboard', 'toy_chest', 'toy_chest_lid'];
    for (const n of occ) {
      const b = this.box(n);
      if (b) hitBoxes.push(b);
    }
    let minT = Infinity;
    for (const [x, y] of [[pane.x0, pane.y0], [pane.x1, pane.y0], [pane.x1, pane.y1], [pane.x0, pane.y1]]) {
      const o = new V3(x, y, pane.z);
      const tf = rayBox(o, dir, floor);
      if (tf < minT) minT = tf;
      for (const b of hitBoxes) {
        const tb = rayBox(o, dir, b);
        if (tb < minT) minT = tb;
      }
    }
    if (!Number.isFinite(minT)) minT = 2.4;
    return clamp(minT * 0.94, 0.85, 3.2);
  }

  /* ------------------------------------------------------------ shafts */
  _buildShafts() {
    const pos = [], nrm = [], at = [], ap = [];
    const dir = this.moonDir;
    const SEG = 28;
    for (let p = 0; p < this.panes.length; p++) {
      const pane = this.panes[p];
      const len = this._paneLength(pane);
      const cx = (pane.x0 + pane.x1) / 2, cy = (pane.y0 + pane.y1) / 2;
      const rx = (pane.x1 - pane.x0) / 2, ry = (pane.y1 - pane.y0) / 2;
      // Rounded-rectangle cross-section (superellipse n=4): it matches the
      // pane silhouette without the four hard faces of a box. Normals are
      // smoothed around the perimeter, so the additive chord fades softly
      // and no triangulation facet is visible.
      const near = [], far = [];
      for (let k = 0; k < SEG; k++) {
        const th = (k / SEG) * TAU;
        const co = Math.cos(th), si = Math.sin(th);
        const sx = Math.sign(co) * Math.pow(Math.abs(co), 0.5);
        const sy = Math.sign(si) * Math.pow(Math.abs(si), 0.5);
        const pt = new V3(cx + rx * sx, cy + ry * sy, pane.z);
        near.push(pt);
        far.push(pt.clone().addScaledVector(dir, len));
      }
      const normals = [];
      for (let k = 0; k < SEG; k++) {
        const a = near[(k + SEG - 1) % SEG], b = near[(k + 1) % SEG];
        const tangent = new V3().subVectors(b, a);
        normals.push(new V3().crossVectors(tangent, dir).normalize());
      }
      for (let k = 0; k < SEG; k++) {
        const j = (k + 1) % SEG;
        const tri = [
          [near[k], normals[k], 0], [near[j], normals[j], 0], [far[j], normals[j], 1],
          [near[k], normals[k], 0], [far[j], normals[j], 1], [far[k], normals[k], 1],
        ];
        for (const [v, n, t] of tri) {
          pos.push(v.x, v.y, v.z);
          nrm.push(n.x, n.y, n.z);
          at.push(t); ap.push(p);
        }
      }
      const box = new THREE.Box3();
      for (const v of [...near, ...far]) box.expandByPoint(v);
      this.shaftsInfo.push({ pane: p, rect: pane, length: +len.toFixed(3), box });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    geo.setAttribute('aT', new THREE.Float32BufferAttribute(at, 1));
    geo.setAttribute('aPane', new THREE.Float32BufferAttribute(ap, 1));
    geo.computeBoundingSphere();

    this.shaftMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uStrength: { value: 0.26 },
        uColor: { value: new THREE.Color(0.56, 0.69, 1.0) },
      },
      vertexShader: SHAFT_VERT,
      fragmentShader: SHAFT_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    this.shaftMesh = new THREE.Mesh(geo, this.shaftMat);
    this.shaftMesh.name = 'moon-shafts';
    this.shaftMesh.renderOrder = 1500;
    this.shaftMesh.frustumCulled = false;
    this.shaftMesh.castShadow = false;
    this.shaftMesh.receiveShadow = false;
    this.group.add(this.shaftMesh);
  }

  /* -------------------------------------------------------------- dust */
  _buildDust() {
    const rng = mulberry32(0x4c5630);
    const N_LAMP = 200, N_MOON = 280, N = N_LAMP + N_MOON;
    const base = new Float32Array(N * 3);
    const size = new Float32Array(N);
    const alpha = new Float32Array(N);
    const col = new Float32Array(N * 3);
    const phase = new Float32Array(N);
    const amp = new Float32Array(N);
    const speed = new Float32Array(N);
    const kind = new Uint8Array(N);   // 0 lamp, 1 moon
    const pane = new Int8Array(N);    // moon pane index
    const positions = new Float32Array(N * 3);

    const L = this.room.anchors.lamp.clone();
    const lampCenter = new V3(L.x, L.y - 0.06, L.z);
    const RX = 0.36, RY = 0.30, RZ = 0.36;
    let n = 0, guard = 0;
    while (n < N_LAMP && guard++ < 20000) {
      // uniform inside the ellipsoid
      let x, y, z;
      do {
        x = rng() * 2 - 1; y = rng() * 2 - 1; z = rng() * 2 - 1;
      } while (x * x + y * y + z * z > 1);
      const wx = lampCenter.x + x * RX;
      const wy = lampCenter.y + y * RY;
      const wz = lampCenter.z + z * RZ;
      if (wy < 0.60 || wy > 0.99 || wz > 1.762 || wz < 0.95) continue;
      base[n * 3] = wx; base[n * 3 + 1] = wy; base[n * 3 + 2] = wz;
      positions.set([wx, wy, wz], n * 3);
      kind[n] = 0; pane[n] = -1;
      size[n] = 0.008 + rng() * 0.006;
      alpha[n] = 0.34 + rng() * 0.34;
      const warm = 0.55 + rng() * 0.3;
      col[n * 3] = 1.0 * warm; col[n * 3 + 1] = 0.80 * warm; col[n * 3 + 2] = 0.52 * warm;
      phase[n] = rng() * TAU;
      amp[n] = 0.004 + rng() * 0.006;
      speed[n] = 0.22 + rng() * 0.45;
      n++;
    }

    const areaTotal = this.panes.reduce((s, p) => s + (p.x1 - p.x0) * (p.y1 - p.y0), 0);
    guard = 0;
    while (n < N && guard++ < 20000) {
      const r = rng() * areaTotal;
      let acc = 0, p = 0;
      for (let i = 0; i < this.panes.length; i++) {
        const pa = this.panes[i];
        acc += (pa.x1 - pa.x0) * (pa.y1 - pa.y0);
        if (r <= acc) { p = i; break; }
      }
      const pa = this.panes[p];
      const len = this.shaftsInfo[p].length;
      const u = 0.02 + rng() * 0.96, v = 0.02 + rng() * 0.96;
      const t = 0.03 + Math.pow(rng(), 1.25) * 0.91;
      const x = pa.x0 + (pa.x1 - pa.x0) * u;
      const y = pa.y0 + (pa.y1 - pa.y0) * v;
      const d = this.moonDir;
      const wx = x + d.x * len * t + (rng() - 0.5) * 0.012;
      const wy = y + d.y * len * t + (rng() - 0.5) * 0.012;
      const wz = pa.z + d.z * len * t + (rng() - 0.5) * 0.012;
      if (wy < 0.08) continue;
      base[n * 3] = wx; base[n * 3 + 1] = wy; base[n * 3 + 2] = wz;
      positions.set([wx, wy, wz], n * 3);
      kind[n] = 1; pane[n] = p;
      size[n] = 0.006 + rng() * 0.007;
      alpha[n] = 0.30 + rng() * 0.32;
      const cool = 0.5 + rng() * 0.32;
      col[n * 3] = 0.68 * cool; col[n * 3 + 1] = 0.80 * cool; col[n * 3 + 2] = 1.0 * cool;
      phase[n] = rng() * TAU;
      amp[n] = 0.003 + rng() * 0.006;
      speed[n] = 0.18 + rng() * 0.4;
      n++;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setDrawRange(0, n);
    this.dustMat = new THREE.ShaderMaterial({
      uniforms: { uFocal: { value: 720 } },
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    this.dustPoints = new THREE.Points(geo, this.dustMat);
    this.dustPoints.name = 'life-dust';
    this.dustPoints.frustumCulled = false;
    this.dustPoints.renderOrder = 2000;
    this.dustPoints.castShadow = false;
    this.dustPoints.receiveShadow = false;
    this.group.add(this.dustPoints);

    this.dust = { n, base, phase, amp, speed, kind, pane, size, alpha, col };
    this.dustCount = n;
  }

  _updateDust() {
    const d = this.dust;
    const pos = this.dustPoints.geometry.attributes.position;
    const a = pos.array;
    const t = this.time;
    for (let i = 0; i < d.n; i++) {
      const w = d.speed[i], ph = d.phase[i], A = d.amp[i];
      const ox = Math.sin(t * w + ph) * A;
      const oy = Math.sin(t * w * 0.71 + ph * 1.31) * A * 0.7;
      const oz = Math.cos(t * w * 0.83 + ph * 0.77) * A * 0.8;
      a[i * 3] = d.base[i * 3] + ox;
      a[i * 3 + 1] = d.base[i * 3 + 1] + oy;
      a[i * 3 + 2] = d.base[i * 3 + 2] + oz;
    }
    pos.needsUpdate = true;
  }

  /* ---------------------------------------------------------- curtains */
  _makeCurtainPanel({ width, height, centerX, topY, z, phase, period, amp, pleats, seed }) {
    const segX = 26, segY = 32;
    const nv = (segX + 1) * (segY + 1);
    const positions = new Float32Array(nv * 3);
    const uvs = new Float32Array(nv * 2);
    const restZ = new Float32Array(nv);
    const idx = [];
    const r = mulberry32(seed);
    for (let j = 0; j <= segY; j++) {
      const v = j / segY;
      for (let i = 0; i <= segX; i++) {
        const u = i / segX;
        const x = -width / 2 + width * u;
        const y = -height * v;
        const pz =
          Math.sin(u * TAU * pleats + phase) * 0.011 +
          Math.sin(u * TAU * pleats * 2.7 + 1.31) * 0.0035 +
          (r() - 0.5) * 0.0012;
        const k = j * (segX + 1) + i;
        positions[k * 3] = x;
        positions[k * 3 + 1] = y;
        positions[k * 3 + 2] = pz;
        restZ[k] = pz;
        uvs[k * 2] = u * 2;
        uvs[k * 2 + 1] = v * 4;
      }
    }
    for (let j = 0; j < segY; j++) {
      for (let i = 0; i < segX; i++) {
        const a = j * (segX + 1) + i;
        const b = a + 1;
        const c = a + segX + 1;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();

    const mesh = new THREE.Mesh(geo, this.curtainMat);
    mesh.name = 'curtain-panel';
    mesh.position.set(centerX, topY, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    this.group.add(mesh);

    const markerIdx = 32 * (segX + 1) + Math.floor(segX / 2);
    const panel = {
      mesh, geo, restZ, nv, phase, period, amp, markerIdx,
      cols: segX + 1, rows: segY,
      lastMean: 0, lastMax: 0, lastMin: 0, lastMarker: 0,
      sample() {
        const arr = geo.attributes.position.array;
        let sum = 0, mx = -Infinity, mn = Infinity;
        for (let i = 0; i < nv; i++) {
          const off = arr[i * 3 + 2] - restZ[i];
          sum += off;
          if (off > mx) mx = off;
          if (off < mn) mn = off;
        }
        const mean = sum / nv;
        const marker = arr[markerIdx * 3 + 2] - restZ[markerIdx];
        this.lastMean = mean; this.lastMax = mx; this.lastMin = mn;
        this.lastMarker = marker;
        return { mean, max: mx, min: mn, marker, peakToPeak: mx - mn };
      },
    };
    return panel;
  }

  _buildCurtains() {
    const T = this.box('window_top');
    const topY = (T ? T.max.y : 1.88) + 0.07;
    const weave = weaveTexture();
    this.curtainMat = new THREE.MeshStandardMaterial({
      name: 'curtain-fabric',
      color: 0x6b7f93,
      map: weave,
      bumpMap: weave,
      bumpScale: 0.0016,
      roughness: 0.95,
      metalness: 0,
      side: THREE.DoubleSide,
    });
    this.curtainMat.shadowSide = THREE.DoubleSide;

    const cfgC = this.cfg && this.cfg.curtains;
    if (cfgC && cfgC.length) {
      cfgC.forEach((c, i) => this.curtains.push(this._makeCurtainPanel({
        width: c.width || 0.26, height: c.height || 1.0, centerX: c.x, topY,
        z: c.z || 1.744, phase: c.phase || 0, period: c.period || 5.4,
        amp: 0.0098, pleats: c.pleats || 4.4, seed: 0xc0a1 + i,
      })));
    } else {
      this.curtains.push(this._makeCurtainPanel({
        width: 0.26, height: 1.0, centerX: -1.785, topY, z: 1.744,
        phase: 0.4, period: 5.0, amp: 0.0098, pleats: 4.5, seed: 0xc0a1,
      }));
      this.curtains.push(this._makeCurtainPanel({
        width: 0.26, height: 1.0, centerX: -0.095, topY, z: 1.744,
        phase: 2.1, period: 5.6, amp: 0.0098, pleats: 4.2, seed: 0xc0a2,
      }));
    }

    // rod + two finials, one merged draw (spans the authored panels)
    const cz = this.curtains.map((c) => c.mesh.position.z);
    const cx = this.curtains.map((c) => c.mesh.position.x);
    const rodZ = cz[0] || 1.75;
    const rodMin = Math.min(...cx) - 0.17, rodMax = Math.max(...cx) + 0.17;
    const rodLen = rodMax - rodMin;
    const rod = new THREE.CylinderGeometry(0.009, 0.009, rodLen, 10, 1, false);
    rod.rotateZ(Math.PI / 2);
    rod.translate((rodMin + rodMax) / 2, topY + 0.008, rodZ);
    const f1 = new THREE.SphereGeometry(0.018, 10, 8);
    f1.translate(rodMin, topY + 0.008, rodZ);
    const f2 = new THREE.SphereGeometry(0.018, 10, 8);
    f2.translate(rodMax, topY + 0.008, rodZ);
    const rodGeo = mergeIndexed([rod, f1, f2]);
    this.rodMat = new THREE.MeshStandardMaterial({ color: 0x2b211a, roughness: 0.52, metalness: 0.35 });
    const rodMesh = new THREE.Mesh(rodGeo, this.rodMat);
    rodMesh.name = 'curtain-rod';
    rodMesh.castShadow = true;
    rodMesh.receiveShadow = true;
    this.group.add(rodMesh);
    this.rodMesh = rodMesh;
  }

  _updateCurtains() {
    const t = this.time;
    for (const c of this.curtains) {
      const attr = c.geo.attributes.position;
      const arr = attr.array;
      const rest = c.restZ;
      for (let i = 0; i < c.nv; i++) {
        const v = Math.floor(i / c.cols) / c.rows;
        const u = (i % c.cols) / (c.cols - 1);
        const shape = 0.06 + 0.94 * Math.pow(v, 1.55);
        const off = c.amp * shape * Math.sin(TAU * t / c.period + c.phase + u * 1.9);
        arr[i * 3 + 2] = rest[i] + off;
      }
      attr.needsUpdate = true;
      c.sample();
    }
  }

  /* ------------------------------------------------------------ plants */
  _makeLeafGeometry(rng, { height, spread, width, blades, cBase, cTip }) {
    const pos = [], col = [], idx = [];
    let vo = 0;
    const baseCol = new THREE.Color(cBase);
    const tipCol = new THREE.Color(cTip);
    const tmp = new THREE.Color();
    for (let b = 0; b < blades; b++) {
      const ang = b * 2.399963 + (rng() - 0.5) * 0.5;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const H = height * (0.62 + rng() * 0.48);
      const R = spread * (0.55 + rng() * 0.55);
      const W = width * (0.7 + rng() * 0.55);
      const seg = 6;
      for (let k = 0; k <= seg; k++) {
        const t = k / seg;
        const r = R * Math.pow(t, 1.12);
        const y = H * (t - 0.14 * t * t);
        const w = W * Math.pow(1 - t, 0.72) * (0.55 + 0.45 * (1 - t));
        const cx = ca * r, cz = sa * r;
        const px = -sa * w, pz = ca * w;
        pos.push(cx + px, y, cz + pz);
        pos.push(cx - px, y, cz - pz);
        tmp.copy(baseCol).lerp(tipCol, Math.pow(t, 0.8));
        col.push(tmp.r, tmp.g, tmp.b, tmp.r, tmp.g, tmp.b);
        if (k < seg) {
          const a = vo + k * 2;
          idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      vo += (seg + 1) * 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    return g;
  }

  _makePlant({ x, y, z, scale, seed, potR, potH, leafH, spread, blades }) {
    const rng = mulberry32(seed);
    const group = new THREE.Group();
    group.name = 'plant';
    group.position.set(x, y, z);
    this.group.add(group);

    const pot = new THREE.CylinderGeometry(potR, potR * 0.8, potH, 14, 1, false);
    pot.translate(0, potH / 2, 0);
    const rim = new THREE.CylinderGeometry(potR * 1.06, potR * 1.06, potH * 0.14, 14, 1, false);
    rim.translate(0, potH - potH * 0.07, 0);
    const potGeo = mergeIndexed([pot, rim]);
    const potMesh = new THREE.Mesh(potGeo, this.potMat);
    potMesh.name = 'plant-pot';
    potMesh.castShadow = true;
    potMesh.receiveShadow = true;
    group.add(potMesh);

    const leafGeo = this._makeLeafGeometry(rng, {
      height: leafH, spread, width: leafH * 0.18, blades,
      cBase: 0x28502e, cTip: 0x6f9c58,
    });
    const leaves = new THREE.Mesh(leafGeo, this.leafMat);
    leaves.name = 'plant-leaves';
    leaves.position.y = potH;
    leaves.castShadow = true;
    leaves.receiveShadow = true;
    group.add(leaves);

    const plant = {
      group, potMesh, leaves, scale, seed,
      phase: rng() * TAU,
      periodZ: 6.4 + rng() * 1.1,
      periodX: 7.7 + rng() * 1.2,
      support: new Set(),
      lastSwayDeg: 0,
    };
    this.plants.push(plant);
    return plant;
  }

  _buildPlants() {
    this.potMat = new THREE.MeshStandardMaterial({ color: 0x7c4a36, roughness: 0.88, metalness: 0 });
    this.leafMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.82, metalness: 0, side: THREE.DoubleSide,
    });
    const cfgP = this.cfg && this.cfg.plants;
    if (cfgP && cfgP.length) {
      cfgP.forEach((p, i) => {
        const plant = this._makePlant({
          x: p.x, y: p.y, z: p.z, scale: p.scale || 1.0, seed: 0x91a1 + i,
          potR: p.potR || 0.055, potH: p.potH || 0.08,
          leafH: p.leafH || 0.20, spread: p.spread || 0.10, blades: p.blades || 10,
        });
        for (const s of p.support || []) plant.support.add(s);
      });
      return;
    }
    const p1 = this._makePlant({
      x: 1.40, y: 0.592, z: 1.66, scale: 1.0, seed: 0x91a1,
      potR: 0.058, potH: 0.085, leafH: 0.22, spread: 0.105, blades: 11,
    });
    p1.support.add('desk_top');
    const p2 = this._makePlant({
      x: 1.15, y: 0.382, z: 0.35, scale: 0.72, seed: 0x91a2,
      potR: 0.042, potH: 0.062, leafH: 0.155, spread: 0.075, blades: 9,
    });
    p2.support.add('toy_chest_lid');
    p2.support.add('toy_chest');
  }

  _updatePlants() {
    const t = this.time;
    for (const p of this.plants) {
      const rz = 0.020 * Math.sin(TAU * t / p.periodZ + p.phase);
      const rx = 0.014 * Math.sin(TAU * t / p.periodX + p.phase * 1.37);
      p.leaves.rotation.z = rz;
      p.leaves.rotation.x = rx;
      p.lastSwayDeg = +(Math.hypot(rz, rx) * 180 / Math.PI).toFixed(3);
    }
  }

  /* ------------------------------------------------------------- frame */
  update(dt) {
    dt = clamp(dt || 1 / 60, 0, 0.1);
    this.time += dt;
    if (!this.enabled) return;
    this._updateDust();
    this._updateCurtains();
    this._updatePlants();
    this.shaftMat.uniforms.uTime.value = this.time;
    // very slow breathing on the shaft strength (period ~47 s)
    this.shaftMat.uniforms.uStrength.value = 0.26 * (1 + 0.05 * Math.sin(this.time * 0.134));
    const cam = this.view.camera;
    const focal = (this.view.canvas.height * 0.5) / Math.tan((cam.fov * Math.PI / 180) * 0.5);
    this.dustMat.uniforms.uFocal.value = focal;
  }

  /* -------------------------------------------------------------- audit */
  _project(v, camera) {
    const p = v.clone().project(camera);
    const w = window.innerWidth, h = window.innerHeight;
    return { x: (p.x * 0.5 + 0.5) * w, y: (0.5 - p.y * 0.5) * h, z: p.z, behind: p.z > 1 || p.z < -1 };
  }

  _projectBox(box, camera) {
    const pts = [];
    for (const x of [box.min.x, box.max.x]) {
      for (const y of [box.min.y, box.max.y]) {
        for (const z of [box.min.z, box.max.z]) {
          pts.push(this._project(new V3(x, y, z), camera));
        }
      }
    }
    const vis = pts.filter((p) => !p.behind);
    if (!vis.length) return null;
    const xs = vis.map((p) => p.x), ys = vis.map((p) => p.y);
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    x0 = clamp(x0, 0, window.innerWidth); x1 = clamp(x1, 0, window.innerWidth);
    y0 = clamp(y0, 0, window.innerHeight); y1 = clamp(y1, 0, window.innerHeight);
    return { x: +x0.toFixed(1), y: +y0.toFixed(1), w: +(x1 - x0).toFixed(1), h: +(y1 - y0).toFixed(1) };
  }

  _worldBox(box) {
    if (this.room.group) {
      this.room.group.updateMatrixWorld(true);
      return box.clone().applyMatrix4(this.room.group.matrixWorld);
    }
    return box.clone();
  }

  _dustScreenBounds() {
    const camera = this.view.camera;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const geo = this.dustPoints.geometry;
    const pos = geo.attributes.position.array;
    const d = this.dust;
    let maxPx = 0, minPx = Infinity;
    const focal = this.dustMat.uniforms.uFocal.value;
    for (let i = 0; i < d.n; i++) {
      const w = new V3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]).applyMatrix4(this.room.group.matrixWorld);
      const dist = camera.position.distanceTo(w);
      const px = clamp(d.size[i] * focal / Math.max(0.06, dist), 1, 4);
      if (px > maxPx) maxPx = px;
      if (px < minPx) minPx = px;
      const p = this._project(w, camera);
      if (p.behind) continue;
      x0 = Math.min(x0, p.x - px / 2); x1 = Math.max(x1, p.x + px / 2);
      y0 = Math.min(y0, p.y - px / 2); y1 = Math.max(y1, p.y + px / 2);
    }
    if (!Number.isFinite(x0)) return null;
    return {
      bbox: { x: +x0.toFixed(1), y: +y0.toFixed(1), w: +(x1 - x0).toFixed(1), h: +(y1 - y0).toFixed(1) },
      maxPx: +maxPx.toFixed(2), minPx: +minPx.toFixed(2),
    };
  }

  dustAudit() {
    const camera = this.view.camera;
    const d = this.dust;
    const pos = this.dustPoints.geometry.attributes.position.array;
    const w = window.innerWidth, h = window.innerHeight;
    const buf = new Float32Array(w * h);
    const focal = this.dustMat.uniforms.uFocal.value;
    let outside = 0, counted = 0, maxPx = 0, minPx = Infinity;
    const outsideByKind = [0, 0];
    const outsideSamples = [];
    const byKind = [0, 0];
    for (let i = 0; i < d.n; i++) {
      byKind[d.kind[i]]++;
      const lp = new V3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
      const wp = lp.clone().applyMatrix4(this.room.group.matrixWorld);
      const dist = camera.position.distanceTo(wp);
      const size = clamp(d.size[i] * focal / Math.max(0.06, dist), 1, 4);
      if (size > maxPx) maxPx = size;
      if (size < minPx) minPx = size;
      const p = this._project(wp, camera);
      if (!p.behind && p.x > -8 && p.x < w + 8 && p.y > -8 && p.y < h + 8) {
        counted++;
        const r = size / 2;
        const x0 = Math.max(0, Math.floor(p.x - r)), x1 = Math.min(w - 1, Math.ceil(p.x + r));
        const y0 = Math.max(0, Math.floor(p.y - r)), y1 = Math.min(h - 1, Math.ceil(p.y + r));
        for (let y = y0; y <= y1; y++) {
          const dy = y + 0.5 - p.y;
          for (let x = x0; x <= x1; x++) {
            const dx = x + 0.5 - p.x;
            if (dx * dx + dy * dy <= r * r) buf[y * w + x] += 1;
          }
        }
      }
      if (!this._insideVolume(lp, d.kind[i], d.pane[i])) {
        outside++;
        outsideByKind[d.kind[i]]++;
        if (outsideSamples.length < 6) {
          outsideSamples.push({
            kind: d.kind[i], pane: d.pane[i],
            p: [+lp.x.toFixed(3), +lp.y.toFixed(3), +lp.z.toFixed(3)],
          });
        }
      }
    }
    // coverage histogram (integer layers) + mean over covered pixels
    const hist = new Float64Array(32);
    let sum = 0, covered = 0, max = 0;
    for (let i = 0; i < buf.length; i++) {
      const v = buf[i];
      if (v > 0) {
        sum += v; covered++;
        if (v > max) max = v;
        hist[Math.min(31, Math.round(v))]++;
      }
    }
    let p99 = 0;
    if (covered) {
      const target = covered * 0.99;
      let acc = 0;
      for (let k = 1; k < hist.length; k++) {
        acc += hist[k];
        if (acc >= target) { p99 = k; break; }
      }
    }
    return {
      n: d.n,
      byKind: { lamp: byKind[0], moon: byKind[1] },
      rendered: counted,
      outsideVolume: outside,
      outsideByKind: { lamp: outsideByKind[0], moon: outsideByKind[1] },
      outsideSamples,
      maxPointPx: +maxPx.toFixed(2),
      minPointPx: +minPx.toFixed(2),
      overdraw: {
        screenPixels: w * h,
        coveredPixels: covered,
        coveredFraction: +(covered / (w * h)).toFixed(5),
        totalFragments: Math.round(sum),
        meanOverCoveredPx: covered ? +(sum / covered).toFixed(3) : 0,
        p99OverCoveredPx: p99,
        maxLocal: max,
        screenAverage: +(sum / (w * h)).toFixed(5),
      },
      visibleInLightOnly: outside === 0,
    };
  }

  _insideVolume(p, kind, paneIdx) {
    if (kind === 0) {
      const L = this.room.anchors.lamp;
      const cx = L.x, cy = L.y - 0.06, cz = L.z;
      const dx = (p.x - cx) / 0.40, dy = (p.y - cy) / 0.34, dz = (p.z - cz) / 0.40;
      if (dx * dx + dy * dy + dz * dz > 1.25) return false;
      return p.y >= 0.585 && p.y <= 1.01 && p.z <= 1.775;
    }
    const pa = this.panes[paneIdx];
    if (!pa) return false;
    const len = this.shaftsInfo[paneIdx] ? this.shaftsInfo[paneIdx].length : 2;
    // Project onto the window plane (z = const), not onto the window origin:
    // the origin is off the beam axis, so a dot-product parameter would pick
    // up the cross-section offset and report inside particles as outside.
    const t = (p.z - pa.z) / this.moonDir.z;
    if (t < -0.02 || t > len + 0.03) return false;
    const cross = p.clone().addScaledVector(this.moonDir, -t);
    return cross.x >= pa.x0 - 0.04 && cross.x <= pa.x1 + 0.04 &&
           cross.y >= pa.y0 - 0.04 && cross.y <= pa.y1 + 0.04;
  }

  shaftAudit() {
    return {
      count: this.shaftsInfo.length,
      enabled: this.shaftMesh.visible,
      panes: this.shaftsInfo.map((s) => ({
        pane: s.pane, rect: { x0: +s.rect.x0.toFixed(3), x1: +s.rect.x1.toFixed(3), y0: +s.rect.y0.toFixed(3), y1: +s.rect.y1.toFixed(3) },
        length: s.length,
      })),
      direction: this.moonDir.toArray().map((v) => +v.toFixed(4)),
      strength: this.shaftMat.uniforms.uStrength.value,
      triangles: 56 * this.shaftsInfo.length,
    };
  }

  curtainAudit() {
    return {
      count: this.curtains.length,
      panels: this.curtains.map((c, i) => {
        const s = c.sample();
        return {
          index: i, period: c.period, amp: c.amp,
          current: {
            mean: +s.mean.toFixed(5), max: +s.max.toFixed(5), min: +s.min.toFixed(5),
            marker: +s.marker.toFixed(5), peakToPeak: +s.peakToPeak.toFixed(5),
          },
        };
      }),
    };
  }

  clearanceAudit() {
    this.room.group.updateMatrixWorld(true);
    this.group.updateMatrixWorld(true);
    const solids = [];
    for (const [name, b] of this.boxes) {
      if (/^(wall_|skirt_|window_|floor_|plank_)/.test(name)) continue;
      solids.push({ name, box: this._worldBox(b) });
    }
    const rows = [];
    const check = (label, mesh, support) => {
      mesh.updateWorldMatrix(true, false);
      mesh.geometry.computeBoundingBox();
      const b = mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
      const hits = [];
      let minGap = Infinity;
      for (const s of solids) {
        if (support && support.has(s.name)) continue;
        if (b.intersectsBox(s.box)) {
          const pen = Math.min(
            Math.min(b.max.x, s.box.max.x) - Math.max(b.min.x, s.box.min.x),
            Math.min(b.max.y, s.box.max.y) - Math.max(b.min.y, s.box.min.y),
            Math.min(b.max.z, s.box.max.z) - Math.max(b.min.z, s.box.min.z),
          );
          hits.push({ name: s.name, penetration: +pen.toFixed(4) });
        } else {
          const gx = Math.max(0, s.box.min.x - b.max.x, b.min.x - s.box.max.x);
          const gy = Math.max(0, s.box.min.y - b.max.y, b.min.y - s.box.max.y);
          const gz = Math.max(0, s.box.min.z - b.max.z, b.min.z - s.box.max.z);
          const gap = Math.max(gx, gy, gz);
          if (gap < minGap) minGap = gap;
        }
      }
      rows.push({ object: label, intersections: hits, minGap: +minGap.toFixed(4) });
    };
    this.curtains.forEach((c, i) => check('curtain-' + i, c.mesh, new Set()));
    this.plants.forEach((p, i) => {
      check('plant-' + i + '-pot', p.potMesh, p.support);
      check('plant-' + i + '-leaves', p.leaves, p.support);
    });
    const allHits = rows.reduce((n, r) => n + r.intersections.length, 0);
    return { objects: rows.length, intersections: allHits, detail: rows };
  }

  screenAudit() {
    const cam = this.view.camera;
    const out = { shafts: null, dust: null, curtains: null, plants: null, lamp: null, window: null, panes: [] };
    const ub = new THREE.Box3();
    for (const s of this.shaftsInfo) ub.union(s.box);
    if (!ub.isEmpty()) out.shafts = this._projectBox(this._worldBox(ub), cam);
    for (const s of this.shaftsInfo) {
      const b = this._projectBox(this._worldBox(s.box), cam);
      if (b) out.panes.push(b);
    }
    const dust = this._dustScreenBounds();
    out.dust = dust ? dust.bbox : null;
    out.dustMaxPx = dust ? dust.maxPx : null;
    const cb = new THREE.Box3();
    for (const c of this.curtains) {
      c.mesh.geometry.computeBoundingBox();
      cb.union(c.mesh.geometry.boundingBox.clone().applyMatrix4(c.mesh.matrixWorld));
    }
    if (!cb.isEmpty()) out.curtains = this._projectBox(cb, cam);
    const pb = new THREE.Box3();
    for (const p of this.plants) {
      for (const m of [p.potMesh, p.leaves]) {
        m.geometry.computeBoundingBox();
        pb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
      }
    }
    if (!pb.isEmpty()) out.plants = this._projectBox(pb, cam);
    const L = this.room.anchors.lamp;
    out.lamp = this._projectBox(this._worldBox(new THREE.Box3(
      new V3(L.x - 0.4, 0.55, L.z - 0.4), new V3(L.x + 0.4, 1.05, L.z + 0.4))), cam);
    if (this.panes.length) {
      const wb = new THREE.Box3(
        new V3(this.panes[0].x0, this.panes[2].y0, this.panes[0].z - 0.02),
        new V3(this.panes[1].x1, this.panes[2].y1, this.panes[0].z + 0.02));
      out.window = this._projectBox(this._worldBox(wb), cam);
    }
    return out;
  }

  summary() {
    return {
      dust: { count: this.dustCount, maxPx: 4, kinds: { lamp: 200, moon: 280 } },
      shafts: { count: this.shaftsInfo.length, triangles: 56 * this.shaftsInfo.length },
      curtains: { count: this.curtains.length, periods: this.curtains.map((c) => c.period), ampPeak: 0.0098 },
      plants: { count: this.plants.length },
      draws: 1 + 1 + this.curtains.length + 1 + this.plants.length * 2,
    };
  }

  setEnabled(v) {
    this.enabled = !!v;
    this.group.visible = this.enabled;
    return this.enabled;
  }
  setDust(v) { this.dustPoints.visible = !!v; return this.dustPoints.visible; }
  setShafts(v) { this.shaftMesh.visible = !!v; return this.shaftMesh.visible; }
  setCurtains(v) { for (const c of this.curtains) c.mesh.visible = !!v; this.rodMesh.visible = !!v; return !!v; }
  setPlants(v) { for (const p of this.plants) p.group.visible = !!v; return !!v; }

  _installHooks() {
    const self = this;
    window.__lv04 = {
      get enabled() { return self.enabled; },
      stats: () => self.summary(),
      particles: () => self.dustAudit(),
      shafts: () => self.shaftAudit(),
      curtain: () => self.curtainAudit(),
      clearance: () => self.clearanceAudit(),
      screen: () => self.screenAudit(),
      flicker: () => self.room.rig.flickerInfo(),
      setEnabled: (v) => self.setEnabled(v),
      setDust: (v) => self.setDust(v),
      setShafts: (v) => self.setShafts(v),
      setCurtains: (v) => self.setCurtains(v),
      setPlants: (v) => self.setPlants(v),
    };
  }
}
