/* Muscle and sarcomere engine (El-Moasser Biology pp. 42–56). Lengths are teaching values, the order of the bands is the book's. */
(function (root) {
  'use strict';
  // half a sarcomere at rest: Z at 100, myosin up to 62, actin from the Z-line down to 22
  const Z = 100, MY = 62, AC = 78;
  const geom = c => { const z = Z - 18 * (c || 0); return { z, myosin: MY, actin: Math.max(0, z - AC) }; };   // c = contraction 0–1: only the overlap changes
  // what a transverse cut finds at distance x from the middle of the sarcomere
  const cut = (x, c) => { const g = geom(c), a = Math.abs(x); if (Math.abs(a - g.z) < 3) return { band: 'Z', actin: true, myosin: false }; const actin = a > g.actin, myosin = a < g.myosin; return { band: actin && myosin ? 'A' : actin ? 'I' : 'H', actin, myosin }; };
  const counts = n => ({ sarcomeres: n, Z: n + 1, A: n, H: n, I: n - 1 });   // a myofibril that starts and ends at a Z-line; I = complete light bands
  const myofibrils = fibers => [fibers * 1000, fibers * 2000];
  const LEVEL = ['Skeletal muscle', 'Muscle bundle', 'Muscle fiber (cell)', 'Myofibril', 'Sarcomere'];
  const TYPE = { skeletal: { striated: true, voluntary: true }, cardiac: { striated: true, voluntary: false }, smooth: { striated: false, voluntary: false } };
  // the three systems of movement: every one of them is needed
  const arm = miss => ({ order: miss !== 'nerve', contracts: miss !== 'nerve' && miss !== 'muscle', moves: !miss || miss === 'none' });
  const api = { geom, cut, counts, myofibrils, LEVEL, TYPE, arm };
  if (typeof module !== 'undefined') module.exports = api; else root.SarcomereEngine = api;
})(this);
