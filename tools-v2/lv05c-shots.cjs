#!/usr/bin/env node
/* tools-v2/lv05c-shots.cjs — LV-05c captures: PLAYING + 5 bank poses + hero.
 *
 * One directory per tag, so "before" and "after" are the same shots from the
 * same code path:
 *   node tools-v2/lv05c-shots.cjs --tag before
 *   node tools-v2/lv05c-shots.cjs --tag after
 *
 * Per pose it also records the cutaway decision (which wall is hidden, how
 * many frames agreed) and runs the void audit: backdrop ring hidden, scene
 * background painted magenta, then count magenta pixels. Any magenta pixel
 * is a hole the cutaway/plinth did not close.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const {
  ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady,
} = require('./lib.cjs');

const tag = (() => { const i = process.argv.indexOf('--tag'); return i >= 0 ? process.argv[i + 1] : 'after'; })();
const OUT = path.join(ROOT, 'shots', 'look-v2', 'LV-05c', tag);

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

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  const report = { tag, shots: [], voidAudit: {}, errors: null };
  try {
    page.setDefaultTimeout(120000);
    await page.goto(targetUrl(srv.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => {
      startLevel('toy-bedroom');
      G.run.departHold = 0;
      if (G.intro && G.intro.phase === 'scene') { G.intro.t = Math.max(G.intro.t, 1); skipIntroScene(); }
      if (G.onboarding && G.onboarding.active) skipOnboarding();
    });
    await sleep(900);

    /* PLAYING with the HUD, same moment as LV-06's PLAYING capture. */
    const playing = path.join(OUT, 'PLAYING.png');
    await page.screenshot({ path: playing });
    report.shots.push({ id: 'PLAYING', file: rel(playing) });
    console.log('shot PLAYING');

    /* Canvas-only twins: the PNG above is what the player sees (HUD + the
     * danger vignette, which is DOM). The luma table must judge the *render*,
     * so every pose also saves the drawing buffer with no DOM on top. */
    const saveCanvas = async (id) => {
      const data = await page.evaluate(() => canvas.toDataURL('image/png'));
      const f = path.join(OUT, `${id}-canvas.png`);
      fs.writeFileSync(f, Buffer.from(data.split(',')[1], 'base64'));
      return rel(f);
    };
    report.shots[report.shots.length - 1].canvas = await saveCanvas('PLAYING');

    const { bounds } = await page.evaluate(() => ({ bounds: window.__bounds }));
    const poses = posesFromBounds(bounds);
    for (const p of poses) {
      const info = await page.evaluate((pose) => {
        window.__re09PhotoPose(pose, { hideTruck: false });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        for (let i = 0; i < 4; i++) render();
        const v = window.__lookView;
        v.post.focus = v.post.focusTarget;
        render();
        const room = v.roomV2;
        const walls = {};
        for (const [k, m] of Object.entries(room.walls)) walls[k] = m.visible;
        const cut = window.__cutStats || {};
        return { walls, cutSide: room._cutSide, cut: { ...cut } };
      }, p);
      const file = path.join(OUT, `${p.id}.png`);
      await page.screenshot({ path: file });
      report.shots.push({ id: p.id, file: rel(file), pose: p, walls: info.walls, cutSide: info.cutSide,
        canvas: await saveCanvas(p.id) });
      console.log(`shot ${p.id} cut=${info.cutSide}`);
    }

    /* Void audit: the same six poses with the backdrop ring hidden and the
     * clear colour set to magenta. Any magenta pixel is an opening the
     * diorama did not close. */
    report.voidAudit = await page.evaluate(async (poses) => {
      const v = window.__lookView;
      const room = v.roomV2;
      const ring = room.group.children.filter((c) => c.material && c.material.isMeshBasicMaterial &&
        c.material.color && Math.abs(c.material.color.getHex() - 0x0b1420) < 0x020202 &&
        c.material.side === 2);
      const oldBg = v.scene.background;
      v.scene.background = new (oldBg.constructor)(0xff00ff);
      const rows = [];
      for (const p of poses) {
        for (const r of ring) r.visible = false;
        window.__re09PhotoPose(p, { hideTruck: false });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        for (let i = 0; i < 3; i++) render();
        const px = window.__lookView.readPixels(0, 0, canvas.width, canvas.height);
        let magenta = 0, worst = 0;
        if (px) {
          for (let i = 0; i < px.length; i += 4) {
            const r = px[i], g = px[i + 1], b = px[i + 2];
            if (r > 200 && b > 200 && g < 80) magenta++;
            worst = Math.max(worst, r);
          }
        }
        rows.push({ id: p.id, magentaPixels: magenta, totalPixels: px ? px.length / 4 : 0,
          fraction: px ? +(magenta / (px.length / 4)).toFixed(6) : null });
        for (const r of ring) r.visible = true;
      }
      v.scene.background = oldBg;
      for (let i = 0; i < 2; i++) render();
      return { ringMeshes: ring.length, rows };
    }, poses);
    console.log('void audit', JSON.stringify(report.voidAudit.rows));

    /* Every visible mesh must have a material that can shade (no null, no
     * invisible material) and the walls must carry their AO vertex colours. */
    report.materialAudit = await page.evaluate(() => {
      const v = window.__lookView;
      const bad = [], walls = {};
      v.scene.traverse((o) => {
        if (!o.isMesh) return;
        if (!o.material) { bad.push({ name: o.name, reason: 'no-material' }); return; }
        if (Array.isArray(o.material)) return;
        if (o.material.visible === false) bad.push({ name: o.name, reason: 'material-invisible' });
      });
      const room = v.roomV2;
      for (const [k, m] of Object.entries(room.walls)) {
        const g = m.geometry;
        walls[k] = {
          material: m.material.name, vertexColors: !!m.material.vertexColors,
          hasColorAttr: !!g.getAttribute('color'), tris: (g.getAttribute('position').count / 3) | 0,
          visible: m.visible,
        };
      }
      return { bad, walls };
    });
    report.errors = errors.summary();
  } finally {
    await browser.close().catch(() => {});
    await srv.close().catch(() => {});
  }
  const j = path.join(OUT, 'captures.json');
  fs.writeFileSync(j, JSON.stringify(report, null, 2) + '\n');
  console.log(`WROTE ${rel(j)} errors ${report.errors.totalErrors}`);
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
