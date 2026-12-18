#!/usr/bin/env node
/* tools-v2/lv05c-space.cjs — LV-05c: is the night rig in the room's space?
 *
 * Prints, in metres: the room group offset, the world boxes of the four
 * walls, the lamp shade and the bed, and the position of every rig light.
 * If the lamp light is ~0.85 m away from the lamp shade, the anchors are
 * room-local but the rig lives in scene space.
 */
'use strict';
const {
  startStaticServer, targetUrl, launchBrowser, newGamePage, waitGameReady, sleep,
} = require('./lib.cjs');

(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page } = await newGamePage(browser);
  try {
    await page.goto(targetUrl(srv.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => { startLevel('toy-bedroom'); G.run.departHold = 0; });
    await sleep(400);
    const out = await page.evaluate(async () => {
      const THREE = await import('/assets-v2/vendor/three.module.js');
      const view = window.__lookView;
      const room = view.roomV2;
      const worldBox = (o) => {
        const b = new THREE.Box3().setFromObject(o);
        const f = (v) => v.toArray().map((x) => +x.toFixed(3));
        return { min: f(b.min), max: f(b.max), center: f(b.getCenter(new THREE.Vector3())) };
      };
      const boxes = {};
      for (const [k, m] of Object.entries(room.walls)) boxes['wall_' + k] = worldBox(m);
      const shade = room.group.getObjectByName('mat:MAT_emissive__lamp');
      if (shade) boxes.lamp_shade = worldBox(shade);
      for (const n of ['mattress', 'window_left', 'window_sill', 'window_muntin_h']) {
        const o = room.group.getObjectByName(n) || view.scene.getObjectByName(n);
        if (o) boxes[n] = worldBox(o);
      }
      const rig = room.rig;
      const lights = {};
      for (const k of ['lamp', 'lampGlow', 'lampSpot', 'moon', 'fill', 'hemi', 'bounce', 'roomFill', 'hero']) {
        const L = rig[k];
        if (!L) continue;
        lights[k] = {
          type: L.type, intensity: L.intensity,
          pos: L.position.toArray().map((v) => +v.toFixed(3)),
          target: L.target ? L.target.position.toArray().map((v) => +v.toFixed(3)) : null,
          angle: L.angle, penumbra: L.penumbra, distance: L.distance, decay: L.decay,
          layers: L.layers.mask,
        };
      }
      return {
        roomGroupPos: room.group.position.toArray(),
        anchors: room.anchors, boxes, lights,
        camera: view.camera.position.toArray().map((v) => +v.toFixed(3)),
      };
    });
    console.log(JSON.stringify(out, null, 2));
  } finally {
    await browser.close().catch(() => {});
    await srv.close().catch(() => {});
  }
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
