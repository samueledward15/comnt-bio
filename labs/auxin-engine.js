/* Auxin engine: one model behind every seedling drawing (El-Moasser Biology, pp. 58–60).
   setup = { light: left|right|all|dark, tip: on|off|left|right, cover: none|opaque|glass, disc: none|gelatin|mica }
   The tip makes 100 units of auxin. Light from one side, if the tip can sense it, sends more to the shaded side.
   A disc under the tip lets the auxin through (gelatin) or stops it (mica). Each side of the stem elongates with the auxin it gets,
   so the stem bends towards the side that has LESS auxin; with no auxin it does not grow at all.
   30 / 70 is a teaching ratio (the book gives no numbers): only "less / more" matters. */
(function (root) {
  'use strict';
  const LIT = 30, SHADED = 70, MAX_BEND = 50;
  function solve(c) {
    const s = Object.assign({ light: 'left', tip: 'on', cover: 'none', disc: 'none' }, c);
    const made = s.tip === 'off' ? 0 : 100;
    const side = s.light === 'left' || s.light === 'right';
    const senses = made > 0 && side && s.cover !== 'opaque';
    let L = made / 2, R = made / 2;
    if (senses) { L = s.light === 'left' ? LIT : SHADED; R = 100 - L; }
    if (s.tip === 'left') { L = 100; R = 0; }          // the tip sits over one side only: that side gets it all
    if (s.tip === 'right') { L = 0; R = 100; }
    const pass = s.disc === 'mica' ? 0 : 1;
    const l = L * pass, r = R * pass, total = l + r, d = r - l;   // d > 0: right side longer, stem leans left
    const angle = Math.max(-MAX_BEND, Math.min(MAX_BEND, -d * 0.9)) || 0;   // + leans right, − leans left
    const bend = angle > 1 ? 'right' : angle < -1 ? 'left' : 'none';
    const grows = total > 0;
    const verdict = !grows ? 'stops' : bend === 'none' ? 'straight' : side ? (bend === s.light ? 'towards' : 'away') : bend;
    return { setup: s, made, tipL: L, tipR: R, left: l, right: r, total, grows, angle, bend, senses, passes: pass === 1, verdict };
  }
  const CASES = {   // the eight rows of the table on pp. 59–60, in the book's order
    side:    { light: 'left' },
    cut:     { light: 'left', tip: 'off' },
    opaque:  { light: 'left', cover: 'opaque' },
    glass:   { light: 'left', cover: 'glass' },
    gelatin: { light: 'left', disc: 'gelatin' },
    mica:    { light: 'left', disc: 'mica' },
    all:     { light: 'all' },
    onside:  { light: 'dark', tip: 'right' },
    ex1:     { light: 'right', cover: 'opaque', disc: 'gelatin' },
    ch2:     { light: 'dark', tip: 'left' }
  };
  const api = { solve, CASES };
  if (typeof module !== 'undefined') module.exports = api; else root.AuxinEngine = api;
})(this);
