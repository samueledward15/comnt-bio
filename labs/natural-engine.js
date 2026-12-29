/* Natural immunity (El-Moasser Biology pp. 209–213). MEANS: the six means of p. 210 with the type given on p. 211 (skin and cilia are mechanical; sweat, tears, saliva, cerumen, mucus and gastric juice are chemical).
   hist() and stop() are teaching models. */
(function (root) {
  'use strict';
  const MEANS = { skin: ['Skin', 'm'], cerumen: ['Cerumen', 'c'], tears: ['Tears', 'c'], mucus: ['Mucus and cilia', 'b'], saliva: ['Saliva', 'c'], acid: ['Gastric juice', 'c'] };
  /* histamine 0..10 → width of the vessel, permeability, swelling (all 0..1) */
  const hist = h => { const s = h * h / (h * h + 16) * 1.16; return { wide: Math.min(1, s), perm: Math.min(1, Math.max(0, h - 1) / 9), swell: Math.min(1, Math.max(0, h - 1) / 9 * s) }; };
  /* the line that stops the microbe */
  const stop = (skinWhole, secondWins) => skinWhole ? 1 : secondWins ? 2 : 3;
  const E = { MEANS, hist, stop };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.NaturalEngine = E;
})(typeof window !== 'undefined' ? window : this);
