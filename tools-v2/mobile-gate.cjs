#!/usr/bin/env node
/* tools-v2/mobile-gate.cjs — M-02 mobile/touch gate.
 *
 * Emulates a landscape phone (844x390, DPR 3, isMobile, hasTouch), drives
 * real touch events through CDP, and records:
 *   - input facade: stick -> steer/throttle/brake; pad -> aim; release -> swing
 *   - stick drag does NOT move the arm (the old global pointermove bug)
 *   - pause button frees every held control
 *   - portrait overlay + auto-pause
 *   - LOW tier: 0 shadow maps, pixelRatio <= 1.5, quality control works
 *   - p50/p95/p99 frame time and draw calls on a frozen scene
 *   - 0 pageerror / console.error
 *
 * NOTE: this is a regression gate, not an fps verdict. The mobile fps gate
 * (30 fps on a Pixel-4a-class device) is signed on real hardware over CDP:
 *   adb forward tcp:9222 localabstract:chrome_devtools_remote
 *   chromium.connectOverCDP('http://localhost:9222')
 * exactly as MOBILE-TOUCH-RESEARCH §6.3(b) describes.
 */
'use strict';
const lib = require('./lib.cjs');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'shots/look-v2/M-02');
const EVIDENCE = path.join(ROOT, 'docs/look-v2/M-02-gate-evidence.json');

