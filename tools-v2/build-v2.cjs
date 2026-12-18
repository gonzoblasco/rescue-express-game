#!/usr/bin/env node
/* tools-v2/build-v2.cjs — LV-07: the reproducible v2 build.
 *
 * One command (`npm run build:v2`) produces two artifacts from src-v2/:
 *
 *   dist/v2/index.html            folder build: versioned app.<hash>.js + the
 *                                 room/hero assets under the same root.
 *   dist/rescue-express-v2.html   single file: game + three bundle + every
 *                                 asset embedded as base64, served through a
 *                                 fetch/image shim, so it opens from file://
 *                                 too — even copied out of the repo alone.
 *
 * The asset plan comes from the room registry (src-v2/rooms/*.json) plus
 * assets-v2/heroes, never from a hand list: a new room is shipped by adding
 * its descriptor. Every path is flattened to the build root, so dist/v2 is
 * servable as-is and nothing the page loads lives above it.
 *
 * The frozen v1 is verified (never written) before anything is emitted.
 * The build is deterministic: no timestamps, no absolute paths, sorted keys,
 * content hashes only. Two runs of the same inputs produce byte-identical
 * outputs (LV-07 gate R2 compares the manifests).
 *
 * Usage: node tools-v2/build-v2.cjs [--check]   (--check = verify only)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src-v2/index.html');
const BOOT = path.join(ROOT, 'src-v2/three/boot.js');
const OUT_DIR = path.join(ROOT, 'dist/v2');
const OUT_SINGLE = path.join(ROOT, 'dist/rescue-express-v2.html');
const OUT_MANIFEST = path.join(ROOT, 'dist/v2/build-manifest.json');
const OUT_SUMMARY = path.join(ROOT, 'dist/build-v2.json');

const V1_SRC_SHA = '8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557';
const V1_DIST_SHA = '0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20';

/* --------------------------------------------------------------------------
 * Asset plan: the room registry is the source of truth, not a hand list.
 *
 * Every built room ships three files — the collision GLB (engine heights and
 * collider manifest), the visual metres GLB and the photographed stage card —
 * and they are named in src-v2/rooms/<slug>.json. The build reads those
 * descriptors, so adding a room to the registry is enough to get it shipped;
 * a descriptor that points at a file the repo does not have fails the build
 * instead of emitting a page that 404s at runtime.
 *
 * A descriptor may write its paths relative to src-v2/ (`../assets/...`) or to
 * the repo root (`assets/...`). dist/v2/ is a flat root: page, bundle and every
 * asset resolve from its own directory, so both spellings collapse to one.
 * -------------------------------------------------------------------------- */
const ROOMS_DIR = path.join(ROOT, 'src-v2/rooms');

function flattenRel(p) {
  return String(p).replace(/^(?:\.\.\/)+/, '').replace(/^\.\//, '');
}

function readRooms() {
  const rooms = [];
  for (const f of fs.readdirSync(ROOMS_DIR).filter((n) => n.endsWith('.json')).sort()) {
    const raw = JSON.parse(fs.readFileSync(path.join(ROOMS_DIR, f), 'utf8'));
    if (!raw.id) throw new Error(`${f}: room descriptor without "id"`);
    if (raw.status && raw.status !== 'built') continue;
    rooms.push(raw);
  }
  if (!rooms.length) throw new Error('room registry is empty: nothing to ship');
  return rooms;
}
const ROOMS = readRooms();

const ASSETS = [];
const seenAssets = new Set();
function addAsset(declared) {
  const rel = flattenRel(declared);
  if (!/^assets(-v2)?\//.test(rel)) {
    throw new Error(`room registry points outside the asset roots: ${declared}`);
  }
  if (seenAssets.has(rel)) return;
  if (!fs.existsSync(path.join(ROOT, rel))) {
    throw new Error(`room registry points at a missing file: ${declared}`);
  }
  seenAssets.add(rel);
  ASSETS.push([rel, rel]);
}
for (const room of ROOMS) {
  for (const p of [room.collision && room.collision.path,
                   room.visual && room.visual.path,
                   room.thumb]) {
    if (p) addAsset(p);
  }
}
for (const f of fs.readdirSync(path.join(ROOT, 'assets-v2/heroes')).sort()) {
  if (/\.(glb|json)$/.test(f)) addAsset(`assets-v2/heroes/${f}`);
}
ASSETS.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));

