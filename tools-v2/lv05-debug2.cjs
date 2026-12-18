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
  await page.waitForTimeout(1000);
  const out = await page.evaluate(() => {
    const H = window.__lookView.heroes;
    const bbox = (root) => {
      let mn = [1e9,1e9,1e9], mx = [-1e9,-1e9,-1e9];
      root.updateMatrixWorld(true);
      root.traverse(o => {
        if (!o.isMesh || !o.visible) return;
        const g = o.geometry;
        if (!g.boundingBox) g.computeBoundingBox();
        const b = g.boundingBox;
        for (const cx of [b.min.x, b.max.x]) for (const cy of [b.min.y, b.max.y]) for (const cz of [b.min.z, b.max.z]) {
          const e = o.matrixWorld.elements;
          const x = e[0]*cx + e[4]*cy + e[8]*cz + e[12];
          const y = e[1]*cx + e[5]*cy + e[9]*cz + e[13];
          const z = e[2]*cx + e[6]*cy + e[10]*cz + e[14];
          mn[0]=Math.min(mn[0],x); mn[1]=Math.min(mn[1],y); mn[2]=Math.min(mn[2],z);
          mx[0]=Math.max(mx[0],x); mx[1]=Math.max(mx[1],y); mx[2]=Math.max(mx[2],z);
        }
      });
      return { mn: mn.map(n=>+n.toFixed(4)), mx: mx.map(n=>+n.toFixed(4)), size: mx.map((v,i)=>+(v-mn[i]).toFixed(4)) };
    };
    const train = (typeof trainCars!=='undefined'?trainCars:[]);
    return {
      train: train.map((c,i) => ({
        i, kind: c.kind, rootPos: c.root.pos, rootScl: c.root.scl, bodyPos: c.body.pos, bodyScl: c.body.scl,
        hero: (() => { const inst=H.byActor.get(c); return inst ? { scale: inst.root.scale.toArray(), bbox: bbox(inst.root), nodes: [...inst.nodes.keys()].slice(0,8) } : null; })(),
      })),
      truck: (() => { const inst=H.byActor.get(vehicle); return inst ? { bbox: bbox(inst.root), scale: inst.root.scale.toArray() } : null; })(),
    };
  });
  console.log(JSON.stringify(out, null, 2));
  await browser.close(); await srv.close();
})().catch(e => { console.error(e); process.exit(1); });
