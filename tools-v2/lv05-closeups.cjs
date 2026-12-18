#!/usr/bin/env node
'use strict';
const fs = require('fs');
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
  const shots = await page.evaluate(() => {
    const out = [];
    const pose = (pos, look, fov=50) => {
      window.__re09PhotoPose({ pos, look, fov }, { hideTruck:false });
      if (typeof updateCutaway === 'function') updateCutaway(G.cam);
      for (let i=0;i<4;i++) render();
    };
    const save = (name) => { out.push({ name, data: canvas.toDataURL('image/png') }); };
    // truck: at G.car pos, camera 28 sim units behind/above
    const c = G.car;
    const h = c.heading;
    const rx = Math.cos(h), rz = -Math.sin(h);
    pose([c.pos[0] - rx*26 + 12, c.pos[1] + 18, c.pos[2] - rz*26 + 8],
         [c.pos[0], c.pos[1]+1.5, c.pos[2]], 46);
    save('truck-close');
    // loco
    const t = trainCars[0].root.pos;
    pose([t[0]+16, t[1]+12, t[2]+18], [t[0], t[1]+1.4, t[2]], 44);
    save('loco-close');
    // wagon 1
    const w = trainCars[1].root.pos;
    pose([w[0]+14, w[1]+10, w[2]+16], [w[0], w[1]+1.3, w[2]], 44);
    save('wagon-close');
    return out;
  });
  fs.mkdirSync('shots/look-v2/LV-05', { recursive: true });
  for (const s of shots) fs.writeFileSync(`shots/look-v2/LV-05/${s.name}.png`, Buffer.from(s.data.split(',')[1], 'base64'));
  console.log('saved', shots.map(s=>s.name).join(', '));
  await browser.close(); await srv.close();
})().catch(e => { console.error(e); process.exit(1); });