/* Any asset path written as a string literal with a `../` prefix is a path the
 * shipped page or bundle would resolve outside dist/v2. Flattening rewrites the
 * literal (never a comment); the guard below refuses to emit the build if one
 * survives, and prints the surrounding source so the fix is obvious. */
const REL_ASSET_LITERAL = /(["'`])\.\.\/assets(-v2)?\//g;
function flattenText(text) {
  return text.replace(REL_ASSET_LITERAL, (m, q, v2) => `${q}assets${v2 || ''}/`);
}
function assertFlat(label, text) {
  const m = /(["'`])\.\.\/assets(-v2)?\//.exec(text);
  if (m) {
    const at = m.index;
    throw new Error(`unflattened ../assets literal left in the ${label}: ` +
      JSON.stringify(text.slice(Math.max(0, at - 60), at + 80)));
  }
}

function sha256(buf) { return crypto.createHash('sha256').update(buf).digest('hex'); }
function kb(n) { return +(n / 1024).toFixed(1); }
function mb(n) { return +(n / 1048576).toFixed(3); }

function loadEsbuild() {
  const candidates = [
    () => require.resolve('esbuild'),
    () => require.resolve('esbuild', { paths: [path.join(ROOT, 'node_modules')] }),
    () => require.resolve('esbuild', { paths: [path.join(ROOT, '../preflight/node_modules')] }),
  ];
  for (const c of candidates) {
    try { return require(c()); } catch (e) { /* next */ }
  }
  throw new Error('esbuild not found. Install it (`npm i -D esbuild`) or keep ' +
    'the repo\'s ../preflight toolchain in place.');
}

/* The room registry is generated data, but a descriptor is hand-editable: a
 * `../assets/...` path would otherwise be baked into the bundle and resolved
 * against dist/ instead of dist/v2/. Flatten it at load time so the bundled
 * strings already point at the flat root, whatever the descriptor said. */
const flatRoomRegistry = {
  name: 'flat-room-registry',
  setup(build) {
    build.onLoad({ filter: /[\\/]src-v2[\\/]rooms[\\/]registry\.js$/ }, async (args) => {
      const text = await fs.promises.readFile(args.path, 'utf8');
      return { contents: flattenText(text), loader: 'js' };
    });
  },
};

async function main() {
  const checkOnly = process.argv.includes('--check');

  /* ---- 0. the frozen v1 is the oracle: verify, never write ---------------- */
  const v1src = sha256(fs.readFileSync(path.join(ROOT, 'src/index.html')));
  const v1dist = sha256(fs.readFileSync(path.join(ROOT, 'dist/rescue-express-v1.html')));
  if (v1src !== V1_SRC_SHA || v1dist !== V1_DIST_SHA) {
    throw new Error(`v1 drifted: src ${v1src} dist ${v1dist}`);
  }

  /* ---- 1. app bundle (ESM -> one IIFE, minified) -------------------------- */
  const esbuild = loadEsbuild();
  const bundle = await esbuild.build({
    entryPoints: [BOOT],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['chrome110'],
    minify: true,
    legalComments: 'none',
    write: false,
    logLevel: 'silent',
    charset: 'utf8',
    plugins: [flatRoomRegistry],
  });
  /* `</script>` inside a string would close the inline tag in the single file;
   * `<\/script>` is the same string in JS and never closes the tag. */
  const appJs = flattenText(bundle.outputFiles[0].text).replace(/<\/script/gi, '<\\/script');
  assertFlat('app bundle', appJs);
  const appBytes = Buffer.from(appJs, 'utf8');
  const appHash = sha256(appBytes).slice(0, 10);
  const appName = `app.${appHash}.js`;

  /* ---- 2. the shipped page ------------------------------------------------ */
  let html = fs.readFileSync(SRC, 'utf8');
  const moduleTag = '<script type="module" src="./three/boot.js"></script>';
  if (!html.includes(moduleTag)) throw new Error('boot <script type="module"> tag not found');
  const lookTag = '<script>\nwindow.__lookViewReady=';
  if (!html.includes(lookTag)) throw new Error('__lookViewReady prelude not found');

  /* The room loader probes `../<rel>` then `<rel>` because src-v2/ pages sit
   * one directory deep (and the dev server keeps that layout). In this build
   * the page IS the root: the first candidate can only 404 — caught, but still
   * a console error per room — so collapse the probe to the flat path. */
  const PROBE = '["../"+rel,rel]';
  if (!html.includes(PROBE)) {
    throw new Error('room asset probe changed: teach build-v2.cjs the new probe ' +
      'before shipping a page that requests paths outside dist/v2');
  }
  /* Same reason, for the stage cards: the registry already stores the path
   * from the build root (`assets/rooms/thumbs/...`), and the dev page prefixes
   * `../` because it lives one directory deep. Shipped, that prefix points at
   * dist/, where no asset exists, so the card would lose its photograph. */
  const THUMB = 'thumb:"../"+r.thumb';
  if (!html.includes(THUMB)) {
    throw new Error('stage-card thumb path changed: teach build-v2.cjs the new ' +
      'expression before shipping cards that 404');
  }
  /* Flat asset root: every path the page (or its bundle) fetches resolves from
   * dist/v2 itself — no `../` escape to the parent directory. Comments are not
   * rewritten by the guard; only string literals would break at runtime. */
  const flat = flattenText(html.replace(PROBE, '[rel]').replace(THUMB, 'thumb:r.thumb'));
  assertFlat('page', flat);

  /* Function replacements: the bundle contains `$&` / `$'` sequences that a
   * string replacement would interpret. */
  const folderPage = flat
    .replace(lookTag, () => `<script>window.__v2AssetRoot='./';</script>\n<script>\nwindow.__lookViewReady=`)
    .replace(moduleTag, () => `<script src="./${appName}"></script>`);
  if (folderPage.includes(moduleTag)) throw new Error('module tag survived the folder build');

  if (!checkOnly) {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(path.join(OUT_DIR, 'index.html'), folderPage);
    fs.writeFileSync(path.join(OUT_DIR, appName), appBytes);
    for (const [srcRel, destRel] of ASSETS) {
      const from = path.join(ROOT, srcRel);
      const to = path.join(OUT_DIR, destRel);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
    }
    /* Serve-it-as-is gate: every file the registry named is under dist/v2 with
     * the bytes it came from, and nothing the page loads lives above it. */
    for (const [srcRel, destRel] of ASSETS) {
      const want = sha256(fs.readFileSync(path.join(ROOT, srcRel)));
      const got = sha256(fs.readFileSync(path.join(OUT_DIR, destRel)));
      if (want !== got) throw new Error(`copied asset drifted: ${destRel}`);
    }
  }

  /* ---- 3. the single file ------------------------------------------------ */
  const embed = {};
  for (const [srcRel] of ASSETS) {
    const buf = fs.readFileSync(path.join(ROOT, srcRel));
    embed[srcRel] = {
      b64: buf.toString('base64'),
      type: srcRel.endsWith('.json') ? 'application/json'
        : srcRel.endsWith('.webp') ? 'image/webp' : 'model/gltf-binary',
      bytes: buf.length,
      sha256: sha256(buf),
    };
  }
  const embedSorted = {};
  for (const k of Object.keys(embed).sort()) embedSorted[k] = embed[k];
  const embedJson = JSON.stringify(embedSorted);
  const shim = `
/* LV-07 single-file asset shim: every asset the page loads by URL is embedded
 * above; match by path suffix so file:// and http behave the same. Nothing
 * leaves the machine and no request is made.
 *
 * Fetched files go through window.fetch. Photographs (the stage-card webp) do
 * not: they are <img> URLs, so the same map rewrites them on the three paths a
 * browser can take — the innerHTML markup that builds the card, the src
 * property, and setAttribute — before a request to a path outside the file can
 * happen (that request is the one that would show an empty card). */
(function(){
  var E=window.__V2_EMBED||{}, orig=window.fetch;
  function bytes(s){var b=atob(s),u=new Uint8Array(b.length);
    for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
  function hit(u){var p=String(u).split('?')[0].split('#')[0];
    for(var k in E){if(p.slice(-k.length)===k)return E[k];}return null;}
  function dataUrl(e){return 'data:'+(e.type||'application/octet-stream')+';base64,'+e.b64;}
  function image(u){
    if(typeof u!=='string')return u;
    var e=hit(u);
    return e&&/^image\\//.test(e.type||'')?dataUrl(e):u;
  }
  function markup(s){
    if(typeof s!=='string'||s.indexOf('<img')<0)return s;
    return s.replace(/(\\ssrc\\s*=\\s*)(["'])([^"']+)\\2/g,function(m,a,q,v){
      return a+q+image(v)+q;});
  }
  window.fetch=function(input,init){
    /* a URL object has .href, a Request has .url; a string is a string */
    var u=typeof input==='string'?input:(input&&(input.href||input.url))||'';
    var e=hit(u);
    if(e){return Promise.resolve(new Response(bytes(e.b64),
      {status:200,headers:{'Content-Type':e.type||'application/octet-stream'}}));}
    return orig.apply(this,arguments);
  };
  var ip=HTMLImageElement.prototype, src=Object.getOwnPropertyDescriptor(ip,'src');
  if(src&&src.set)Object.defineProperty(ip,'src',{get:src.get,configurable:true,
    set:function(v){src.set.call(this,image(v));}});
  var ep=Element.prototype, ih=Object.getOwnPropertyDescriptor(ep,'innerHTML');
  if(ih&&ih.set)Object.defineProperty(ep,'innerHTML',{get:ih.get,configurable:true,
    set:function(v){ih.set.call(this,markup(v));}});
  var sa=ep.setAttribute;
  ep.setAttribute=function(n,v){
    if(String(n).toLowerCase()==='src'&&this instanceof HTMLImageElement)v=image(v);
    return sa.call(this,n,v);
  };
})();`;
  const singlePage = flat
    .replace(lookTag, () => `<script>window.__v2AssetRoot='./';</script>\n<script>window.__V2_EMBED=${embedJson};</script>\n<script>${shim}</script>\n<script>\nwindow.__lookViewReady=`)
    .replace(moduleTag, () => `<script>${appJs}</script>`);
  if (singlePage.includes(moduleTag)) throw new Error('module tag survived the single-file build');
  if (!singlePage.includes('window.__V2_EMBED=')) throw new Error('embed block missing');
  assertFlat('single file', singlePage);

  if (!checkOnly) fs.writeFileSync(OUT_SINGLE, singlePage);

  /* ---- 4. manifest (sorted, no clocks: two runs must match byte for byte) - */
  const files = [];
  for (const [srcRel, destRel] of ASSETS) {
    const buf = fs.readFileSync(path.join(ROOT, srcRel));
    files.push({ path: destRel, bytes: buf.length, sha256: sha256(buf), role: 'asset' });
  }
  files.push({ path: appName, bytes: appBytes.length, sha256: sha256(appBytes), role: 'app' });
  files.push({ path: 'index.html', bytes: Buffer.byteLength(folderPage), sha256: sha256(Buffer.from(folderPage)), role: 'page' });
  files.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);

  const totalBytes = files.reduce((s, f) => s + f.bytes, 0);
  const manifest = {
    schema: 'rescue-express-v2-build/1',
    app: { name: appName, bytes: appBytes.length, gzipBytes: zlib.gzipSync(appBytes, { level: 9 }).length },
    single: {
      file: 'dist/rescue-express-v2.html',
      bytes: Buffer.byteLength(singlePage),
      gzipBytes: zlib.gzipSync(Buffer.from(singlePage), { level: 9 }).length,
      sha256: sha256(Buffer.from(singlePage)),
    },
    v1: { srcSha256: v1src, distSha256: v1dist },
    files,
    totals: {
      bytes: totalBytes,
      mb: mb(totalBytes),
      embedBytes: Object.values(embed).reduce((s, e) => s + e.bytes, 0),
      assetCount: ASSETS.length,
    },
  };
  const manifestText = JSON.stringify(manifest, null, 2) + '\n';
  if (!checkOnly) {
    fs.writeFileSync(OUT_MANIFEST, manifestText);
    fs.writeFileSync(OUT_SUMMARY, JSON.stringify({
      schema: 'rescue-express-v2/1',
      manifestSha256: sha256(Buffer.from(manifestText)),
      app: manifest.app,
      single: manifest.single,
      v1: manifest.v1,
      totals: manifest.totals,
    }, null, 2) + '\n');
  }

  const out = {
    manifestSha256: sha256(Buffer.from(manifestText)),
    app: appName,
    appKB: kb(appBytes.length),
    appGzipKB: kb(manifest.app.gzipBytes),
    folderPageKB: kb(Buffer.byteLength(folderPage)),
    singleMB: mb(Buffer.byteLength(singlePage)),
    singleGzipMB: mb(manifest.single.gzipBytes),
    assetsMB: mb(manifest.totals.embedBytes),
    files: files.length,
    checkOnly,
  };
  console.log(JSON.stringify(out, null, 2));
}

main().catch((e) => { console.error('BUILD FAILED:', e && e.stack || e); process.exit(1); });
