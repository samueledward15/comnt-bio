/* Memory cells, vaccine and serum (El-Moasser Biology pp. 216, 220–226). Book: the primary response takes 5 : 10 days, memory lymphocytes stay 20 : 30 years, the secondary response is faster and higher.
   The shapes of the curves are teaching curves, read off the graphs of pp. 220–222. Amounts have no unit (0..1). */
(function (root) {
  'use strict';
  const cl = x => Math.max(0, Math.min(1, x)), sm = x => { const t = cl(x); return t * t * (3 - 2 * t); };
  /* antibodies d days after an antigen enters */
  const primary = d => d <= 2 ? 0 : d < 7 ? .4 * sm((d - 2) / 5) : .4 * (1 - sm((d - 7) / 6));
  const secondary = d => d <= .5 ? 0 : d < 4 ? sm((d - .5) / 3.5) : 1 - .55 * sm((d - 4) / 9);
  /* shots: [{t, ag: 'X' | 'Y' | 'XY'}], antigen, day → amount */
  const level = (shots, ag, t) => { let seen = false, v = 0; shots.slice().sort((a, b) => a.t - b.t).forEach(s => { if (s.ag.indexOf(ag) < 0) return; const d = t - s.t; if (d >= 0) v = Math.max(v, seen ? secondary(d) : primary(d)); seen = true; }); return v; };
  /* microbes in the body d days after an infection */
  const germs = (d, second) => second ? (d < 1 ? .28 * sm(d) : .28 * (1 - sm((d - 1) / 2))) : (d < 6 ? sm(d / 6) : 1 - sm((d - 6) / 4.5));
  const symptoms = (d, second) => germs(d, second) > .4;
  /* the graph of p. 221: x 0..1 with A, B, C, D, E */
  const MARK = { A: .07, B: .25, C: .43, D: .55, E: .74 };
  const graph = x => x < MARK.A ? 0 : x < MARK.B ? .36 * sm((x - MARK.A) / (MARK.B - MARK.A)) : x < MARK.C ? .36 * (1 - sm((x - MARK.B) / (MARK.C - MARK.B))) : x < MARK.D ? 0 : x < MARK.E ? sm((x - MARK.D) / (MARK.E - MARK.D)) : 1 - .3 * sm((x - MARK.E) / (1.05 - MARK.E));
  const period = x => x < MARK.A ? 0 : x < MARK.B ? 1 : x < MARK.C ? 2 : x < MARK.D ? 3 : x < MARK.E ? 4 : 5;
  /* antibodies after a vaccine or a serum, x 0..1 */
  const shot = (k, x) => k === 'vaccine' ? .82 * sm((x - .12) / .3) - .2 * sm((x - .5) / .5) : x < .05 ? .9 * sm(x / .05) : .9 * (1 - sm((x - .08) / .5));
  const WAY = { infection: ['natural', 'active'], vaccine: ['artificial', 'active'], serum: ['artificial', 'passive'], foremilk: ['natural', 'passive'] };
  const E = { primary, secondary, level, germs, symptoms, MARK, graph, period, shot, WAY };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.MemoryEngine = E;
})(typeof window !== 'undefined' ? window : this);
