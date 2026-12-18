#!/usr/bin/env node
/* tools-v2/lv03-captures.cjs — LV-03 fixed captures (1280x720, UI hidden).
 *
 * Same five bank poses as LV-02 (lv02-board.cjs) so the board can put the
 * approved target, the LV-02 "before" frame and the LV-03 "after" frame side
 * by side. Also captures, with the scene frozen where needed:
 *   - HUD gameplay (DOM HUD over the post frame)
 *   - CoC debug (5 bank poses + 3 gameplay moments)
 *   - bloom on/off (hero; grain/DOF/dust off so only bloom differs)
 *   - grain pair (center; dust hidden)
 *   - vignette on/off (hero; grain off)
 *
 * Usage: node tools-v2/lv03-captures.cjs [--out shots/look-v2/LV-03]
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
    { id: 'hero', pos: [-38, 26, -34], look: [-4, 6, 8], fov: 62, hero: true },
  ];
}

async function pose(page, p, opts = {}) {
  return page.evaluate(({ pose, settle }) => {
    const v = window.__lookView;
    if (settle) { v.post.grainEnabled = false; v.post.dofEnabled = false; v.points.visible = false; }
    const r = window.__re09PhotoPose(pose, { hideTruck: false });
    if (typeof updateCutaway === 'function') updateCutaway(G.cam);
    for (let i = 0; i < 4; i++) render();
    v.post.focus = v.post.focusTarget;
    render();
    let carScreen = null;
    try { carScreen = projectToScreen(G.car.pos[0], G.car.pos[1], G.car.pos[2]); } catch (e) {}
    return { ...r, carScreen, post: v.post.info(), stats: window.__lookStats || null };
  }, { pose: p, settle: !!opts.settle });
}

/* Debug frames are read back from the WebGL drawing buffer: page.screenshot
 * can return the previous compositor frame, while canvas.toDataURL always
 * reflects the last render (preserveDrawingBuffer is on). */
async function saveCanvas(page, file) {
  const data = await page.evaluate(() => canvas.toDataURL('image/png'));
  fs.writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));
}

(async () => {
  const args = { out: 'shots/look-v2/LV-03' };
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
    await sleep(1000);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(700);

    // 1. HUD gameplay (fresh PLAYING state, DOM HUD visible).
    const hudFile = path.join(outDir, 'hud-gameplay.png');
    await page.screenshot({ path: hudFile });
    console.log('shot hud-gameplay');

    // 2. Gameplay CoC at three moments (truck teleported along the route).
    await page.evaluate(() => { window.__lookView.post.setDebugCoc(true); });
    const cocGame = [];
    for (let i = 0; i < 3; i++) {
      await page.evaluate((step) => {
        if (step) { G.car.pos[2] += 1.5; }
        for (let k = 0; k < 3; k++) render();
      }, i);
      const samples = await page.evaluate(() => window.__lv03CocProbe());
      cocGame.push({ id: 'gameplay-' + i, samples });
      const file = path.join(outDir, `coc-gameplay-${i}.png`);
      await saveCanvas(page, file);
      console.log(`coc gameplay-${i} truck ${samples && samples.truck && samples.truck.coc} obstacle ${samples && samples.obstacle && samples.obstacle.coc} wall ${samples && samples.wall && samples.wall.coc}`);
    }
    await page.evaluate(() => { window.__lookView.post.setDebugCoc(false); });

    // 3. Five bank poses + hero, full post.
    const { bounds } = await page.evaluate(() => ({ bounds: window.__bounds }));
    const poses = posesFromBounds(bounds);
    const shots = [];
    for (const p of poses) {
      const info = await pose(page, p);
      const file = path.join(outDir, `${p.id}.png`);
      await page.screenshot({ path: file });
      shots.push({ id: p.id, pose: p, file: rel(file), ...info });
      console.log(`shot ${p.id} colors ${info.uniqueColors}`);
    }

    // 4. CoC debug in the five bank poses.
    await page.evaluate(() => { window.__lookView.post.setDebugCoc(true); });
    const coc = [];
    for (const p of poses) {
      await page.evaluate((pose) => {
        window.__re09PhotoPose(pose, { hideTruck: false });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        render(); render();
      }, p);
      const file = path.join(outDir, `coc-${p.id}.png`);
      const samples = await page.evaluate(() => window.__lv03CocProbe());
      coc.push({ id: p.id, file: rel(file), samples });
      await sleep(120);
      await page.evaluate(() => render());
      await sleep(60);
      await saveCanvas(page, file);
      console.log(`coc ${p.id}`);
    }
    await page.evaluate(() => { window.__lookView.post.setDebugCoc(false); });

    // 5. Bloom on/off, hero pose. Grain/DOF/dust off => only bloom differs.
    await pose(page, poses.find((p) => p.id === 'hero'), { settle: true });
    const bloomOn = path.join(outDir, 'bloom-on.png');
    await page.screenshot({ path: bloomOn });
    await page.evaluate(() => { window.__lookView.post.bloomEnabled = false; render(); });
    const bloomOff = path.join(outDir, 'bloom-off.png');
    await page.screenshot({ path: bloomOff });
    await page.evaluate(() => {
      const v = window.__lookView;
      v.post.bloomEnabled = true; v.post.grainEnabled = true; v.post.dofEnabled = true; v.points.visible = true;
      render();
    });

    // 6. Grain pair: paused center pose, dust hidden, focus settled.
    await pose(page, poses.find((p) => p.id === 'center'), { settle: true });
    await page.evaluate(() => { const v = window.__lookView; v.post.grainEnabled = true; v.post.dofEnabled = true; v.points.visible = false; render(); });
    const grainA = path.join(outDir, 'grain-a.png');
    await page.screenshot({ path: grainA });
    await sleep(80);
    await page.evaluate(() => { render(); });
    const grainB = path.join(outDir, 'grain-b.png');
    await page.screenshot({ path: grainB });
    await page.evaluate(() => { window.__lookView.points.visible = true; });

    // 7. Vignette on/off, hero pose, grain off so only vignette differs.
    await pose(page, poses.find((p) => p.id === 'hero'), { settle: true });
    await page.evaluate(() => { const v = window.__lookView; v.post.grainEnabled = false; v.post.dofEnabled = true; v.post.vignetteStrength = 0.16; render(); });
    const vigOn = path.join(outDir, 'vignette-on.png');
    await page.screenshot({ path: vigOn });
    await page.evaluate(() => { window.__lookView.post.vignetteStrength = 0; render(); });
    const vigOff = path.join(outDir, 'vignette-off.png');
    await page.screenshot({ path: vigOff });
    await page.evaluate(() => { const v = window.__lookView; v.post.vignetteStrength = 0.16; v.post.grainEnabled = true; v.points.visible = true; render(); });

    const stats = await page.evaluate(() => ({
      look: window.__lookStats,
      post: window.__lookView.post.info(),
      room: window.__roomImport ? { ready: window.__roomImport.ready, error: window.__roomImport.error || null } : null,
      canvas: { w: canvas.width, h: canvas.height },
    }));
    const out = {
      target: 'src-v2/index.html',
      viewport: { width: 1280, height: 720, dpr: 1 },
      poses, shots, coc, cocGame,
      files: {
        hud: rel(hudFile), bloomOn: rel(bloomOn), bloomOff: rel(bloomOff),
        grainA: rel(grainA), grainB: rel(grainB),
        vigOn: rel(vigOn), vigOff: rel(vigOff),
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
