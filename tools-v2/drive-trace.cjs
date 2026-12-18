#!/usr/bin/env node
/* tools-v2/drive-trace.cjs — M-02 input-abstraction parity probe.
 *
 * Runs the exact same scripted keyboard sequence through the simulation
 * before and after the input facade, and records car pose/speed every
 * simulated second. The abstraction must not change the drive: two runs
 * on the same HEAD must produce the same samples.
 *
 * The script only dispatches real KeyboardEvents and calls updateCar at a
 * fixed 1/60 step, so the trace is independent of frame timing.
 */
'use strict';
const lib = require('./lib.cjs');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

function arg(name, def) {
  const i = process.argv.indexOf('--' + name);
  return i >= 0 ? process.argv[i + 1] : def;
}

(async () => {
  const out = path.resolve(ROOT, arg('out', 'shots/look-v2/M-02/drive-trace.json'));
  const { server, origin, close } = await lib.startStaticServer();
  const browser = await lib.launchBrowser({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = lib.attachErrorCollectors(page);
  try {
    await page.goto(lib.targetUrl(origin, 'src-v2/index.html'), { waitUntil: 'load' });
    await lib.waitGameReady(page, 60000);
    const trace = await page.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      startLevel('toy-bedroom');
      await sleep(300);
      if (typeof skipOnboarding === 'function') skipOnboarding();
      const fire = (type, key) => dispatchEvent(new KeyboardEvent(type, { key }));
      const samples = [];
      let t = 0;
      for (let i = 0; i < 1200; i++) {
        // 20 s at 60 Hz: throttle from 1 s, a left pulse every 400 steps,
        // one brake pulse and one boost pulse, so every input path is hit.
        if (i === 60) fire('keydown', 'w');
        if (i === 400) fire('keydown', 'a');
        if (i === 520) fire('keyup', 'a');
        if (i === 800) { fire('keyup', 'w'); fire('keydown', 's'); }
        if (i === 860) { fire('keyup', 's'); fire('keydown', 'w'); }
        if (i === 1000) fire('keydown', ' ');
        if (i === 1120) fire('keyup', ' ');
        updateCar(1 / 60);
        t += 1 / 60;
        if (i % 60 === 59) samples.push({
          t: +t.toFixed(3),
          x: +G.car.pos[0].toFixed(4), z: +G.car.pos[2].toFixed(4),
          h: +G.car.heading.toFixed(5), steer: +G.car.steer.toFixed(5),
          vf: +G.car.speedF.toFixed(4), boost: !!G.boost.active,
        });
      }
      return { room: G.level.id, samples };
    });
    const evidence = {
      generatedAt: new Date().toISOString(),
      repoHead: require('child_process').execSync('git rev-parse HEAD', { cwd: ROOT }).toString().trim(),
      viewport: '844x390 @3x mobile',
      scenario: 'toy-bedroom, 20 s at 60 Hz, W/A/Space pulses',
      errors: errors.summary(),
      trace,
    };
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify(evidence, null, 2));
    console.log('wrote', path.relative(ROOT, out), 'samples', trace.samples.length,
      'errors', evidence.errors.totalErrors);
  } finally {
    await browser.close();
    await close();
  }
})().catch(e => { console.error(e); process.exit(1); });
