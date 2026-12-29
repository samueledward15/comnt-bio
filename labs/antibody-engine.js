/* Antibodies (El-Moasser Biology pp. 203–208). SITES: 2 and 10 are the book's table (p. 208); 4 for IgA is counted on the book's figure (p. 204).
   MECH: [resists: p the pathogen itself / t its toxins, needs complements]. clump() is a teaching model with 9 bacteria. */
(function (root) {
  'use strict';
  const SITES = { IgM: 10, IgA: 4, IgG: 2, IgE: 2, IgD: 2 };
  const MECH = { neutralization: ['p', false], agglutination: ['p', false], precipitation: ['p', false], lysis: ['p', true], antitoxins: ['t', true] };
  const total = (type, n) => SITES[type] * n;
  const fits = (site, antigen) => site === antigen;
  /* n molecules of IgM: the first three hold 3 bacteria each, the 4th and the 5th join the clumps together */
  const clump = n => ({ free: 9 - 3 * Math.min(3, n), clumps: n <= 3 ? n : 6 - n });
  const E = { SITES, MECH, total, fits, clump };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.AntibodyEngine = E;
})(typeof window !== 'undefined' ? window : this);
