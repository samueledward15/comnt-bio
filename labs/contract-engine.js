/* Muscle contraction, fatigue and spasm engine (El-Moasser Biology pp. 52–56). Lengths come from sarcomere-engine.js. Speeds and amounts in the effort model are teaching values; 38 and 2 ATP are the book's. */
(function (root) {
  'use strict';
  const S = typeof module !== 'undefined' ? require('./sarcomere-engine.js') : root.SarcomereEngine;
  // lengths of the bands of one sarcomere at contraction c (0–1); I = the two halves together
  const bands = c => { const g = S.geom(c); return { sarcomere: 2 * g.z, I: 2 * (g.z - g.myosin), H: 2 * g.actin, A: 2 * g.myosin, actinFilament: g.z - g.actin, myosinFilament: 2 * g.myosin }; };
  const change = k => { const a = bands(0)[k], b = bands(1)[k]; return Math.abs(a - b) < 1e-9 ? 'same' : b < a ? 'shorter' : 'longer'; };
  const ATP = { aerobic: 38, anaerobic: 2 };
  // the working muscle: effort 0 rest, .4 light, 1 vigorous. Blood brings oxygen for .5 at most; the rest is anaerobic
  const SUPPLY = .5, start = () => ({ t: 0, phase: 0, lactic: 0, atp: 1, spasm: false, cramp: 0 });
  const step = (s, effort, dt) => { const ana = Math.max(0, effort - SUPPLY), n = Object.assign({}, s); n.t += dt; n.lactic = Math.max(0, Math.min(1, s.lactic + dt * (.1 * ana - (ana ? 0 : .12) * s.lactic))); n.atp = Math.max(0, Math.min(1, s.atp + dt * (ana ? -.105 * ana : effort ? 0 : .15 * (1 - s.atp)))); if (n.atp < .25) n.spasm = true; if (n.spasm && n.atp > .6) n.spasm = false; n.cramp = Math.max(0, Math.min(1, s.cramp + dt * (n.spasm ? 2.5 : -1.2))); n.phase = effort && !n.spasm ? s.phase + dt : 0; return n; };
  const oxygen = effort => Math.max(.08, 1 - effort * 1.0);
  const force = s => { const amp = 1 - .7 * s.lactic, w = amp * (.5 - .5 * Math.cos(s.phase * Math.PI * 2 / 1.25)); return w + (.62 - w) * s.cramp; };
  const state = (s, effort) => s.spasm ? 'spasm' : s.lactic > .35 ? 'fatigue' : effort ? 'normal' : 'rest';
  const NEED = { acetylcholine: 'c', calcium: 'c', cholinesterase: 'r', ATP: 'b' };
  const api = { bands, change, ATP, start, step, force, state, oxygen, NEED, SUPPLY };
  if (typeof module !== 'undefined') module.exports = api; else root.ContractEngine = api;
})(this);
