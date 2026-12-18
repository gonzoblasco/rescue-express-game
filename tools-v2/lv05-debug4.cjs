#!/usr/bin/env node
'use strict';
const { startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');
(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page } = await newGamePage(browser);
  await page.goto(srv.origin + '/src-v2/index.html');
  await waitGameReady(page);
  await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => { startLevel('toy-bedroom'); });
  await page.waitForTimeout(900);
  const out = await page.evaluate(() => {
    const H = window.__lookView.heroes;
    const res = [];
    for (const inst of H.instances.filter(i => /wagon|loco/.test(i.assetName))) {
      const rows = [];
      inst.root.traverse(o => {
        if (!o.isMesh) return;
        rows.push({
          name: o.name, mat: o.material.name,
          color: o.material.color && o.material.color.getHexString(),
          vc: !!o.material.vertexColors,
          hasColorAttr: !!o.geometry.getAttribute('color'),
          visible: o.visible,
        });
      });
      res.push({ asset: inst.assetName, rootVisible: inst.root.visible, pos: inst.root.position.toArray().map(n=>+n.toFixed(3)), rows });
    }
    // v1 train meshes visible?
    const v1 = [];
    for (const c of trainCars) {
      let n=0, vis=0;
      const walk = (o)=>{ if(o.geo){n++; if(window.__lookView.meshMap.get(o)?.visible) vis++;} for(const ch of o.children) walk(ch); };
      walk(c.root); v1.push({n, vis});
    }
    return { inst: res, v1 };
  });
  console.log(JSON.stringify(out, null, 2));
  await browser.close(); await srv.close();
})().catch(e => { console.error(e); process.exit(1); });
