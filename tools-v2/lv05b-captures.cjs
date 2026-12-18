#!/usr/bin/env node
/* tools-v2/lv05b-captures.cjs — LV-05b captures: 5 obstacle classes + toys.
 *
 * One run per variant so the outline/rim A/B is apples-to-apples:
 *   --variant default   shipped look (no rim, no shell)
 *   --variant rim       ?rim=1
 *   --variant shell     ?outline=shell&outlinePx=1.6
 *   --variant both      ?rim=1&outline=shell
 *
 * Every class is shot with the real chase framing (11.5 u behind + 15 u
 * look-ahead, 6.2 u high, FOV 50) so the box the metrics script measures is
 * the box a player sees when the obstacle matters. Each shot has a
 * reference twin (`*-noh`) with every hero hidden: the silhouette gate is
 * the difference between the two, nothing else.
 *
 * Usage: node tools-v2/lv05b-captures.cjs --variant default
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, startStaticServer, launchBrowser, newGamePage, waitGameReady } = require('./lib.cjs');

const i = process.argv.indexOf('--variant');
const variant = i >= 0 ? process.argv[i + 1] : 'default';
const QS = {
  default: '',
  rim: '?rim=1',
  shell: '?outline=shell&outlinePx=1.6',
  both: '?rim=1&outline=shell&outlinePx=1.6',
}[variant];
if (QS === undefined) { console.error('unknown variant ' + variant); process.exit(1); }

const OUT = path.join(ROOT, 'shots', 'look-v2', 'LV-05b', variant === 'default' ? '' : path.join('ab', variant));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  const { page, errors } = await newGamePage(browser);
  await page.goto(srv.origin + '/src-v2/index.html' + QS);
  await waitGameReady(page);
  await page.waitForFunction(() => window.__lv05 && window.__lv05.ready, null, { timeout: 30000 });
  await page.evaluate(() => {
    startLevel('toy-bedroom');
    G.run.departHold = 0;
    if (G.intro && G.intro.phase === 'scene') { G.intro.t = Math.max(G.intro.t, 1); skipIntroScene(); }
    if (G.onboarding && G.onboarding.active) skipOnboarding();
  });
  // 1 s of real play: whatever the player actually sees first
  await page.waitForTimeout(1000);
  const live = await page.evaluate(() => ({
    data: canvas.toDataURL('image/png'),
    boxes: window.__lv05.boxes(),
    stats: { ...window.__lookStats },
    hero: { ...window.__lv05.stats },
    outline: { shells: window.__outlineCount, px: window.__outlinePx, on: window.__lv05.outline },
    rim: window.__lv05.rim,
  }));
  fs.writeFileSync(path.join(OUT, '01-live-1s.png'), Buffer.from(live.data.split(',')[1], 'base64'));

  const shots = await page.evaluate(() => {
    const out = [];
    const pose = (pos, look, fov = 50) => {
      window.__re09PhotoPose({ pos, look, fov }, { hideTruck: false });
      if (typeof updateCutaway === 'function') updateCutaway(G.cam);
      for (let k = 0; k < 5; k++) render();
    };
    const save = (name) => out.push({
      name, data: canvas.toDataURL('image/png'), boxes: window.__lv05.boxes(),
    });
    const byKind = (kind, n = 0) => obstacles.filter((o) => o.kind === kind)[n];
    // The camera that the player actually has when the prop matters: stay
    // ON the route corridor (a straight-line offset can land outside the
    // room for props near a wall), 22 u back and 6.2 u high like the chase.
    const rt = G.level.route;
    const routeS = (o) => {
      let best = 0, bd = Infinity;
      for (let s = 0; s <= rt.length; s += 0.5) {
        const p = routeAt(rt, s);
        const d = (p.x - o.x) ** 2 + (p.z - o.z) ** 2;
        if (d < bd) { bd = d; best = s; }
      }
      return best;
    };
    const chase = (o, back = 22, lat = 0.4) => {
      const s0 = routeS(o);
      const p = routeAt(rt, Math.max(0, s0 - back));
      const q = routeAt(rt, Math.max(0, s0 - back + 1));
      const rx = q.fz, rz = -q.fx; // route right
      pose([p.x + rx * lat, 6.2, p.z + rz * lat], [o.x, 1.7, o.z], 50);
    };
    const close = (o, back = 11, lat = 4.5, up = 3.4) => {
      const s0 = routeS(o);
      const p = routeAt(rt, Math.max(0, s0 - back));
      const q = routeAt(rt, Math.max(0, s0 - back + 1));
      const rx = q.fz, rz = -q.fx;
      pose([p.x + rx * lat, up, p.z + rz * lat], [o.x, 1.25, o.z], 44);
    };
    const kinds = ['roadblock', 'barrier', 'widewall', 'blockade', 'drums'];
    for (const kind of kinds) {
      const o = byKind(kind);
      if (!o) continue;
      // isolate the class so the box is the class, not the level
      window.__lv05.setOnlyActor(o);
      chase(o);
      save(`02-${kind}-scene`);
      window.__lv05.setVisibleAll(false);
      for (let k = 0; k < 3; k++) render();
      save(`02-${kind}-scene-noh`);
      window.__lv05.setVisibleAll(true);
      close(o);
      save(`03-${kind}-close`);
      window.__lv05.setOnlyActor(null);
    }
    // rescue toys: the first one, chase framing + close
    const r = rescueItems[0];
    if (r) {
      window.__lv05.setOnlyActor(r);
      pose([r.x, 6.2, r.z + 14], [r.x, 1.9, r.z], 46);
      save('04-rescue-scene');
      window.__lv05.setVisibleAll(false);
      for (let k = 0; k < 3; k++) render();
      save('04-rescue-scene-noh');
      window.__lv05.setVisibleAll(true);
      pose([r.x + 4.2, 3.0, r.z + 5.8], [r.x, 2.0, r.z], 42);
      save('05-rescue-close');
      window.__lv05.setOnlyActor(null);
    }
    return out;
  });

  const meta = {
    variant, query: QS || null, viewport: [1280, 720],
    live: { boxes: live.boxes, calls: live.stats.calls, triangles: live.stats.triangles },
    hero: live.hero,
    outline: live.outline,
    rim: live.rim,
    captures: [{ name: '01-live-1s', boxes: live.boxes }],
  };
  for (const s of shots) {
    fs.writeFileSync(path.join(OUT, s.name + '.png'), Buffer.from(s.data.split(',')[1], 'base64'));
    meta.captures.push({ name: s.name, boxes: s.boxes });
  }
  meta.errors = errors.summary();
  fs.writeFileSync(path.join(OUT, 'captures.json'), JSON.stringify(meta, null, 2));
  console.log(`[captures:${variant}] ${meta.captures.length} shots -> ${path.relative(ROOT, OUT)}`);
  console.log('classes', JSON.stringify(Object.keys(live.boxes.obstacles || {})));
  console.log('errors', meta.errors.totalErrors);
  await browser.close();
  await srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
