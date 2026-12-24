/* Thyroid engine (El-Moasser Biology pp. 71–78): thyroxine ⇄ TSH negative feedback, and calcium ⇄ calcitonin / parathormone.
   Levels are relative (1 = normal), not laboratory values. */
(function (root) {
  'use strict';
  const FAULT = {
    healthy: { iodine: 1, lobe: 1, auto: 0 },
    iodine: { iodine: .3, lobe: 1, auto: 0 },      // little iodine: the gland cannot build thyroxine
    lobe: { iodine: 1, lobe: .15, auto: 0 },       // the anterior lobe hardly secretes TSH
    over: { iodine: 1, lobe: 1, auto: 1.4 }        // the thyroid secretes on its own, whatever TSH says
  };
  const start = () => ({ T: 1, S: 1, G: 1 });
  const step = (s, f, dt) => {
    const S1 = f.lobe * 2 / (1 + Math.pow(s.T, 3)), T1 = f.iodine * s.S + f.auto, G1 = 1 + .55 * Math.max(0, s.S - 1.05) + .3 * f.auto;
    return { T: s.T + dt * .8 * (T1 - s.T), S: s.S + dt * 1.6 * (S1 - s.S), G: s.G + dt * .5 * (G1 - s.G) };
  };
  const run = (s, f, time) => { for (let t = 0; t < time; t += .04) s = step(s, f, .04); return s; };
  const lvl = x => x > 1.12 ? 1 : x < .88 ? -1 : 0;
  // the three patterns of p. 73
  const where = (tsh, thyroxine) => !tsh && !thyroxine ? 'normal' : tsh < 0 && thyroxine < 0 ? 'anterior lobe' : tsh * thyroxine < 0 ? 'thyroid gland' : 'other';
  // calcium: what answers a change, and where the calcium goes
  const calcium = ev => ({
    up: { from: 1, to: 0, hormone: 'Calcitonin', gland: 'thyroid', move: 'bone' },
    down: { from: -1, to: 0, hormone: 'Parathormone', gland: 'parathyroid', move: 'blood' },
    hyper: { from: 0, to: 1, hormone: 'Parathormone', gland: 'parathyroid', move: 'blood', fault: 'Hyperparathyroidism', bone: 'fragile' },
    hypo: { from: 0, to: -1, hormone: null, gland: 'parathyroid', move: null, fault: 'Hypoparathyroidism' }
  })[ev];
  // severe change of thyroxine in an adult
  const body = l => ({ rate: l, beats: l, weight: -l, name: l > 0 ? 'Exophthalmic goiter' : l < 0 ? 'Myxoedema' : null });
  const api = { FAULT, start, step, run, lvl, where, calcium, body };
  if (typeof module !== 'undefined') module.exports = api; else root.ThyroidEngine = api;
})(this);
