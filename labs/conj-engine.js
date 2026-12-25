/* Sexual reproduction engine (El-Moasser Biology pp. 115–122): Spirogyra conjugation, gametes, fertilization. The numbers of offspring and the time slider are teaching values. */
(function (root) {
  'use strict';
  const cl = x => Math.max(0, Math.min(1, x));
  // t from 0 to 1. sets = chromosome sets of the nucleus we follow
  const scalariform = t => ({ near: cl(t / .12), out: cl((t - .12) / .2), open: t >= .36, ball: cl((t - .36) / .14), move: cl((t - .5) / .24), fused: t >= .76, wall: cl((t - .82) / .12), sets: t >= .76 ? 2 : 1 });
  const lateral = t => ({ open: cl((t - .14) / .16), ball: cl((t - .3) / .16), move: cl((t - .46) / .28), fused: t >= .76, wall: cl((t - .82) / .12), sets: t >= .76 ? 2 : 1 });
  // the zygospore: waits as long as the conditions are bad, then meiosis, then mitosis
  const zygospore = t => { const good = t >= .36; return { good, sets: t < .54 ? 2 : 1, nuclei: t < .46 ? 1 : t < .54 ? 2 : 4, degenerate: cl((t - .6) / .1), division: t < .42 ? null : t < .58 ? 'meiosis' : t < .74 ? null : 'mitosis', cells: t < .74 ? 0 : 1 + Math.floor(cl((t - .76) / .22) * 3.999) }; };
  const count = (kind, cells) => kind === 'scalariform' ? { filaments: 2, zygospores: cells } : { filaments: 1, zygospores: Math.floor(cells / 2) };
  const choose = (good, filaments) => good ? { way: 'mitosis', kind: 'asexual', diversity: 0 } : filaments >= 2 ? { way: 'scalariform', kind: 'sexual', diversity: 2 } : { way: 'lateral', kind: 'sexual', diversity: 1 };
  const producers = (mode, n) => mode === 'asexual' ? n : n / 2;
  const GAMETE = { male: { perCell: 4, food: false, moves: true, bigger: false }, female: { perCell: 1, food: true, moves: false, bigger: true } };
  // pp. 120–121. dev: where the embryo develops (null: not in the book)
  const FERT = { bony: { fert: 'external', dev: 'external' }, toad: { fert: 'external', dev: 'external' }, shark: { fert: 'internal', dev: null }, hen: { fert: 'internal', dev: 'external' }, dolphin: { fert: 'internal', dev: 'internal' }, platypus: { fert: 'internal', dev: 'external' } };
  const api = { scalariform, lateral, zygospore, count, choose, producers, GAMETE, FERT };
  if (typeof module !== 'undefined') module.exports = api; else root.ConjEngine = api;
})(this);
