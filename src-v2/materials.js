/* src-v2/materials.js — LOOK-V2 procedural PBR materials + night light rig.
 *
 * LV-02b. The Blender bakes shipped as flat 0.87 albedo, flat normals and a
 * scene-wide binary AO mask (which painted "camouflage" blobs on the walls
 * when used as an aoMap). Detail is therefore generated here as tiling
 * canvas textures and the bakes are no longer sampled. The material name
 * carries the family (MAT_<family>__<role>) and the glTF baseColorFactor is
 * the tint.
 */
import * as THREE from '../assets-v2/vendor/three.module.js';

export const HERO_FAMILIES = new Set(['wood_floor', 'plaster', 'fabric_sheet', 'fabric_blanket', 'carpet']);
export const FAMILY_SIZE = (family) => (HERO_FAMILIES.has(family) ? 1024 : 512);

const PHYSICAL = new Set(['fabric_sheet', 'fabric_blanket', 'plush', 'plastic', 'metal_paint',
  'ceramic', 'stone']);
const _texCache = new Map();

export function texturesReady() { return Promise.resolve(); }
export function allTextures() { return []; }

export function familyOf(matName) {
  const m = /^MAT_([a-z_]+?)(?:__|$)/.exec(matName || '');
  if (!m) return null;
  const raw = m[1];
  if (raw === 'frame') return 'wood_furniture';
  if (raw === 'rubber') return 'door';
  for (const f of ['wood_floor', 'wood_furniture', 'fabric_sheet', 'fabric_blanket',
    'metal_paint', 'metal_raw', 'plaster', 'carpet', 'plush', 'plastic', 'rubber',
    'ceramic', 'stone', 'steel', 'paper', 'door', 'emissive']) {
    if (raw === f || raw.startsWith(f)) return f;
  }
  return raw;
}

/* ------------------------------------------------------------------ rng */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTexture(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/* ---------------------------------------------------------- generators */
function drawWood(g, S, opts) {
  const { rows, base, grain, seam } = opts;
  const r = rng(opts.seed || 1);
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);
  const h = S / rows;
  for (let i = 0; i < rows; i++) {
    const y0 = i * h;
    const tone = 0.03 + r() * 0.07;
    g.fillStyle = `rgba(96,66,38,${tone.toFixed(3)})`;
    g.fillRect(0, y0, S, h);
    // grain: long, slightly wavy lines along U
    const lines = 18 + Math.floor(r() * 14);
    for (let k = 0; k < lines; k++) {
      const gy = y0 + (k + 0.5) * h / lines + (r() - 0.5) * (h / lines) * 0.4;
      g.beginPath();
      const amp = (r() - 0.5) * h * 0.06;
      const ph = r() * Math.PI * 2;
      for (let x = 0; x <= S; x += 16) {
        const yy = gy + Math.sin(x / S * Math.PI * 2 + ph) * amp;
        if (x === 0) g.moveTo(x, yy); else g.lineTo(x, yy);
      }
      g.strokeStyle = `rgba(70,45,25,${(0.03 + r() * 0.07).toFixed(3)})`;
      g.lineWidth = 0.6 + r() * 1.3;
      g.stroke();
    }
    // plank seam
    g.fillStyle = seam;
    g.fillRect(0, y0, S, Math.max(1, h * 0.02));
    // occasional knot
    if (r() < 0.55) {
      const kx = r() * S, ky = y0 + h * (0.25 + r() * 0.5), kr = h * (0.05 + r() * 0.06);
      g.beginPath(); g.ellipse(kx, ky, kr * 2.2, kr, 0, 0, Math.PI * 2);
      g.strokeStyle = 'rgba(80,50,28,0.12)'; g.lineWidth = 1.2; g.stroke();
    }
  }
  // cross-end seams break the infinite stripe (one per row, random U)
  for (let i = 0; i < rows; i++) {
    const y0 = i * h, x = r() * S;
    g.fillStyle = 'rgba(52,32,18,0.16)';
    g.fillRect(x, y0, Math.max(1, S * 0.0025), h);
  }
}

