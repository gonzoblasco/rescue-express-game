/* src-v2/three/view.js — LOOK-V2 three.js r187 render backend (LV-01).
 *
 * Owns the WebGLRenderer, Scene, Camera, the provisional light rig (one key
 * with a shadow map + hemisphere), the Node/Mesh mirror and the dust Points.
 * It never mutates the simulation: it reads node.pos/rot/scl/visible and the
 * world matrices the game already computes, and draws.
 *
 * Units: the game is in v1 simulation units (1 u = 5 cm); three works in
 * metres. The one conversion is a uniform 0.05 applied at the object matrix
 * (M = S * node.world) and at the camera/lights. Geometry stays in sim units
 * so bounding volumes and the game's own math are untouched.
 *
 * projM/viewM returned to the game are in SIM units: viewSim = viewMeters *
 * S(0.05). projectToScreen/updateAimTarget keep passing sim coordinates.
 */
import * as THREE from '../../assets-v2/vendor/three.module.js';
import { PostPipeline } from './post.js';
import { HeroLibrary } from './heroes.js';

const U = 0.05;
const _SCALE = new THREE.Matrix4().makeScale(U, U, U);
const _tmpColor = new THREE.Color();

function srgbRGB(r, g, b, out) { return out.setRGB(r, g, b, THREE.SRGBColorSpace); }
function srgbHex(hex, out) { return out.setHex(hex >>> 0, THREE.SRGBColorSpace); }

function roughnessOf(m) {
  if (m.steel) return 0.28;
  if (typeof m.shine === 'number') return THREE.MathUtils.clamp(1 - m.shine, 0.08, 1);
  return 0.75;
}

export class ThreeView {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.cfg = (typeof window !== 'undefined' && window.__lookConfig) || opts.config || null;
    this.quality = 2;
    this.contextLost = false;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      preserveDrawingBuffer: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // LV-03: one tone map only, at the end of the post chain (ACES).
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap; // r187 removed PCFSoft
    this.renderer.info.autoReset = false;
    this.gl = this.renderer.getContext();

    this.scene = new THREE.Scene();
    this.root = new THREE.Group();
    this.root.name = 'game-mirror';
    this.scene.add(this.root);

    this.camera = new THREE.PerspectiveCamera(50, 1, .45 * U, 600 * U);
    this.camera.rotation.order = 'XYZ';
    this.camera.layers.enable(0);
    // LV-05c: this camera enables layer 1 for the noSun meshes, but layer
    // membership does NOT exempt an object from a light in three — the
    // renderer tests light.layers against the *camera*, and the shader loops
    // over every light in the render state. Per-receiver exclusion has to be
    // done in the material (see PLASTER_VERT_MASK in materials.js).

