/* src-v2/three/heroes.js — LOOK-V2 hero props (LV-05).
 *
 * Replaces the v1 box proxies of the truck, the train, the five obstacle
 * classes and the two rescue toys with Blender-authored, toy-scale PBR GLBs
 * (assets-v2/heroes, metres, Y-up). The game nodes stay the source of truth:
 * every hero follows the same Node world matrices the renderer already uses,
 * so the simulation, colliders and hull contract are untouched.
 *
 * The parser is deliberately small: the hero kit is authored for this file
 * (node hierarchy, POSITION/NORMAL/COLOR_0, indices, metallic-roughness
 * factors, KHR_materials_emissive_strength). No skins, cameras, animations
 * or embedded images.
 */
import * as THREE from '../../assets-v2/vendor/three.module.js';

const U = 0.05;
const HERO_DIR = '../assets-v2/heroes/';
const HERO_DIR_ALT = 'assets-v2/heroes/';
/* LV-07: a shipped build pins one root (dist/v2, single file) so the page
 * never probes a path outside its own directory; the dev tree keeps the two
 * candidates it always had. */
const HERO_DIRS = (typeof window !== 'undefined' && window.__v2AssetRoot)
  ? [window.__v2AssetRoot + 'assets-v2/heroes/']
  : [HERO_DIR, HERO_DIR_ALT];

const _S = new THREE.Matrix4().makeScale(U, U, U);
const _SINV = new THREE.Matrix4().makeScale(1 / U, 1 / U, 1 / U);
const _m4 = new THREE.Matrix4();
const _v3 = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();

/* ------------------------------------------------------------------ GLB */
const CT = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };
const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function accessor(json, bin, idx, normalized = false) {
  const a = json.accessors[idx];
  const bv = json.bufferViews[a.bufferView] || {};
  const base = (bv.byteOffset || 0) + (a.byteOffset || 0);
  const n = NC[a.type] || 1;
  const ct = a.componentType;
  const sz = CT[ct];
  const stride = bv.byteStride || n * sz;
  const out = a.normalized || normalized ? new Float32Array(a.count * n) : new Float32Array(a.count * n);
  const norm = !!(a.normalized || normalized);
  const denom = ct === 5121 ? 255 : ct === 5123 ? 65535 : ct === 5120 ? 127 : ct === 5122 ? 32767 : 1;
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
        default: throw new Error('hero: componentType ' + ct);
      }
      if (norm && ct !== 5126) v = Math.max(ct === 5120 || ct === 5122 ? -1 : 0, v / denom);
      out[i * n + k] = v;
    }
  }
  return out;
}

function parseGLB(buffer) {
  const dv = new DataView(buffer);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('hero: bad GLB magic');
  const total = dv.getUint32(8, true);
  let off = 12, json = null, bin = null;
  while (off + 8 <= total) {
    const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, off + 8, len)));
    else if (type === 0x004e4942) bin = new DataView(buffer, off + 8, len);
    off += 8 + len;
  }
  if (!json || !bin) throw new Error('hero: missing GLB chunk');
  return { json, bin };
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

/* --------------------------------------------------------- hero materials */
function makeHeroMaterial(def, hasColor, lib) {
  const pbr = def.pbrMetallicRoughness || {};
  const f = pbr.baseColorFactor || [1, 1, 1, 1];
  const params = {
    color: new THREE.Color().setRGB(f[0], f[1], f[2], THREE.LinearSRGBColorSpace),
    metalness: pbr.metallicFactor !== undefined ? pbr.metallicFactor : 1,
    roughness: pbr.roughnessFactor !== undefined ? pbr.roughnessFactor : 1,
    vertexColors: hasColor,
  };
  const em = def.emissiveFactor;
  if (em && (em[0] || em[1] || em[2])) {
    params.emissive = new THREE.Color().setRGB(em[0], em[1], em[2], THREE.LinearSRGBColorSpace);
    const ext = (def.extensions || {}).KHR_materials_emissive_strength;
    params.emissiveIntensity = ext && ext.emissiveStrength ? ext.emissiveStrength : 1;
  }
  const mat = new THREE.MeshPhysicalMaterial(params);
  mat.name = def.name || 'MAT_hero__default';
  // clearcoat / sheen authored in Blender arrives as KHR extensions; they
  // are cosmetic, so keep them when present and ignore otherwise.
  const ext = def.extensions || {};
  if (ext.KHR_materials_clearcoat) {
    mat.clearcoat = ext.KHR_materials_clearcoat.clearcoatFactor || 0;
    mat.clearcoatRoughness = ext.KHR_materials_clearcoat.clearcoatRoughnessFactor || 0.1;
  }
  if (ext.KHR_materials_sheen) {
    mat.sheen = ext.KHR_materials_sheen.sheenColorFactor
      ? new THREE.Color().setRGB(ext.KHR_materials_sheen.sheenColorFactor[0],
        ext.KHR_materials_sheen.sheenColorFactor[1],
        ext.KHR_materials_sheen.sheenColorFactor[2], THREE.LinearSRGBColorSpace)
      : 0.4;
    mat.sheenRoughness = ext.KHR_materials_sheen.sheenRoughnessFactor || 0.4;
  }
  mat.userData.hero = true;
  addRim(mat, lib);
  return mat;
}

