/* src-v2/rooms/index.js — room registry (LOOK-V2, M5-01).
 *
 * One descriptor per playable room: which GLB is the engine's collision /
 * height source, which metres GLB is the visual room, where the lamp and the
 * moon window live, and how the GLB nodes map to collider groups. The game's
 * classic script reads the compiled registry from `window.__rooms` (exposed
 * by three/boot.js); no gameplay code imports this module directly.
 *
 * Adding a room = one JSON file here + one line in ROOMS. A level without a
 * registry entry keeps the procedural room path untouched.
 */
import RAW from './registry.js';

const ROOMS = {};

/* Regex sources live in JSON as strings; compile once, here. */
function compileGroup(g) {
  return { id: g.id, label: g.label || null, reason: g.reason || null,
    patterns: (g.patterns || []).map((p) => new RegExp(p)) };
}

export { ROOMS };
for (const [id, raw] of Object.entries(RAW)) {
  const entry = JSON.parse(JSON.stringify(raw)); // frozen copy, no shared refs
  entry.id = raw.id || id;
  entry.manifest = {
    solids: (raw.manifest && raw.manifest.solids || []).map(compileGroup),
    overhead: (raw.manifest && raw.manifest.overhead || []).map(compileGroup),
    decor: (raw.manifest && raw.manifest.decor || []).map(compileGroup),
  };
  ROOMS[id] = Object.freeze(entry);
}

export const ROOM_LIST = Object.freeze(Object.values(ROOMS));

export function roomById(id) {
  return ROOMS[id] || null;
}

/* Resolve the room for a level entry: explicit `room` id wins, else the
 * level id, else the look. Returns null for procedural levels. */
export function roomForLevel(levelData) {
  if (!levelData) return null;
  return ROOMS[levelData.room] || ROOMS[levelData.id] || ROOMS['toy-' + levelData.look] || null;
}

export function roomForLook(look) {
  for (const r of ROOM_LIST) if (r.look === look) return r;
  return null;
}

/* Every file the loader needs for one room, in load order. */
export function roomAssets(entry) {
  if (!entry) return [];
  const out = [];
  const col = entry.collision && entry.collision.path;
  const vis = entry.visual && entry.visual.path;
  if (col) out.push(col);
  if (vis && vis !== col) out.push(vis);
  return out;
}
