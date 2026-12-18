/* src-v2/three/post.js — LV-03 cinematic post pipeline (three r187).
 *
 * Chain (EffectComposer, HalfFloat HDR buffers):
 *   1. SceneCapturePass — scene -> HDR render target with a depth texture.
 *      The renderer is in NoToneMapping: everything stays linear HDR until
 *      the last pass, so there is exactly ONE tone map (ACES, in FinalGrade).
 *   2. BloomPass — selective by construction: the high-pass runs on linear
 *      HDR luminance (threshold > 1), so only practicals (lamp emissive,
 *      moon) and speculars above it cross. Diffuse night stays out of the
 *      bloom; the blur radius is fixed, so the halo is bounded.
 *   3. DofPass — thin-lens CoC from the scene depth texture, focus follows
 *      the truck (setFocus from view.render). Debug mode writes CoC/maxCoc
 *      as greyscale for the gate.
 *   4. FinalGradePass — exposure, ACES, teal/amber split tone, vignette
 *      (<=20% corners), triangular grain (sigma <= 3/255), linear->sRGB.
 *
 * Quality tiers (BUILD-PLAN §2.5):
 *   HIGH   bloom 0.5x + DOF full-res      MEDIUM bloom 0.34x + DOF half-res
 *   LOW    no bloom/DOF, grade+vignette+grain only.
 */
import * as THREE from '../../assets-v2/vendor/three.module.js';
import { EffectComposer } from '../../assets-v2/vendor/addons/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from '../../assets-v2/vendor/addons/postprocessing/Pass.js';

const COPY_VERT = /* glsl */`
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

/* Shared perspective-depth decode: positive distance from the camera. */
const DEPTH_GLSL = /* glsl */`
  uniform sampler2D tDepth;
  uniform float cameraNear;
  uniform float cameraFar;
  float viewDistance(vec2 uv){
    float d = texture2D(tDepth, uv).x;
    float z = d * 2.0 - 1.0;
    return (2.0 * cameraNear * cameraFar) / (cameraFar + cameraNear - z * (cameraFar - cameraNear));
  }
  /* Focus band, not a bare thin lens: the play field around the truck must
   * stay sharp so DOF never hides an obstacle (BUILD-PLAN §0.1). CoC grows
   * linearly only outside [focus*0.85, focus+0.35 m]. */
  float focusNear(){ return focus * 0.85; }
  float focusFar(){ return focus + 0.35; }
  float cocPx(float dist){
    float lo = focusNear(), hi = focusFar();
    float d = (dist < lo) ? (lo - dist) : ((dist > hi) ? (dist - hi) : 0.0);
    return clamp(d * cocScale, 0.0, maxCoc);
  }
`;

/* ------------------------------------------------------------------ */
/* 1. Scene capture into a stable HDR target that owns the depth texture */
/* ------------------------------------------------------------------ */
class SceneCapturePass extends Pass {
  constructor(scene, camera) {
    super();
    this.scene = scene;
    this.camera = camera;
    this.needsSwap = true;
    this.rt = null;
    this.copyMat = new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: COPY_VERT,
      fragmentShader: /* glsl */`
        uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.quad = new FullScreenQuad(this.copyMat);
  }

  setSize(w, h) {
    if (this.rt) { this.rt.dispose(); this.rt = null; }
    const rt = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
    });
    rt.texture.name = 'lv03-scene-hdr';
    rt.depthTexture = new THREE.DepthTexture(w, h);
    rt.depthTexture.name = 'lv03-scene-depth';
    this.rt = rt;
  }

  render(renderer, writeBuffer) {
    renderer.setRenderTarget(this.rt);
    renderer.clear();
    renderer.render(this.scene, this.camera);

    this.copyMat.uniforms.tDiffuse.value = this.rt.texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    renderer.clear();
    this.quad.render(renderer);
  }
}

