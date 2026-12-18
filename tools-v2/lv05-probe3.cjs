#!/usr/bin/env node
'use strict';
const { startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');
(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page } = await newGamePage(browser);
  await page.goto(srv.origin + '/src-v2/index.html');
  await waitGameReady(page);
  await page.waitForTimeout(500);
  const out = await page.evaluate(() => {
    const v = window.__lookView;
    const r = v.renderer;
    const measure = () => { r.info.reset(); r.render(v.scene, v.camera); return { calls: r.info.render.calls, tris: r.info.render.triangles }; };
    const res = {};
    res.baseline = measure();
    v.key.castShadow = false; res.noKeyShadow = measure();
    v.roomV2.rig.lampSpot.castShadow = false; res.noLampSpot = measure();
    v.roomV2.rig.moon.castShadow = false; res.noMoon = measure();
    // restore
    v.key.castShadow = true; v.roomV2.rig.lampSpot.castShadow = true; v.roomV2.rig.moon.castShadow = true;
    res.allBack = measure();
    return res;
  });
  console.log(JSON.stringify(out, null, 2));
  await browser.close(); await srv.close();
})();