/* Painted plaster, night grade: a warm off-white wall with trowel marks,
 * patchiness and a fine mineral grain. LV-05c: the first pass was so close to
 * uniform (#f7f3ec + alpha 0.02 blotches) that a camera 24 cm from the wall
 * read a flat slab; the grain and the small trowel facets below are what give
 * the wall a surface at that distance. The large-scale gradient is *not* here
 * (a 2 m tile would repeat and band): it is baked per-vertex in room.js. */
function drawPlaster(g, S) {
  const r = rng(7);
  g.fillStyle = '#efe9df';
  g.fillRect(0, 0, S, S);
  // soft patchiness. Sizes run up to a fifth of the 2 m tile on purpose:
  // the chase camera can sit 24 cm from a wall, where DOF blurs anything
  // finer than ~8 px, and a wall with no low-frequency structure is a slab.
  for (let i = 0; i < 140; i++) {
    const x = r() * S, y = r() * S, rad = S * (0.06 + r() * 0.18);
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const warm = r() < 0.55;
    const a = 0.07 + r() * 0.07;
    gr.addColorStop(0, `rgba(${warm ? '146,132,114' : '170,174,176'},${a.toFixed(3)})`);
    gr.addColorStop(1, `rgba(${warm ? '146,132,114' : '170,174,176'},0)`);
    g.fillStyle = gr;
    g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  // trowel facets: short, nearly flat arcs with a lit and a shaded edge
  for (let i = 0; i < 46; i++) {
    const x = r() * S, y = r() * S, w = S * (0.04 + r() * 0.12), h = S * (0.01 + r() * 0.03);
    const tilt = (r() - 0.5) * 0.5;
    g.save();
    g.translate(x, y); g.rotate(tilt);
    g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
    g.fillStyle = `rgba(255,252,246,${(0.012 + r() * 0.02).toFixed(3)})`;
    g.fill();
    g.beginPath(); g.ellipse(0, h * 0.9, w, h * 0.35, 0, 0, Math.PI * 2);
    g.fillStyle = `rgba(120,108,94,${(0.012 + r() * 0.018).toFixed(3)})`;
    g.fill();
    g.restore();
  }
  // mineral grain: 1-2 px speckle, both directions
  for (let i = 0; i < 900; i++) {
    const x = r() * S, y = r() * S, rad = 0.5 + r() * 1.4;
    const dark = r() < 0.6;
    g.fillStyle = `rgba(${dark ? '96,86,74' : '255,253,248'},${(0.03 + r() * 0.05).toFixed(3)})`;
    g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  // hairline cracks
  for (let i = 0; i < 5; i++) {
    let x = r() * S, y = r() * S;
    g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 12; k++) { x += (r() - 0.5) * S * 0.03; y += S * 0.012; g.lineTo(x, y); }
    g.strokeStyle = 'rgba(86,76,64,0.055)'; g.lineWidth = 0.8; g.stroke();
  }
}

function drawFabric(g, S, base, weave) {
  const r = rng(13);
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 2400; i++) {
    const x = r() * S, y = r() * S, l = 2 + r() * 5;
    g.strokeStyle = `rgba(${r() < 0.5 ? '255,250,240' : '60,55,48'},0.018)`;
    g.beginPath();
    if (weave) { g.moveTo(x, y); g.lineTo(x + l, y); }
    else { g.moveTo(x, y); g.lineTo(x, y + l); }
    g.stroke();
  }
  // weave grid for cloth
  if (weave) {
    g.globalAlpha = 0.035;
    for (let x = 0; x < S; x += 4) { g.fillStyle = '#fff'; g.fillRect(x, 0, 1, S); }
    for (let y = 0; y < S; y += 4) { g.fillStyle = '#000'; g.fillRect(0, y, S, 1); }
    g.globalAlpha = 1;
  }
}

