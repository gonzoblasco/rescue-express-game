#!/usr/bin/env node
/* tools-v2/lv05c-contrib.cjs — LV-05c: per-light contribution at the PLAYING pose.
 *
 * Pins the recorded PLAYING camera, then renders the same frame with one
 * light (or the environment) off at a time and writes each PNG. The luma
 * table (lv05c-metrics.py) turns them into "how much of that pale wall is
 * the moon, the hemi, the room fill".
 *
 * Usage: node tools-v2/lv05c-contrib.cjs [--pose shots/.../probe-before.json]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const {
  ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady,
} = require('./lib.cjs');

const OUT = path.join(ROOT, 'shots', 'look-v2', 'LV-05c');
const POSE_FILE = path.join(OUT, 'probe-before.json');

(async () => {
  const pose = JSON.parse(fs.readFileSync(POSE_FILE, 'utf8')).pose;
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  const report = { pose, variants: [], errors: null };
  try {
    await page.goto(targetUrl(srv.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => {
      startLevel('toy-bedroom');
      G.run.departHold = 0;
      if (G.intro && G.intro.phase === 'scene') { G.intro.t = Math.max(G.intro.t, 1); skipIntroScene(); }
      if (G.onboarding && G.onboarding.active) skipOnboarding();
    });
    await sleep(700);

    const variants = [
      ['all', null],
      ['no-moon', 'moon'],
      ['no-hemi', 'hemi'],
      ['no-fill', 'fill'],
      ['no-roomfill', 'roomFill'],
      ['no-lamp', 'lamp'],
      ['no-lampglow', 'lampGlow'],
      ['no-lampspot', 'lampSpot'],
      ['no-bounce', 'bounce'],
      ['no-env', 'env'],
      ['no-moon-bounce-env-hemi', 'many'],
    ];
    for (const [name, key] of variants) {
      const data = await page.evaluate(async ({ pose, key }) => {
        const v = window.__lookView;
        const rig = v.roomV2 && v.roomV2.rig;
        // Pin the camera and hide the HUD so the pixels are the scene.
        window.__re09PhotoPose({ pos: pose.pos, look: pose.look, fov: pose.fov }, { hideTruck: false });
        const st = window.__lv05cState || (window.__lv05cState = { env: 0.28, saved: {} });
        const restore = (k) => {
          if (!(k in st.saved)) return;
          const s = st.saved[k];
          if (k === 'env') v.scene.environmentIntensity = s;
          else if (rig[k]) rig[k].intensity = s;
        };
        const save = (k) => {
          if (k in st.saved) return;
          st.saved[k] = k === 'env' ? v.scene.environmentIntensity : rig[k].intensity;
        };
        const off = (k) => {
          if (k === 'env') { save('env'); v.scene.environmentIntensity = 0; return; }
          save(k); rig[k].intensity = 0;
        };
        // every variant starts from the full rig, then turns exactly one
        // light off, so the numbers are per-light and not cumulative
        for (const k of Object.keys(st.saved)) restore(k);
        if (key === 'many') { for (const k of ['moon', 'bounce', 'env', 'hemi']) off(k); }
        else if (key) off(key);
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        for (const id of ['hud', 'menuDim', 'muteBtn']) { const el = document.getElementById(id); if (el) el.style.display = 'none'; }
        for (let i = 0; i < 3; i++) render();
        return canvas.toDataURL('image/png');
      }, { pose, key });
      const f = path.join(OUT, `contrib-${name}.png`);
      fs.writeFileSync(f, Buffer.from(data.split(',')[1], 'base64'));
      report.variants.push({ name, file: rel(f) });
      console.log('variant', name);
    }
    report.errors = errors.summary();
  } finally {
    await browser.close().catch(() => {});
    await srv.close().catch(() => {});
  }
  const j = path.join(OUT, 'contrib.json');
  fs.writeFileSync(j, JSON.stringify(report, null, 2) + '\n');
  console.log(`WROTE ${rel(j)} errors ${report.errors.totalErrors}`);
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
