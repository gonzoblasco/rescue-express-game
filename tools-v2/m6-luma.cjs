#!/usr/bin/env node
/* tools-v2/m6-luma.cjs — M5-02 per-surface luma gate (the one the playroom
 * failed): measure *linear* Rec.709 luminance on named surfaces, not just a
 * whole-frame histogram.
 *
 * Bands (task M5-02):
 *   wall in shadow      0.08 .. 0.18
 *   wall in lamp pool   0.35 .. 0.55
 *   floor               0.10 .. 0.25
 *   wall spread (p90-p10) >= 0.006  (a wall must not read as a flat slab)
 *
 * Method: 3D probes live in the room's local metres (the GLB frame). For each
 * captured pose the page projects them with the live camera and raycasts the
 * scene, so an occluded probe is reported instead of measured by accident.
 * The PNG is then sampled in Python (tools-v2/m6-metrics.py) over a 14x14 px
 * box per probe, on linearised sRGB.
 *
 * Captures: the live PLAYING chase frame (HUD on) + the five fixed poses used
 * by the look board + one top pose. Writes shots/look-v2/M5-02/captures.json.
 *
 * Usage: node tools-v2/m6-luma.cjs
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sleep, rel, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady } = require('./lib.cjs');

const OUT = path.join(ROOT, 'shots/look-v2/M5-02');
const ROOM = 'toy-kitchen';

/* Room-local metres. x right, y up, z = z_engine*0.05 - 0.85 (Blender y negated).
 * Wall faces: left x=-2.95, right x=+2.95, back (window) z=+2.60, front z=-2.60. */
const PROBES = [
  // warm pool: right wall, above the counter, beside the pendant (z -1.4 local)
  { id: 'wall.pool.a', zone: 'wall.pool', p: [2.947, 1.10, -1.40] },
  { id: 'wall.pool.b', zone: 'wall.pool', p: [2.947, 1.34, -1.15] },
  { id: 'wall.pool.c', zone: 'wall.pool', p: [2.947, 0.98, -1.70] },
  // shadow: the window wall (cold side), the front wall and the far end of the
  // pool wall (the gradient that proves the pool is a pool, not a wash)
  { id: 'wall.shadow.win.a', zone: 'wall.shadow', p: [2.10, 1.05, 2.596] },
  { id: 'wall.shadow.win.b', zone: 'wall.shadow', p: [-1.90, 1.05, 2.596] },
  { id: 'wall.shadow.front.a', zone: 'wall.shadow', p: [-1.60, 0.90, -2.596] },
  { id: 'wall.shadow.front.b', zone: 'wall.shadow', p: [-2.30, 0.90, -2.596] },
  // floor: open tiles on the base strip away from the lamp pool
  { id: 'floor.a', zone: 'floor', p: [-1.00, 0.001, 0.00] },
  { id: 'floor.b', zone: 'floor', p: [-0.30, 0.001, 0.00] },
  { id: 'floor.c', zone: 'floor', p: [0.30, 0.001, 0.40] },
];

const POSES = [
  // Inside-the-room corners (the playroom convention): the near walls stay
  // behind the eye, the far two are in frame. The kitchen is 5.90 x 5.20 m
  // (inner), so local +-2.4 / +-2.2 is a comfortable corner.
  { id: 'center', pos: [0, 34, -30], look: [0, 4, 17], fov: 50 },
  { id: 'corner-NW', pos: [-48, 34, -27], look: [0, 4, 17], fov: 50 },
  { id: 'corner-SW', pos: [-48, 34, 61], look: [0, 4, 17], fov: 50 },
  { id: 'corner-SE', pos: [48, 34, 61], look: [0, 20, 17], fov: 50 },
  // the top read replaces the NE corner: from the NE the pendant hangs ~1 m
  // from the lens and its HDR shade is the only clipped thing in the board.
  { id: 'top', pos: [0, 82, 20], look: [0, 0, 17], fov: 55 },
];

/* Page-side: project every probe through the live camera and raycast the room
 * group; returns a screen box (14 px) or `visible:false` + the blocker. */
