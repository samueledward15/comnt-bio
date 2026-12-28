/* White blood cells and assisting chemicals (El-Moasser Biology pp. 198–203).
   PCT is the book's share of each type in the lymphocytes of the blood. respond() and virus() are teaching models: only their direction is the book's. */
(function (root) {
  'use strict';
  const KIND = { basophil: 'g', eosinophil: 'g', neutrophil: 'g', mast: 'g', monocyte: 'a', lymphocyte: 'a' };
  const PCT = { B: [10, 15], T: [80, 80], NK: [5, 10] };
  const inSample = n => Object.fromEntries(Object.entries(PCT).map(([k, v]) => [k, v.map(p => Math.round(n * p / 100))]));
  /* microbes m and immune response r against time (0..1), smooth teaching curves; no TH: weak response, the microbes stay; no TS: the response is not switched off after the microbes are gone */
  const cl = x => Math.max(0, Math.min(1, x)), S = (a, b, t) => { const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const respond = (mode, t) => mode === 'noTH' ? { m: .1 + .82 * S(0, .5, t), r: .04 + .17 * S(.12, .55, t) } : { m: (.1 + .66 * S(0, .34, t)) * (1 - S(.34, .62, t)), r: (.04 + .84 * S(.12, .48, t)) * (mode === 'noTS' ? 1 : 1 - .92 * S(.62, .95, t)) };
  /* d = distance from the first infected cell, in cells; t = 0..1 */
  const virus = (d, t, ifn) => { const reach = .5 + t * 5.9; if (!ifn) return d <= reach ? 'ill' : 'ok'; if (d <= Math.min(reach, 1.25)) return 'ill'; return t > .22 && d <= 1.25 + (t - .22) * 3.4 && d <= 2.9 ? 'safe' : 'ok'; };
  const E = { KIND, PCT, inSample, respond, virus };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.WbcEngine = E;
})(typeof window !== 'undefined' ? window : this);
