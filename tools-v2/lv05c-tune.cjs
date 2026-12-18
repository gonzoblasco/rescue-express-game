#!/usr/bin/env node
/* tools-v2/lv05c-tune.cjs — LV-05c: one pose, many settings, luma read back
 * straight from the composited canvas (no screenshots, no colour-profile
 * round trip). Used to pick the baked plaster ambient / tint by measurement.
 *
 * Usage: node tools-v2/lv05c-tune.cjs
 */
'use strict';
const { startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady, sleep } = require('./lib.cjs');

/* The PLAYING chase camera as captured at 900 ms of play (sim units). Pinned
 * so a tuning sweep compares patches on the same wall. */
const POSE = {
  pos: [-1.5208459737351583, 6.24894608074806, -16.713428448279945],
  look: [24.977137744063782, 1.5, -16.525812607028993],
  fov: 50,
};

const PATCHES = [
  ['wall.near', [40, 250, 200, 420]],
  ['wall.mid', [90, 300, 280, 470]],
  ['wall.far', [330, 260, 470, 380]],
  ['wall.low', [140, 540, 320, 620]],
  ['wall.high', [420, 120, 560, 210]],
  ['pool', [860, 190, 980, 240]],
  ['far.dark', [1020, 120, 1140, 200]],
  ['floor', [700, 640, 900, 700]],
];

(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(srv.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => {
      startLevel('toy-bedroom'); G.run.departHold = 0;
      if (G.intro && G.intro.phase === 'scene') { G.intro.t = 1; skipIntroScene(); }
      if (G.onboarding && G.onboarding.active) skipOnboarding();
    });
    await sleep(700);
    const rows = await page.evaluate(async ({ pose, patches }) => {
      const v = window.__lookView;
      const room = v.roomV2;
      window.__re09PhotoPose({ pos: pose.pos, look: pose.look, fov: pose.fov }, { hideTruck: false });
      const H = canvas.height, W = canvas.width;
      const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
      const read = () => {
        const out = {};
        for (const [id, b] of patches) {
          const x = b[0], y0 = H - b[3], w = b[2] - b[0], h = b[3] - b[1];
          const px = v.readPixels(x, y0, w, h);
          const vals = [];
          let rr = 0, gg = 0, bb = 0;
          for (let i = 0; i < px.length; i += 4) {
            vals.push(0.2126 * lin(px[i]) + 0.7152 * lin(px[i + 1]) + 0.0722 * lin(px[i + 2]));
            rr += px[i]; gg += px[i + 1]; bb += px[i + 2];
          }
          vals.sort((a, b2) => a - b2);
          const n = px.length / 4;
          out[id] = +vals[(vals.length / 2) | 0].toFixed(4);
          out[id + ' rgb'] = [Math.round(rr / n), Math.round(gg / n), Math.round(bb / n)].join(',');
        }
        return out;
      };
      const baseColors = {};
      for (const [k, m] of Object.entries(room.walls)) baseColors[k] = m.material.color.clone();
      const mats = await import('/src-v2/materials.js');
      const baseFill = mats.PLASTER_AMBIENT.clone();
      const AMB = [0.30, 0.36, 0.46];
      const rows = [];
      const setTint = (scale) => {
        for (const [k, m] of Object.entries(room.walls)) {
          m.material.color.copy(baseColors[k]).multiplyScalar(scale);
        }
      };
      for (const fill of [0.7, 1.0, 1.2, 1.4, 1.6]) {
        for (const tint of [1.0]) {
          mats.PLASTER_AMBIENT.set(AMB[0] * fill, AMB[1] * fill, AMB[2] * fill);
          setTint(tint);
          render(); render();
          rows.push({ fill, tint, ...read() });
        }
      }
      mats.PLASTER_AMBIENT.copy(baseFill);
      setTint(1);
      render();
      return { rows, maskApplied: window.__plasterMoonMask || 0, maskState: room.walls.front.material.userData.moonMask };
    }, { pose: POSE, patches: PATCHES });
    console.log('mask', JSON.stringify({ applied: rows.maskApplied, state: rows.maskState }));
    console.log(['fill', 'tint', ...PATCHES.map((p) => p[0])].join('\t'));
    for (const r of rows.rows) {
      console.log([r.fill, r.tint, ...PATCHES.map((p) => r[p[0]])].join('\t'));
    }
    console.log('rgb at k:', rows.rows.map((r) => `${r.fill}:${r['wall.near rgb']}`).join(' | '));
  } finally {
    await browser.close().catch(() => {});
    await srv.close().catch(() => {});
  }
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
