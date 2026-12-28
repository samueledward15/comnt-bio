/* Immunity in plants (El-Moasser Biology pp. 182–191). MEANS is the book's classification: st structural / biochemical, pre-existing / induced, prevents entry / spread (Key Points p. 188). Concentrations, speeds and the order of the gates are teaching values. */
(function (root) {
  'use strict';
  const MEANS = {
    epidermis: { st: true, pre: true, stops: 'entry' }, wall: { st: true, pre: true, stops: 'entry' }, cork: { st: true, pre: false, stops: 'entry' }, gum: { st: true, pre: false, stops: 'entry' },
    tyloses: { st: true, pre: false, stops: 'spread' }, cover: { st: true, pre: false, stops: 'spread' }, swelling: { st: true, pre: false, stops: 'spread' }, hyper: { st: true, pre: false, stops: 'spread' },
    receptors: { st: false }, chemicals: { st: false }, proteins: { st: false }, post: { st: false } };
  const GATES = ['wax', 'cork', 'wall', 'tyl', 'hyper', 'chem'], reach = on => { const i = GATES.findIndex(k => on[k]); return i < 0 ? GATES.length : i; };
  const flow = g => 1 - g, T0 = 3, ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const CONC = { receptors: [.22, .78], phenols: [.3, .86], enzymes: [0, .7] }, conc = (k, t) => CONC[k][0] + (CONC[k][1] - CONC[k][0]) * ease((t - T0) / 3.4);
  // cells infected at distance d (in cells) from the first one: without the response the disease goes on, with it the ring dies
  const RING = 2, state = (d, u, hr) => { const r = u * 7; if (hr) return d <= RING ? (u > .45 ? 'dead' : d <= r ? 'ill' : 'ok') : 'ok'; return d <= r ? 'ill' : 'ok'; };
  const api = { MEANS, GATES, reach, flow, CONC, conc, T0, RING, state };
  if (typeof module !== 'undefined') module.exports = api; else root.PlantDefEngine = api;
})(this);