function drawCarpet(g, S) {
  const r = rng(23);
  g.fillStyle = '#f4efe6';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 9000; i++) {
    const x = r() * S, y = r() * S;
    g.fillStyle = `rgba(${r() < 0.5 ? '255,255,250' : '110,100,88'},0.05)`;
    g.fillRect(x, y, 1.4, 1.4);
  }
}

function drawFlat(g, S, base, noise) {
  const r = rng(31);
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < noise; i++) {
    g.fillStyle = `rgba(255,255,255,${(r() * 0.02).toFixed(3)})`;
    g.fillRect(r() * S, r() * S, 1, 1);
  }
}

/* M5-02 kitchen families. Ceramic is a glaze: low-contrast mottling plus a
 * few mineral speckles (a tiled floor reads through geometry, not the map).
 * Stone is a honed counter with fine two-tone aggregate. Steel is brushed. */
function drawCeramic(g, S) {
  const r = rng(47);
  g.fillStyle = '#f2ede2';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) {
    const x = r() * S, y = r() * S, rad = S * (0.04 + r() * 0.14);
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const warm = r() < 0.5;
    gr.addColorStop(0, `rgba(${warm ? '168,150,124' : '150,156,160'},${(0.03 + r() * 0.04).toFixed(3)})`);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 320; i++) {
    g.fillStyle = `rgba(${r() < 0.6 ? '96,88,76' : '255,252,246'},${(0.02 + r() * 0.05).toFixed(3)})`;
    g.fillRect(r() * S, r() * S, 0.8, 0.8);
  }
}

function drawStone(g, S) {
  const r = rng(53);
  g.fillStyle = '#e7e3dc';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) {
    const x = r() * S, y = r() * S, rad = 0.5 + r() * 2.2;
    const v = r();
    g.fillStyle = v < 0.55 ? `rgba(70,66,58,${(0.05 + r() * 0.12).toFixed(3)})`
      : v < 0.85 ? `rgba(130,124,112,${(0.05 + r() * 0.10).toFixed(3)})`
        : `rgba(255,255,252,${(0.04 + r() * 0.08).toFixed(3)})`;
    g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
}

function drawSteel(g, S) {
  const r = rng(59);
  g.fillStyle = '#e9ebee';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) {
    const y = r() * S, x = r() * S, l = S * (0.05 + r() * 0.4);
    g.strokeStyle = `rgba(${r() < 0.5 ? '255,255,255' : '90,96,104'},${(0.015 + r() * 0.035).toFixed(3)})`;
    g.lineWidth = 0.6 + r() * 1.0;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke();
  }
}

function textureFor(family, size) {
  const key = family + ':' + size;
  if (_texCache.has(key)) return _texCache.get(key);
  let t;
  switch (family) {
    case 'wood_floor':
      t = canvasTexture(size, (g, S) => drawWood(g, S, {
        rows: 5, base: '#f4ece0', seam: 'rgba(58,38,22,0.22)', seed: 3,
      }));
      break;
    case 'wood_furniture':
      t = canvasTexture(size, (g, S) => drawWood(g, S, {
        rows: 9, base: '#f5ecdf', seam: 'rgba(58,38,22,0.12)', seed: 11,
      }));
      break;
    case 'plaster':
      t = canvasTexture(size, drawPlaster);
      break;
    case 'fabric_sheet':
      t = canvasTexture(size, (g, S) => drawFabric(g, S, '#f4f1e8', true));
      break;
    case 'fabric_blanket':
      t = canvasTexture(size, (g, S) => drawFabric(g, S, '#f2efe8', false));
      break;
    case 'carpet':
      t = canvasTexture(size, drawCarpet);
      break;
    case 'plush':
      t = canvasTexture(size, (g, S) => drawFabric(g, S, '#f6f0e6', true));
      break;
    case 'door':
      t = canvasTexture(size, (g, S) => drawWood(g, S, {
        rows: 4, base: '#f0e7da', seam: 'rgba(50,32,18,0.14)', seed: 19,
      }));
      break;
    case 'ceramic':
      t = canvasTexture(size, drawCeramic);
      break;
    case 'stone':
      t = canvasTexture(size, drawStone);
      break;
    case 'steel':
      t = canvasTexture(size, drawSteel);
      break;
    default:
      t = canvasTexture(size, (g, S) => drawFlat(g, S, family === 'metal_raw' ? '#e8e6e2' : '#f6f2ea', 800));
  }
  _texCache.set(key, t);
  return t;
}

