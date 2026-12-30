/* Acquired immunity (El-Moasser Biology pp. 213–220). chain(missing): what is left of the response when one type of cells is missing.
   It follows the order of the book: macrophages present the antigen, helper T-cells are activated, they activate B-cells and cytotoxic T-cells, suppressor T-cells end the response. */
(function (root) {
  'use strict';
  const NAMES = { none: 'Nothing', mac: 'Macrophages', TH: 'Helper T-cells', B: 'B-cells', TC: 'Cytotoxic T-cells', TS: 'Suppressor T-cells' };
  const chain = miss => { const present = miss !== 'mac', help = present && miss !== 'TH', antibodies = help && miss !== 'B', killing = help && miss !== 'TC'; return { present, help, antibodies, killing, stop: antibodies || killing ? miss !== 'TS' : null }; };
  const SUB = { itself: 'Interleukins', mac: 'Cytokines', b: 'Cytokines', tc: 'Cytokines', nk: 'Cytokines' };
  const E = { NAMES, chain, SUB };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.AcquiredEngine = E;
})(typeof window !== 'undefined' ? window : this);
