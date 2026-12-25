/* Neuro-muscular junction engine (El-Moasser Biology pp. 47–51). The order of the events and the values −70 and +40 are the book's; time has no unit. */
(function (root) {
  'use strict';
  const REST = -70, PEAK = 40;
  // potential difference of the two membranes on the book's graph, t = 0–100 (points joined by smooth steps)
  const NV = [[0, REST], [12, REST], [22, PEAK], [31, -80], [44, REST], [100, REST]], MV = [[0, REST], [26, REST], [48, 32], [80, REST], [100, REST]];
  const ease = u => u * u * (3 - 2 * u);
  const at = (P, t) => { if (t <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (t <= P[i][0]) { const u = (t - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * ease(u); } return P[P.length - 1][1]; };
  const nerve = t => at(NV, t), muscle = t => at(MV, t);
  const squeeze = t => at([[0, 0], [40, 0], [58, 1], [68, 1], [94, 0]], t);   // contraction 0–1, a little after the muscle membrane is depolarized
  const charge = v => v > 0 ? { outside: -1, inside: 1, state: 'Depolarization' } : { outside: 1, inside: -1, state: 'Polarization' };
  // the chain of events; a fault breaks it at one link
  const STEP = ['rest', 'impulse', 'calcium', 'burst', 'bind', 'sodium', 'enzyme', 'rest again'];
  const run = fault => { const r = { impulse: true }; r.calcium = fault !== 'noCa'; r.released = r.calcium && fault !== 'empty'; r.bound = r.released && fault !== 'block'; r.sodium = r.bound && fault !== 'noNa'; r.contracts = r.sodium; r.cleaned = r.released && fault !== 'noChE'; r.relaxes = r.contracts && r.cleaned; r.result = !r.contracts ? 'none' : r.relaxes ? 'normal' : 'stuck'; return r; };
  const meter = (probe, stim) => probe === 'out' ? 0 : stim ? 32 : REST;   // both probes outside: no difference
  const api = { REST, PEAK, nerve, muscle, squeeze, charge, STEP, run, meter };
  if (typeof module !== 'undefined') module.exports = api; else root.NmjEngine = api;
})(this);