/* glTF baseColorFactor is linear; THREE.Color.setRGB defaults to the working
 * (linear) space, so copy the factor directly. */
export function materialFromGLTF(matName, factor, emissiveFactor, opts = {}) {
  const family = familyOf(matName) || 'plastic';
  const size = FAMILY_SIZE(family);
  const isFloorTile = family === 'ceramic' && /__floor$/.test(matName);
  if (family === 'emissive') {
    return new THREE.MeshStandardMaterial({
      name: matName,
      color: new THREE.Color(1.0, 0.9, 0.75),
      roughness: 0.5,
      metalness: 0,
      emissive: new THREE.Color(1.0, 0.72, 0.42),
      // LV-03: practical pushed into HDR (>1) so the selective bloom sees it
      // and the ACES shoulder clips only the shade, not the room.
      emissiveIntensity: 6.0,
    });
  }
  // The authored baseColorFactors are daylight albedos; a night room needs
  // a darker substrate so the lamp pool carries the contrast instead of a
  // uniformly bright floor/wall wash.
  const NIGHT_DARKEN = { wood_floor: 0.40, plaster: 0.50, fabric_sheet: 0.78, fabric_blanket: 0.8,
    carpet: 0.7, wood_furniture: 0.72, door: 0.6,
    // M5-02: the kitchen's ceramic/stone/steel authored factors are daylight
    // colours too; the glaze still reads because its roughness is low.
    // The floor tile is darker than the splashback: it carries the room's
    // base level, and the 0.10-0.25 band is a floor band, not a pool band.
    ceramic: 0.62, stone: 0.85, steel: 0.90, paper: 0.80 };
  if (isFloorTile) NIGHT_DARKEN.ceramic = 0.42;
  const k = NIGHT_DARKEN[family] || 1.0;
  const common = {
    name: matName,
    map: textureFor(family, size),
    color: new THREE.Color(factor[0] * k, factor[1] * k, factor[2] * k),
    // M5-02: a glazed floor tile is not a mirror. At 0.18 the moon's specular
    // lobe smeared into a white glare band at the wall base; 0.34 keeps the
    // glaze reading without the blowout.
    roughness: isFloorTile ? 0.34 : roughnessOf(family),
    metalness: family === 'metal_raw' ? 0.85 : family === 'steel' ? 1.0
      : (family === 'metal_paint' ? 0.2 : 0),
    // LV-05c: walls carry baked AO / height gradient in a COLOR attribute;
    // it multiplies the albedo and is what stops a 4 m wall reading flat.
    vertexColors: !!opts.vertexColors,
  };
  let mat;
  if (PHYSICAL.has(family)) {
    mat = new THREE.MeshPhysicalMaterial(common);
    if (family === 'fabric_blanket') { mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.polygonOffsetUnits = -2; }
    if (family === 'fabric_sheet' || family === 'fabric_blanket' || family === 'plush') {
      mat.sheen = family === 'plush' ? 0.8 : 0.35;
      mat.sheenRoughness = family === 'plush' ? 0.4 : 0.6;
      mat.sheenColor = new THREE.Color(0.85, 0.82, 0.78);
    }
    if (family === 'plastic' || family === 'metal_paint') {
      mat.clearcoat = family === 'metal_paint' ? 0.45 : 0.3;
      mat.clearcoatRoughness = 0.22;
    }
    if (family === 'ceramic') {
      mat.clearcoat = isFloorTile ? 0.22 : 0.65;
      mat.clearcoatRoughness = isFloorTile ? 0.3 : 0.14;
    }
  } else {
    mat = new THREE.MeshStandardMaterial(common);
  }
  if (family === 'metal_raw') mat.envMapIntensity = 1.0;
  if (family === 'plaster') patchPlasterMoonResponse(mat, opts.wallAmbient);
  if (emissiveFactor && emissiveFactor.some((v) => v > 0)) {
    mat.emissive = new THREE.Color(emissiveFactor[0], emissiveFactor[1], emissiveFactor[2]);
    mat.emissiveIntensity = 1.2;
  }
  return mat;
}

