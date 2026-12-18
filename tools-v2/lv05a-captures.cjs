#!/usr/bin/env node
/* tools-v2/lv05a-captures.cjs — LV-05a hero captures (truck + train).
 *
 * Writes shots/look-v2/LV-05a/*.png plus captures.json:
 *   - 01-live-1s   real gameplay frame 1.0 s after the level starts, HUD on
 *                  (the "readable in 1 s at 720p" shot)
 *   - 02-truck-34  three-quarter hero shot, plate / ball / cab
 *   - 03-wheel     low close-up, tyre tread + hub + chrome
 *   - 04-train     locomotive + wagons, three-quarter
 *   - 05-wagon     wagon deck / wood floor / window frames
 *   - 06-contact   low angle under truck + track (blob contact shadows)
 *   - 07-swing     mid-strike, boom + chain + ball under load
 *
 * Every capture records the projected hero boxes (window.__lv05.boxes) so the
 * metrics script measures the object it thinks it is measuring.
 *
 * Usage: node tools-v2/lv05a-captures.cjs
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');

const OUT = path.join(ROOT, 'shots', 'look-v2', 'LV-05a');

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  await page.goto(srv.origin + '/src-v2/index.html');
  await waitGameReady(page);
  await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 });
  await page.evaluate(() => {
    startLevel('toy-bedroom');
    G.run.departHold = 0;
  });
  // real-time 1 s from the level start: whatever the game shows first
  await page.waitForTimeout(1000);
  const boxes1 = await page.evaluate(() => window.__lv05.boxes());
  const data1 = await page.evaluate(() => canvas.toDataURL('image/png'));
  fs.writeFileSync(path.join(OUT, '01-live-1s.png'), Buffer.from(data1.split(',')[1], 'base64'));

  // real gameplay: intro skipped, then the chase camera's first second. This
  // is the legibility gate: a player who starts driving sees the heroes now.
  await page.evaluate(() => {
    if (G.intro && G.intro.phase === 'scene') { G.intro.t = Math.max(G.intro.t, 1); skipIntroScene(); }
    if (G.onboarding && G.onboarding.active) skipOnboarding();
    G.run.departHold = 0;
  });
  await page.waitForTimeout(1000);
  const boxes2 = await page.evaluate(() => window.__lv05.boxes());
  const data2 = await page.evaluate(() => canvas.toDataURL('image/png'));
  fs.writeFileSync(path.join(OUT, '01b-live-play.png'), Buffer.from(data2.split(',')[1], 'base64'));

  const shots = await page.evaluate(() => {
    const out = [];
    const pose = (pos, look, fov = 50, opts = { hideTruck: false }) => {
      window.__re09PhotoPose({ pos, look, fov }, opts);
      if (typeof updateCutaway === 'function') updateCutaway(G.cam);
      for (let i = 0; i < 4; i++) render();
    };
    const save = (name, roi) => {
      out.push({ name, data: canvas.toDataURL('image/png'), boxes: window.__lv05.boxes(), roi });
    };
    const c = G.car, h = c.heading || 0;
    const fwd = [Math.sin(h), Math.cos(h)], rgt = [Math.cos(h), -Math.sin(h)];
    const at = (fx, fy, fz) => [c.pos[0] + fwd[0] * fx + rgt[0] * fz, c.pos[1] + fy,
      c.pos[2] + fwd[1] * fx + rgt[1] * fz];

    // 02 — truck three-quarter, from the front-right, low enough to read the plate
    pose(at(8.2, 5.2, 6.4), [c.pos[0], c.pos[1] + 1.5, c.pos[2]], 46);
    save('02-truck-34');
    // 02b — same pose, heroes hidden: the silhouette reference
    window.__lv05.setVisibleAll(false);
    for (let i = 0; i < 3; i++) render();
    save('02b-truck-34-noh');
    window.__lv05.setVisibleAll(true);
    for (let i = 0; i < 3; i++) render();

    // 03 — wheel close: rear-right wheel, camera near the ground
    pose(at(-2.2, 1.5, 3.1), at(-1.55, 0.62, 1.55), 40);
    save('03-wheel');

    // 04 — train three-quarter
    const t = trainCars[0].root.pos;
    pose([t[0] + 9.5, t[1] + 5.4, t[2] + 8.5], [t[0], t[1] + 1.6, t[2]], 44);
    save('04-train');
    window.__lv05.setVisibleAll(false);
    for (let i = 0; i < 3; i++) render();
    save('04b-train-noh');
    window.__lv05.setVisibleAll(true);
    for (let i = 0; i < 3; i++) render();

    // 05 — wagon deck: wood planks, rivets, window frames
    const w = trainCars[1].root.pos;
    pose([w[0] + 5.4, w[1] + 2.7, w[2] + 4.4], [w[0], w[1] + 1.2, w[2] + 0.6], 40);
    save('05-wagon');

    // 06 — contact shadows: camera basically on the floor, truck + track
    // ambient life off so the on/off pair differs only by the contact blob
    if (window.__lv04) window.__lv04.setEnabled(false);
    pose([c.pos[0] + fwd[0] * 6.0 + rgt[0] * 4.0, 0.85,
      c.pos[2] + fwd[1] * 6.0 + rgt[1] * 4.0], [c.pos[0], 0.35, c.pos[2]], 52);
    save('06-contact');
    window.__lv05.setContact(0);
    for (let i = 0; i < 6; i++) render();
    save('06b-contact-off');
    window.__lv05.setContact(0.62);
    for (let i = 0; i < 6; i++) render();
    if (window.__lv04) window.__lv04.setEnabled(true);

    // 07 — mid-strike: advance the arm to the strike window, then shoot
    if (G.arm.phase === 'ready') startSwing();
    for (let i = 0; i < 26; i++) { G.time += 1 / 60; updateArm(1 / 60); }
    if (typeof syncVehicleVisual === 'function') syncVehicleVisual(G.time);
    pose(at(9.4, 4.2, 6.6), [c.pos[0], c.pos[1] + 1.8, c.pos[2]], 46);
    save('07-swing');
    out[out.length - 1].ball = window.__lv05.ballCheck();
    return out;
  });

  const meta = { viewport: [1280, 720], captures: [] };
  meta.captures.push({ name: '01-live-1s', boxes: boxes1, roi: null, t: 1.0 });
  meta.captures.push({ name: '01b-live-play', boxes: boxes2, roi: null, t: 1.0 });
  for (const s of shots) {
    fs.writeFileSync(path.join(OUT, s.name + '.png'), Buffer.from(s.data.split(',')[1], 'base64'));
    meta.captures.push({ name: s.name, boxes: s.boxes, roi: s.roi || null, ball: s.ball || null });
  }
  meta.errors = errors.summary();
  fs.writeFileSync(path.join(OUT, 'captures.json'), JSON.stringify(meta, null, 2));
  console.log('captured', meta.captures.map((c) => c.name).join(', '));
  console.log('boxes', JSON.stringify(meta.captures.map((c) => [c.name, c.boxes && c.boxes.truck, c.boxes && c.boxes.train])));
  console.log('errors', JSON.stringify(meta.errors));
  await browser.close();
  await srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
