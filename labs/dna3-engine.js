/* DNA replication and repair (El-Moasser Biology pp. 244–251). */
(function (root) {
  'use strict';
  /* after n replications of one molecule */
  const gens = n => ({ molecules: 2 ** n, strands: 2 ** (n + 1), old: 2, fresh: 2 ** (n + 1) - 2 });
  /* primers in one replication fork */
  const primers = frag => frag + 1;
  /* p. 245, human cells */
  const CELL = { rest: { sets: '2n', chr: 46, mol: 46 }, mito: { sets: '2n', chr: 46, mol: 92 }, prim: { sets: '2n', chr: 46, mol: 92 }, sec: { sets: 'n', chr: 23, mol: 46 }, gam: { sets: 'n', chr: 23, mol: 23 } };
  const chromatids = k => CELL[k].mol / CELL[k].chr;
  /* what the fork looks like when one enzyme is missing */
  const MISS = { none: { open: 1, primers: 1, leading: 1, okazaki: 1, joined: 1 }, helicase: { open: 0, primers: 0, leading: 0, okazaki: 0, joined: 0 }, primase: { open: 1, primers: 0, leading: 0, okazaki: 0, joined: 0 }, polymerase: { open: 1, primers: 1, leading: 0, okazaki: 0, joined: 0 }, ligase: { open: 1, primers: 1, leading: 1, okazaki: 1, joined: 0 } };
  /* repair needs an undamaged opposite strand */
  const repair = k => ({ one: true, both: false, rna: false })[k];
  const E = { gens, primers, CELL, chromatids, MISS, repair, LOST: 5000, KEPT: [2, 3], ENZYMES: 20 };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.Dna3Engine = E;
})(typeof window !== 'undefined' ? window : this);