function roughnessOf(family) {
  switch (family) {
    case 'wood_floor': return 0.62;
    case 'wood_furniture': return 0.68;
    case 'plaster': return 0.92;
    case 'fabric_sheet': return 0.82;
    case 'fabric_blanket': return 0.9;
    case 'carpet': return 0.95;
    case 'plush': return 0.88;
    case 'plastic': return 0.42;
    case 'metal_paint': return 0.4;
    case 'metal_raw': return 0.42;
    case 'door': return 0.72;
    case 'ceramic': return 0.18;
    case 'stone': return 0.36;
    case 'steel': return 0.26;
    case 'paper': return 0.82;
    default: return 0.75;
  }
}

/* Cold night sky/ground for image-based fill; the warm pool is the lamp's
 * job, never the environment's. */
function makeEnv(renderer) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0, '#0a1626');
  grad.addColorStop(0.48, '#14243a');
  grad.addColorStop(0.72, '#101820');
  grad.addColorStop(1, '#080a0d');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose(); pmrem.dispose();
  return env;
}

/* LV-05c — the moon is a directional stand-in for a beam that only exists
 * *inside the window cone*. three gathers lights per camera, not per
 * receiver (WebGLRenderer.projectObject tests camera.layers and the shader
 * loops over the scene's lights), so a light/mesh `layers` mask cannot exempt
 * the walls: the exemption has to live in the material that owns the
 * vertical. `vertMask` weights the *direct* directional term by how
 * horizontal the surface is, in world space: floors, the bed and the rug keep
 * the beam; the four walls (N.y = 0) keep 6 % — a grazing falloff along the
 * bevels, not a painted slab. */
const PLASTER_VERT_MASK = `
  vec3 upW = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
  float dirVertMask = mix( 0.06, 1.0, smoothstep( 0.10, 0.65, abs( dot( geometryNormal, upW ) ) ) );
`;
const DIR_LIGHT_ANCHOR = 'getDirectionalLightInfo( directionalLight, directLight );';
const DIRECT_LIGHT_DECL = 'IncidentLight directLight;';
/* Baked room bounce on plaster, as a constant irradiance (already divided by
 * PI, i.e. the outgoing diffuse of a white surface). A hemisphere light
 * cannot do this job: it lifts the floor by the same irradiance it gives the
 * walls, and the floor is supposed to stay dark outside the lamp pool. This
 * is the irradiance a probe at the middle of the room would measure on a
 * vertical patch — cold, low, and the same on all four walls, which is
 * exactly what the reference shows once the lamp takes over the near wall. */
export const PLASTER_AMBIENT = new THREE.Vector3(0.36, 0.456, 0.66);
const INDIRECT_ANCHOR = '#include <lights_fragment_end>';

