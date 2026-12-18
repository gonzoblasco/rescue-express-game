#!/usr/bin/env node
/* tools-v2/lv04-captures.cjs — LV-04 ambient-life captures + in-page audits.
 *
 * Output: shots/look-v2/LV-04/
 *   - five bank poses (same cameras as LV-02/LV-03) + hero + side-window +
 *     window close-up + lamp close-up
 *   - A/B pairs for rays, dust, plants and curtains (canvas readback, no
 *     compositor lag), plus "before" (life off) for the board
 *   - captures.json with per-pose audits (particle screen size/overdraw,
 *     shaft count, curtain sample, clearance, projected ROIs) and the 12 s
 *     lamp/curtain time series for the gate harness.
 *
 * Usage: node tools-v2/lv04-captures.cjs [--out shots/look-v2/LV-04]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');

function posesFromBounds(B) {
  const x0 = B.innerX[0], x1 = B.innerX[1], z0 = B.innerZ[0], z1 = B.innerZ[1];
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const look = [cx, 8, cz];
  return [
    { id: 'corner-SW', pos: [x0 + 16, 60, z0 + 16], look },
    { id: 'corner-SE', pos: [x1 - 16, 60, z0 + 16], look },
    { id: 'corner-NW', pos: [x0 + 16, 60, z1 - 16], look },
    { id: 'corner-NE', pos: [x1 - 16, 60, z1 - 16], look },
    { id: 'center', pos: [cx + 4, 36, cz - 30], look: [cx - 14, 10, cz - 4], fov: 68 },
    { id: 'hero', pos: [-38, 26, -34], look: [-4, 6, 8], fov: 62 },
    // Side-on to the window: the four shafts separate and read as volume.
    { id: 'side-window', pos: [x1 + 8, 26, 6], look: [-14, 24, 44], fov: 55 },
    // Close-ups for the curtain pair, the lamp dust and the window start.
    { id: 'window-close', pos: [-19, 31, 8], look: [-19, 26, 53], fov: 52 },
    { id: 'lamp-close', pos: [5, 26, 20], look: [22, 17, 46], fov: 45 },
  ];
}

async function setPose(page, p) {
  await page.evaluate((pose) => {
    window.__re09PhotoPose(pose, { hideTruck: false });
    if (typeof updateCutaway === 'function') updateCutaway(G.cam);
    for (let i = 0; i < 4; i++) render();
    const v = window.__lookView;
    v.post.focus = v.post.focusTarget;
    render();
  }, p);
  await sleep(180);
  await page.evaluate(() => {
    const v = window.__lookView;
    v.post.focus = v.post.focusTarget;
    render();
  });
}

async function saveCanvas(page, file) {
  const data = await page.evaluate(() => canvas.toDataURL('image/png'));
  fs.writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));
}

(async () => {
  const args = { out: 'shots/look-v2/LV-04' };
  for (let i = 2; i < process.argv.length; i++) {
    if (process.argv[i] === '--out') args.out = process.argv[++i];
  }
  const outDir = path.resolve(ROOT, args.out);
  fs.mkdirSync(outDir, { recursive: true });

  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  try {
    const { page, errors } = await newGamePage(browser);
    page.setDefaultTimeout(120000);
    await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(1100);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(600);

    const { bounds } = await page.evaluate(() => ({ bounds: window.__bounds }));
    const poses = posesFromBounds(bounds);
    const poseById = Object.fromEntries(poses.map((p) => [p.id, p]));

    // 1. Fixed time series: curtain marker + lamp intensity, 12 s at rAF.
    //    The camera is frozen on the hero pose; render() is called from the
    //    sampler so the values come from the same path the game uses.
    await setPose(page, poseById['hero']);
    const series = await page.evaluate(async () => {
      const v = window.__lookView;
      const out = { t: [], marker: [[], []], lamp: [], flickerM: [] };
      const t0 = performance.now();
      let last = -1;
      await new Promise((resolve) => {
        function tick(ts) {
          const e = (performance.now() - t0) / 1000;
          if (e > 12) { resolve(); return; }
          render();
          const c = window.__lv04.curtain();
          out.t.push(+e.toFixed(4));
          out.marker[0].push(+c.panels[0].current.marker.toFixed(6));
          out.marker[1].push(+c.panels[1].current.marker.toFixed(6));
          out.lamp.push(+window.__v2Room.rig.lamp.intensity.toFixed(6));
          out.flickerM.push(+window.__v2Room.rig.flicker.m.toFixed(6));
          last = e;
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
      return { ...out, seconds: last, frames: out.t.length };
    });

    // 2. Full captures at every pose, with the per-pose audits.
    const shots = [];
    const audits = {};
    for (const p of poses) {
      await setPose(page, p);
      const file = path.join(outDir, `${p.id}.png`);
      await saveCanvas(page, file);
      const audit = await page.evaluate(() => ({
        particles: window.__lv04.particles(),
        shafts: window.__lv04.shafts(),
        curtain: window.__lv04.curtain(),
        clearance: window.__lv04.clearance(),
        screen: window.__lv04.screen(),
        stats: window.__lookStats,
      }));
      audits[p.id] = audit;
      shots.push({ id: p.id, pose: p, file: rel(file), screen: audit.screen, stats: audit.stats });
      console.log(`shot ${p.id} particles ${audit.particles.n} maxPx ${audit.particles.maxPointPx} outside ${audit.particles.outsideVolume} shafts ${audit.shafts.count}`);
    }

    // 3. A/B pairs (canvas readback, same camera, same frame path).
    const files = {};
    // Grain is animated per frame; disable it so an on/off pair differs only
    // by the system under test (beams, dust, plants, curtains).
    await page.evaluate(() => { window.__lookView.post.grainEnabled = false; render(); });

    // Rays: side window pose, full life on vs shafts off.
    await setPose(page, poseById['side-window']);
    await page.evaluate(() => { window.__lookView.points.visible = false; render(); });
    files.raysOn = rel(path.join(outDir, 'rays-on.png'));
    await saveCanvas(page, path.join(outDir, 'rays-on.png'));
    await page.evaluate(() => { window.__lv04.setShafts(false); render(); });
    files.raysOff = rel(path.join(outDir, 'rays-off.png'));
    await saveCanvas(page, path.join(outDir, 'rays-off.png'));
    await page.evaluate(() => { window.__lv04.setShafts(true); window.__lookView.points.visible = true; render(); });

    // Dust: lamp close-up, full life on vs dust off (game dust hidden in both).
    await setPose(page, poseById['lamp-close']);
    await page.evaluate(() => {
      window.__lookView.points.visible = false;
      window.__lv04.setShafts(false);
      window.__lv04.setCurtains(false);
      window.__lv04.setPlants(false);
      render();
    });
    files.dustOn = rel(path.join(outDir, 'dust-on.png'));
    await saveCanvas(page, path.join(outDir, 'dust-on.png'));
    await page.evaluate(() => { window.__lv04.setDust(false); render(); });
    files.dustOff = rel(path.join(outDir, 'dust-off.png'));
    await saveCanvas(page, path.join(outDir, 'dust-off.png'));
    await page.evaluate(() => {
      window.__lv04.setDust(true);
      window.__lookView.points.visible = true;
      window.__lv04.setShafts(true);
      window.__lv04.setCurtains(true);
      window.__lv04.setPlants(true);
      render();
    });

    // Moon dust: side-window, shafts/curtains/plants off so the only change
    // is the 280 particles inside the beam volume.
    await setPose(page, poseById['side-window']);
    await page.evaluate(() => {
      window.__lookView.points.visible = false;
      window.__lv04.setShafts(false);
      window.__lv04.setCurtains(false);
      window.__lv04.setPlants(false);
      render();
    });
    files.dustMoonOn = rel(path.join(outDir, 'dust-moon-on.png'));
    await saveCanvas(page, path.join(outDir, 'dust-moon-on.png'));
    await page.evaluate(() => { window.__lv04.setDust(false); render(); });
    files.dustMoonOff = rel(path.join(outDir, 'dust-moon-off.png'));
    await saveCanvas(page, path.join(outDir, 'dust-moon-off.png'));
    await page.evaluate(() => {
      window.__lv04.setDust(true);
      window.__lookView.points.visible = true;
      window.__lv04.setShafts(true);
      window.__lv04.setCurtains(true);
      window.__lv04.setPlants(true);
      render();
    });

    // Plants: side-window pose, full life vs plants off.
    await setPose(page, poseById['side-window']);
    await page.evaluate(() => { window.__lookView.points.visible = false; render(); });
    files.plantsOn = rel(path.join(outDir, 'plants-on.png'));
    await saveCanvas(page, path.join(outDir, 'plants-on.png'));
    await page.evaluate(() => { window.__lv04.setPlants(false); render(); });
    files.plantsOff = rel(path.join(outDir, 'plants-off.png'));
    await saveCanvas(page, path.join(outDir, 'plants-off.png'));
    await page.evaluate(() => { window.__lv04.setPlants(true); window.__lookView.points.visible = true; render(); });

    // Curtains: window close-up, curtains only (shafts/dust/plants off),
    // two frames half a period apart (max sway difference).
    await setPose(page, poseById['window-close']);
    await page.evaluate(() => {
      window.__lookView.points.visible = false;
      window.__lv04.setShafts(false);
      window.__lv04.setDust(false);
      window.__lv04.setPlants(false);
      render();
    });
    files.curtainA = rel(path.join(outDir, 'curtain-a.png'));
    await saveCanvas(page, path.join(outDir, 'curtain-a.png'));
    await sleep(2500);
    await page.evaluate(() => { render(); });
    await sleep(80);
    await page.evaluate(() => { render(); });
    files.curtainB = rel(path.join(outDir, 'curtain-b.png'));
    await saveCanvas(page, path.join(outDir, 'curtain-b.png'));
    await page.evaluate(() => {
      window.__lookView.points.visible = true;
      window.__lv04.setShafts(true);
      window.__lv04.setDust(true);
      window.__lv04.setPlants(true);
      render();
    });

    // 4. Before/after pairs for the board (life off vs on).
    const beforeAfter = {};
    for (const id of ['hero', 'side-window', 'window-close', 'lamp-close']) {
      await setPose(page, poseById[id]);
      await page.evaluate(() => { window.__lv04.setEnabled(false); render(); });
      files['before-' + id] = rel(path.join(outDir, 'before-' + id + '.png'));
      await saveCanvas(page, path.join(outDir, 'before-' + id + '.png'));
      await page.evaluate(() => { window.__lv04.setEnabled(true); render(); });
      beforeAfter[id] = { before: files['before-' + id], after: rel(path.join(outDir, id + '.png')) };
    }

    // 5. Window-start close-up with only shafts (diagnostic for the gate).
    await setPose(page, poseById['side-window']);
    await page.evaluate(() => {
      window.__lookView.points.visible = false;
      window.__lv04.setDust(false);
      window.__lv04.setCurtains(false);
      window.__lv04.setPlants(false);
      render();
    });
    files.shaftsOnly = rel(path.join(outDir, 'shafts-only.png'));
    await saveCanvas(page, path.join(outDir, 'shafts-only.png'));
    await page.evaluate(() => {
      window.__lookView.points.visible = true;
      window.__lv04.setDust(true);
      window.__lv04.setCurtains(true);
      window.__lv04.setPlants(true);
      window.__lookView.post.grainEnabled = true;
      render();
    });

    const stats = await page.evaluate(() => ({
      look: window.__lookStats,
      post: window.__lookView.post.info(),
      room: window.__roomImport ? { ready: window.__roomImport.ready, error: window.__roomImport.error || null } : null,
      canvas: { w: canvas.width, h: canvas.height },
    }));

    const out = {
      target: 'src-v2/index.html',
      viewport: { width: 1280, height: 720, dpr: 1 },
      poses, shots, audits, series,
      files, beforeAfter,
      rois: {
        rays: audits['side-window'].screen,
        dust: audits['lamp-close'].screen,
        dustMoon: audits['side-window'].screen,
        curtains: audits['window-close'].screen,
        plants: audits['side-window'].screen,
      },
      stats, errors: errors.summary(),
    };
    const json = path.join(outDir, 'captures.json');
    fs.writeFileSync(json, JSON.stringify(out, null, 2) + '\n');
    console.log('WROTE', rel(json));
    if (errors.summary().totalErrors) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
