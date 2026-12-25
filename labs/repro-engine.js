/* Asexual reproduction engine, part 1 (El-Moasser Biology pp. 97–106): the two cell divisions, reproduction and survival, binary fission, encystation, budding. The numbers of fish and offspring are teaching values. */
(function (root) {
  'use strict';
  // one cell with 2n = 4. Each stage: cells, chromosomes per cell, DNA molecules per cell
  const DIV = {
    mitosis: [['Parent cell', 1, 4, 4], ['Genetic material is duplicated', 1, 4, 8], ['Metaphase', 1, 4, 8], ['Anaphase', 1, 8, 8], ['Two cells', 2, 4, 4]],
    meiosis: [['Parent cell', 1, 4, 4], ['Genetic material is duplicated', 1, 4, 8], ['Homologous pairs line up', 1, 4, 8], ['After meiosis I', 2, 2, 4], ['After meiosis II', 4, 2, 2]]
  };
  const stage = (type, i) => { const s = DIV[type][i]; return { name: s[0], cells: s[1], chromosomes: s[2], dna: s[3] }; };
  // stopping a vital process: 8 fish, one of them is marked. A fish lives 2 generations
  const pond = (mode, gen) => {
    if (mode === 'resp') return { marked: gen ? 'dead' : 'alive', others: 7 };
    if (mode === 'one') return { marked: 'alive', others: 7 };
    return { marked: gen < 2 ? 'alive' : 'dead', others: [7, 4, 0, 0][gen] };
  };
  // p. 99: which of the two makes more offspring
  const MORE = { evolution: 'primitive', nature: 'parasite', hardship: 'exposed', place: 'water', age: 'small' };
  const cl = x => Math.max(0, Math.min(1, x));
  // Amoeba. t from 0 to 1
  const fission = t => ({ nucleus: cl((t - .12) / .33), cell: cl((t - .4) / .45), individuals: t >= .85 ? 2 : 1, parent: t < .85 });
  const cyst = t => ({ round: cl(t / .16), coat: cl((t - .1) / .16), inside: t < .34 ? 1 : t < .46 ? 2 : t < .58 ? 4 : 8, improved: t >= .7, rupture: cl((t - .74) / .1), out: cl((t - .8) / .2) });
  // yeast: the bud grows; the nucleus divides; one nucleus moves into the bud
  const bud = t => ({ bud: cl(t / .7), nucleus: cl((t - .3) / .22), move: cl((t - .45) / .25), end: cl((t - .78) / .22) });
  // size and DNA of the cells before and after (the parent = 1)
  const after = (way, what) => what === 'dna' ? { before: [1], after: [1, 1] } : way === 'fission' ? { before: [1], after: [.5, .5] } : { before: [1], after: [1, .4] };
  const parentStays = way => way === 'budding';
  // identical offspring: how many of 12 live
  const live = cond => ({ same: 12, change: 1, adapted: 12 })[cond];
  const WAY = { 'Bacteria': 'f', 'Amoeba': 'f', 'Paramecium': 'f', 'Simple algae': 'f', 'Yeast fungus': 'b', 'Hydra': 'b', 'Sponges': 'b' };
  const api = { DIV, stage, pond, MORE, fission, cyst, bud, after, parentStays, live, WAY };
  if (typeof module !== 'undefined') module.exports = api; else root.ReproEngine = api;
})(this);
