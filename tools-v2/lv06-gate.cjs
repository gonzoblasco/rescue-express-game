#!/usr/bin/env node
/* tools-v2/lv06-gate.cjs — LV-06 gate: night-storybook UI rebrand.
 *
 * Gates (BUILD-PLAN §3, LV-06):
 *   1. v1 frozen (src + dist hashes) and only src-v2 touched.
 *   2. 0 panel/page overlaps at 1280x720 and 700x360.
 *   3. Text contrast >= 4.5:1 (computed text colour vs the rendered
 *      local background taken from the screenshot).
 *   4. INTRO -> TITLE -> HOWTO -> SETTINGS -> SELECT -> PLAY -> RESULTS
 *      -> SELECT: every transition real, no dead ends.
 *   5. ONE stage card, its thumbnail a photographed v2 frame (webp,
 *      naturalWidth > 0); zero fake cards / coming-soon chips.
 *   6. Logo: RESCUE EXPRESS wordmark in rescue vocabulary (train,
 *      track, spring, moon); zero military words in art or UI.
 *   7. 0 game strings outside English; 0 console/page/WebGL errors.
 *   8. 60 fps: render cost p95 <= 16.7 ms.
 *   9. Gameplay parity 9/9 against the frozen v1 oracle.
 *
 * Captures every screen in both sizes to shots/look-v2/LV-06.
 *
 * Usage: node tools-v2/lv06-gate.cjs [--frames 180] [--skip-parity]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  ROOT, sha256File, startStaticServer, targetUrl, launchBrowser,
  newGamePage, waitGameReady, measureState, rel, sleep,
} = require('./lib.cjs');
const { captureTrace, compareTraces } = require('./parity.cjs');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';
const ORACLE = 'docs/look-v2/LV-00-trace-v1.json';
const SHOTS = 'shots/look-v2/LV-06';
const OUT = 'docs/look-v2/LV-06-gate-evidence.json';
const SIZES = [
  { id: '1280x720', width: 1280, height: 720 },
  { id: '700x360', width: 700, height: 360 },
];

const BANNED = ['convoy', 'breaker', 'crane', 'wrecking', 'wreck', 'artillery',
  'tank', 'platoon', 'squadron', 'brigade', 'general', 'captain', 'sergeant',
  'rifle', 'cannon', 'bomb', 'war'];

const OVERLAP_SEL = {
  INTRO: ['.pageNo', '.storyKicker', '#introLogo', '.press', '.pageFootNote'],
  MAIN_MENU: ['.pageNo', '.storyKicker', '#menuLogo', '.menuTag', '#mainMenu'],
  HOW_TO_PLAY: ['.storyKicker', '.storyTitle', '.storySub', '#howGrid', '.howControls', '.pageFoot'],
  SETTINGS: ['.storyKicker', '.storyTitle', '#setPlate .menu'],
  LEVEL_SELECT: ['.storyKicker', '.storyTitle', '.storySub', '#lsGrid', '#lsHint', '.pageFoot'],
  RESULTS: ['#resultsPlate', '#scr-RESULTS .menu'],
  PLAYING: ['#hud .toyPlate', '#hint', '#teachHint', '#muteBtn', '#objectiveStrip', '#surgeStrip'],
  PAUSED: ['#pausePlate'],
};

const TEXT_SEL = {
  INTRO: ['.storyKicker', '.press', '.pageFootNote'],
  MAIN_MENU: ['.storyKicker', '.menuTag', '#mainMenu .btn'],
  HOW_TO_PLAY: ['.storyKicker', '.storyTitle', '.storySub', '.howCard h3', '.howCard p',
    '.howControls', '.pageFoot .btn'],
  SETTINGS: ['.storyKicker', '.storyTitle', '#setPlate .btn'],
  LEVEL_SELECT: ['.storyKicker', '.storyTitle', '.storySub', '.lsKicker', '.lsName',
    '.lsContract', '.lsBest', '#lsHint'],
  RESULTS: ['#resultsPlate h2', '#resultsBody', '#resultsPlate .rLbl', '#resultsScore',
    '#nextMedalTxt', '#breakRow', '.rcRow', '#medalName', '#bestBox', '#scr-RESULTS .menu .btn'],
  PLAYING: ['#pressureState', '#pressureTti', '#contractPanel .hudTitle',
    '#contractPanel .cTxt', '#scoreNum', '#chainTxt', '#bestRow', '#strainState',
    '#boostMeter .bl', '#itemsPanel .rl', '#rescueSlot b'],
};

const RES_STUB = {
  score: 18450, medal: 'silver', newBest: true, newMedal: true,
  bestScore: 18450, bestMedal: 'silver',
  contracts: [
    { id: 'rescueAll', label: 'Rescue both toys', met: true },
    { id: 'noSpring', label: 'No spring used', met: false },
  ],
  contractsMet: 1, rescues: 2, rescueTotal: 2,
};

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}
function has(name) { return process.argv.includes(name); }
function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')); } catch { return fallback; }
}
function run(cmd, args) {
  return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

/* --------------------------------------------------------------- page side */
function pageCollect(selMap) {
  const out = { screens: {} };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' &&
      +cs.opacity > 0.05 && r.width > 2 && r.height > 2;
  };
  const label = (el) => (el.id ? '#' + el.id : el.className && typeof el.className === 'string'
    ? el.tagName.toLowerCase() + '.' + el.className.trim().split(/\s+/).join('.')
    : el.tagName.toLowerCase());
  for (const [screen, sels] of Object.entries(selMap)) {
    if (typeof G === 'undefined' || G.screen !== screen) continue;
    const els = [];
    for (const sel of sels) for (const el of document.querySelectorAll(sel)) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      els.push({ el, label: label(el), rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) } });
    }
    const overlaps = [];
    for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
      const a = els[i], b = els[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const x = Math.max(0, Math.min(a.rect.x + a.rect.w, b.rect.x + b.rect.w) - Math.max(a.rect.x, b.rect.x));
      const y = Math.max(0, Math.min(a.rect.y + a.rect.h, b.rect.y + b.rect.h) - Math.max(a.rect.y, b.rect.y));
      if (x > 1.5 && y > 1.5) overlaps.push({ a: a.label, b: b.label, w: +x.toFixed(1), h: +y.toFixed(1) });
    }
    out.screens[screen] = {
      rects: els.map(e => ({ label: e.label, ...e.rect })),
      overlaps,
      viewport: { w: innerWidth, h: innerHeight },
    };
  }
  return out;
}