function patchPlasterMoonResponse(mat, ambientScale) {
  const amb = PLASTER_AMBIENT.clone().multiplyScalar(
    Number.isFinite(ambientScale) ? ambientScale : 1);
  mat.onBeforeCompile = (shader) => {
    /* The mask is computed once, *outside* the light loop: `#pragma
     * unroll_loop_start` repeats the loop body in one scope, so a `vec3`
     * declared inside it is a redeclaration and the program fails to link. */
    const patched = THREE.ShaderChunk.lights_fragment_begin
      .replace(DIRECT_LIGHT_DECL, DIRECT_LIGHT_DECL + PLASTER_VERT_MASK)
      .replace(DIR_LIGHT_ANCHOR, DIR_LIGHT_ANCHOR + ' directLight.color *= dirVertMask;');
    if (shader.fragmentShader.includes('#include <lights_fragment_begin>')) {
      // onBeforeCompile receives the shader with #include directives intact
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <lights_fragment_begin>', patched,
      );
    } else {
      mat.userData.moonMask = 'anchor-missing';
      console.warn('plaster: lights_fragment_begin not found, moon mask not applied');
      return;
    }
    if (!shader.fragmentShader.includes('dirVertMask')) {
      mat.userData.moonMask = 'anchor-missing';
      return;
    }
    // constant room bounce, plaster only
    shader.uniforms.uWallAmbient = { value: amb };
    shader.fragmentShader = 'uniform vec3 uWallAmbient;\n' + shader.fragmentShader
      .replace(INDIRECT_ANCHOR,
        'reflectedLight.indirectDiffuse += uWallAmbient * material.diffuseColor;\n' + INDIRECT_ANCHOR);
    mat.userData.moonMask = 'applied';
    mat.userData.wallUniform = true;
    window.__plasterMoonMask = (window.__plasterMoonMask || 0) + 1;
  };
  mat.customProgramCacheKey = () => 'plaster-vertmask-v1';
  return mat;
}

/* Night rig: a warm 2700 K desk-lamp pool against a cold 6500 K moon, with
 * a thin blue ambient and no warm environment. */
