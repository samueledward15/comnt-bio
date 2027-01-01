/* The structure of DNA (El-Moasser Biology pp. 238–243): pairing, hydrogen bonds and the counting rules of the book. */
(function (root) {
  'use strict';
  const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' }, HB = { A: 2, T: 2, G: 3, C: 3 }, RINGS = { A: 2, G: 2, T: 1, C: 1 }, NAME = { A: 'Adenine', T: 'Thymine', G: 'Guanine', C: 'Cytosine' };
  const comp = s => s.split('').map(b => PAIR[b]).join('');
  const count = s => { const o = { A: 0, T: 0, G: 0, C: 0 }; s.split('').forEach(b => o[b]++); return o; };
  const hbonds = s => s.split('').reduce((n, b) => n + HB[b], 0);
  /* two bases on one rung: wide (4 rings), narrow (2 rings), bonds (width fits, bonds don't), ok */
  const fit = (l, r) => { const n = RINGS[l] + RINGS[r]; return n === 4 ? 'wide' : n === 2 ? 'narrow' : PAIR[l] === r ? 'ok' : 'bonds'; };
  /* a molecule of `pairs` pairs in which A is `a` per cent of all the nucleotides */
  const mol = (pairs, a) => { const n = pairs * 2, A = Math.round(n * a / 100), G = (n - 2 * A) / 2; return { n, A, T: A, G, C: G, hb: 2 * A + 3 * G, turns: n / 20, sugars: n, phosphates: n, bases: n, freeP: 2, freeOH: 2, purines: A + G }; };
  const TURN = 10;
  const E = { PAIR, HB, RINGS, NAME, comp, count, hbonds, fit, mol, TURN };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.Dna2Engine = E;
})(typeof window !== 'undefined' ? window : this);