function probeInPage() {
  const R = window.__v2Room;
  const cam = window.__lookView && window.__lookView.camera;
  const THREE = window.__THREE || null;
  if (!R || !cam) return { error: 'no room/camera' };
  const V3 = (x, y, z) => new cam.position.constructor(x, y, z);
  const raycaster = new window.__Raycaster();
  const targets = [];
  // Moon shafts and plants are additive/thin FX: they must not mark a real
  // surface as occluded. Curtains and furniture still occlude.
  const FX = /^(moon-shafts|life-dust|plant)/;
  R.group.traverse((o) => { if (o.isMesh && o.visible && !FX.test(o.name)) targets.push(o); });
  const out = [];
  for (const pr of window.__LUMA_PROBES) {
    const p = V3(pr.p[0], pr.p[1], pr.p[2]);
    const world = R.group.localToWorld(p.clone());
    const ndc = world.clone().project(cam);
    if (ndc.z < -1 || ndc.z > 1 || Math.abs(ndc.x) > 0.99 || Math.abs(ndc.y) > 0.99) {
      out.push({ ...pr, visible: false, reason: 'offscreen' });
      continue;
    }
    const sx = Math.round((ndc.x * 0.5 + 0.5) * canvas.width);
    const sy = Math.round((-ndc.y * 0.5 + 0.5) * canvas.height);
    const dist = cam.position.distanceTo(world);
    const dir = world.clone().sub(cam.position).normalize();
    raycaster.set(cam.position, dir);
    raycaster.far = dist + 0.05;
    const hits = raycaster.intersectObjects(targets, false);
    const first = hits.find((h) => h.distance > 0.001);
    const near = first && Math.abs(first.distance - dist) < 0.035;
    out.push({
      ...pr, visible: !!near, reason: near ? null : (first ? 'occluded:' + (first.object.name || '?') : 'no-hit'),
      sx, sy, distance: +dist.toFixed(3),
      hitDistance: first ? +first.distance.toFixed(3) : null,
    });
  }
  return { width: canvas.width, height: canvas.height, cam: cam.position.toArray().map((v) => +v.toFixed(3)), probes: out };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  const data = { target: 'src-v2/index.html', room: ROOM, probes: PROBES, shots: [] };
  try {
    await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
    await waitGameReady(page);
    await page.evaluate(() => startLevel('canyon-run'));
    await sleep(1800);
    await page.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(900);
    // page-side helpers: the room ships its own three build; use its Raycaster
    await page.evaluate(() => {
      window.__LUMA_PROBES = window.__lumaProbes || [];
    });
    await page.evaluate((probes) => { window.__LUMA_PROBES = probes; }, PROBES);
    await page.evaluate(() => {
      // Raycaster lives in the same three build the view imported; the module
      // is not re-exported, so build one from the camera's class realm.
      const anyMesh = window.__lookView.scene.children.find((c) => c.isMesh) ||
        window.__lookView.roomV2.group.children.find((c) => c.isMesh);
      const RC = anyMesh && anyMesh.raycast ? null : null;
      // three's Raycaster is reachable from the room's geometry prototype
      // constructor only through the module; the boot module exports the
      // view, and the view keeps no Raycaster. Import the vendored module
      // lazily instead (same URL the page loaded, so the module cache hits).
      window.__RaycasterReady = import('../assets-v2/vendor/three.module.js')
        .then((m) => { window.__Raycaster = m.Raycaster; window.__THREE = m; return true; })
        .catch((e) => String(e));
    });
    await page.evaluate(() => window.__RaycasterReady);

    // Live PLAYING frame with the HUD. The sim is live, so freeze the exact
    // chase pose through the game's own photo hook (it sets PAUSED + renders)
    // and then re-show the HUD: the probe projection and the PNG must be the
    // same frame, or the patch samples a different surface than it measured.
    const playing = path.join(OUT, 'PLAYING.png');
    await page.evaluate(() => {
      const pos = G.cam.pos.slice(), look = G.cam.look.slice();
      // fov is DEGREES here: the hook multiplies by PI/180.
      window.__re09PhotoPose({ pos, look, fov: 50 }, { hideTruck: false });
      // HUD stays hidden: this shot measures surfaces, and the HUD is DOM.
      if (typeof render === 'function') render();
    });
    await sleep(200);
    const playingProbe = await page.evaluate(probeInPage);
    await page.screenshot({ path: playing });
    data.shots.push({ id: 'PLAYING', file: rel(playing), source: 'live gameplay (HUD on)', ...playingProbe });

    // a later live frame, after the second pass: informative, not the gate
    await page.evaluate(() => {
      G.screen = 'PLAYING';
      G.car.pos[0] = -20; G.car.pos[2] = 3; updateCar(1 / 60); updateCamera(1 / 60);
      const pos = G.cam.pos.slice(), look = G.cam.look.slice();
      // fov is DEGREES here: the hook multiplies by PI/180.
      window.__re09PhotoPose({ pos, look, fov: 50 }, { hideTruck: false });
      render();
    });
    await sleep(200);
    const playingLateFile = path.join(OUT, 'PLAYING-late.png');
    const lateProbe = await page.evaluate(probeInPage);
    await page.screenshot({ path: playingLateFile });
    data.shots.push({ id: 'PLAYING-late', file: rel(playingLateFile), source: 'live gameplay, second pass', ...lateProbe });

    for (const pose of POSES) {
      const file = path.join(OUT, `${pose.id}.png`);
      await page.evaluate((p) => {
        window.__re09PhotoPose(p, { hideTruck: true, hideConvoy: true });
        if (typeof updateCutaway === 'function') updateCutaway(G.cam);
        render();
      }, pose);
      await sleep(260);
      const pr = await page.evaluate(probeInPage);
      await page.evaluate(() => render());
      await page.screenshot({ path: file });
      data.shots.push({ id: pose.id, file: rel(file), pose, diagnostic: !!pose.diagnostic, ...pr });
    }
    data.errors = errors.summary();
    data.roomStats = await page.evaluate(() => ({
      rooms: window.__v2RoomsInfo || null,
      active: window.__v2Room && window.__v2Room.id,
    }));
    fs.writeFileSync(path.join(OUT, 'captures.json'), JSON.stringify(data, null, 2) + '\n');
    console.log(JSON.stringify({
      shots: data.shots.map((s) => ({ id: s.id, visible: (s.probes || []).filter((p) => p.visible).length,
        total: (s.probes || []).length })),
      errors: data.errors,
    }, null, 2));
  } finally {
    await browser.close();
    await server.close();
  }
})();
