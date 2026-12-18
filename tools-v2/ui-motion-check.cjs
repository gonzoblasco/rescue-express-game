#!/usr/bin/env node
/* tools-v2/ui-motion-check.cjs — UI-01: the motion layer, both ways.
 *
 * Two runs, same walk (INTRO -> TITLE -> HOW TO PLAY -> back):
 *   no-preference  the layer is installed, the page turn is a real GSAP tween,
 *                  and nothing is still animating 400 ms later
 *   reduce         prefers-reduced-motion is honoured: no tween is created and
 *                  every screen still arrives (motion is decoration only)
 *
 * Usage: node tools-v2/ui-motion-check.cjs
 */
'use strict';
const fs = require('fs');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser, waitGameReady } = require('./lib.cjs');

async function walk(browser, origin, reduced) {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e && e.message || e).split('\n')[0]));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  page.setDefaultTimeout(90000);
  await page.goto(targetUrl(origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
  await waitGameReady(page);
  await sleep(600);

  const installed = await page.evaluate(() => !!(window.__motion && window.__motion.gsap));
  const version = await page.evaluate(() => (window.__motion ? window.__motion.gsap : null));
  const flag = await page.evaluate(() => (window.__motion ? !window.__motion.reduced : null));

  // a page turn creates tweens; count them right after the swap
  await page.evaluate(() => setScreen('HOW_TO_PLAY'));
  await sleep(240); // setScreen swaps under a 180 ms fade; sample inside the turn
  const during = await page.evaluate(() => {
    const g = window.__motion && window.__motion.lib ? window.__motion.lib : null;
    const page = document.querySelector('#scr-HOW_TO_PLAY .storyPage');
    const cs = page ? getComputedStyle(page).transform : 'none';
    return { tweens: g ? g.globalTimeline.getChildren(true, true, false).length : null, transform: cs };
  });
  await sleep(360);
  const after = await page.evaluate(() => {
    const g = (window.__motion && window.__motion.lib) || null;
    const page = document.querySelector('#scr-HOW_TO_PLAY .storyPage');
    return {
      screen: G.screen,
      tweens: g ? g.globalTimeline.getChildren(true, true, false).length : null,
      inline: page ? page.getAttribute('style') || '' : '',
    };
  });

  await page.evaluate(() => setScreen('MAIN_MENU'));
  await sleep(500);
  const back = await page.evaluate(() => G.screen);
  await page.close();
  return { reduced, installed, version, live: flag, during, after, back, errors };
}

(async () => {
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  let out;
  try {
    out = { normal: await walk(browser, server.origin, false), reduced: await walk(browser, server.origin, true) };
  } finally {
    await browser.close();
    server.close();
  }
  const n = out.normal, r = out.reduced;
  const checks = {
    installed: n.installed === true && !!n.version,
    liveUnderNoPreference: n.live === true,
    tweenOnPageTurn: n.during.tweens >= 1 && n.during.transform !== 'none',
    settledWithin400ms: n.after.tweens === 0 && !/transform/.test(n.after.inline),
    stillNavigates: n.after.screen === 'HOW_TO_PLAY' && n.back === 'MAIN_MENU',
    reducedFlag: r.live === false,
    noTweenWhenReduced: r.during.tweens === 0 && r.during.transform === 'none' && !/transform/.test(r.after.inline),
    reducedStillNavigates: r.after.screen === 'HOW_TO_PLAY' && r.back === 'MAIN_MENU',
    noErrors: n.errors.length === 0 && r.errors.length === 0,
  };
  const pass = Object.values(checks).every(Boolean);
  const report = { pass, gsap: n.version, checks, runs: out };
  const file = 'docs/look-v2/UI-01-motion.json';
  fs.writeFileSync(file, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ pass, gsap: n.version, checks, reduced: r.live, file: rel(file) }, null, 2));
  if (!pass) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
