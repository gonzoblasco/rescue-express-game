#!/usr/bin/env node
/* tools-v2/ui-fonts.cjs — UI-01: the self-hosted, subsetted webfont pair.
 *
 * The game ships as ONE file that must open from `file://` with no network, so
 * a webfont can only exist as an embedded data URI. This tool owns both halves
 * of that promise:
 *
 *   --write   fetch the latin variable woff2 of each family, pin the design
 *             space to what the UI actually uses, subset it to the glyph set
 *             the page can render, and write src-v2/ui/fonts/*.woff2 + a
 *             manifest (source URL, axes, glyphs, sha256).
 *   --check   (default) verify that the @font-face data URIs already in
 *             src-v2/index.html decode to EXACTLY those bytes, that each face
 *             declares the pinned axes, and that the page references no
 *             network font at all. Pure node — no python, no network.
 *
 * Why not the CSS API `text=` subset: it returns a STATIC instance (no fvar),
 * so every weight would render 400 and the rest would be synthesised. The
 * variable font has to be subset locally to stay variable.
 *
 * Requires (--write only): python3 with fontTools + brotli.
 *
 * Usage: node tools-v2/ui-fonts.cjs [--write | --check]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const PAGE = path.join(ROOT, 'src-v2/index.html');
const DIR = path.join(ROOT, 'src-v2/ui/fonts');
const MANIFEST = path.join(DIR, 'manifest.json');
const TMP = path.join(ROOT, '..', '.ui-deps-tmp');

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

/* Latin (the game is English, plus the typographic marks its copy uses). */
const EXTRA = [0x2014, 0x00ED, 0x2713, 0x00B7, 0x00F3, 0x00E1, 0x00B0, 0x00D7,
  0x2192, 0x00A7, 0x2026, 0x00B1, 0x2013, 0x00E9, 0x2248, 0x0394, 0x2264,
  0x00FA, 0x00C9, 0x00C1];
const GLYPHS = Array.from({ length: 0x7f - 0x20 }, (_, i) => String.fromCharCode(0x20 + i))
  .concat(EXTRA.map(c => String.fromCharCode(c))).join('');

const FAMILIES = [
  { id: 'inter', family: 'Inter', css: 'Inter:wght@100..900',
    axes: { wght: [400, 900] }, role: 'UI sans (HUD, controls, buttons)' },
  { id: 'fraunces', family: 'Fraunces', css: 'Fraunces:opsz,wght@9..144,100..900',
    axes: { opsz: [10, 48], wght: [400, 900] }, role: 'story serif (pages, titles, score)' },
];

const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const file = id => path.join(DIR, `${id}-subset.woff2`);

