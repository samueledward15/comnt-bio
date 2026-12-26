/* Fertilization, pregnancy and birth (El-Moasser Biology pp. 167–175). Sizes of the embryo in the drawings, hormone bars and the share of sperms that arrive are teaching values. */
(function (root) {
  'use strict';
  const OV = 14, SPERM = 2, OOCYTE = 2, NEED = 20;
  // can a sperm that arrives on day d meet the oocyte? (sperm lives at least 2 days, the oocyte is ready for 2 days)
  const meet = d => d + SPERM >= OV && d <= OV + OOCYTE;
  const enough = m => m >= NEED;
  const DAYS = [{ day: 0, key: 'zygote', name: 'Zygote', cells: 1, at: 'tube' }, { day: 1, key: 'two', name: '2 cells', cells: 2, at: 'tube' }, { day: 2, key: 'four', name: '4 cells', cells: 4, at: 'tube' }, { day: 3, key: 'more', name: 'More divisions', cells: 8, at: 'tube' }, { day: 4, key: 'morula', name: 'Morula', cells: 16, at: 'tube' }, { day: 5, key: 'blast', name: 'Blastocyst', cells: 64, at: 'uterus' }, { day: 7, key: 'implant', name: 'Implanted', cells: 128, at: 'uterus' }];
  const stageAt = d => { let i = 0; DAYS.forEach((s, k) => { if (d >= s.day - (s.day ? .001 : 0)) i = k; }); return i; };
  const third = m => m <= 3 ? 1 : m <= 6 ? 2 : 3;
  const PASS = { oxygen: { to: 'embryo', via: 'vein' }, food: { to: 'embryo', via: 'vein' }, waste: { to: 'mother', via: 'arteries' }, harm: { to: 'embryo', via: 'vein' }, cells: { to: 'none', via: '' } };
  const sex = s => s === 'Y' ? { pair: 'XY', gonad: 'testes', week: 6 } : { pair: 'XX', gonad: 'ovaries', week: 12 };
  const api = { OV, SPERM, OOCYTE, NEED, meet, enough, DAYS, stageAt, third, PASS, sex };
  if (typeof module !== 'undefined') module.exports = api; else root.PregEngine = api;
})(this);