const W = 844, H = 390, DPR = 3;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function centre(box) { return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; }

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const { server, origin, close } = await lib.startStaticServer();
  const browser = await lib.launchBrowser({ headless: true });
  const ctx = await browser.newContext({
    viewport: { width: W, height: H }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true,
  });
  const page = await ctx.newPage();
  const errors = lib.attachErrorCollectors(page);
  const cdp = await ctx.newCDPSession(page);
  const touch = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });

  const evidence = {
    task: 'M-02 mobile touch', generatedAt: new Date().toISOString(),
    repoHead: require('child_process').execSync('git rev-parse HEAD', { cwd: ROOT }).toString().trim(),
    emulation: { viewport: `${W}x${H}`, deviceScaleFactor: DPR, isMobile: true, hasTouch: true,
      note: 'regression gate only; the fps verdict is signed on a real device over CDP (§6.3b)' },
    checks: {}, touch: {}, shots: {},
  };

  try {
    const t0 = Date.now();
    await page.goto(lib.targetUrl(origin, 'src-v2/index.html'), { waitUntil: 'load' });
    await lib.waitGameReady(page, 60000);
    // PWA: manifest + icons resolve on the same origin
    const pwa = await page.evaluate(async () => {
      const link = document.querySelector('link[rel=manifest]');
      const href = link ? link.href : null;
      let manifest = null, icons = [];
      if (href) {
        try {
          manifest = await (await fetch(href)).json();
          icons = await Promise.all((manifest.icons || []).map(async i => {
            const r = await fetch(new URL(i.src, href));
            return { src: i.src, status: r.status, type: r.headers.get('content-type') };
          }));
        } catch (e) { manifest = { error: String(e) }; }
      }
      const apple = document.querySelector('link[rel=apple-touch-icon]');
      return { href, manifest, icons, apple: apple && apple.href };
    });
    evidence.pwa = pwa;
    evidence.checks.pwaManifest = !!(pwa.manifest && pwa.manifest.display === 'fullscreen' &&
      pwa.manifest.orientation === 'landscape');
    evidence.checks.pwaIcons = pwa.icons.length > 0 && pwa.icons.every(i => i.status === 200);

    // mobile detection + default tier
    const boot = await page.evaluate(() => {
      const v = window.__lookView;
      const rig = v && v.roomV2 && v.roomV2.rig;
      return {
        touchClass: document.body.classList.contains('touch'),
        settingsQuality: G.settings.quality,
        viewQuality: v && v.quality,
        pixelRatio: v && v.renderer.getPixelRatio(),
        buffer: v && (v.renderer.domElement.width + 'x' + v.renderer.domElement.height),
        spotShadow: !!(rig && rig.lampSpot && rig.lampSpot.castShadow),
        moonShadow: !!(rig && rig.moon && rig.moon.castShadow),
        degradeOrder: G.touch.degradeOrder,
        maxPixelRatioTouch: CONFIG.quality.pixelRatio[2],
      };
    });
    evidence.boot = boot;
    evidence.checks.touchBodyClass = boot.touchClass === true;
    evidence.checks.defaultLowOnTouch = boot.settingsQuality === 0 && boot.viewQuality === 0;
    evidence.checks.lowZeroShadows = boot.spotShadow === false && boot.moonShadow === false;
    evidence.checks.pixelRatioCap = boot.viewQuality === 0 ? boot.pixelRatio <= 1.5 : false;

    // quality control in Settings (D2) + D1 (rig follows the tier)
    const quality = await page.evaluate(() => {
      const before = { q: G.settings.quality, spot: window.__lookView.roomV2.rig.lampSpot.castShadow };
      G.settings.quality = 1; applyQualitySetting(false);
      const mid = { q: window.__lookView.quality, spot: window.__lookView.roomV2.rig.lampSpot.castShadow,
        moon: window.__lookView.roomV2.rig.moon.castShadow };
      G.settings.quality = 0; applyQualitySetting(false);
      const low = { q: window.__lookView.quality, spot: window.__lookView.roomV2.rig.lampSpot.castShadow,
        moon: window.__lookView.roomV2.rig.moon.castShadow };
      return { before, mid, low, button: document.getElementById('setQualityBtn').textContent };
    });
    evidence.quality = quality;
    evidence.checks.setQualityChangesRig = quality.mid.spot === true && quality.mid.moon === true &&
      quality.low.spot === false && quality.low.moon === false;
    evidence.checks.qualityButtonExists = /Quality:/.test(quality.button);

    // start a run
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(600);
    await page.evaluate(() => { if (typeof skipOnboarding === 'function') skipOnboarding(); });
    await sleep(300);

    // minimum target sizes (44 px)
    const boxes = await page.evaluate(() => {
      const out = {};
      for (const id of ['stickZone', 'aimPad', 'boostBtn', 'pauseBtn', 'chargeBtn', 'muteBtn']) {
        const el = document.getElementById(id); const r = el.getBoundingClientRect();
        out[id] = { w: +r.width.toFixed(1), h: +r.height.toFixed(1), x: +r.x.toFixed(1), y: +r.y.toFixed(1) };
      }
      return out;
    });
    evidence.boxes = boxes;
    evidence.checks.minTargets44 = ['boostBtn', 'pauseBtn', 'chargeBtn', 'muteBtn']
      .every(id => boxes[id].w >= 44 && boxes[id].h >= 44);

    // ---- stick: right push => steer ~ -1, arm yaw must not move ----
    const stickC = centre({ x: boxes.stickZone.x, y: boxes.stickZone.y, width: boxes.stickZone.w, height: boxes.stickZone.h });
    const yaw0 = await page.evaluate(() => +G.arm.yaw.toFixed(4));
    await touch('touchStart', [{ x: stickC.x, y: stickC.y, id: 1 }]);
    await touch('touchMove', [{ x: stickC.x + 40, y: stickC.y, id: 1 }]);
    await sleep(250);
    const stickRight = await page.evaluate(() => ({
      steer: +G.input.steer.toFixed(3), throttle: +G.input.throttle.toFixed(3), brake: +G.input.brake.toFixed(3),
      yaw: +G.arm.yaw.toFixed(4), phase: G.arm.phase,
    }));
    await touch('touchMove', [{ x: stickC.x, y: stickC.y - 40, id: 1 }]);
    await sleep(200);
    const stickUp = await page.evaluate(() => ({
      steer: +G.input.steer.toFixed(3), throttle: +G.input.throttle.toFixed(3), brake: +G.input.brake.toFixed(3),
    }));
    await touch('touchEnd', []);
    await sleep(100);
    const stickReleased = await page.evaluate(() => ({
      steer: +G.input.steer.toFixed(3), throttle: +G.input.throttle.toFixed(3), brake: +G.input.brake.toFixed(3),
      active: G.touch.stick.active,
    }));
    evidence.touch.stick = { right: stickRight, up: stickUp, released: stickReleased, yawBefore: yaw0 };
    evidence.checks.stickSteers = stickRight.steer <= -0.8;
    evidence.checks.stickThrottle = stickUp.throttle >= 0.8;
    evidence.checks.stickReleases = stickReleased.active === false && stickReleased.steer === 0 && stickReleased.throttle === 0;
    evidence.checks.stickDoesNotAim = Math.abs(stickRight.yaw - yaw0) <= 0.02;

    // ---- aim pad: drag rotates the arm; release swings ----
    const padC = centre({ x: boxes.aimPad.x, y: boxes.aimPad.y, width: boxes.aimPad.w, height: boxes.aimPad.h });
    const armBefore = await page.evaluate(() => ({ yaw: +G.arm.yaw.toFixed(4), phase: G.arm.phase }));
    await touch('touchStart', [{ x: padC.x, y: padC.y, id: 2 }]);
    await touch('touchMove', [{ x: padC.x - 34, y: padC.y - 20, id: 2 }]);
    await sleep(300);
    const aimLive = await page.evaluate(() => ({
      active: G.input.aim.active, source: G.input.aim.source,
      x: Math.round(G.input.aim.x), y: Math.round(G.input.aim.y),
      yaw: +G.arm.yaw.toFixed(4), yawVel: +G.arm.yawVel.toFixed(3), phase: G.arm.phase,
      reticle: getComputedStyle(document.getElementById('aimReticle')).display,
    }));
    await touch('touchEnd', []);
    await sleep(60);
    const afterSwing = await page.evaluate(() => ({ phase: G.arm.phase, t: +G.arm.t.toFixed(3) }));
    evidence.touch.aim = { armBefore, aimLive, afterSwing };
    evidence.checks.aimPadRotates = aimLive.active && Math.abs(aimLive.yaw - armBefore.yaw) > 0.05;
    evidence.checks.aimReticle = aimLive.reticle !== 'none';
    evidence.checks.releaseSwings = afterSwing.phase !== 'ready';

    // ---- pause button: PAUSED + all touch controls released ----
    // Reset the run first: the drive/aim probes can leave a fail beat or a
    // resume countdown live, and pauseGame rightly refuses during those.
    await page.evaluate(() => { keys[' '] = false; startLevelRun(); setScreen('PLAYING'); });
    await sleep(400);
    const pC = centre({ x: boxes.pauseBtn.x, y: boxes.pauseBtn.y, width: boxes.pauseBtn.w, height: boxes.pauseBtn.h });
    // hold the stick while pausing: the pause must release it
    await touch('touchStart', [{ x: stickC.x - 35, y: stickC.y, id: 3 }]);
    await sleep(80);
    await touch('touchStart', [{ x: pC.x, y: pC.y, id: 4 }]);
    await touch('touchEnd', []);
    await sleep(250);
    const paused = await page.evaluate(() => ({
      screen: G.screen, stickActive: G.touch.stick.active, boost: G.touch.boost.held,
      steer: G.input.steer, throttle: G.input.throttle,
      failT: G.run.failT, celebrateT: G.run.celebrateT, resumeT: G.run.resumeT,
    }));
    evidence.touch.pause = paused;
    evidence.checks.pauseWorks = paused.screen === 'PAUSED';
    evidence.checks.pauseReleasesTouch = !paused.stickActive && !paused.boost && paused.steer === 0;
    // resume for the rest of the run
    await page.evaluate(() => startResumeCountdown());
    await sleep(1200);
    await page.evaluate(() => { keys[' ']=false; });
    // portrait pause must be tested from an actually running screen
    await page.evaluate(() => {
      if (G.screen !== 'PLAYING') { startLevelRun(); setScreen('PLAYING'); }
      G.run.failT = -1; G.run.celebrateT = -1; G.run.resumeT = -1;
    });
    await sleep(400);

    // ---- portrait: overlay + auto-pause ----
    await page.setViewportSize({ width: 390, height: 844 });
    await sleep(300);
    const portrait = await page.evaluate(() => ({
      portraitLock: document.body.classList.contains('portraitLock'),
      screen: G.screen,
      overlay: getComputedStyle(document.getElementById('rotateOverlay')).display,
      innerW: innerWidth, innerH: innerHeight,
    }));
    evidence.portrait = portrait;
    evidence.checks.portraitOverlay = portrait.portraitLock && portrait.overlay === 'flex';
    evidence.checks.portraitPauses = portrait.screen === 'PAUSED';
    await page.screenshot({ path: path.join(OUT_DIR, 'portrait.png') });
    evidence.shots.portrait = 'shots/look-v2/M-02/portrait.png';
    await page.setViewportSize({ width: W, height: H });
    await sleep(400);

    // ---- landscape screenshot with controls ----
    if (await page.evaluate(() => G.screen) !== 'PLAYING') {
      await page.evaluate(() => { setScreen('PLAYING'); });
      await sleep(300);
    }
    await page.screenshot({ path: path.join(OUT_DIR, 'landscape.png') });
    evidence.shots.landscape = 'shots/look-v2/M-02/landscape.png';

    // ---- perf: frozen scene, tier LOW, 60 frames gl.finish() ----
    await page.evaluate(() => { keys['w']=true; });
    await sleep(1200);
    await page.evaluate(() => { keys['w']=false; if (G.screen === 'PLAYING') pauseGame(); });
    await sleep(300);
    const perf = await page.evaluate(() => {
      const V = window.__lookView, R = V.renderer, gl = V.gl, F = window.render;
      G.settings.quality = 0; V.autoCap = 0; V.setQuality(0);
      for (let i = 0; i < 16; i++) { F(); gl.finish(); }
      R.info.reset(); F();
      const draws = R.info.render.calls, tris = R.info.render.triangles;
      const s = [];
      for (let i = 0; i < 60; i++) { const t0 = performance.now(); F(); gl.finish(); s.push(performance.now() - t0); }
      s.sort((a, b) => a - b);
      const q = p => +s[Math.min(59, Math.floor(60 * p))].toFixed(2);
      return {
        p50: q(.5), p95: q(.95), p99: q(.99),
        draws, triangles: Math.round(tris),
        buffer: R.domElement.width + 'x' + R.domElement.height,
        pixelRatio: R.getPixelRatio(),
        viewQuality: V.quality,
        spotShadow: !!V.roomV2.rig.lampSpot.castShadow,
        moonShadow: !!V.roomV2.rig.moon.castShadow,
        bloom: !!V.post.bloom.enabled, dof: !!V.post.dof.enabled,
      };
    });
    evidence.perf = perf;
    evidence.checks.perfDraws = perf.draws <= 120;
    evidence.checks.perfZeroShadows = perf.spotShadow === false && perf.moonShadow === false;
    evidence.checks.perfPixelRatio = perf.pixelRatio <= 1.5;

    evidence.errors = errors.summary();
    evidence.checks.zeroErrors = evidence.errors.totalErrors === 0;
    evidence.elapsedMs = Date.now() - t0;
    const failed = Object.entries(evidence.checks).filter(([, v]) => v !== true).map(([k]) => k);
    evidence.failed = failed;
    evidence.pass = failed.length === 0;
    fs.writeFileSync(EVIDENCE, JSON.stringify(evidence, null, 2));
    console.log(JSON.stringify({ pass: evidence.pass, failed, perf, checks: evidence.checks, errors: evidence.errors.totalErrors }, null, 2));
    if (failed.length) process.exitCode = 1;
  } catch (e) {
    evidence.error = String((e && e.stack) || e);
    evidence.errors = errors.summary();
    fs.writeFileSync(EVIDENCE, JSON.stringify(evidence, null, 2));
    console.error(evidence.error);
    process.exitCode = 1;
  } finally {
    await browser.close();
    await close();
  }
})();
