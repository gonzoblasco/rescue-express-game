#!/usr/bin/env node
/* tools-v2/lv07-dangervig-probe.cjs — LV-07 fix probe: the danger vignette.
 *
 * Bug: the vignette is a function of G.warn.tier, and a level whose first
 * standing obstacle is inside the 6 s danger window starts at tier 2. The
 * overlay therefore paints the first frame (red cast + luma lift over half
 * the screen) before the player has done anything.
 *
 * This probe loads the level and samples, every frame for `--frames`, the
 * warning tier, the obstacle time-to-impact, the overlay opacity and the
 * composited luma of the frame. It is measurement only.
 *
 * Usage: node tools-v2/lv07-dangervig-probe.cjs [--target src-v2/index.html]
 *        [--frames 180] [--out docs/look-v2/LV-07-dangervig.json]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const {
  ROOT, startStaticServer, targetUrl, launchBrowser, newGamePage,
  waitGameReady, sleep, rel,
} = require('./lib.cjs');

function arg(name, def) {
  const i = process.argv.indexOf('--' + name);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}

async function main() {
  const target = arg('target', 'src-v2/index.html');
  const frames = Number(arg('frames', 180));
  const out = arg('out', 'docs/look-v2/LV-07-dangervig.json');

  const srv = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(srv.origin, target), { waitUntil: 'domcontentloaded' });
    await waitGameReady(page);

    const samples = await page.evaluate(async (n) => {
      startLevel('toy-bedroom');
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
      const c = document.getElementById('gl');
      const cv = document.createElement('canvas');
      cv.width = 320; cv.height = 180;
      const g2 = cv.getContext('2d', { willReadFrequently: true });
      const luma = () => {
        g2.drawImage(c, 0, 0, cv.width, cv.height);
        const d = g2.getImageData(0, 0, cv.width, cv.height).data;
        let sum = 0, n2 = 0;
        for (let i = 0; i < d.length; i += 4) {
          sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; n2++;
        }
        return +(sum / n2 / 255).toFixed(4);
      };
      const rows = [];
      for (let i = 0; i < n; i++) {
        await new Promise(r => requestAnimationFrame(r));
        const el = document.getElementById('dangerVig');
        rows.push({
          t: +G.time.toFixed(3),
          tier: G.warn.tier,
          tti: Number.isFinite(G.warn.tti) ? +G.warn.tti.toFixed(2) : null,
          survig: +parseFloat(el.style.opacity || '0').toFixed(3),
          display: getComputedStyle(el).display,
          luma: luma(),
        });
        if (i === 0) window.__firstFrame = rows[0];
      }
      return rows;
    }, frames);

    const vigOnFirst = samples[0].survig;
    const maxVig = Math.max(...samples.map(s => s.survig));
    // Flicker: count transitions between 0 and >0 in the sampled window.
    let flips = 0, prev = samples[0].survig > 0;
    for (const s of samples) { const on = s.survig > 0; if (on !== prev) flips++; prev = on; }
    const lumaNoVig = samples.filter(s => s.survig === 0);
    const lumaVig = samples.filter(s => s.survig > 0);
    const mean = a => a.length ? a.reduce((x, y) => x + y.luma, 0) / a.length : null;
    const report = {
      target, frames,
      tierAtStart: samples[0].tier,
      ttiAtStart: samples[0].tti,
      vignetteOpacityFirstFrame: vigOnFirst,
      vignetteMaxOpacity: maxVig,
      vignetteOnFrames: samples.filter(s => s.survig > 0).length,
      onOffFlips: flips,
      luma: {
        firstFrame: samples[0].luma,
        meanWithoutVignette: mean(lumaNoVig) === null ? null : +mean(lumaNoVig).toFixed(4),
        meanWithVignette: mean(lumaVig) === null ? null : +mean(lumaVig).toFixed(4),
        delta: (lumaVig.length && lumaNoVig.length)
          ? +(mean(lumaVig) - mean(lumaNoVig)).toFixed(4) : null,
      },
      samples: samples.slice(0, 40),
      errors: errors.summary(),
    };
    fs.mkdirSync(path.dirname(path.join(ROOT, out)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, out), JSON.stringify(report, null, 2) + '\n');
    console.log(JSON.stringify({ ...report, samples: undefined }, null, 2));
  } finally {
    await browser.close();
    await srv.close();
  }
}
main().catch(e => { console.error(e); process.exit(1); });
