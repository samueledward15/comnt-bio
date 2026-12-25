/* Movement in plants engine (El-Moasser Biology pp. 36–41). */
(function (root) {
  'use strict';
  const cl = x => Math.max(0, Math.min(1, x));
  // tropism table, p. 38: 1 = positive (towards), -1 = negative (away), 0 = no effect
  const TROP = { light: { stem: 1, root: -1, name: 'Phototropism' }, gravity: { stem: -1, root: 1, name: 'Geotropism' }, water: { stem: 0, root: 1, name: 'Hydrotropism' } };
  const SIGN = { 1: 'Positive', '-1': 'Negative', 0: 'No effect' };
  // Mimosa, p. 37: touch closes the touched leaf only; darkness closes all the leaves
  const closed = (n, touched, dark) => Array.from({ length: n }, (_, i) => dark || i === touched);
  // tendril stages, p. 38: reach → twine → coil and pull → thicken
  const tendril = p => ({ reach: cl(p / .25), twine: cl((p - .25) / .25), coil: cl((p - .5) / .3), thick: cl((p - .8) / .2) });
  const stage = p => p < .25 ? 1 : p < .5 ? 2 : p < .8 ? 3 : 4;
  // growth of the two sides after time t (0–1), relative length; the numbers are teaching values
  const growth = (t, touch) => touch ? { near: 1 + .15 * t, far: 1 + .75 * t } : { near: 1 + .45 * t, far: 1 + .45 * t };
  // pulling roots: depth of the bulb in cm for a contraction c (0–1), and how much the wind shakes the plant
  const depth = c => 3 + 4 * c, shake = c => 13 - 10.5 * c;
  const api = { TROP, SIGN, closed, tendril, stage, growth, depth, shake };
  if (typeof module !== 'undefined') module.exports = api; else root.PlantMoveEngine = api;
})(this);