export class NightRig {
  constructor(view, anchors, entry, groupPos) {
    this.view = view;
    this.scene = view.scene;
    this.anchors = anchors;
    // M5-01: per-room light budget from the registry (bedroom = the numbers
    // LV-03/LV-05c measured; a larger room can raise range/fill without
    // touching the pilot).
    const LG = (entry && entry.light) || {};
    /* Anchor space. The pilot's rig places room-local anchors in SCENE space
     * (the room group is translated by +Z_CENTER = 0.85 m), a known offset
     * recorded in LV-05c-NOTES §7. A room can opt into `anchorSpace: "room"`
     * to have the rig translated with its group, so the practical sits on its
     * shade; the bedroom keeps the measured LV-07 rig until that fix is
     * approved for the pilot. */
    const off = (LG.anchorSpace === 'room' && groupPos)
      ? { x: groupPos.x, y: groupPos.y, z: groupPos.z } : { x: 0, y: 0, z: 0 };
    this.group = new THREE.Group();
    this.group.name = 'night-rig';
    this.scene.add(this.group);

    const r = view.renderer;
    // LV-03: no renderer tone map. The post chain captures linear HDR and
    // FinalGradePass applies ACES exactly once (double tonemap gate).
    r.toneMapping = THREE.NoToneMapping;
    r.toneMappingExposure = 1.0;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.enabled = true;

    this.scene.environment = makeEnv(r);
    /* LV-07: the fill (env + hemisphere + moon) is what lifted the frame's
     * median to 0.37-0.40 sRGB against the plan's 0.35 ceiling. Trimming the
     * fill, not the lamp, keeps the lamp pool (the look's hero) where LV-05c
     * measured it while the room reads as night again. */
    this.scene.environmentIntensity = 0.25;

    // desk lamp: 2700 K tungsten. The point owns the wall/bedside pool, the
    // small downward spot adds contact shadows under the toys and the table.
    const L = anchors.lamp || new THREE.Vector3(1.13, 0.86, -1.7);
    this.lamp = new THREE.PointLight(0xffb070, LG.lampIntensity ?? 6.0, LG.lampDistance ?? 4.4, 2.0);
    this.lamp.position.copy(L).add(new THREE.Vector3(off.x, off.y - 0.04, off.z + 0.08));
    this.lamp.castShadow = false;
    this.group.add(this.lamp);
    // warm shade glow (keeps the shade reading as the source)
    this.lampGlow = new THREE.PointLight(0xffa050, LG.lampGlow ?? 1.2, 0.8, 2.0);
    this.lampGlow.position.copy(L).add(new THREE.Vector3(off.x, off.y + 0.08, off.z));
    this.group.add(this.lampGlow);
    // downward spot: contact shadows on the table/floor
    this.lampSpot = new THREE.SpotLight(0xffc38a, LG.lampSpot ?? 4.5, LG.lampSpotDistance ?? 3.0, 1.05, 0.85, 1.6);
    this.lampSpot.position.copy(L).add(new THREE.Vector3(off.x, off.y - 0.02, off.z));
    this.lampSpot.target.position.copy(L).add(new THREE.Vector3(off.x, off.y - 2.0, off.z + 0.25));
    this.lampSpot.castShadow = false;
    this.lampSpot.shadow.mapSize.set(512, 512);
    this.lampSpot.shadow.bias = -0.0008;
    this.lampSpot.shadow.normalBias = 0.02;
    this.lampSpot.shadow.camera.near = 0.1;
    this.lampSpot.shadow.camera.far = 6;
    this.group.add(this.lampSpot, this.lampSpot.target);

    // moon: 6500 K directional entering through the back-wall window; the
    // back wall casts so the beam is window-shaped.
    const W = anchors.window || new THREE.Vector3(-0.98, 1.42, 1.82);
    const T = anchors.bed || new THREE.Vector3(-0.9, 0.3, -0.75);
    this.moon = new THREE.DirectionalLight(0x9fc0ff, LG.moonIntensity ?? 2.5);
    this.moon.position.set(W.x + 0.55 + off.x, W.y + 1.15 + off.y, W.z + 2.6 + off.z);
    this.moon.target.position.copy(T).add(new THREE.Vector3(off.x, off.y, off.z));
    this.moon.castShadow = true;
    this.moon.shadow.mapSize.set(1024, 1024);
    const SE = LG.moonShadowExtent ?? 2.8;
    this.moon.shadow.camera.left = -SE;
    this.moon.shadow.camera.right = SE;
    this.moon.shadow.camera.top = SE;
    this.moon.shadow.camera.bottom = -SE;
    this.moon.shadow.camera.near = 0.1;
    this.moon.shadow.camera.far = 9.0;
    this.moon.shadow.bias = -0.0006;
    this.moon.shadow.normalBias = 0.015;
    this.group.add(this.moon, this.moon.target);

    // thin cold ambient from the window side
    this.fill = new THREE.DirectionalLight(0x8fa9cc, LG.fillIntensity ?? 0.18);
    this.fill.position.set(W.x + off.x, W.y + 0.8 + off.y, W.z + 1.2 + off.z);
    this.fill.target.position.copy(T).add(new THREE.Vector3(off.x, off.y, off.z));
    this.group.add(this.fill, this.fill.target);

    this.hemi = new THREE.HemisphereLight(0x2e4260, 0x14100c, LG.hemiIntensity ?? 0.42);
    this.group.add(this.hemi);

    /* LV-05c: the room bounce on verticals is baked into the plaster
     * material (`PLASTER_AMBIENT`), not a scene light — a hemisphere light would
     * lift the floor by the same irradiance it gives the walls, and the floor
     * outside the lamp pool must stay dark. */

    // tiny warm floor bounce (never a flood)
    this.bounce = new THREE.PointLight(0xffc08a, LG.bounceIntensity ?? 0.3, 2.6, 2.0);
    this.bounce.position.set(L.x - 0.45 + off.x, 0.2 + off.y, L.z + 0.45 + off.z);
    this.group.add(this.bounce);

    // soft overhead room fill: lifts the rug/floor shadows without touching
    // the wall pools (keeps the p50 legible in top-down bank poses)
    this.roomFill = new THREE.SpotLight(0x9fb4d8, LG.roomFillIntensity ?? 1.8,
      LG.roomFillDistance ?? 6.0, 1.05, 1.0, 1.2);
    this.roomFill.position.set(off.x, 3.0 + off.y, 0.2 + off.z);
    this.roomFill.target.position.set(off.x, off.y, 0.2 + off.z);
    this.roomFill.castShadow = false;
    this.group.add(this.roomFill, this.roomFill.target);

    // small follow spot so the truck reads against the night floor
    this.hero = new THREE.SpotLight(0xd6e2ff, 4.5, 2.4, 0.5, 0.7, 1.4);
    this.hero.castShadow = false;
    this.group.add(this.hero, this.hero.target);

    // LV-04: the practical is alive. A low-frequency, <=1.5 % amplitude
    // modulation (<=3 % peak-to-peak) is applied to the three lamp lights and
    // to the shade emissive. All components are <1.2 Hz, so there is no
    // 10 Hz flicker band; `flickerInfo()` reports the exact constants.
    this.baseLamp = this.lamp.intensity;
    this.baseGlow = this.lampGlow.intensity;
    this.baseSpot = this.lampSpot.intensity;
    this.shadeMat = null;
    this.shadeBase = 6.0;
    this._flickerT = 0;
    this.flicker = { t: 0, n: 0, m: 1 };

    // turn off the LV-01 provisional rig
    view.key.intensity = 0;
    // LV-05: an intensity-0 key still renders its shadow map every frame.
    // The night rig owns shadows, so the provisional key stops casting.
    view.key.castShadow = false;
    view.hemi.intensity = 0;
    this.scene.fog.color.setRGB(0.012, 0.020, 0.034, THREE.SRGBColorSpace);
    this.scene.fog.near = 2.6;
    this.scene.fog.far = 14.0;
    this.scene.background = new THREE.Color().setRGB(0.012, 0.020, 0.034, THREE.SRGBColorSpace);
  }

