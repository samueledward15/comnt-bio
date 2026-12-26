/* Menstrual cycle engine (El-Moasser Biology pp. 161–166). The curves are read off the graph on p. 162 (relative levels, 0 to 100). Temperatures, the placenta curve and the "needed" level are teaching values. */
(function (root) {
  'use strict';
  const D = {
    fsh: [[0, 17], [2, 24], [4, 26], [8, 23], [11, 20], [12, 34], [13, 53], [14, 40], [15, 21], [17, 16], [22, 10], [28, 18]],
    lh: [[0, 5], [10, 6], [11.5, 18], [12.5, 87], [13, 100], [13.6, 76], [14, 47], [15, 18], [16, 9], [22, 5], [28, 8]],
    est: [[0, 4], [4, 12], [8, 33], [10, 58], [12, 92], [13, 76], [14, 36], [15, 15], [18, 33], [21, 43], [24, 33], [26, 18], [28, 6]],
    pro: [[0, 2], [10, 3], [13, 13], [15, 24], [18, 64], [20, 84], [21.7, 90], [23, 83], [25, 50], [27, 10], [28, 4]],
    lin: [[0, 70], [1, 68], [2, 60], [4, 30], [8, 38], [14, 52], [18, 72], [22, 98], [25, 97], [28, 80]],
    temp: [[0, 36.6], [5, 36.45], [10, 36.4], [13, 36.32], [14, 36.2], [15, 36.45], [17, 36.75], [22, 36.85], [26, 36.8], [28, 36.6]]
  };
  // monotone cubic
  function at(T, x) {
    const n = T.length; if (x <= T[0][0]) return T[0][1]; if (x >= T[n - 1][0]) return T[n - 1][1];
    let i = 0; while (x > T[i + 1][0]) i++;
    const s = k => (T[k + 1][1] - T[k][1]) / (T[k + 1][0] - T[k][0]), m = k => { if (k === 0) return s(0); if (k === n - 1) return s(n - 2); const a = s(k - 1), b = s(k); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
    const h = T[i + 1][0] - T[i][0], t = (x - T[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * T[i][1] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * T[i + 1][1] + (t3 - t2) * h * m(i + 1);
  }
  const STAGES = [{ key: 'pro', name: 'Proliferation stage', n: 1 }, { key: 'ovu', name: 'Ovulation stage', n: 2 }, { key: 'men', name: 'Menstruation stage', n: 3 }];
  const stage = d => d < 4 ? 2 : d < 14 ? 0 : 1;
  const OV = 14, cut = (d, a, b) => Math.max(0, Math.min(1, (d - a) / (b - a)));
  const REM = 18; // the day on which the corpus luteum is removed
  function level(k, d, f) {
    const v = at(D[k], d); f = f || 'ok';
    if (f === 'fsh') return k === 'fsh' ? 2 : k === 'lh' ? 5 : k === 'est' ? Math.min(v, 6) : k === 'pro' ? Math.min(v, 3) : k === 'lin' ? (d < 4 ? v : 30) : v;
    if (f === 'lh') return k === 'lh' ? 2 : k === 'pro' ? Math.min(v, 3) : k === 'est' ? (d < 12 ? v : 92 - 84 * cut(d, 12, 22)) : k === 'lin' ? (d < 14 ? v : 52 - 14 * cut(d, 18, 28)) : v;
    if (f === 'cl') return (k === 'est' || k === 'pro') && d > REM ? Math.min(v, at(D[k], REM) + (4 - at(D[k], REM)) * cut(d, REM, REM + 2)) : k === 'lin' && d > REM ? (d < REM + 1 ? 72 : 72 - 42 * cut(d, REM + 1, REM + 5)) : v;
    return v;
  }
  const result = f => ({ ovulation: f !== 'fsh' && f !== 'lh', luteum: f === 'ok' ? 'two weeks' : f === 'cl' ? 'removed' : 'none', bleeding: f === 'cl' ? REM + 2 : 28 });
  const BREED = { lion: { name: 'Lion, tiger', n: 1, kind: 'Annually' }, cat: { name: 'Cat, dog', n: 2, kind: 'Semi-annually' }, rabbit: { name: 'Rabbit, mouse', n: 12, kind: 'Monthly' }, human: { name: 'Human', n: 13, kind: 'Every 28 days' } };
  const NEED = .4, CL = [[0, .5], [3, 1], [4, .4], [5, .06], [9, 0]], PL = [[0, 0], [2, .04], [3, .35], [4, .85], [5, 1], [8.7, 1.15], [9, .1]];
  const preg = (m, lost) => { const c = lost && m > 2 ? 0 : at(CL, m), p = lost && m > 2.3 ? 0 : at(PL, m); return { cl: c, pl: p, sum: c + p, ok: c + p >= NEED }; };
  const ova = years => years * 13;
  const api = { D, at, STAGES, stage, level, result, OV, REM, BREED, NEED, preg, ova };
  if (typeof module !== 'undefined') module.exports = api; else root.CycleEngine = api;
})(this);