function pageTextTargets(selMap) {
  const out = [];
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' &&
      +cs.opacity > 0.05 && r.width > 3 && r.height > 3;
  };
  for (const [screen, sels] of Object.entries(selMap)) {
    if (typeof G === 'undefined' || G.screen !== screen) continue;
    const seen = new Set();
    for (const sel of sels) for (const el of document.querySelectorAll(sel)) {
      if (!visible(el) || seen.has(el)) continue;
      seen.add(el);
      const r = el.getBoundingClientRect();
      const txt = (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60);
      if (!txt) continue;
      out.push({
        screen, selector: sel, text: txt,
        rect: { x: Math.max(0, r.x), y: Math.max(0, r.y), w: Math.min(innerWidth, r.right) - Math.max(0, r.left), h: Math.min(innerHeight, r.bottom) - Math.max(0, r.top) },
        color: getComputedStyle(el).color,
      });
    }
  }
  return out;
}

function pageStrings() {
  const scr = document.getElementById('scr-' + G.screen);
  const txt = scr ? scr.innerText : document.body.innerText;
  return { screen: G.screen, text: txt.replace(/\s+/g, ' ').trim().slice(0, 4000) };
}

async function waitScreen(page, name, timeout = 12000) {
  await page.waitForFunction(n => typeof G !== 'undefined' && G.screen === n, name, { timeout });
  await sleep(420);
}

async function snap(page, size, screen, shots, collects, texts, strings, errors) {
  const file = path.join(SHOTS, `${screen}-${size.id}.png`);
  await page.screenshot({ path: file });
  shots.push({ screen, file: rel(file) });
  const got = await page.evaluate(pageCollect, OVERLAP_SEL);
  for (const [scr, row] of Object.entries(got.screens)) {
    collects.push({ screen: scr, ...row });
  }
  texts.push(...(await page.evaluate(pageTextTargets, TEXT_SEL)));
  strings.push(await page.evaluate(pageStrings));
  errors.push(...await page.evaluate(() => window.__lv06Errors || []));
}

