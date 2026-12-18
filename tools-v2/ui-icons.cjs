#!/usr/bin/env node
/* tools-v2/ui-icons.cjs — UI-01: lucide provenance for the in-page icon set.
 *
 * The game is one offline page, so the icons are inlined SVG rather than an
 * import: `lucide-static` ships each icon as a standalone .svg, and the twelve
 * slots that used to hold hand-drawn glyphs now hold those exact bodies. This
 * tool is the contract between the two:
 *
 *   --from <lucide-static dir> --write   regenerate assets-v2/vendor/lucide/lucide-icons.json
 *   --check                              (default) verify every inline icon against it
 *
 * `--check` fails if (a) any inline <svg> in src-v2/index.html is not a
 * registered lucide icon, (b) a body drifted from the vendored lucide source,
 * (c) stroke-width differs between icons, or (d) a slot in SLOTS is missing
 * from the page. That is what makes "no hand-drawn leftovers" a machine fact
 * instead of a claim.
 *
 * Usage: node tools-v2/ui-icons.cjs [--check | --from <dir> --write]
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PAGE = path.join(ROOT, 'src-v2/index.html');
const JSON_OUT = path.join(ROOT, 'assets-v2/vendor/lucide/lucide-icons.json');

/* Icon per slot. HUD and field-guide cards share a glyph on purpose: the same
 * board reads the same icon wherever it appears. The mute button owns two,
 * one per state (CSS swaps them, no JS). */
const SLOTS = {
  'hud:pressure': 'gauge',
  'hud:contract': 'clipboard-list',
  'hud:score': 'star',
  'hud:strain': 'activity',
  'hud:spring': 'zap',
  'hud:gear': 'package',
  'hud:rescues': 'life-buoy',
  'mute:on': 'volume-2',
  'mute:off': 'volume-x',
  'how:spring': 'zap',
  'how:contract': 'clipboard-check',
  'how:rescues': 'life-buoy',
  'how:pressure': 'timer',
};
const NAMES = [...new Set(Object.values(SLOTS))].sort();
const STROKE = 1.6;
const VIEWBOX = '0 0 24 24';

/* --------------------------------------------------------------- normalize */
function attrs(s) {
  const out = [];
  const re = /([a-zA-Z][a-zA-Z0-9:_-]*)\s*=\s*"([^"]*)"/g;
  let m;
  while ((m = re.exec(s))) out.push(`${m[1]}="${m[2]}"`);
  return out.join(' ');
}
function normalizeBody(inner) {
  const parts = [];
  const re = /<([a-zA-Z]+)([^>]*?)\/>/g;
  let m;
  while ((m = re.exec(inner))) parts.push(`<${m[1]} ${attrs(m[2])}/>`);
  if (!parts.length) throw new Error('icon body has no elements: ' + inner.slice(0, 80));
  return parts.join('');
}
function readLucide(dir, name) {
  const file = path.join(dir, 'icons', name + '.svg');
  const svg = fs.readFileSync(file, 'utf8');
  const vb = /viewBox="([^"]+)"/.exec(svg);
  if (!vb || vb[1] !== VIEWBOX) throw new Error(`${name}: unexpected viewBox ${vb && vb[1]}`);
  const inner = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'));
  if (/stroke-width="(?!2")/.test(inner)) throw new Error(`${name}: unexpected child stroke-width`);
  return normalizeBody(inner.replace(/<!--[\s\S]*?-->/g, ''));
}

/* ------------------------------------------------------------------ markup */
function iconMarkup(name, body, size) {
  return `<svg class="ico" data-lucide="${name}" width="${size}" height="${size}" ` +
    `viewBox="${VIEWBOX}" fill="none" stroke="currentColor" stroke-width="${STROKE}" ` +
    `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

/* -------------------------------------------------------------------- mode */
const argv = process.argv.slice(2);
const fromIdx = argv.indexOf('--from');

if (fromIdx >= 0 && argv.includes('--write')) {
  const dir = argv[fromIdx + 1];
  const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const icons = {};
  for (const name of NAMES) icons[name] = readLucide(dir, name);
  const doc = {
    package: 'lucide-static',
    version: pkg.version,
    license: pkg.license,
    viewBox: VIEWBOX,
    stroke: { width: STROKE, linecap: 'round', linejoin: 'round' },
    slots: SLOTS,
    icons,
  };
  fs.mkdirSync(path.dirname(JSON_OUT), { recursive: true });
  fs.writeFileSync(JSON_OUT, JSON.stringify(doc, null, 2) + '\n');
  console.log(`wrote ${path.relative(ROOT, JSON_OUT)} — ${NAMES.length} icons from lucide-static@${pkg.version}`);
  for (const [slot, name] of Object.entries(SLOTS))
    console.log(`  ${slot.padEnd(15)} ${name.padEnd(16)} ${iconMarkup(name, icons[name], 16).slice(0, 46)}…`);
  process.exit(0);
}

/* ------------------------------------------------------------------- check */
const doc = JSON.parse(fs.readFileSync(JSON_OUT, 'utf8'));
const html = fs.readFileSync(PAGE, 'utf8');
const found = [];
const re = /<svg\b([^>]*)>([\s\S]*?)<\/svg>/g;
let m;
while ((m = re.exec(html))) {
  const a = m[1];
  const body = m[2].replace(/\s+/g, ' ').trim();
  const name = /\bdata-lucide="([^"]+)"/.exec(a);
  const sw = /\bstroke-width="([^"]+)"/.exec(a);
  const vb = /\bviewBox="([^"]+)"/.exec(a);
  found.push({ name: name && name[1], stroke: sw && sw[1], viewBox: vb && vb[1], body, at: m.index });
}

const fail = [];
const inline = found.filter(f => f.name);
const orphan = found.filter(f => !f.name);
if (orphan.length) fail.push(`${orphan.length} inline <svg> without data-lucide (hand-drawn leftovers)`);

const want = new Set(Object.values(SLOTS));
const seen = new Set(inline.map(f => f.name));
for (const name of want) if (!seen.has(name)) fail.push(`missing icon in page: ${name}`);
for (const f of inline) {
  if (!doc.icons[f.name]) { fail.push(`unknown lucide icon in page: ${f.name}`); continue; }
  if (f.body !== doc.icons[f.name])
    fail.push(`${f.name}: body drifted from lucide-static@${doc.version}`);
  if (f.viewBox !== doc.viewBox) fail.push(`${f.name}: viewBox ${f.viewBox} != ${doc.viewBox}`);
  if (Number(f.stroke) !== doc.stroke.width)
    fail.push(`${f.name}: stroke-width ${f.stroke} != ${doc.stroke.width}`);
}

const result = {
  pass: fail.length === 0,
  icons: inline.length,
  unique: [...seen].sort(),
  strokeWidths: [...new Set(inline.map(f => f.stroke))],
  source: `lucide-static@${doc.version} (${doc.license})`,
  slots: Object.keys(SLOTS).length,
  fail,
};
console.log(JSON.stringify(result, null, 2));
if (fail.length) process.exit(1);
