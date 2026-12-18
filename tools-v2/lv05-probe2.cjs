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
    const measure = (label, fn) => {
      fn();
      v.renderer.info.reset();
      v.renderer.render(v.scene, v.camera);
      const a = { label, calls: v.renderer.info.render.calls, tris: v.renderer.info.render.triangles };
      return a;
    };
    const res = [];
    res.push(measure('scene+shadow+post-off?', () => { v.post.enabled = false; }));
    res.push(measure('scene no shadow', () => { v.renderer.shadowMap.enabled = false; v.key.castShadow = false; }));
    res.push(measure('scene shadow only', () => { v.renderer.shadowMap.enabled = true; v.key.castShadow = true; }));
    // count post only via full frame
    v.post.enabled = true;
    v.renderer.info.reset();
    v.post.render(0.016);
    res.push({ label: 'post-only-composer', calls: v.renderer.info.render.calls, tris: v.renderer.info.render.triangles });
    return res;
  });
  console.log(JSON.stringify(out, null, 2));
  await browser.close(); await srv.close();
})();