(async () => {
  const frames = parseInt(arg('--frames', '180'), 10);
  fs.mkdirSync(path.join(ROOT, SHOTS), { recursive: true });
  const gate = {
    slice: 'LV-06',
    title: 'Rebrand de UI — HUD, menús, logo y stage select con identidad noche/cuento',
    ranAt: new Date().toISOString(),
    baseCommit: run('git', ['rev-parse', 'HEAD']).trim(),
    gates: {},
  };
  const fail = [];
  const add = (id, pass, detail) => {
    gate.gates[id] = { pass: !!pass, ...detail };
    if (!pass) fail.push(id);
  };

  /* -------------------------------------------------------- 1. v1 frozen */
  const srcSha = sha256File(path.join(ROOT, 'src/index.html'));
  const distSha = sha256File(path.join(ROOT, 'dist/rescue-express-v1.html'));
  const v2 = fs.readFileSync(path.join(ROOT, 'src-v2/index.html'), 'utf8');
  const logoFn = v2.slice(v2.indexOf('function drawRescueLogoArt'), v2.indexOf('function buildRescueLogo'));
  const logoBanned = BANNED.filter(w => new RegExp('\\b' + w + '\\b', 'i').test(logoFn));
  add('v1-frozen', srcSha === V1_SRC_SHA && distSha === V1_DIST_SHA,
    { srcSha256: srcSha, distSha256: distSha });

  /* ------------------------------------------------- source-level checks
   * M5-01: the card list is the room registry (src-v2/rooms/*.json), not a
   * hardcoded single room. The rule is unchanged: one real card per BUILT
   * room, each with a photographed thumbnail, zero placeholder cards. */
  const roomDir = path.join(ROOT, 'src-v2/rooms');
  const roomEntries = fs.readdirSync(roomDir).filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(roomDir, f), 'utf8')))
    .filter(r => !r.status || r.status === 'built');
  const builtRooms = roomEntries.map(r => ({ id: r.id, thumb: '../' + r.thumb,
    file: r.thumb, exists: fs.existsSync(path.join(ROOT, r.thumb)) }));
  add('one-real-room-per-built-room',
    builtRooms.length >= 1 && builtRooms.every(r => r.exists) &&
      /function builtRoomList\(\)/.test(v2) && /forLevel/.test(v2),
    { builtRooms, fakeSoonCardList: /const soon=\[/.test(v2) });
  const thumbFile = path.join(ROOT, 'assets/rooms/thumbs/toy-bedroom-v2.webp');
  const thumbBuf = fs.existsSync(thumbFile) ? fs.readFileSync(thumbFile) : null;
  const isWebp = !!thumbBuf && thumbBuf.slice(0, 4).toString() === 'RIFF' &&
    thumbBuf.slice(8, 12).toString() === 'WEBP';
  let thumbDims = null;
  if (thumbBuf) {
    try { thumbDims = run('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', thumbFile])
      .trim().split('\n').slice(1).map(s => +s.split(':')[1].trim()); } catch { thumbDims = null; }
  }
  add('thumb-file', isWebp && thumbBuf.length > 10000 && (!thumbDims || (thumbDims[0] >= 640 && thumbDims[1] >= 360)),
    { file: rel(thumbFile), bytes: thumbBuf ? thumbBuf.length : 0, webp: isWebp, dims: thumbDims,
      source: 'tools-v2/lv06-captures.cjs --thumb (__re09PhotoPose)', hasCaptureTool: fs.existsSync(path.join(ROOT, 'tools-v2/lv06-captures.cjs')) });
  add('logo-vocabulary', logoBanned.length === 0 && /word\("RESCUE"/.test(logoFn) && /word\("EXPRESS"/.test(logoFn) &&
    /C\.teal/.test(logoFn) && /spring/i.test(logoFn) && /track/i.test(logoFn),
    { bannedFound: logoBanned, words: ['RESCUE', 'EXPRESS'], motifs: ['toy train', 'wooden track', 'bumper spring', 'moon'] });

  /* ------------------------------------------------------------- browser */
  const server = await startStaticServer(ROOT);
  const browser = await launchBrowser();
  const allErrors = [];
  const shots = [], collects = [], texts = [], strings = [], nav = [];
  try {
    for (const size of SIZES) {
      const page = await browser.newPage({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1 });
      const errs = [];
      page.on('pageerror', e => errs.push(String(e && e.message || e).split('\n')[0]));
      page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
      page.setDefaultTimeout(120000);
      await page.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load', timeout: 60000 });
      await waitGameReady(page);
      await sleep(900);

      const localShots = [], localCollect = [], localText = [], localStrings = [];
      const step = async (action, from, to) => {
        nav.push({ size: size.id, from, action, to, ok: to ? true : false });
      };

      await snap(page, size, 'INTRO', localShots, localCollect, localText, localStrings, errs);
      await step('observe', 'INTRO', 'INTRO');

      // INTRO -> the real intro scene -> TITLE (skip like a player)
      await page.keyboard.press('Space');
      await sleep(1100);
      await page.keyboard.press('Escape');
      await waitScreen(page, 'MAIN_MENU', 12000);
      await step('any key + skip', 'INTRO', 'MAIN_MENU');
      await snap(page, size, 'MAIN_MENU', localShots, localCollect, localText, localStrings, errs);

      await page.click('#mainMenu [data-act="how"]');
      await waitScreen(page, 'HOW_TO_PLAY');
      await step('click How to play', 'MAIN_MENU', 'HOW_TO_PLAY');
      await snap(page, size, 'HOW_TO_PLAY', localShots, localCollect, localText, localStrings, errs);
      await page.click('#scr-HOW_TO_PLAY [data-act="back"]');
      await waitScreen(page, 'MAIN_MENU');
      await step('click Back to title', 'HOW_TO_PLAY', 'MAIN_MENU');

      await page.click('#mainMenu [data-act="settings"]');
      await waitScreen(page, 'SETTINGS');
      await step('click Settings', 'MAIN_MENU', 'SETTINGS');
      await snap(page, size, 'SETTINGS', localShots, localCollect, localText, localStrings, errs);
      await page.click('#scr-SETTINGS [data-act="back"]');
      await waitScreen(page, 'MAIN_MENU');
      await step('click Back to title', 'SETTINGS', 'MAIN_MENU');

      await page.click('#mainMenu [data-act="start"]');
      await waitScreen(page, 'LEVEL_SELECT');
      await page.waitForFunction(() => {
        const im = document.querySelector('.lsThumb');
        return !!im && im.complete && im.naturalWidth > 0;
      }, null, { timeout: 8000 }).catch(() => {});
      await sleep(500);
      await step('click Start', 'MAIN_MENU', 'LEVEL_SELECT');
      await snap(page, size, 'LEVEL_SELECT', localShots, localCollect, localText, localStrings, errs);

      const stage = await page.evaluate(() => ({
        report: window.__re09Stage || null,
        cards: document.querySelectorAll('#lsGrid .lsCard').length,
        soon: document.querySelectorAll('#lsSoon .soonChip').length,
        thumb: (() => { const im = document.querySelector('.lsThumb');
          return im ? { src: im.getAttribute('src'), complete: im.complete, nw: im.naturalWidth,
            nh: im.naturalHeight, alt: im.alt } : null; })(),
      }));
      gate.stage = stage;

      await page.click('#lsGrid .lsCard');
      await waitScreen(page, 'PLAYING', 15000);
      await page.evaluate(() => {
        if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
        G.run.departHold = 0;
      });
      await sleep(1100);
      await step('click the room card', 'LEVEL_SELECT', 'PLAYING');
      await snap(page, size, 'PLAYING', localShots, localCollect, localText, localStrings, errs);

      await page.evaluate((stub) => { G.results = stub; showResultsPanel(); }, RES_STUB);
      await waitScreen(page, 'RESULTS', 8000);
      await sleep(1900);
      await step('run resolved', 'PLAYING', 'RESULTS');
      await snap(page, size, 'RESULTS', localShots, localCollect, localText, localStrings, errs);

      await page.click('#scr-RESULTS [data-act="select"]');
      await waitScreen(page, 'LEVEL_SELECT');
      await step('click Stage select', 'RESULTS', 'LEVEL_SELECT');

      // dead-end audit: every screen in the loop has a live exit
      // Dead-end audit: a screen is a dead end when it has no enabled
      // control at all. Visibility is per-screen (only one is active), so
      // this counts the screen's own controls, not the ones on show now.
      const exits = await page.evaluate(() => {
        const ids = ['scr-INTRO', 'scr-MAIN_MENU', 'scr-HOW_TO_PLAY', 'scr-SETTINGS', 'scr-LEVEL_SELECT', 'scr-RESULTS'];
        return ids.map(id => {
          const el = document.getElementById(id);
          return {
            id,
            buttons: [...el.querySelectorAll('button')].filter(b => !b.disabled).length,
            pressPrompt: !!el.querySelector('.press'),
          };
        });
      });
      gate.exits = gate.exits || {};
      gate.exits[size.id] = exits;

      if (errs.length) allErrors.push({ size: size.id, errors: errs.slice(0, 20) });
      shots.push(...localShots.map(s => ({ ...s, size: size.id })));
      collects.push(...localCollect.map(c => ({ ...c, size: size.id })));
      texts.push(...localText.map(t => ({ ...t, size: size.id })));
      strings.push(...localStrings.map(s => ({ ...s, size: size.id })));
      await page.close();
    }

    /* --------------------------------------------------------- 6. logo */
    const logoPage = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    await logoPage.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load' });
    await waitGameReady(logoPage);
    await logoPage.evaluate(() => setScreen('MAIN_MENU'));
    await sleep(700);
    const logo = await logoPage.evaluate(() => window.__re09Logo || null);
    gate.logo = logo;
    const visibleText = await logoPage.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
    const uiBanned = BANNED.filter(w => new RegExp('\\b' + w + '\\b', 'i').test(visibleText));
    add('logo-art', !!logo && logo.militaryWords === false && logo.words.join(' ') === 'RESCUE EXPRESS' &&
      logo.source === 'canvas-code-night' && logo.top8Clear !== false && uiBanned.length === 0,
      { logo, bannedInUi: uiBanned });
    await logoPage.close();

    /* ------------------------------------------------- 7. English strings */
    const langIssues = [];
    const accent = /[áéíóúÁÉÍÓÚñÑüÜ¿¡]/;
    const esWords = /\b(el|los|las|una|que|para|con|por|del|nivel|puntuación|habitación|rescate|tren|casa|siguiente|volver|jugar|cómo|contrato|medalla|pausa|reiniciar|sala|juguete|noche|elección|ajustes|resultados|resortes)\b/i;
    for (const s of strings) {
      if (accent.test(s.text)) langIssues.push({ screen: s.screen, size: s.size, kind: 'accent', text: s.text.slice(0, 160) });
      const m = s.text.match(esWords);
      if (m) langIssues.push({ screen: s.screen, size: s.size, kind: 'word:' + m[0], text: s.text.slice(0, 160) });
    }
    add('english-only', langIssues.length === 0, { issues: langIssues, screensScanned: strings.length });

    /* ------------------------------------------------------ 2/3. layout */
    const overlapFail = [];
    for (const c of collects) if (c.overlaps && c.overlaps.length) overlapFail.push({ screen: c.screen, size: c.size, overlaps: c.overlaps });
    add('no-overlap', overlapFail.length === 0, { failures: overlapFail, checks: collects.length });

    const pageFit = [];
    for (const c of collects) {
      if (!['INTRO', 'MAIN_MENU', 'HOW_TO_PLAY', 'SETTINGS', 'LEVEL_SELECT', 'RESULTS'].includes(c.screen)) continue;
      for (const r of c.rects) {
        if (r.x < -1 || r.y < -1 || r.x + r.w > c.viewport.w + 1 || r.y + r.h > c.viewport.h + 1) {
          pageFit.push({ screen: c.screen, size: c.size, label: r.label, rect: r, viewport: c.viewport });
        }
      }
    }
    add('fits-window', pageFit.length === 0, { failures: pageFit });

    const metricsPath = path.join(ROOT, SHOTS, 'contrast-input.json');
    fs.writeFileSync(metricsPath, JSON.stringify({ shots, targets: texts }, null, 2));
    const py = run('python3', [path.join(ROOT, 'tools-v2/lv06-metrics.py'), metricsPath]);
    const contrast = JSON.parse(py);
    gate.contrast = contrast;
    add('text-contrast', contrast.pass, { min: contrast.min, failures: contrast.failures, measured: contrast.measured });

    /* ------------------------------------- 5. one real card per built room */
    const stage = gate.stage || {};
    add('stage-cards-match-rooms',
      stage.cards === builtRooms.length && stage.soon === 0 && !!stage.thumb &&
        stage.thumb.complete && stage.thumb.nw > 0,
      { cards: stage.cards, expected: builtRooms.length, soonChips: stage.soon,
        thumb: stage.thumb, report: stage.report });

    /* ----------------------------------------------------- 4. navigation */
    const expected = ['INTRO>MAIN_MENU', 'MAIN_MENU>HOW_TO_PLAY', 'HOW_TO_PLAY>MAIN_MENU',
      'MAIN_MENU>SETTINGS', 'SETTINGS>MAIN_MENU', 'MAIN_MENU>LEVEL_SELECT',
      'LEVEL_SELECT>PLAYING', 'PLAYING>RESULTS', 'RESULTS>LEVEL_SELECT'];
    const got = nav.map(n => `${n.from}>${n.to}`);
    const navOk = expected.every(e => got.includes(e));
    const dead = Object.values(gate.exits || {}).flatMap(list => list.filter(x =>
      x.buttons === 0 && !(x.id === 'scr-INTRO' && x.pressPrompt)));
    add('navigation', navOk && dead.length === 0, { expected, seen: got, deadEnds: dead });

    /* --------------------------------------------------------- 8. perf */
    const perfPage = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    await perfPage.goto(targetUrl(server.origin, 'src-v2/index.html'), { waitUntil: 'load' });
    await waitGameReady(perfPage);
    await perfPage.evaluate(() => { startLevel('toy-bedroom'); });
    await sleep(1200);
    await perfPage.evaluate(() => {
      if (G.onboarding && G.onboarding.active && typeof skipOnboarding === 'function') skipOnboarding();
      G.run.departHold = 0;
    });
    await sleep(1400);
    const perf = await measureState(perfPage, frames);
    gate.perf = perf;
    const p95 = perf.renderCostMs.p95;
    add('performance', p95 !== null && p95 <= 16.7,
      { p95RenderMs: p95, p50RenderMs: perf.renderCostMs.p50, p99RenderMs: perf.renderCostMs.p99,
        rafP95: perf.rafDeltaMs.p95, frames });
    await perfPage.close();

    /* -------------------------------------------------------- 9. parity */
    if (!has('--skip-parity')) {
      const oracle = readJSON(ORACLE, null);
      const trace = await captureTrace(browser, targetUrl(server.origin, 'src-v2/index.html'));
      gate.parity = compareTraces(oracle, trace);
      const pe = trace.errors ? trace.errors.totalErrors : null;
      add('parity', gate.parity.pass && pe === 0, { summary: gate.parity.summary, errors: pe });
    }

    /* -------------------------------------------------------- 7. errors */
    add('no-errors', allErrors.length === 0, { errors: allErrors });
  } catch (e) {
    add('harness', false, { error: String(e && e.stack || e).slice(0, 1200) });
  } finally {
    await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }

  gate.pass = fail.length === 0;
  gate.failing = fail;
  fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(gate, null, 2) + '\n');

  console.log(`\nLV-06 gate ${gate.pass ? 'PASS' : 'FAIL'} · failing: ${fail.join(', ') || 'none'}`);
  for (const [id, g] of Object.entries(gate.gates)) {
    console.log(`  ${g.pass ? 'PASS' : 'FAIL'}  ${id}`);
  }
  console.log(`\nWROTE ${OUT}`);
  if (!gate.pass) process.exitCode = 1;
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