function addRim(mat, lib) {
  const u = { value: lib.rimStrength || 0 };
  const c = { value: new THREE.Color(0.36, 0.62, 0.85) };
  mat.userData.rimUniform = u;
  mat.userData.rimColor = c;
  mat.userData.heroRimApplied = true;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uHeroRim = u;
    shader.uniforms.uHeroRimColor = c;
    shader.fragmentShader = 'uniform float uHeroRim;\nuniform vec3 uHeroRimColor;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        if(uHeroRim > 0.001){
          float rf = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.6);
          totalEmissiveRadiance += uHeroRimColor * (rf * uHeroRim);
        }`,
      );
  };
  mat.needsUpdate = true;
  lib.rimMaterials.push({ mat, u, c });
}

function buildHeroTemplate(json, bin, lib, meta = {}) {
  const mats = (json.materials || []).map((def, i) => {
    const prims = [];
    for (const mesh of json.meshes || []) for (const p of mesh.primitives || []) {
      if ((p.material || 0) === i) prims.push(p);
    }
    const hasColor = prims.some((p) => p.attributes.COLOR_0 !== undefined);
    return makeHeroMaterial(def, hasColor, lib);
  });
  const nodes = new Map();
  const root = new THREE.Group();
  root.name = 'hero-root';
  let tris = 0, meshes = 0;

  const buildNode = (ni) => {
    const n = json.nodes[ni];
    const g = new THREE.Group();
    g.name = n.name || ('node_' + ni);
    if (n.matrix) g.applyMatrix4(nodeMatrix(n));
    else {
      if (n.translation) g.position.fromArray(n.translation);
      if (n.rotation) g.quaternion.fromArray(n.rotation);
      if (n.scale) g.scale.fromArray(n.scale);
    }
    if (n.mesh !== undefined) {
      const mesh = json.meshes[n.mesh];
      for (const prim of mesh.primitives || []) {
        const pos = accessor(json, bin, prim.attributes.POSITION);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        if (prim.attributes.NORMAL !== undefined) {
          geo.setAttribute('normal', new THREE.BufferAttribute(accessor(json, bin, prim.attributes.NORMAL), 3));
        }
        if (prim.attributes.COLOR_0 !== undefined) {
          const ncomp = json.accessors[prim.attributes.COLOR_0].type === 'VEC4' ? 4 : 3;
          const col = accessor(json, bin, prim.attributes.COLOR_0, true);
          geo.setAttribute('color', new THREE.BufferAttribute(col, ncomp));
        }
        if (prim.indices !== undefined) {
          const idx = accessor(json, bin, prim.indices);
          const arr = new Uint32Array(idx.length);
          for (let i = 0; i < idx.length; i++) arr[i] = idx[i];
          geo.setIndex(new THREE.BufferAttribute(arr, 1));
          tris += idx.length / 3;
        } else {
          tris += pos.length / 9;
        }
        if (!geo.getAttribute('normal')) geo.computeVertexNormals();
        geo.computeBoundingSphere();
        const material = mats[prim.material || 0] || makeHeroMaterial({}, false, lib);
        const m = new THREE.Mesh(geo, material);
        m.name = (n.name || 'mesh') + '_prim' + meshes;
        m.castShadow = true;
        m.receiveShadow = true;
        m.userData.hero = true;
        g.add(m);
        meshes++;
      }
    }
    nodes.set(g.name, g);
    for (const ci of n.children || []) g.add(buildNode(ci));
    return g;
  };

  // Obstacles are authored with their readable face on +Z, but the sim sets
  // node.rot = route heading, which maps local +Z to the travel direction:
  // the player would see the back of every prop. `yaw: 180` in the manifest
  // spins the content (not the root, whose transform the sim owns) so the
  // cover, the letters and the flame face the incoming truck.
  const content = new THREE.Group();
  content.name = 'hero-content';
  if (meta.yaw) content.rotation.y = THREE.MathUtils.degToRad(meta.yaw);
  root.add(content);
  for (const ni of json.scenes[json.scene || 0].nodes) content.add(buildNode(ni));
  root.userData.hero = true;
  return { root, nodes, tris, meshes, materials: mats };
}

/* ------------------------------------------------------------------ lib */
export class HeroLibrary {
  constructor(view) {
    this.view = view;
    this.ready = false;
    this.error = null;
    this.templates = new Map();
    this.assets = {};
    this.instances = [];
    this.byActor = new WeakMap();
    this.rimMaterials = [];
    this.rimStrength = 0;
    this.outline = false;
    this.outlinePx = 1.6;
    this.shells = [];
    this.contactShadows = [];
    this.hidden = new Set();
    this.hiddenAll = false;
    this.stats = { heroDraws: 0, heroTris: 0, shells: 0, contact: 0 };
    this._shadowTex = null;
    this._shadowMat = null;
    this._shellMat = null;
    // A/B switches for the LV-05 outline/rim decision. Defaults keep the
    // night look clean; captures flip them explicitly.
    const q = new URLSearchParams(location.search);
    this.rimStrength = q.get('rim') === '1' ? 0.28 : 0;
    this.outline = q.get('outline') === 'shell';
    this.outlinePx = q.get('outlinePx') ? Number(q.get('outlinePx')) : 1.6;
    if (this.outline) this.initShellMaterial();
  }

  async load() {
    try {
      let res = null;
      for (const rel of HERO_DIRS) {
        try {
          const u = new URL(rel + 'manifest.json', location.href);
          const r = await fetch(u, { cache: 'no-store' });
          if (r.ok) { res = await r.json(); break; }
        } catch (e) { /* try the next path */ }
      }
      if (!res) throw new Error('hero: manifest not found');
      this.manifest = res;
      await Promise.all(Object.entries(res.assets || {}).map(async ([name, meta]) => {
        let buf = null;
        for (const rel of HERO_DIRS) {
          try {
            const u = new URL(rel + meta.file, location.href);
            const r = await fetch(u, { cache: 'no-store' });
            if (r.ok) { buf = await r.arrayBuffer(); break; }
          } catch (e) { /* try next */ }
        }
        if (!buf) throw new Error('hero: missing ' + meta.file);
        const { json, bin } = parseGLB(buf);
        this.templates.set(name, buildHeroTemplate(json, bin, this, meta));
        this.assets[name] = meta;
      }));
      this.initShadows();
      this.ready = true;
      this.expose();
      return true;
    } catch (e) {
      this.error = String((e && e.stack) || e);
      console.error('[LOOK-V2] hero props failed:', e);
      this.expose();
      return false;
    }
  }

  expose() {
    window.__lv05 = {
      ready: this.ready,
      error: this.error,
      assets: this.assets,
      rim: this.rimStrength,
      outline: this.outline,
      outlinePx: this.outlinePx,
      shells: this.shells.length,
      stats: this.stats,
      manifest: this.manifest || null,
      setRim: (on, strength = 0.28) => this.setRim(on, strength),
      setOutline: (on, px = this.outlinePx) => this.setOutline(on, px),
      setVisibleAll: (on) => this.setVisibleAll(on),
      // LV-05b: isolate one asset for the class close-ups (and only that one).
      setOnly: (assetName) => { this.onlyAsset = assetName || null; },
      setOnlyActor: (actor) => { this.onlyActor = actor || null; },
      setContact: (opacity) => {
        if (this._shadowMat) this._shadowMat.opacity = opacity;
        return this._shadowMat ? this._shadowMat.opacity : 0;
      },
      boxes: () => this.boxes(),
      contactAudit: () => this.contactAudit(),
      ballCheck: () => this.ballCheck(),
      heroTris: () => {
        let t = 0;
        for (const inst of this.instances) {
          if (!inst.root.visible) continue;
          inst.root.traverse((o) => {
            if (o.isMesh && o.userData.hero && !o.userData.shell) {
              t += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
            }
          });
        }
        return Math.round(t);
      },
    };
  }

  /* -------------------------------------------------------------- shadows */
  initShadows() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(0,0,0,0.92)');
    grad.addColorStop(0.45, 'rgba(0,0,0,0.55)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.NoColorSpace;
    this._shadowTex = tex;
    this._shadowMat = new THREE.MeshBasicMaterial({
      map: tex, color: 0x000000, transparent: true, opacity: 0.62,
      depthWrite: false, depthTest: true, side: THREE.DoubleSide,
    });
    this._shadowGeo = new THREE.PlaneGeometry(1, 1);
  }

  makeBlob(w, d, y, heading, order = 5) {
    const grp = new THREE.Group();
    const mesh = new THREE.Mesh(this._shadowGeo, this._shadowMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.scale.set(w, d, 1);
    mesh.renderOrder = order;
    mesh.frustumCulled = true;
    grp.add(mesh);
    grp.rotation.y = heading || 0;
    grp.position.y = y;
    grp.userData.hero = true;
    grp.userData.blob = mesh;
    this.view.scene.add(grp);
    this.contactShadows.push(grp);
    return grp;
  }

  /* -------------------------------------------------------------- shells */
  initShellMaterial() {
    this._shellMat = new THREE.ShaderMaterial({
      uniforms: {
        uPx: { value: this.outlinePx },
        uScale: { value: 2 * Math.tan(THREE.MathUtils.degToRad(25)) / 720 },
        uColor: { value: new THREE.Color(0.015, 0.02, 0.035) },
      },
      vertexShader: `
        uniform float uPx;
        uniform float uScale;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          mv.xyz += n * (uPx * uScale * max(0.001, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 uColor;
        void main(){ gl_FragColor = vec4(uColor, 1.0); }`,
      side: THREE.BackSide,
      depthWrite: true,
      transparent: false,
    });
  }

  syncShellScale() {
    if (!this._shellMat) return;
    const cam = this.view.camera;
    const h = this.view.canvas.height / Math.max(1, this.view.renderer.getPixelRatio());
    this._shellMat.uniforms.uScale.value =
      (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2)) / Math.max(1, h);
    this._shellMat.uniforms.uPx.value = this.outlinePx;
  }

  addShellsFor(inst) {
    if (!this.outline) return;
    inst.root.traverse((o) => {
      if (!o.isMesh || !o.userData.hero || o.userData.shell) return;
      const shell = new THREE.Mesh(o.geometry, this._shellMat);
      shell.name = o.name + '_shell';
      shell.userData.hero = true;
      shell.userData.shell = true;
      shell.castShadow = false;
      shell.receiveShadow = false;
      shell.renderOrder = (o.renderOrder || 0) - 1;
      o.parent.add(shell);
      // sibling at the same local transform
      shell.position.copy(o.position);
      shell.quaternion.copy(o.quaternion);
      shell.scale.copy(o.scale);
      shell.matrixAutoUpdate = true;
      this.shells.push(shell);
    });
  }

  removeShells() {
    for (const s of this.shells) {
      if (s.parent) s.parent.remove(s);
    }
    this.shells.length = 0;
  }

  setOutline(on, px = 1.6) {
    this.outline = !!on;
    this.outlinePx = px;
    this.removeShells();
    if (this.outline) {
      if (!this._shellMat) this.initShellMaterial();
      for (const inst of this.instances) this.addShellsFor(inst);
    }
    this.expose();
  }

  // Reference capture for the silhouette gate: hide every hero (and its
  // contact blob) so the same camera pose renders the room without them.
  setVisibleAll(on) {
    this.hiddenAll = !on;
    for (const inst of this.instances) {
      inst.root.visible = !!on && inst.root.visible;
      if (inst.blob) inst.blob.visible = !!on && inst.blob.visible;
    }
    this.expose();
  }

  setRim(on, strength = 0.28) {
    this.rimStrength = on ? strength : 0;
    for (const m of this.rimMaterials) m.u.value = this.rimStrength;
    this.expose();
  }

  /* -------------------------------------------------------------- evidence */
  // Screen-space boxes and the drawn-ball contract, for the LV-05 gate.
  // Box3/Vector3 come from the module import; nothing here touches gameplay.
  boxes() {
    const cam = this.view.camera;
    const el = this.view.renderer.domElement;
    const w = el.width, h = el.height;
    const out = { w, h };
    const b = new THREE.Box3();
    const v = new THREE.Vector3();
    const measure = (roots) => {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, n = 0;
      for (const r of roots) {
        if (!r.visible) continue;
        b.setFromObject(r);
        if (b.isEmpty()) continue;
        // A root behind the camera projects to mirrored nonsense; skip it
        // so a class box never spans the screen because of an off-stage twin.
        // Test every corner in view space: one corner behind the near plane
        // is enough to blow the projected rect up to the whole viewport.
        let behind = false;
        for (let i = 0; i < 8; i++) {
          v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y,
            i & 4 ? b.max.z : b.min.z).applyMatrix4(cam.matrixWorldInverse);
          if (v.z > -0.02) { behind = true; break; }
        }
        if (behind) continue;
        n++;
        for (let i = 0; i < 8; i++) {
          v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y,
            i & 4 ? b.max.z : b.min.z).project(cam);
          const px = (v.x * 0.5 + 0.5) * w, py = (-v.y * 0.5 + 0.5) * h;
          minX = Math.min(minX, px); maxX = Math.max(maxX, px);
          minY = Math.min(minY, py); maxY = Math.max(maxY, py);
        }
      }
      if (!n) return null;
      const x0 = Math.max(0, Math.min(w - 1, Math.floor(minX)));
      const y0 = Math.max(0, Math.min(h - 1, Math.floor(minY)));
      const x1 = Math.max(0, Math.min(w - 1, Math.ceil(maxX)));
      const y1 = Math.max(0, Math.min(h - 1, Math.ceil(maxY)));
      return { x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) };
    };
    const byKind = (k) => this.instances.filter((i) => i.kind === k && i.root.visible);
    out.truck = measure(byKind('car').map((i) => i.root));
    out.train = measure(byKind('train').map((i) => i.root));
    // LV-05b: one rect per obstacle class + the rescue toys. The legibility
    // gate measures each class in its own box, not the union of the level.
    out.obstacles = {};
    for (const kind of ['roadblock', 'barrier', 'widewall', 'blockade', 'drums']) {
      const roots = byKind('obstacle')
        .filter((i) => i.assetName === 'obstacle-' + kind).map((i) => i.root);
      const r = measure(roots);
      if (r) out.obstacles[kind] = { ...r, instances: roots.length };
    }
    out.rescues = measure(byKind('rescue').map((i) => i.root));
    // Per-instance rects (in front of the camera only). The 1 s frame is a
    // union of five roadblocks spread over the room; the legibility gate
    // wants the instance the player is looking at, not that union.
    out.list = [];
    for (const inst of this.instances) {
      if (inst.kind !== 'obstacle' && inst.kind !== 'rescue') continue;
      if (!inst.root.visible) continue;
      const rect = measure([inst.root]);
      if (!rect) continue;
      const d = cam.position.distanceTo(inst.root.getWorldPosition(new THREE.Vector3()));
      out.list.push({ asset: inst.assetName, kind: inst.kind, rect, dist: +d.toFixed(3) });
    }
    delete out.w; delete out.h;
    out.canvas = { w, h };
    return out;
  }

  contactAudit() {
    const wp = new THREE.Vector3();
    const out = [];
    for (const g of this.contactShadows) {
      const m = g.userData.blob;
      if (!m || !g.visible) continue;
      g.getWorldPosition(wp);
      out.push({
        x: +wp.x.toFixed(4), y: +wp.y.toFixed(4), z: +wp.z.toFixed(4),
        w: +(m.scale.x * 1).toFixed(4), d: +(m.scale.y * 1).toFixed(4),
        opacity: m.material.opacity,
        visible: m.visible,
      });
    }
    return out;
  }

  ballCheck() {
    const inst = this.instances.find((i) => i.kind === 'car' && i.root.visible);
    if (!inst) return null;
    const chain = inst.nodes.get('chain');
    if (!chain) return null;
    // the ball is a child of the chain at (0,-1.5,0) game units, radius .74,
    // exactly like the v1 mesh; transform the point through the same
    // matrixWorld the renderer uses (no quaternion decomposition drift).
    const hero = new THREE.Vector3(0, -1.5 * U, 0).applyMatrix4(chain.matrixWorld);
    let drawn = null;
    try { drawn = (typeof ballDrawnPos === 'function') ? ballDrawnPos() : null; } catch (e) { drawn = null; }
    const car = this.view.lastState && this.view.lastState.actors ? this.view.lastState.actors.car : null;
    const hull = car ? Math.hypot(hero.x - car.pos[0] * U, hero.z - car.pos[2] * U) : null;
    let delta = null;
    if (drawn) delta = Math.hypot(hero.x - drawn[0] * U, hero.y - drawn[1] * U, hero.z - drawn[2] * U);
    return {
      hero: [+hero.x.toFixed(4), +hero.y.toFixed(4), +hero.z.toFixed(4)],
      drawn: drawn ? [+drawn[0].toFixed(4), +drawn[1].toFixed(4), +drawn[2].toFixed(4)] : null,
      deltaDrawn: delta === null ? null : +delta.toFixed(4),
      hullDist: hull === null ? null : +hull.toFixed(4),
    };
  }

  /* ------------------------------------------------------------ instances */
  createInstance(assetName, actor, kind) {
    const t = this.templates.get(assetName);
    if (!t) return null;
    const root = t.root.clone(true);
    root.name = 'hero-' + assetName;
    root.userData.hero = true;
    // clone materials per instance only where a tint is needed
    if (assetName === 'train-wagon') {
      root.traverse((o) => {
        if (!o.isMesh) return;
        const mat = o.material;
        if (mat && /MAT_hero_body__tint/.test(mat.name)) {
          const c = mat.clone();
          c.color.setHex(0xffffff, THREE.LinearSRGBColorSpace);
          c.vertexColors = true;
          c.userData.hero = true;
          addRim(c, this);
          o.material = c;
        }
      });
    }
    const nodes = new Map();
    root.traverse((o) => { if (o.name) nodes.set(o.name, o); });
    const inst = { assetName, actor, kind, root, nodes, tinted: assetName === 'train-wagon' };
    this.view.scene.add(root);
    this.instances.push(inst);
    this.byActor.set(actor, inst);
    this.addShellsFor(inst);
    return inst;
  }

  setTint(inst, hex) {
    if (!inst.tinted) return;
    inst.root.traverse((o) => {
      if (!o.isMesh) return;
      const mat = o.material;
      if (mat && /MAT_hero_body__tint/.test(mat.name)) {
        mat.color.setHex(hex, THREE.SRGBColorSpace);
      }
    });
  }

  /* --------------------------------------------------------- node sync */
  applyLocal(obj, node, scale = true) {
    if (!obj || !node) return;
    obj.position.set(node.pos[0] * U, node.pos[1] * U, node.pos[2] * U);
    _e.set(node.rot[0], node.rot[1], node.rot[2], 'ZYX');
    obj.quaternion.setFromEuler(_e);
    if (scale) {
      const s = node.scl || [1, 1, 1];
      obj.scale.set(s[0], s[1], s[2]);
    }
  }

  applyWorld(obj, node) {
    if (!obj || !node) return;
    const w = node.world;
    _m4.fromArray(w);
    _v3.setFromMatrixPosition(_m4).multiplyScalar(U);
    _q.setFromRotationMatrix(_m4);
    const s = _m4.getMaxScaleOnAxis();
    obj.position.copy(_v3);
    obj.quaternion.copy(_q);
    obj.scale.setScalar(s);
  }

  hiddenFor(actor) {
    // Collect the v1 meshes that the hero currently replaces.
    const hide = [];
    // A v1 prop part can own child meshes (drum heads, caps). Hiding the
    // parent alone left them drawing under the hero: push the whole subtree.
    const pushTree = (n) => {
      if (!n) return;
      if (n.geo) hide.push(n);
      for (const c of n.children || []) pushTree(c);
    };
    if (actor.kind === 'car' || actor.kind === 'train') {
      const walk = (n) => {
        if (!n) return;
        if (n.geo && n !== actor.locator) hide.push(n);
        for (const c of n.children || []) walk(c);
      };
      walk(actor.node);
      return hide;
    }
    if (actor.kind === 'obstacle') {
      const o = actor.obj;
      if (o.kind === 'blockade' && o.layers) {
        for (const L of o.layers) if (!L.down && L.debris) for (const d of L.debris) pushTree(d.m);
      } else if (o.kind === 'widewall' && o.sections) {
        for (const S of o.sections) if (!S.down && S.debris) for (const d of S.debris) pushTree(d.m);
      } else if (o.standing && o.debris) {
        for (const d of o.debris) pushTree(d.m);
      }
      return hide;
    }
    if (actor.kind === 'rescue') {
      pushTree(actor.node);
      return hide;
    }
    return hide;
  }

  hideV1(list) {
    const map = this.view.meshMap;
    for (const m of list) {
      const o = map.get(m);
      if (!o) continue;
      o.visible = false;
      // the hero shell casts; a hidden proxy still costs a shadow draw
      o.castShadow = false;
    }
  }

  /* ------------------------------------------------------------- sync */
  sync(state) {
    if (!this.ready) return;
    this.view.lastState = state;
    const actors = state && state.actors;
    if (!actors) return;
    const v = this.view;
    const active = new Set();
    const heroDraws = { n: 0 };

    const syncTruck = () => {
      const car = actors.car;
      const obj = actors.carObj;
      if (!car || !obj || !obj.root) return;
      let inst = this.byActor.get(obj);
      if (!inst) inst = this.createInstance('truck', obj, 'car');
      if (!inst) return;
      active.add(inst);
      inst.root.visible = !!actors.carVisible;
      this.applyWorld(inst.root, obj.root);
      this.applyLocal(inst.nodes.get('body'), obj.body);
      const arm = obj.arm || {};
      this.applyLocal(inst.nodes.get('arm_yaw'), arm.yaw);
      this.applyLocal(inst.nodes.get('arm_pitch'), arm.pitch);
      this.applyLocal(inst.nodes.get('chain'), arm.chain);
      // contact shadow follows the root at ground height
      if (!inst.blob) {
        inst.blob = this.makeBlob(3.0 * U, 5.1 * U, 0.002, 0, 5);
      }
      const gy = (typeof actors.groundAt === 'function')
        ? actors.groundAt(car.pos[0], car.pos[2]) : car.pos[1];
      inst.blob.visible = inst.root.visible;
      inst.blob.position.set(car.pos[0] * U, gy * U + 0.0015, car.pos[2] * U);
      inst.blob.rotation.y = car.heading || 0;
      this.hideV1(this.hiddenFor({ kind: 'car', node: obj.root, locator: obj.locator }));
    };

    const syncTrain = () => {
      const list = actors.train || [];
      for (let i = 0; i < list.length; i++) {
        const car = list[i];
        if (!car || !car.root) continue;
        let inst = this.byActor.get(car);
        if (!inst) {
          inst = this.createInstance(i === 0 ? 'train-loco' : 'train-wagon', car, 'train');
          if (inst && i > 0) {
            const cols = [0x2e9e6b, 0xf06a8a, 0x9b7ed9];
            this.setTint(inst, cols[(i - 1) % 3]);
            const cargo = inst.nodes.get('cargo');
            if (cargo) cargo.visible = (i === 3);
          }
        }
        if (!inst) continue;
        active.add(inst);
        inst.root.visible = !!actors.trainVisible;
        this.applyWorld(inst.root, car.root);
        this.applyLocal(inst.nodes.get('body'), car.body);
        if (!inst.blob) inst.blob = this.makeBlob(2.9 * U, 5.9 * U, 0.0, 0, 5);
        const gy = (typeof actors.groundAt === 'function') ? actors.groundAt(car.x, car.z) : car.root.pos[1];
        inst.blob.visible = inst.root.visible;
        inst.blob.position.set(car.root.pos[0] * U, gy * U + 0.0015, car.root.pos[2] * U);
        inst.blob.rotation.y = (car.heading || 0);
        this.hideV1(this.hiddenFor({ kind: 'train', node: car.root }));
      }
    };

    const syncObstacles = () => {
      const list = actors.obstacles || [];
      // M5-01: a room may skin a class with its own PBR asset (the playroom's
      // big toy drum stands in for the storybook `barrier`). The collider and
      // the class stay the shared ones; only the GLB changes.
      const roomHero = this.view.roomV2 && this.view.roomV2.entry
        && this.view.roomV2.entry.heroes && this.view.roomV2.entry.heroes.obstacles;
      for (const o of list) {
        if (!o || !o.node) continue;
        const asset = (roomHero && roomHero[o.kind]) || ('obstacle-' + o.kind);
        let inst = this.byActor.get(o);
        if (!inst) inst = this.createInstance(asset, o, 'obstacle');
        if (!inst) continue;
        active.add(inst);
        this.applyWorld(inst.root, o.node);
        const alive = !!o.standing;
        inst.root.visible = alive;
        if (o.kind === 'blockade' && o.layers) {
          // game order: top, middle, base -> GLB names layer_top/mid/base
          const map = [['layer_top', o.layers[0]], ['layer_mid', o.layers[1]], ['layer_base', o.layers[2]]];
          for (const [name, L] of map) {
            const n = inst.nodes.get(name);
            if (n) n.visible = !!L && !L.down;
          }
          inst.root.visible = alive || (o.layers || []).some((L) => !L.down);
        } else if (o.kind === 'widewall' && o.sections) {
          for (let i = 0; i < 3; i++) {
            const n = inst.nodes.get('section_' + i);
            if (n) n.visible = !(o.sections[i] && o.sections[i].down);
          }
          inst.root.visible = alive || (o.sections || []).some((S) => !S.down);
        }
        this.hideV1(this.hiddenFor({ kind: 'obstacle', obj: o }));
      }
    };

    const syncRescues = () => {
      const list = actors.rescues || [];
      for (const r of list) {
        if (!r || !r.node) continue;
        let inst = this.byActor.get(r);
        if (!inst) inst = this.createInstance('rescue-toy', r, 'rescue');
        if (!inst) continue;
        active.add(inst);
        inst.root.visible = !!r.node.visible && !r.done;
        this.applyWorld(inst.root, r.node);
        const toy = inst.nodes.get('toy');
        if (toy && r.toy) {
          toy.rotation.y = r.toy.rot[1] || 0;
        }
        this.hideV1(this.hiddenFor({ kind: 'rescue', node: r.node }));
      }
    };

    syncTruck();
    syncTrain();
    syncObstacles();
    syncRescues();

    for (const inst of this.instances) {
      if (!active.has(inst)) {
        inst.root.visible = false;
        if (inst.blob) inst.blob.visible = false;
      }
    }
    if (this.onlyAsset) {
      for (const inst of this.instances) {
        if (inst.assetName !== this.onlyAsset) {
          inst.root.visible = false;
          if (inst.blob) inst.blob.visible = false;
        }
      }
    }
    if (this.onlyActor) {
      for (const inst of this.instances) {
        if (inst.actor !== this.onlyActor) {
          inst.root.visible = false;
          if (inst.blob) inst.blob.visible = false;
        }
      }
    }
    if (this.hiddenAll) {
      for (const inst of this.instances) {
        inst.root.visible = false;
        if (inst.blob) inst.blob.visible = false;
      }
    }

    // count hero draws + tris for the gate
    let draws = 0, tris = 0;
    for (const inst of this.instances) {
      if (!inst.root.visible) continue;
      inst.root.traverse((o) => {
        if (!o.isMesh || !o.visible) return;
        draws++;
        if (!o.userData.shell) {
          tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
        }
      });
    }
    this.stats.heroDraws = draws;
    this.stats.heroTris = Math.round(tris);
    this.stats.shells = this.shells.length;
    this.stats.contact = this.contactShadows.filter((b) => b.visible).length;
    if (window.__lv05) {
      window.__lv05.stats.heroDraws = draws;
      window.__lv05.stats.heroTris = Math.round(tris);
      window.__lv05.stats.shells = this.shells.length;
      window.__lv05.stats.contact = this.stats.contact;
      window.__lv05.shells = this.shells.length;
    }
    if (this.outline) this.syncShellScale();
  }
}
