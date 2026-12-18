#!/usr/bin/env node
'use strict';
const fs = require('fs');
const { startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');
(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  await page.goto(srv.origin + '/src-v2/index.html');
  await waitGameReady(page);
  await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => { startLevel('toy-bedroom'); });
  await page.waitForTimeout(1200);
  const out = await page.evaluate(() => {
    const v = window.__lookView;
    const H = v.heroes;
    const car = G.car, obj = vehicle;
    const inst = H.byActor.get(obj);
    const wp = (o) => o ? o.getWorldPosition(new THREE.Vector3()).toArray().map(n => +n.toFixed(4)) : null;
    // THREE is module-scoped, not global; compute with matrixWorld elements
    const pos = (o) => !o ? null : (o.isObject3D
      ? [o.matrixWorld.elements[12], o.matrixWorld.elements[13], o.matrixWorld.elements[14]]
      : [o.world[12], o.world[13], o.world[14]]).map(n => +n.toFixed(4));
    const ball = obj.arm.ball;
    const chain = obj.arm.chain;
    const heroBall = inst && inst.nodes.get('chain_mesh');
    const heroBody = inst && inst.nodes.get('body');
    const heroRoot = inst && inst.root;
    return {
      car: { pos: car.pos, heading: car.heading, rootPos: obj.root.pos, bodyPos: obj.body.pos, bodyScl: obj.body.scl },
      v1: { root: pos(obj.root), body: pos(obj.body), chain: pos(chain), ball: pos(ball) },
      hero: { root: pos(heroRoot), body: pos(heroBody), chainMesh: pos(heroBall) },
      heroRootPos: heroRoot && heroRoot.position.toArray().map(n=>+n.toFixed(4)),
      heroRootQuat: heroRoot && heroRoot.quaternion.toArray().map(n=>+n.toFixed(4)),
      heroRootScale: heroRoot && heroRoot.scale.toArray().map(n=>+n.toFixed(4)),
      heroBodyPos: heroBody && heroBody.position.toArray().map(n=>+n.toFixed(4)),
      armNodes: {
        yaw: pos(obj.arm.yaw), pitch: pos(obj.arm.pitch), chain: pos(chain),
      },
      heroArm: {
        yaw: pos(inst && inst.nodes.get('arm_yaw')),
        pitch: pos(inst && inst.nodes.get('arm_pitch')),
        chain: pos(inst && inst.nodes.get('chain')),
      },
      train: (trainCars||[]).map(c => ({ root: pos(c.root), hero: pos(H.byActor.get(c)?.root) })),
      heroVisible: H.instances.map(i => ({ n: i.assetName, v: i.root.visible, p: pos(i.root) })).slice(0, 8),
      stats: window.__lookStats,
      errors: null,
    };
  });
  console.log(JSON.stringify({ ...out, errors: errors.summary() }, null, 2));
  // freeze camera at the hero/bank pose and save
  await page.evaluate(() => {
    const b = window.__bounds;
    const x0=b.innerX[0], x1=b.innerX[1], z0=b.innerZ[0], z1=b.innerZ[1];
    const cx=(x0+x1)/2, cz=(z0+z1)/2;
    window.__re09PhotoPose({ id:'hero', pos:[-38,26,-34], look:[-4,6,8], fov:62 }, { hideTruck:false });
    if (typeof updateCutaway === 'function') updateCutaway(G.cam);
    for (let i=0;i<4;i++) render();
  });
  await page.waitForTimeout(300);
  const data = await page.evaluate(() => canvas.toDataURL('image/png'));
  fs.writeFileSync('shots/look-v2/LV-05/debug-hero.png', Buffer.from(data.split(',')[1], 'base64'));
  await browser.close(); await srv.close();
})().catch(e => { console.error(e); process.exit(1); });
