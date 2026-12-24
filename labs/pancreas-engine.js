/* Pancreas engine (El-Moasser Biology pp. 82–86): blood glucose (mg/100 cm³) after a meal and during exercise in a healthy person.
   The model is fitted to person Y in the book's table (p. 86), within 6 mg. Persons X and Y themselves use the book's own numbers. */
(function (root) {
  'use strict';
  const LOW = 80, HIGH = 120, SET = 85, MEAL = 196, KA = 1.163, KI = 1.94, KG = 3;
  const TABLE = { t: [.5, 1, 1.5, 2, 2.5, 3, 4], X: [180, 195, 230, 245, 235, 225, 200], Y: [140, 130, 120, 110, 100, 90, 85] };
  const start = () => ({ G: SET, meal: 0, run: 0, insulin: 0, glucagon: 0, store: 10 });
  const eat = s => Object.assign({}, s, { meal: Math.min(1.6, s.meal + 1) });
  const run = s => Object.assign({}, s, { run: 1 });
  // dt in hours; insulin moves glucose into cells and into the liver store, glucagon takes it out of the liver store
  function step(s, dt) {
    const insulin = Math.max(0, s.G - SET) / 50, glucagon = Math.max(0, SET - s.G) / 20, use = s.run > 0 ? 70 : 0;
    const G = s.G + dt * (MEAL * KA * s.meal - KI * 50 * insulin + KG * 20 * glucagon - use);
    return { G, meal: s.meal * (1 - KA * dt), run: Math.max(0, s.run - dt), insulin, glucagon, store: Math.max(2, Math.min(18, s.store + dt * (3 * insulin - 6 * glucagon))) };
  }
  const level = G => G > HIGH ? 1 : G < LOW ? -1 : 0;
  const read = (who, t) => { const T = TABLE.t, v = TABLE[who]; if (t <= T[0]) return v[0]; for (let i = 1; i < T.length; i++) if (t <= T[i]) return v[i - 1] + (v[i] - v[i - 1]) * (t - T[i - 1]) / (T[i] - T[i - 1]); return v[v.length - 1]; };
  const diabetic = who => TABLE[who][TABLE.t.length - 1] > HIGH;
  // does glucose enter the cell?
  const TYPE = { healthy: { insulin: true, answers: true }, type1: { insulin: false, answers: true }, type2: { insulin: true, answers: false } };
  const gate = (k, injected) => { const c = TYPE[k], insulin = c.insulin || !!injected; return { insulin, answers: c.answers, open: insulin && c.answers }; };
  const api = { LOW, HIGH, SET, TABLE, start, eat, run, step, level, read, diabetic, TYPE, gate };
  if (typeof module !== 'undefined') module.exports = api; else root.PancreasEngine = api;
})(this);
