/* DNA in prokaryotes and eukaryotes, packaging (El-Moasser Biology pp. 252–257). Lengths in microns. */
(function (root) {
  'use strict';
  const COLI = { dna: 1400, cell: 2, area: .1 }, HUMAN = { dna: 2e6, nucleus: [2, 3], chr: 46 };
  const ratio = () => COLI.dna / COLI.cell;
  /* p. 255: nucleosomes shorten about 10 times, condensed chromatin about 100 000 times */
  const SHORT = { nucleosomes: 10, condensed: 1e5 }, length = k => HUMAN.dna / (SHORT[k] || 1);
  /* p. 254: chromatids (= DNA molecules) in one chromosome */
  const PH = ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], chromatids = (div, i) => div === 'meiosis1' ? 2 : i < 2 ? 2 : 1;
  const STEPS = ['DNA double helix', 'Nucleosomes', 'Coiled nucleosomes', 'Loops: chromatin', 'Condensed chromatin', 'Chromosome'];
  const PROT = ['none', 'histones', 'histones', 'structural non-histones', 'structural non-histones', 'structural non-histones'];
  /* a replication enzyme needs at least a string of nucleosomes */
  const reach = i => i <= 1;
  const binds = (dna, prot) => dna * prot < 0;
  const E = { COLI, HUMAN, ratio, SHORT, length, PH, chromatids, STEPS, PROT, reach, binds };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.Dna4Engine = E;
})(typeof window !== 'undefined' ? window : this);