/* ------------------------------------------------------------------ */
/* 2. Selective bloom: HDR high-pass + two fixed-radius blurs          */
/* ------------------------------------------------------------------ */
class BloomPass extends Pass {
  constructor() {
    super();
    this.needsSwap = true;
    this.scale = 0.5;
    this.strength = 0.35;
    this.threshold = 2.5;
    this.knee = 1.2;
    this.cap = 14.0;
    this._w = 1;
    this._h = 1;
    this.rtA = null;
    this.rtB = null;

    this.highMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        threshold: { value: 2.5 },
        knee: { value: 1.2 },
        cap: { value: 14.0 },
      },
      vertexShader: COPY_VERT,
      fragmentShader: /* glsl */`
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform float threshold;
        uniform float knee;
        uniform float cap;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float w = smoothstep(threshold, threshold + knee, l);
          vec3 b = c * w;
          float m = max(max(b.r, b.g), b.b);
          if (m > cap) b *= cap / m;
          gl_FragColor = vec4(b, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.blurMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        dir: { value: new THREE.Vector2(1 / 640, 0) },
      },
      vertexShader: COPY_VERT,
      fragmentShader: /* glsl */`
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform vec2 dir;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
          c += (texture2D(tDiffuse, vUv + dir * 1.3846154).rgb
              + texture2D(tDiffuse, vUv - dir * 1.3846154).rgb) * 0.3162162;
          c += (texture2D(tDiffuse, vUv + dir * 3.2307692).rgb
              + texture2D(tDiffuse, vUv - dir * 3.2307692).rgb) * 0.0702703;
          gl_FragColor = vec4(c, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.compMat = new THREE.ShaderMaterial({
      uniforms: {
        tBase: { value: null },
        tBloom: { value: null },
        strength: { value: 0.35 },
      },
      vertexShader: COPY_VERT,
      fragmentShader: /* glsl */`
        precision highp float;
        uniform sampler2D tBase;
        uniform sampler2D tBloom;
        uniform float strength;
        varying vec2 vUv;
        void main(){
          vec3 base = texture2D(tBase, vUv).rgb;
          vec3 bloom = texture2D(tBloom, vUv).rgb;
          gl_FragColor = vec4(base + bloom * strength, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.highQuad = new FullScreenQuad(this.highMat);
    this.blurQuad = new FullScreenQuad(this.blurMat);
    this.compQuad = new FullScreenQuad(this.compMat);
  }

  setSize(w, h) {
    this._w = Math.max(1, w);
    this._h = Math.max(1, h);
    this._rebuild();
  }

  setScale(s) {
    if (this.scale === s) return;
    this.scale = s;
    this._rebuild();
  }

  _rebuild() {
    for (const rt of [this.rtA, this.rtB]) if (rt) rt.dispose();
    const bw = Math.max(1, Math.round(this._w * this.scale));
    const bh = Math.max(1, Math.round(this._h * this.scale));
    const opts = {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    };
    this.rtA = new THREE.WebGLRenderTarget(bw, bh, opts);
    this.rtB = new THREE.WebGLRenderTarget(bw, bh, opts);
    this._bw = bw;
    this._bh = bh;
    this._texel = new THREE.Vector2(1 / bw, 1 / bh);
  }

  sync() {
    this.highMat.uniforms.threshold.value = this.threshold;
    this.highMat.uniforms.knee.value = this.knee;
    this.highMat.uniforms.cap.value = this.cap;
    this.compMat.uniforms.strength.value = this.strength;
  }

  render(renderer, writeBuffer, readBuffer) {
    // 1. HDR bright pass at reduced resolution.
    this.highMat.uniforms.tDiffuse.value = readBuffer.texture;
    renderer.setRenderTarget(this.rtA);
    renderer.clear();
    this.highQuad.render(renderer);

    // 2. Two separable Gaussian iterations; radius is fixed in texels, so
    // the halo stays bounded (<= ~24 full-res px at scale 0.5).
    for (let i = 0; i < 2; i++) {
      this.blurMat.uniforms.tDiffuse.value = this.rtA.texture;
      this.blurMat.uniforms.dir.value.set(this._texel.x * 2.4, 0);
      renderer.setRenderTarget(this.rtB);
      renderer.clear();
      this.blurQuad.render(renderer);

      this.blurMat.uniforms.tDiffuse.value = this.rtB.texture;
      this.blurMat.uniforms.dir.value.set(0, this._texel.y * 2.4);
      renderer.setRenderTarget(this.rtA);
      renderer.clear();
      this.blurQuad.render(renderer);
    }

    // 3. Additive composite over the HDR scene.
    this.compMat.uniforms.tBase.value = readBuffer.texture;
    this.compMat.uniforms.tBloom.value = this.rtA.texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    renderer.clear();
    this.compQuad.render(renderer);
  }
}

/* ------------------------------------------------------------------ */
/* 3. Depth-of-field: half/full-res gather + full-res CoC composite    */
/* ------------------------------------------------------------------ */
class DofPass extends Pass {
  constructor(scenePass) {
    super();
    this.scenePass = scenePass;
    this.needsSwap = true;
    this.scale = 1;
    this.debug = false;
    this._w = 1;
    this._h = 1;
    this.blurRT = null;

    this.blurMat = new THREE.ShaderMaterial({
      uniforms: {
        tColor: { value: null },
        tDepth: { value: null },
        cameraNear: { value: 0.01 },
        cameraFar: { value: 100 },
        focus: { value: 1 },
        cocScale: { value: 4.6 },
        maxCoc: { value: 8 },
        texel: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
        radiusScale: { value: 1 },
      },
      vertexShader: COPY_VERT,
      fragmentShader: /* glsl */`
        precision highp float;
        uniform sampler2D tColor;
        uniform vec2 texel;
        uniform float radiusScale;
        uniform float focus;
        uniform float cocScale;
        uniform float maxCoc;
        varying vec2 vUv;
        ${DEPTH_GLSL}
        void main(){
          float dist = viewDistance(vUv);
          float radius = cocPx(dist) * radiusScale;
          vec3 sum = texture2D(tColor, vUv).rgb;
          float wsum = 1.0;
          for (int i = 0; i < 16; i++) {
            float fi = float(i);
            float a = fi * 2.39996323;
            float r = sqrt((fi + 0.5) / 16.0) * radius;
            vec2 off = vec2(cos(a), sin(a)) * r * texel;
            sum += texture2D(tColor, vUv + off).rgb;
            wsum += 1.0;
          }
          gl_FragColor = vec4(sum / wsum, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });

    this.compositeMat = new THREE.ShaderMaterial({
      uniforms: {
        tSharp: { value: null },
        tBlur: { value: null },
        tDepth: { value: null },
        cameraNear: { value: 0.01 },
        cameraFar: { value: 100 },
        focus: { value: 1 },
        cocScale: { value: 4.6 },
        maxCoc: { value: 8 },
        debug: { value: 0 },
      },
      vertexShader: COPY_VERT,
      fragmentShader: /* glsl */`
        precision highp float;
        uniform sampler2D tSharp;
        uniform sampler2D tBlur;
        uniform float debug;
        uniform float focus;
        uniform float cocScale;
        uniform float maxCoc;
        varying vec2 vUv;
        ${DEPTH_GLSL}
        void main(){
          float dist = viewDistance(vUv);
          float coc = cocPx(dist);
          if (debug > 0.5) {
            gl_FragColor = vec4(vec3(coc / maxCoc), 1.0);
            return;
          }
          vec3 sharp = texture2D(tSharp, vUv).rgb;
          vec3 blur = texture2D(tBlur, vUv).rgb;
          // In-focus (<=1 px) stays pixel-sharp; 1..2 px ramps into bokeh.
          float k = smoothstep(0.75, 1.75, coc);
          gl_FragColor = vec4(mix(sharp, blur, k), 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });

    this.blurQuad = new FullScreenQuad(this.blurMat);
    this.compositeQuad = new FullScreenQuad(this.compositeMat);
  }

  setSize(w, h) {
    this._w = Math.max(1, w);
    this._h = Math.max(1, h);
    this._rebuild();
  }

  setScale(scale) {
    if (this.scale === scale) return;
    this.scale = scale;
    this._rebuild();
  }

  _rebuild() {
    if (this.blurRT) { this.blurRT.dispose(); this.blurRT = null; }
    const bw = Math.max(1, Math.round(this._w * this.scale));
    const bh = Math.max(1, Math.round(this._h * this.scale));
    this.blurRT = new THREE.WebGLRenderTarget(bw, bh, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    });
    this.blurMat.uniforms.texel.value.set(1 / bw, 1 / bh);
  }

  sync(camera, focus, cocScale, maxCoc) {
    const depth = this.scenePass.rt.depthTexture;
    for (const u of [this.blurMat.uniforms, this.compositeMat.uniforms]) {
      u.tDepth.value = depth;
      u.cameraNear.value = camera.near;
      u.cameraFar.value = camera.far;
      u.focus.value = focus;
      u.cocScale.value = cocScale;
      u.maxCoc.value = maxCoc;
    }
    this.blurMat.uniforms.radiusScale.value = this.scale;
    this.compositeMat.uniforms.debug.value = this.debug ? 1 : 0;
  }

  render(renderer, writeBuffer, readBuffer) {
    this.blurMat.uniforms.tColor.value = readBuffer.texture;
    renderer.setRenderTarget(this.blurRT);
    renderer.clear();
    this.blurQuad.render(renderer);

    this.compositeMat.uniforms.tSharp.value = readBuffer.texture;
    this.compositeMat.uniforms.tBlur.value = this.blurRT.texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    renderer.clear();
    this.compositeQuad.render(renderer);
  }
}

/* ------------------------------------------------------------------ */
/* 4. Final grade: the only tone map + sRGB conversion                 */
/* ------------------------------------------------------------------ */
class FinalGradePass extends Pass {
  constructor() {
    super();
    this.needsSwap = false;
    this.uniforms = {
      tDiffuse: { value: null },
      uExposure: { value: 1.0 },
      uGrade: { value: 1.0 },
      uVignette: { value: 0.16 },
      uGrain: { value: 2.0 / 255 },
      uLift: { value: 0.004 },
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1280, 720) },
      uDebug: { value: 0 },
    };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: COPY_VERT,
      fragmentShader: /* glsl */`
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform float uExposure;
        uniform float uGrade;
        uniform float uVignette;
        uniform float uGrain;
        uniform float uLift;
        uniform float uTime;
        uniform vec2 uResolution;
        uniform float uDebug;
        varying vec2 vUv;

        vec3 acesFilm(vec3 x){
          return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
        }
        vec3 linearToSRGB(vec3 c){
          return mix(1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, 12.92 * c, step(c, vec3(0.0031308)));
        }
        float hash(vec2 p){
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }

        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          if (uDebug > 0.5) { gl_FragColor = vec4(c, 1.0); return; }

          c *= uExposure;
          c += uLift * uGrade * vec3(0.55, 0.75, 1.0); // cold shadow lift
          c = acesFilm(c);

          // Teal/amber split tone: shadows cool, highlights warm, mids clean.
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          vec3 tint = mix(vec3(0.94, 1.00, 1.06), vec3(1.04, 1.00, 0.95),
                          smoothstep(0.12, 0.62, l));
          c *= mix(vec3(1.0), tint, 0.55 * uGrade);

          // gentle S-curve; keeps the night readable (no crushed p5)
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.08 * uGrade);

          vec3 srgb = linearToSRGB(clamp(c, 0.0, 1.0));

          /* LV-07: chroma guard. The amber split-tone leaves a thin band of
           * lamp-lit surfaces at HSV S 0.90-0.93; the plan caps chroma at 0.9
           * (<= 0.5 % of pixels above it) and the NE delivery pose measured
           * 0.61 %. Folding only the last part of the chroma back onto the
           * pixel's own luma keeps the grade and the hue and leaves luma
           * untouched, so the histogram gates do not move. */
          float cmax = max(max(srgb.r, srgb.g), srgb.b);
          float cmin = min(min(srgb.r, srgb.g), srgb.b);
          float csat = (cmax - cmin) / max(cmax, 1e-4);
          float kLo = 0.86, kHi = 0.9;
          if (csat > kLo) {
            float target = mix(kLo, kHi, smoothstep(kLo, 1.0, csat));
            srgb = mix(vec3(dot(srgb, vec3(0.2126, 0.7152, 0.0722))), srgb, target / csat);
          }

          vec2 q = vUv - 0.5;
          q.x *= uResolution.x / max(uResolution.y, 1.0);
          float r = length(q) * 1.41421356;
          srgb *= 1.0 - uVignette * smoothstep(0.55, 1.05, r);

          // triangular grain at ~24 fps; sigma = amp/sqrt(6) <= 3/255
          float t = floor(uTime * 24.0);
          float g = hash(gl_FragCoord.xy + vec2(t * 61.7, t * 37.3))
                  + hash(gl_FragCoord.xy * 1.37 + vec2(t * 11.3, t * 53.1)) - 1.0;
          srgb += g * uGrain;

          gl_FragColor = vec4(srgb, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.quad = new FullScreenQuad(this.material);
  }

  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.tDiffuse.value = readBuffer.texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    renderer.clear();
    this.quad.render(renderer);
  }
}

/* ------------------------------------------------------------------ */
/* 5. CoC debug: direct depth readback as greyscale (QA only)          */
/* ------------------------------------------------------------------ */
class CocDebugPass extends Pass {
  constructor() {
    super();
    this.needsSwap = false;
    this.uniforms = {
      tDepth: { value: null },
      cameraNear: { value: 0.01 },
      cameraFar: { value: 100 },
      focus: { value: 1 },
      cocScale: { value: 4.6 },
      maxCoc: { value: 8 },
    };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: COPY_VERT,
      fragmentShader: /* glsl */`
        precision highp float;
        uniform float focus;
        uniform float cocScale;
        uniform float maxCoc;
        varying vec2 vUv;
        ${DEPTH_GLSL}
        void main(){
          float d = viewDistance(vUv);
          float coc = cocPx(d);
          gl_FragColor = vec4(vec3(coc / maxCoc), 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.quad = new FullScreenQuad(this.material);
  }

  sync(camera, focus, cocScale, maxCoc, depth) {
    this.uniforms.tDepth.value = depth;
    this.uniforms.cameraNear.value = camera.near;
    this.uniforms.cameraFar.value = camera.far;
    this.uniforms.focus.value = focus;
    this.uniforms.cocScale.value = cocScale;
    this.uniforms.maxCoc.value = maxCoc;
  }

  render(renderer, writeBuffer) {
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    renderer.clear();
    this.quad.render(renderer);
  }
}

/* ------------------------------------------------------------------ */
/* Pipeline                                                            */
/* ------------------------------------------------------------------ */
export class PostPipeline {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;

    this.enabled = true;
    this.quality = 2;
    this.exposure = 0.95;
    this.focus = 1;
    this.focusTarget = 1;
    this.focusRate = 14;
    this.cocScale = 4.6;
    this.maxCoc = 8;
    this.debugCoc = false;
    this.bloomEnabled = true;
    this.dofEnabled = true;
    this.grainEnabled = true;
    this.vignetteStrength = 0.16;
    this.lift = 0.012;
    this.elapsed = 0;
    this._sized = false;
    this._w = 1280;
    this._h = 720;

    this.composer = new EffectComposer(renderer);
    this.scenePass = new SceneCapturePass(scene, camera);
    this.bloom = new BloomPass();
    this.dof = new DofPass(this.scenePass);
    this.final = new FinalGradePass();
    this.debugPass = new CocDebugPass();

    this.composer.addPass(this.scenePass);
    this.composer.addPass(this.bloom);
    this.composer.addPass(this.dof);
    this.composer.addPass(this.final);
    this.composer.addPass(this.debugPass);
  }

  setSize(width, height, pixelRatio) {
    this._w = Math.max(1, Math.round(width * pixelRatio));
    this._h = Math.max(1, Math.round(height * pixelRatio));
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);
    this._sized = true;
    this._applyTierSize();
  }

  setQuality(q) {
    this.quality = Math.max(0, Math.min(2, q | 0));
    this._applyTierSize();
  }

  _applyTierSize() {
    if (!this._sized) return;
    const q = this.quality;
    this.bloom.enabled = this.bloomEnabled && q >= 1;
    this.dof.enabled = this.dofEnabled && q >= 1;
    this.dof.setScale(q >= 2 ? 1 : 0.5);
    // Bloom runs at half res on High, ~third on Medium; Low disables it.
    this.bloom.setScale(q >= 2 ? 0.5 : 0.34);
    this.bloom.setSize(this._w, this._h);
  }

  setFocus(target, dt) {
    const step = Math.max(0, Math.min(dt || 0, 0.1));
    this.focusTarget = target;
    const k = 1 - Math.exp(-this.focusRate * step);
    this.focus += (target - this.focus) * k;
  }

  sync() {
    this.dof.sync(this.camera, this.focus, this.cocScale, this.maxCoc);
    this.dof.debug = false;
    this.dof.setScale(this.quality >= 2 ? 1 : 0.5);
    this.dof.enabled = this.dofEnabled && this.quality >= 1;
    this.bloom.enabled = this.bloomEnabled && this.quality >= 1;
    this.bloom.sync();
    this.debugPass.enabled = this.debugCoc;
    this.debugPass.sync(this.camera, this.focus, this.cocScale, this.maxCoc,
      this.scenePass.rt.depthTexture);
    this.final.uniforms.uExposure.value = this.exposure;
    this.final.uniforms.uGrade.value = 1.0;
    this.final.uniforms.uLift.value = this.lift;
    this.final.uniforms.uVignette.value = this.vignetteStrength;
    this.final.uniforms.uGrain.value = this.grainEnabled ? 2.0 / 255 : 0;
    this.final.uniforms.uResolution.value.set(this._w, this._h);
    this.final.uniforms.uTime.value = this.elapsed;
    this.final.uniforms.uDebug.value = 0;
  }

  render(dt) {
    this.elapsed += Math.max(0, Math.min(dt || 0, 0.1));
    if (!this.enabled) {
      this.renderer.render(this.scene, this.camera);
      return;
    }
    this.sync();
    this.composer.render(dt);
  }

  setDebugCoc(on) {
    this.debugCoc = !!on;
    this._applyTierSize();
  }

  info() {
    const b = this.bloom;
    const d = this.dof;
    return {
      enabled: this.enabled,
      quality: this.quality,
      exposure: this.exposure,
      lift: this.lift,
      focus: +this.focus.toFixed(4),
      focusTarget: +this.focusTarget.toFixed(4),
      cocScale: this.cocScale,
      maxCoc: this.maxCoc,
      debugCoc: this.debugCoc,
      bloom: {
        enabled: b.enabled,
        strength: b.strength,
        threshold: b.threshold,
        knee: b.knee,
        resolution: b._bw ? [b._bw, b._bh] : null,
      },
      dof: {
        enabled: d.enabled,
        scale: d.scale,
        blurSize: d.blurRT ? [d.blurRT.width, d.blurRT.height] : null,
      },
      grain: 2.0 / 255,
      vignette: this.vignetteStrength,
    };
  }

  dispose() {
    this.composer.dispose();
  }
}
