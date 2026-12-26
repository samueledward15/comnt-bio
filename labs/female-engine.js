/* Female genital system engine (El-Moasser Biology pp. 155–160). Puberty at 14, menopause at 45 and the 8 units of enzyme are teaching values inside the ranges of the book. */
(function (root) {
  'use strict';
  const PARTS = [{ key: 'ovary', name: 'Ovaries', n: 2 }, { key: 'funnel', name: 'Funnels', n: 2 }, { key: 'tube', name: 'Fallopian tubes', n: 2 }, { key: 'uterus', name: 'Uterus', n: 1 }, { key: 'endo', name: 'Endometrium', n: 1 }, { key: 'cervix', name: 'Cervix', n: 1 }, { key: 'vagina', name: 'Vagina', n: 1 }];
  const SIDE = [{ key: 'ovary', name: 'Ovary and tube', own: true }, { key: 'uterus', name: 'Uterus', own: true }, { key: 'vagina', name: 'Vagina', own: true }, { key: 'bladder', name: 'Urinary bladder', own: false }, { key: 'rectum', name: 'Rectum', own: false }, { key: 'pubic', name: 'Pubic bone', own: false }, { key: 'spine', name: 'Vertebral column', own: false }];
  const at = u => u < .12 ? 0 : u < .28 ? 1 : u < .84 ? 2 : 3;
  const FOLL = ['Small follicles', 'Growing follicle', 'A cavity appears', 'Graafian follicle', 'Release', 'Corpus luteum', 'It shrinks'];
  const STAGES = [{ name: 'Multiplication stage', sets: 2, division: 'mitosis' }, { name: 'Growth stage', sets: 2 }, { name: 'Maturation stage: meiosis I', sets: 1, division: 'meiosis I' }, { name: 'Maturation stage: meiosis II', sets: 1, division: 'meiosis II' }];
  const count = (from, m, divides) => ({ ova: m, polar: from === 'secondary' ? m : (divides ? 3 : 2) * m, m1: from === 'secondary' ? 0 : m, m2: m + (from !== 'secondary' && divides ? m : 0), chrom: from === 'secondary' ? 23 : 46 });
  const PUB = 14, MEN = 45;
  // age in years, negative before birth
  const life = a => a < 0 ? 0 : a < PUB ? 1 : a < MEN ? 2 : 3;
  const released = a => Math.round(Math.max(0, Math.min(MEN, a) - PUB) * 13);
  const NEED = 8, coat = n => Math.min(1, n / NEED);
  const api = { PARTS, SIDE, at, FOLL, STAGES, count, PUB, MEN, life, released, NEED, coat };
  if (typeof module !== 'undefined') module.exports = api; else root.FemaleEngine = api;
})(this);