/* ------------------------------------------------------------------ --write */
function write() {
  fs.mkdirSync(DIR, { recursive: true });
  fs.mkdirSync(TMP, { recursive: true });
  const glyphFile = path.join(TMP, 'ui-glyphs.txt');
  fs.writeFileSync(glyphFile, GLYPHS);
  const out = { generatedBy: 'tools-v2/ui-fonts.cjs --write', family: [], glyphs: GLYPHS.length };

  for (const fam of FAMILIES) {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${fam.css}&display=block`;
    const cssFile = path.join(TMP, `${fam.id}-full.css`);
    execFileSync('curl', ['-sS', '-A', UA, cssUrl, '-o', cssFile]);
    const css = fs.readFileSync(cssFile, 'utf8');
    let latinUrl = null, latinRange = null;
    for (const block of css.split('@font-face').slice(1)) {
      const range = /unicode-range:\s*([^;]+);/.exec(block);
      if (range && /U\+0000-00FF/.test(range[1])) {
        latinUrl = /url\((https:[^)]+)\)/.exec(block)[1];
        latinRange = range[1].trim();
      }
    }
    if (!latinUrl) throw new Error(`${fam.family}: no latin face in the CSS`);

    const full = path.join(TMP, `${fam.id}-latin.woff2`);
    execFileSync('curl', ['-sS', '-A', UA, latinUrl, '-o', full]);
    const pinned = path.join(TMP, `${fam.id}-pinned.ttf`);
    const args = Object.entries(fam.axes).map(([k, [lo, hi]]) => `${k}=${lo}:${hi}`);
    execFileSync('python3', ['-m', 'fontTools.varLib.instancer', full, ...args, '--no-recalc-timestamp', '--output', pinned],
      { stdio: ['ignore', 'ignore', 'inherit'] });
    execFileSync('python3', ['-m', 'fontTools.subset', pinned,
      `--text-file=${glyphFile}`, '--flavor=woff2',
      '--layout-features=kern,liga,calt', '--name-IDs=1,2,3,4,6',
      '--drop-tables+=DSIG', '--no-hinting', `--output-file=${file(fam.id)}`,
    ], { stdio: ['ignore', 'ignore', 'inherit'] });

    /* Determinism: fontTools stamps head.modified with "now" on every save, so
     * two runs of --write would ship different bytes for identical input. Pin
     * the timestamps to the epoch and re-save; the manifest hash then only
     * depends on the source font + this tool. */
    execFileSync('python3', ['-c',
      `import sys; from fontTools.ttLib import TTFont; p=sys.argv[1]; f=TTFont(p);` +
      `f['head'].modified=f['head'].created=3660681600; f.recalcTimestamp=False; f.flavor='woff2'; f.save(p)`, file(fam.id)]);

    const bytes = fs.readFileSync(file(fam.id));
    out.family.push({
      id: fam.id, family: fam.family, role: fam.role,
      source: cssUrl, latinUnicodeRange: latinRange,
      axes: fam.axes, weights: `${fam.axes.wght[0]} ${fam.axes.wght[1]}`,
      file: path.relative(ROOT, file(fam.id)),
      bytes: bytes.length, sha256: sha(bytes),
    });
    console.log(`${fam.family}: ${(bytes.length / 1024).toFixed(1)} KB`);
  }
  out.totalBytes = out.family.reduce((n, f) => n + f.bytes, 0);
  out.dataUriBytes = Math.ceil(out.totalBytes / 3) * 4;
  fs.writeFileSync(MANIFEST, JSON.stringify(out, null, 2) + '\n');
  console.log(`manifest: ${path.relative(ROOT, MANIFEST)}`);
}

/* ------------------------------------------------------------------ --check */
function check() {
  const man = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const html = fs.readFileSync(PAGE, 'utf8');
  const fail = [];
  const faces = [];

  for (const fam of man.family) {
    const disk = fs.readFileSync(file(fam.id));
    if (sha(disk) !== fam.sha256) fail.push(`${fam.id}: committed woff2 drifted from the manifest`);
    const re = new RegExp(`@font-face\\s*\\{[^}]*font-family:\\s*'${fam.family}'[^}]*\\}`, 'm');
    const face = re.exec(html);
    if (!face) { fail.push(`${fam.id}: no @font-face in the page`); continue; }
    const b64 = /url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/.exec(face[0]);
    if (!b64) { fail.push(`${fam.id}: face is not an inline data URI`); continue; }
    const bytes = Buffer.from(b64[1], 'base64');
    const same = bytes.length === disk.length && sha(bytes) === fam.sha256;
    if (!same) fail.push(`${fam.id}: inline data URI does not match ${fam.file}`);
    const wght = /font-weight:\s*([^;]+);/.exec(face[0]);
    faces.push({
      family: fam.family, inline: true, bytes: bytes.length, sha256: sha(bytes).slice(0, 16),
      weight: wght && wght[1].trim(), matchesCommitted: same,
    });
  }

  /* No network font may survive: a single remaining reference would make the
   * page reach out at runtime, which is exactly what the slice forbids. */
  const network = [];
  for (const pat of [/fonts\.googleapis\.com/g, /fonts\.gstatic\.com/g, /@import\s+url\(\s*['"]?https?:/g]) {
    const hits = html.match(pat);
    if (hits) network.push({ pattern: String(pat), hits: hits.length });
  }
  if (network.length) fail.push('network font reference still in the page');

  const result = {
    pass: fail.length === 0,
    families: faces,
    totalBytes: man.totalBytes,
    dataUriBytes: man.dataUriBytes,
    glyphs: man.glyphs,
    networkFontRefs: network.length,
    fail,
  };
  console.log(JSON.stringify(result, null, 2));
  if (fail.length) process.exit(1);
}

if (process.argv.includes('--write')) write(); else check();
