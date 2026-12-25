/* Skeleton engine (El-Moasser Biology pp. 13–29): the bones, their counts, and the 33 vertebrae. */
(function (root) {
  'use strict';
  const REG = [['cervical', 'Cervical', 7, 7], ['thoracic', 'Thoracic', 12, 12], ['lumbar', 'Lumbar', 5, 5], ['sacral', 'Sacral', 5, 1], ['coccygeal', 'Coccygeal', 4, 1]];   // key, name, vertebrae, bones
  const region = n => { let a = 1; for (const r of REG) { if (n < a + r[2]) return { key: r[0], name: r[1], nth: n - a + 1, from: a, to: a + r[2] - 1, fused: r[3] === 1 }; a += r[2]; } return null; };
  const number = (key, nth) => { let a = 0; for (const r of REG) { if (r[0] === key) return a + nth; a += r[2]; } };
  const AXIAL = { skull: { cerebral: 8, facial: 14, ossicles: 6, hyoid: 1 }, column: { cervical: 7, thoracic: 12, lumbar: 5, sacrum: 1, coccyx: 1 }, cage: { ribs: 24, sternum: 1 } };
  const APP = { pectoral: { clavicle: 2, scapula: 2 }, upper: { humerus: 2, radius: 2, ulna: 2, wrist: 16, palm: 10, phalanges: 28 }, pelvic: { hip: 2 }, lower: { femur: 2, patella: 2, tibia: 2, fibula: 2, ankle: 14, instep: 10, phalanges: 28 } };
  const sum = o => Object.values(o).reduce((a, b) => a + (typeof b === 'object' ? sum(b) : b), 0);
  const rib = i => ({ vertebra: number('thoracic', i), floating: i > 10 });            // pair i
  const CURVE = { cervical: 'anterior', thoracic: 'posterior', lumbar: 'anterior', sacral: 'posterior' };
  const api = { REG, region, number, AXIAL, APP, sum, rib, CURVE };
  if (typeof module !== 'undefined') module.exports = api; else root.SkeletonEngine = api;
})(this);