  setQuality(q) {
    this.moon.castShadow = q >= 1;
    this.moon.shadow.mapSize.set(q >= 2 ? 2048 : 1024, q >= 2 ? 2048 : 1024);
    this.lampSpot.castShadow = q >= 1;
  }

  follow(car) {
    if (!this.hero) return;
    this.hero.position.set(car.x - 0.1, car.y + 0.7, car.z - 0.2);
    this.hero.target.position.set(car.x, car.y + 0.05, car.z);
  }

  /* LV-04 lamp flicker. Sum of three sines normalised to [-1, 1] and scaled
   * to 1.5 % peak amplitude, so intensity stays inside [98.5 %, 101.5 %]:
   * 3 % peak-to-peak worst case. Frequencies 0.21 / 0.57 / 1.13 Hz; no
   * component anywhere near 10 Hz. Time is clamped so a tab resume cannot
   * jump the phase. */
  update(dt) {
    this._flickerT += Math.min(dt || 0, 0.1);
    const t = this._flickerT;
    const n =
      Math.sin(t * Math.PI * 2 * 0.21) * 0.6 +
      Math.sin(t * Math.PI * 2 * 0.57 + 1.7) * 0.3 +
      Math.sin(t * Math.PI * 2 * 1.13 + 0.4) * 0.1;
    const m = 1 + 0.015 * n;
    this.lamp.intensity = this.baseLamp * m;
    this.lampGlow.intensity = this.baseGlow * m;
    this.lampSpot.intensity = this.baseSpot * m;
    if (this.shadeMat) this.shadeMat.emissiveIntensity = this.shadeBase * (1 + 0.012 * n);
    this.flicker = { t: +t.toFixed(4), n: +n.toFixed(5), m: +m.toFixed(6) };
  }

  flickerInfo() {
    return {
      base: { lamp: this.baseLamp, glow: this.baseGlow, spot: this.baseSpot },
      amplitudePct: 1.5,
      peakToPeakPct: 3.0,
      frequenciesHz: [0.21, 0.57, 1.13],
      current: this.flicker,
    };
  }
}
