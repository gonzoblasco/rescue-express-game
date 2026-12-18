#!/usr/bin/env node
'use strict';
const fs = require('fs');
const { startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');
(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  page.on('pageerror', e => console.log('PAGEERROR', e.message));
  await page.goto(srv.origin + '/src-v2/index.html?rim=1&outline=shell&outlinePx=1.6');
  await waitGameReady(page);
  await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => { startLevel('toy-bedroom'); });
  await page.waitForTimeout(1200);
  const out = await page.evaluate(() => ({
    lv05: { rim: window.__lv05.rim, outline: window.__lv05.outline, shells: window.__lv05.shells, stats: window.__lv05.stats },
    stats: window.__lookStats,
    outlineCount: window.__outlineCount, outlinePx: window.__outlinePx,
  }));
  console.log(JSON.stringify({ ...out, errors: errors.summary() }, null, 2));
  await page.evaluate(() => {
    const b = window.__bounds;
    const c = G.car, h = c.heading;
    window.__re09PhotoPose({ id:'hero', pos:[-38,26,-34], look:[-4,6,8], fov:62 }, { hideTruck:false });
    if (typeof updateCutaway === 'function') updateCutaway(G.cam);
    for (let i=0;i<4;i++) render();
  });
  await page.waitForTimeout(200);
  let data = await page.evaluate(() => canvas.toDataURL('image/png'));
  fs.writeFileSync('shots/look-v2/LV-05/outline-test.png', Buffer.from(data.split(',')[1], 'base64'));
  // truck close
  await page.evaluate(() => {
    const c = G.car, h = c.heading;
    const rx = Math.cos(h), rz = -Math.sin(h);
    window.__re09PhotoPose({ pos:[c.pos[0]-rx*26+12, c.pos[1]+18, c.pos[2]-rz*26+8], look:[c.pos[0],c.pos[1]+1.5,c.pos[2]], fov:46 }, { hideTruck:false });
    for (let i=0;i<4;i++) render();
  });
  data = await page.evaluate(() => canvas.toDataURL('image/png'));
  fs.writeFileSync('shots/look-v2/LV-05/outline-truck.png', Buffer.from(data.split(',')[1], 'base64'));
  await browser.close(); await srv.close();
})().catch(e => { console.error(e); process.exit(1); });
