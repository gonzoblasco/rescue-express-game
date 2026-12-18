/* src-v2/three/boot.js — create the three backend before the game boots.
 *
 * The game script runs as a classic script and awaits window.__lookViewReady
 * at the top of bootGame(); this deferred module resolves that promise with
 * the live ThreeView. The test bank also calls window.__lookView.render()
 * with no state to measure the real frame path, so it is routed through
 * window.render (the game facade).
 */
import '../ui/motion.js'; // UI-01: gsap core — menu page turns, logo reveal, ending beats
import { ThreeView } from './view.js';
import { RoomV2 } from '../room.js';
import { ROOMS, ROOM_LIST, roomById, roomForLevel, roomAssets } from '../rooms/index.js';

try {
  // M5-01: the room registry is data, exposed before the game boots so the
  // classic script can resolve a level's GLBs synchronously.
  window.__rooms = { rooms: ROOMS, list: ROOM_LIST, byId: roomById,
    forLevel: roomForLevel, assets: roomAssets };
  const view = new ThreeView(document.getElementById('gl'));
  // One RoomV2 per registry room; the registry driver builds them at boot and
  // activates the current level's room. `__v2Room` points at the active one.
  window.__v2RoomFactory = (entry) => new RoomV2(view, entry);
  window.__v2Room = null;
  view.onRenderRequest = () => window.render();
  window.__lookView = view;
  if (window.__resolveLookView) window.__resolveLookView(view);
} catch (e) {
  window.__lookError = String((e && e.stack) || e);
  if (window.__rejectLookView) window.__rejectLookView(e);
  console.error('[LOOK-V2] three backend failed to start:', e);
}
