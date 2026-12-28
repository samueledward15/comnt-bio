/* The lymphatic system (El-Moasser Biology pp. 192–198). ORG is the book's classification: p primary, s secondary.
   thymus(age) is a teaching curve: the book gives only its direction (largest in childhood, shrinks after puberty). */
(function (root) {
  'use strict';
  const ORG = { marrow: ['Red bone marrow', 'p'], thymus: ['Thymus gland', 'p'], spleen: ['Spleen', 's'], tonsils: ['Tonsils', 's'], peyer: ['Peyer’s patches', 's'], appendix: ['Appendix', 's'], nodes: ['Lymph nodes', 's'] };
  const PUB = 12, thymus = a => a <= PUB ? .82 + .18 * a / PUB : Math.max(.14, Math.exp(-(a - PUB) / 27));
  /* where each lymphocyte is produced and where it matures */
  const CELL = { B: { made: 'marrow', mature: 'marrow' }, T: { made: 'marrow', mature: 'thymus' } };
  /* take one organ away: which cells still become mature? */
  const without = o => ({ B: CELL.B.made !== o && CELL.B.mature !== o, T: CELL.T.made !== o && CELL.T.mature !== o });
  const E = { ORG, PUB, thymus, CELL, without };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.LymphEngine = E;
})(typeof window !== 'undefined' ? window : this);
