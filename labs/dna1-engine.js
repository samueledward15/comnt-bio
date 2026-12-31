/* Is DNA the genetic material? (El-Moasser Biology pp. 230–237). Results of the experiments and the times of the phage are the book's.
   "Some mice died" is drawn as 3 of 6. The amounts of proteins in the cells are teaching values (the book: unequal). */
(function (root) {
  'use strict';
  const cl = x => Math.max(0, Math.min(1, x)), sm = x => { const t = cl(x); return t * t * (3 - 2 * t); };
  const N = 6, GROUP = { 1: { R: 'live' }, 2: { S: 'dead' }, 3: { S: 'dead', R: 'live' }, 4: { S: 'live' } };
  /* what a group of N mice does after an injection */
  const mice = g => { const x = GROUP[g] || g, new_ = x.S === 'dead' && x.R === 'live'; return { dead: x.S === 'live' ? N : new_ ? N / 2 : 0, sick: x.R === 'live' && !x.S, liveS: x.S === 'live' || new_, transformed: new_ }; };
  /* the transferred material = DNA + protein; an enzyme removes one of them */
  const LEFT = { none: { dna: 1, prot: 1 }, prot: { dna: 1, prot: 0 }, dnase: { dna: 0, prot: 1 } }, transform = k => LEFT[k].dna === 1;
  /* minutes after the attack */
  const T = [0, 4, 15, 20, 28, 32], stage = m => { let s = 0; T.forEach((t, i) => { if (m >= t) s = i; }); return s; };
  const inj = m => sm((m - 1) / 3), host = m => 1 - sm((m - 6) / 9), copies = m => m < 6 ? 1 : Math.round(1 + 7 * sm((m - 6) / 9)), parts = m => sm((m - 15) / 5), built = m => sm((m - 20) / 8), burst = m => sm((m - 32) / 3);
  /* Hershey and Chase: the label, and the share of it inside the bacterium (u 0..1 = the attack) */
  const LABEL = { P: 'dna', S: 'protein' }, inside = (k, u) => LABEL[k] === 'dna' ? sm((u - .3) / .35) : 0;
  /* chicken cells: DNA relative to a somatic cell, protein (teaching values) */
  const CELL = { liver: { dna: 1, prot: .95 }, muscle: { dna: 1, prot: .7 }, kidney: { dna: 1, prot: .5 }, sperm: { dna: .5, prot: .12 }, ovum: { dna: .5, prot: .82 } };
  /* DNA of a body cell after n generations, if a gamete carries the share k of it */
  const gen = (k, n) => Math.pow(2 * k, n);
  const E = { N, GROUP, mice, LEFT, transform, T, stage, inj, host, copies, parts, built, burst, LABEL, inside, CELL, gen };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.Dna1Engine = E;
})(typeof window !== 'undefined' ? window : this);