    const shadowDist = ((this.cfg && this.cfg.art && this.cfg.art.shadowDist) || 55) * U;
    this.key = new THREE.DirectionalLight(0xffffff, 2.2);
    this.key.castShadow = true;
    this.key.layers.set(0); // camera-layer visibility only, not a per-object mask
    const sh = this.key.shadow;
    sh.mapSize.set(2048, 2048);
    sh.camera.left = -shadowDist;
    sh.camera.right = shadowDist;
    sh.camera.top = shadowDist;
    sh.camera.bottom = -shadowDist;
    sh.camera.near = 0.05;
    sh.camera.far = 20;
    sh.camera.updateProjectionMatrix();
    sh.bias = -0.0005;
    sh.normalBias = 0.02; // metres; LV-02 re-tunes with the real room
    this.scene.add(this.key);
    this.scene.add(this.key.target);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.35);
    this.hemi.layers.enable(1); // kept for symmetry; illumination is not layered
    this.scene.add(this.hemi);

    this.fog = new THREE.Fog(0x000000, 500 * U, 1000 * U);
    this.scene.fog = this.fog;
    this.bg = new THREE.Color(0x000000);
    this.scene.background = this.bg;

    this.desatUniform = { value: 0 };
    this.meshMap = new Map();   // game Mesh -> THREE mirror
    this.geoCache = new WeakMap(); // GeoData -> BufferGeometry
    this.frame = 0;
    this.renderMs = 0;

    this._viewSim = new THREE.Matrix4();
    this._proj = new Float32Array(16);
    this._view = new Float32Array(16);

    this.initDust();

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
    }, false);
    canvas.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
    }, false);

    // The test bank calls window.__lookView.render() with no arguments to
    // measure the real frame path; route it through the game facade.
    this.onRenderRequest = null;

    // LV-03 cinematic post: HDR scene capture -> bloom -> DOF -> grade.
    this.post = new PostPipeline(this.renderer, this.scene, this.camera);
    // LV-05 hero props: loaded after the backend exists; the game builds its
    // own actors as levels load, so this library binds by actor identity.
    this.heroes = new HeroLibrary(this);
    this.heroes.load();
    this._lastRenderAt = 0;
    this._frameDts = [];
    this._autoChecked = false;
    this.autoCap = 2;

    this.resize();
  }

  /* ------------------------------------------------------------------ */
  /* Canvas / camera                                                     */
  /* ------------------------------------------------------------------ */
  resize() {
    const q = this.cfg && this.cfg.quality;
    const pr = Math.min(window.devicePixelRatio || 1, (q && q.pixelRatio && q.pixelRatio[this.quality]) || 2);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.camera.aspect = this.canvas.width / Math.max(1, this.canvas.height);
    this.camera.updateProjectionMatrix();
    if (this.post) {
      this.post.setQuality(this.quality);
      this.post.setSize(window.innerWidth, window.innerHeight, pr);
    }
  }

  setQuality(q) {
    q = Math.max(0, Math.min(2, q | 0));
    const changed = q !== this.quality;
    this.quality = q;
    if (changed) this.resize();
    // M-02 defect D1: always push the tier to the room rig. The old early
    // return made q === quality a no-op, which is exactly the boot case
    // (quality 2, saved 2): lampSpot.castShadow stayed false for the run.
    this.applyQuality();
  }

  applyQuality() {
    if (this.roomV2 && this.roomV2.rig && this.roomV2.rig.setQuality) {
      this.roomV2.rig.setQuality(this.quality);
    }
  }

  /* Conservative tier fallback from BUILD-PLAN §2.5: if the first ~3 s of
   * frames (180) sit above 20 ms, drop one tier. High is the default; this
   * never upgrades and never touches the user's saved setting. */
  _autoTier(dt) {
    if (this._autoChecked || !dt) return;
    this._frameDts.push(dt * 1000);
    if (this._frameDts.length < 180) return;
    this._autoChecked = true;
    const sorted = this._frameDts.slice().sort((a, b) => a - b);
    const median = sorted[sorted.length >> 1];
    if (median > 20 && this.autoCap > 0) {
      this.autoCap -= 1;
      this.setQuality(Math.min(this.quality, this.autoCap));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Geometry                                                            */
  /* ------------------------------------------------------------------ */
  getGeometry(g) {
    let bg = this.geoCache.get(g);
    if (bg) return bg;
    bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.BufferAttribute(g.positions, 3));
    if (g.normals) bg.setAttribute('normal', new THREE.BufferAttribute(g.normals, 3));
    const bb = g.bounds || g.bb;
    if (bb && Number.isFinite(bb.min[0])) {
      bg.boundingBox = new THREE.Box3(
        new THREE.Vector3(bb.min[0], bb.min[1], bb.min[2]),
        new THREE.Vector3(bb.max[0], bb.max[1], bb.max[2]),
      );
      const c = new THREE.Vector3()
        .addVectors(bg.boundingBox.min, bg.boundingBox.max)
        .multiplyScalar(0.5);
      bg.boundingSphere = new THREE.Sphere(c, bg.boundingBox.max.distanceTo(c));
    } else {
      bg.computeBoundingBox();
      bg.computeBoundingSphere();
    }
    this.geoCache.set(g, bg);
    return bg;
  }

  /* Floor UVs: same formula as the v1 fragment shader, evaluated on the
   * (identity-transformed) painted-floor mesh. uv = .5 + (xz - centre) *
   * scale / (2*half). flipY=false on the CanvasTexture keeps v=0 at the
   * canvas top row, matching v1's no-flip upload. */
  ensureFloorUV(g, m) {
    if (g.getAttribute('uv') || !m.floorMap) return;
    const map = m.floorMap; // [scale, centreX, centreZ, half]
    const pos = g.getAttribute('position');
    const uv = new Float32Array(pos.count * 2);
    const k = map[0] / (2 * map[3]);
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = 0.5 + (pos.getX(i) - map[1]) * k;
      uv[i * 2 + 1] = 0.5 + (pos.getZ(i) - map[2]) * k;
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  }

  /* ------------------------------------------------------------------ */
  /* Materials                                                           */
  /* ------------------------------------------------------------------ */
  createMaterial(m) {
    const alpha = (m.alpha !== undefined) ? m.alpha : 1;
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: roughnessOf(m),
      metalness: m.steel ? 0.65 : 0, // no PMREM yet; keep metals readable
      transparent: alpha < 1,
      opacity: alpha,
      depthWrite: alpha >= 1,
      side: THREE.FrontSide,
      polygonOffset: !!m.flatLayer,
      polygonOffsetFactor: m.flatLayer ? -0.05 * m.flatLayer : 0,
      polygonOffsetUnits: m.flatLayer ? -2 * m.flatLayer : 0,
    });
    mat.renderOrder = alpha < 1 ? 1000 : (m.floorTex ? -1 : (m.flatLayer || 0));
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uDesat = this.desatUniform;
      shader.fragmentShader = 'uniform float uDesat;\n' + shader.fragmentShader.replace(
        '#include <colorspace_fragment>',
        `#include <colorspace_fragment>
        if(uDesat>.001){ float g=dot(gl_FragColor.rgb,vec3(.299,.587,.114));
          gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(vec3(g),vec3(.32,.5,.52)*g*1.7,.45),uDesat); }`,
      );
    };
    return mat;
  }

  syncMesh(m) {
    let o = this.meshMap.get(m);
    const gd = m.geo;
    if (!o) {
      const geo = this.getGeometry(gd);
      if (gd.lines) {
        o = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffffff }));
        o.renderOrder = 0;
      } else {
        o = new THREE.Mesh(geo, this.createMaterial(m));
        if (m.floorTex) this.ensureFloorUV(geo, m);
      }
      o.matrixAutoUpdate = false;
      o.frustumCulled = true;
      o.userData.mesh = m;
      this.root.add(o);
      this.meshMap.set(m, o);
    }

    const mat = o.material;
    if (mat.map !== undefined) {
      if (m.floorTex && mat.map !== m.floorTex) {
        mat.map = m.floorTex;
        mat.needsUpdate = true;
      }
      if (mat.map && m.floorTex === undefined) {
        mat.map = null;
        mat.needsUpdate = true;
      }
    }
    srgbRGB(m.color[0], m.color[1], m.color[2], _tmpColor);
    mat.color.copy(_tmpColor);
    if (mat.emissive) mat.emissive.copy(_tmpColor).multiplyScalar(m.emissive || 0);

    const alpha = (m.alpha !== undefined) ? m.alpha : 1;
    if (mat.opacity !== undefined) mat.opacity = alpha;
    if (mat.transparent !== (alpha < 1)) { mat.transparent = alpha < 1; mat.needsUpdate = true; }
    mat.depthWrite = alpha >= 1;
    const order = alpha < 1 ? 1000 : (m.floorTex ? -1 : (m.flatLayer || 0));
    if (mat.renderOrder !== order) mat.renderOrder = order;

    o.castShadow = !!m.cast;
    o.receiveShadow = !!m.receive;
    o.layers.set(m.noSun ? 1 : 0);
    // The three mirror is flat (every v1 mesh is a child of this.root), so a
    // mesh whose *sim* parent is hidden would still draw. v1 honoured the
    // Node hierarchy; walk it here or the hidden rubble patches of every
    // obstacle render under the hero GLBs (LV-05b found it as 5 leaked
    // proxies per roadblock).
    let vis = !m.lookV2Hidden;
    if (vis) {
      for (let p = m.parent; p; p = p.parent) {
        if (p.visible === false) { vis = false; break; }
      }
    }
    o.visible = vis;

    // exact v1 world matrix (Rz*Ry*Rx + scale + translation), then the
    // single sim->metre conversion on the left. No Euler re-composition.
    o.matrix.fromArray(m.world);
    o.matrix.premultiply(_SCALE);
    o.matrixWorldNeedsUpdate = true;
  }

  /* ------------------------------------------------------------------ */
  /* Dust                                                                */
  /* ------------------------------------------------------------------ */
  initDust() {
    const n = 600;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(n), 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(n), 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    geo.setDrawRange(0, n);

    const mat = new THREE.ShaderMaterial({
      uniforms: { uDesat: this.desatUniform },
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        uniform float uDesat;
        varying float vA;
        varying vec3 vC;
        void main(){
          vA = aAlpha; vC = aColor;
          if(uDesat>.001){ float g=dot(vC,vec3(.299,.587,.114));
            vC=mix(vC,mix(vec3(g),vec3(.32,.5,.52)*g*1.7,.45),uDesat); }
          vec4 v = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = aSize * 11.0 / max(0.05, -v.z);
          gl_Position = projectionMatrix * v;
        }`,
      fragmentShader: `
        precision highp float;
        varying float vA;
        varying vec3 vC;
        void main(){
          vec2 q = gl_PointCoord - .5;
          float d = length(q);
          float a = smoothstep(.5,.12,d) * vA;
          if(a < .01) discard;
          gl_FragColor = vec4(vC, a);
        }`,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.NormalBlending,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.scale.set(U, U, U); // positions stay in sim units
    this.points.frustumCulled = false;
    this.points.renderOrder = 2000;
    this.scene.add(this.points);
  }

  uploadParticles(dust) {
    const geo = this.points.geometry;
    const p = geo.getAttribute('position');
    const s = geo.getAttribute('aSize');
    const a = geo.getAttribute('aAlpha');
    const c = geo.getAttribute('aColor');
    p.array.set(dust.pos); p.needsUpdate = true;
    s.array.set(dust.size); s.needsUpdate = true;
    a.array.set(dust.alpha); a.needsUpdate = true;
    c.array.set(dust.col); c.needsUpdate = true;
  }

  /* ------------------------------------------------------------------ */
  /* Floor texture (game makeFloorTexture delegates here)                */
  /* ------------------------------------------------------------------ */
  makeFloorTexture(cv) {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.flipY = false; // v1 uploads the canvas without flipping
    t.wrapS = THREE.ClampToEdgeWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());
    t.needsUpdate = true;
    return t;
  }

  /* ------------------------------------------------------------------ */
  /* Frame                                                               */
  /* ------------------------------------------------------------------ */
  render(state, meshes) {
    if (!state) {
      if (typeof this.onRenderRequest === 'function') return this.onRenderRequest();
      return null;
    }
    const t0 = performance.now();
    const now = t0;
    const dt = this._lastRenderAt ? Math.min((now - this._lastRenderAt) / 1000, 0.1) : 1 / 60;
    this._lastRenderAt = now;
    this.renderer.info.reset();
    this.frame++;

    const requested = (state.quality !== undefined) ? state.quality : this.quality;
    const q = Math.min(requested, this.autoCap);
    if (q !== this.quality) this.setQuality(q);
    this._autoTier(dt);
    this.desatUniform.value = state.desat || 0;

    const cfg = state.config || this.cfg || {};
    const art = cfg.art || {};
    const cam = state.cam;

    this.camera.fov = THREE.MathUtils.radToDeg(cam.fovCur);
    this.camera.aspect = this.canvas.width / Math.max(1, this.canvas.height);
    this.camera.near = ((cfg.camera && cfg.camera.near) || .45) * U;
    this.camera.far = ((cfg.camera && cfg.camera.far) || 600) * U;
    this.camera.updateProjectionMatrix();
    this.camera.position.set(cam.pos[0] * U, cam.pos[1] * U, cam.pos[2] * U);
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(cam.look[0] * U, cam.look[1] * U, cam.look[2] * U);
    this.camera.updateMatrixWorld();

    // LV-02 visual room owns the walls/cutaway and the baked PBR shell.
    if (this.roomV2 && this.roomV2.ready) {
      const cp = { x: this.camera.position.x, y: this.camera.position.y, z: this.camera.position.z };
      const car = state.car && state.car.pos ? state.car.pos : cam.pos;
      const carM = { x: car[0] * U, y: car[1] * U, z: car[2] * U };
      this.roomV2.update(cp, carM, dt);
    }

    // Provisional night-neutral rig: palette colours, one key + hemi.
    // LV-02b: once the PBR night room is live it owns the atmosphere (cold
    // ambient, lamp pool, moon fog), so the daytime palette must not repaint
    // the lights or the fog with its warm sand tones every frame.
    const nightRoom = !!(this.roomV2 && this.roomV2.ready);
    const P = state.palette || {};
    if (!nightRoom) {
      if (P.sun !== undefined) srgbHex(P.sun, this.key.color);
      if (P.skyMid !== undefined) srgbHex(P.skyMid, this.hemi.color);
      if (P.wall !== undefined) srgbHex(P.wall, this.hemi.groundColor);
    }

    const sd = art.sunDir || [-8, -10, -6];
    const sl = Math.hypot(sd[0], sd[1], sd[2]) || 1;
    const lx = -sd[0] / sl, ly = -sd[1] / sl, lz = -sd[2] / sl; // direction to light
    const car = state.car && state.car.pos ? state.car.pos : [0, 0, 0];
    const cx = car[0] * U, cy = car[1] * U, cz = car[2] * U;
    this.key.position.set(cx + lx * 6, cy + ly * 6, cz + lz * 6);
    this.key.target.position.set(cx, cy, cz);
    const D = (art.shadowDist || 55) * U;
    const sc = this.key.shadow.camera;
    if (sc.right !== D) {
      sc.left = -D; sc.right = D; sc.top = D; sc.bottom = -D;
      sc.updateProjectionMatrix();
    }

    // clear + fog, same rule as v1: indoors the wall is the horizon.
    if (!nightRoom) {
      if (state.auditVoid) {
        this.bg.setRGB(1, 0, 1, THREE.SRGBColorSpace);
      } else if (state.indoor && state.wall) {
        srgbRGB(state.wall[0], state.wall[1], state.wall[2], this.bg);
      } else if (P.fog !== undefined) {
        srgbHex(P.fog, this.bg);
      }
      this.fog.color.copy(this.bg);
      this.fog.near = (art.fogNear !== undefined ? art.fogNear : 55) * U;
      this.fog.far = (art.fogFar !== undefined ? art.fogFar : 260) * U;
    }

    const live = new Set();
    if (meshes) {
      for (let i = 0; i < meshes.length; i++) {
        const m = meshes[i];
        if (!m.geo) continue;
        this.syncMesh(m);
        live.add(m);
      }
    }
    for (const [m, o] of this.meshMap) if (!live.has(m)) o.visible = false;
    // LV-05: hero GLBs take over the v1 proxy meshes. Only the proxies that a
    // hero actually replaces stop casting (hideV1 owns that); proxies for
    // heroes that are not in this slice (obstacles in LV-05b) keep their
    // shadow, otherwise the room loses half its contact grounding.
    if (this.heroes.ready) this.heroes.sync(state);

    if (state.dust) this.uploadParticles(state.dust);

    // LV-03: focus follows the truck (body centre, metres).
    const focusTarget = this.camera.position.distanceTo(new THREE.Vector3(cx, cy + 0.05, cz));
    this.post.setFocus(focusTarget, dt);
    this.post.render(dt);

    // Matrices in SIM units for projectToScreen/updateAimTarget/shadowWatch.
    this._viewSim.multiplyMatrices(this.camera.matrixWorldInverse, _SCALE);
    this._proj.set(this.camera.projectionMatrix.elements);
    this._view.set(this._viewSim.elements);

    const info = this.renderer.info;
    const mem = info.memory || {};
    window.__lookStats = {
      frame: this.frame,
      calls: info.render.calls,
      triangles: info.render.triangles,
      points: info.render.points,
      lines: info.render.lines || 0,
      heroes: this.heroes.ready ? { ...this.heroes.stats } : null,
      renderMs: +(performance.now() - t0).toFixed(3),
      post: this.post.info(),
      memory: {
        geometries: mem.geometries || 0,
        textures: mem.textures || 0,
        programs: (info.programs || []).length,
      },
    };
    // v1 QA hooks read these; LV-01 has no outline pass.
    window.__outlineCount = this.heroes.ready && this.heroes.outline
      ? this.heroes.shells.length : 0;
    window.__outlinePx = this.heroes.ready && this.heroes.outline
      ? this.heroes.outlinePx : 0;

    return { proj: this._proj, view: this._view };
  }

  /* ------------------------------------------------------------------ */
  /* QA readback (the only raw GL on purpose, per RENDER-CONTRACT §3.7)   */
  /* ------------------------------------------------------------------ */
  readPixels(x, y, w, h) {
    const px = new Uint8Array(w * h * 4);
    const gl = this.gl;
    gl.readPixels(x, y, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return px;
  }
}
