/* src-v2/ui/motion.js — UI-01: the motion layer (GSAP core only).
 *
 * Three jobs, all of them DOM chrome — the render loop is never touched:
 *   pageTurn()    a menu page arrives like a page being turned
 *   logoReveal()  the RESCUE EXPRESS canvas wipes in from its left edge
 *   endingBeats() the letterbox slides in and pinches on the two hard cuts
 *
 * Rules this file keeps:
 *   - no plugin: gsap core + CSSPlugin, the two files that ARE the core.
 *   - prefers-reduced-motion: every entry point returns untouched. Motion is
 *     decoration; refusing it must leave the UI exactly as it was before.
 *   - short: a transition is over in ~300 ms so a capture or a fast player
 *     never sees a half-turned page.
 *   - no layout: the tweens move transforms, opacity and clip-path only, so
 *     getBoundingClientRect (the overlap and contrast gates) never disagrees
 *     with the settled page.
 *
 * The classic game script cannot import modules, so this installs a tiny
 * facade on window.__motion and the game reads it lazily, with the ?. guard.
 */
import { gsap } from '../../assets-v2/vendor/gsap/index.js';

const RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
const live = () => !(RM && RM.matches);

function visible(el) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.width > 2 && r.height > 2;
}

/* A menu page turns in: the page pivots on its spine while the content rides
 * a few pixels behind it. 300 ms total — see the note about captures above. */
function pageTurn(screenEl) {
  if (!live() || !visible(screenEl)) return;
  const page = screenEl.querySelector('.storyPage, .plate') || screenEl;
  gsap.killTweensOf(page);
  gsap.fromTo(page,
    { rotateY: -7, x: -22, opacity: 0.55, transformPerspective: 1100, transformOrigin: '0% 50%' },
    { rotateY: 0, x: 0, opacity: 1, duration: 0.3, ease: 'power2.out',
      clearProps: 'transform,opacity,transformOrigin' });
}

/* The wordmark is a canvas, so the reveal is a wipe, not a draw: the art
 * arrives left to right behind its own edge. No scale, no translate — the
 * canvas keeps the rect the layout and the gates measured. */
function logoReveal(canvas) {
  if (!live() || !visible(canvas)) return;
  gsap.killTweensOf(canvas);
  gsap.fromTo(canvas,
    { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
    { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.3, ease: 'power2.out',
      clearProps: 'clipPath,opacity' });
}

/* The ending is four shots with two hard cuts (t=4.0 s and t=14.0 s, owned by
 * updateEndingScene). The bars are the only DOM the scene shows, so the beats
 * are staged on them: they slide in at the top, then pinch for a fifth of a
 * second on each cut — a cut you can feel without a frame of extra render. */
let endingTl = null;
function endingBeats({ top, bot } = {}) {
  stopEnding();
  if (!live() || !top || !bot) return;
  endingTl = gsap.timeline();
  endingTl.fromTo([top, bot], { scaleY: 0 },
    { scaleY: 1, duration: 0.5, ease: 'power2.out',
      transformOrigin: (i, el) => (el === top ? '50% 0%' : '50% 100%'), stagger: 0.06 }, 0);
  for (const t of [4.0, 14.0]) {
    endingTl.to([top, bot], { scaleY: 1.22, duration: 0.12, ease: 'power2.in', yoyo: true, repeat: 1 }, t);
  }
}
function stopEnding() {
  if (endingTl) { endingTl.kill(); endingTl = null; }
}

window.__motion = {
  pageTurn, logoReveal, endingBeats, stopEnding,
  get reduced() { return !live(); },
  get gsap() { return gsap.version; },
  lib: gsap, // the instance itself, so a gate can count live tweens
};
