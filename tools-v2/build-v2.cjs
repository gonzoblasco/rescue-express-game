#!/usr/bin/env node
/* tools-v2/build-v2.cjs — LV-07: the reproducible v2 build.
 *
 * One command (`npm run build:v2`) produces two artifacts from src-v2/:
 *
 *   dist/v2/index.html            folder build: versioned app.<hash>.js + the
 *                                 room/hero assets under the same root.
 *   dist/rescue-express-v2.html   single file: game + three bundle + every
 *                                 asset embedded as base64, served through a
 *                                 fetch shim, so it opens from file:// too.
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

/* Assets the shipped page fetches, by their path relative to the build root.
 * src -> dest (identical relative path so no runtime path rewrite is needed). */
const ASSETS = [
  ['assets/rooms/toy-bedroom.glb', 'assets/rooms/toy-bedroom.glb'],
  ['assets/rooms/thumbs/toy-bedroom-v2.webp', 'assets/rooms/thumbs/toy-bedroom-v2.webp'],
  ['assets-v2/rooms/toy-bedroom-v2.glb', 'assets-v2/rooms/toy-bedroom-v2.glb'],
  // M5-01: the playroom ships as one metres GLB (collision + visual) plus its
  // photographed stage card.
  ['assets-v2/rooms/toy-playroom-v2.glb', 'assets-v2/rooms/toy-playroom-v2.glb'],
  ['assets/rooms/thumbs/toy-playroom-v2.webp', 'assets/rooms/thumbs/toy-playroom-v2.webp'],
];
for (const f of fs.readdirSync(path.join(ROOT, 'assets-v2/heroes')).sort()) {
  if (/\.(glb|json)$/.test(f)) ASSETS.push([`assets-v2/heroes/${f}`, `assets-v2/heroes/${f}`]);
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
  });
  /* `</script>` inside a string would close the inline tag in the single file;
   * `<\/script>` is the same string in JS and never closes the tag. */
  const appJs = bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
  const appBytes = Buffer.from(appJs, 'utf8');
  const appHash = sha256(appBytes).slice(0, 10);
  const appName = `app.${appHash}.js`;

  /* ---- 2. the shipped page ------------------------------------------------ */
  let html = fs.readFileSync(SRC, 'utf8');
  const moduleTag = '<script type="module" src="./three/boot.js"></script>';
  if (!html.includes(moduleTag)) throw new Error('boot <script type="module"> tag not found');
  const lookTag = '<script>\nwindow.__lookViewReady=';
  if (!html.includes(lookTag)) throw new Error('__lookViewReady prelude not found');

  /* Flat asset root: the shipped page resolves ../assets -> assets inside its
   * own directory (and pins that root for the hero loader). Four literals. */
  const flat = html.replace(/\.\.\/assets-v2\//g, 'assets-v2/').replace(/\.\.\/assets\//g, 'assets/');
  if (/\.\.\/assets/.test(flat)) throw new Error('unflattened ../assets path left in the page');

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
/* LV-07 single-file asset shim: every asset the page fetches by URL is
 * embedded above; match by path suffix so file:// and http behave the same.
 * Nothing leaves the machine and no request is made. */
(function(){
  var E=window.__V2_EMBED||{}, orig=window.fetch;
  function bytes(s){var b=atob(s),u=new Uint8Array(b.length);
    for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
  function hit(u){var p=String(u).split('?')[0].split('#')[0];
    for(var k in E){if(p.slice(-k.length)===k)return E[k];}return null;}
  window.fetch=function(input,init){
    /* a URL object has .href, a Request has .url; a string is a string */
    var u=typeof input==='string'?input:(input&&(input.href||input.url))||'';
    var e=hit(u);
    if(e){return Promise.resolve(new Response(bytes(e.b64),
      {status:200,headers:{'Content-Type':e.type||'application/octet-stream'}}));}
    return orig.apply(this,arguments);
  };
})();`;
  const singlePage = flat
    .replace(lookTag, () => `<script>window.__v2AssetRoot='./';</script>\n<script>window.__V2_EMBED=${embedJson};</script>\n<script>${shim}</script>\n<script>\nwindow.__lookViewReady=`)
    .replace(moduleTag, () => `<script>${appJs}</script>`);
  if (singlePage.includes(moduleTag)) throw new Error('module tag survived the single-file build');
  if (!singlePage.includes('window.__V2_EMBED=')) throw new Error('embed block missing');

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
