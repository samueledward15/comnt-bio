/* Twins, contraceptive methods, test tube babies, cloning and gamete banks (El-Moasser Biology pp. 176–181). The table METH is the book's table on p. 178. */
(function (root) {
  'use strict';
  const TWINS = { fra: { ova: 2, sperms: 2, zygotes: 2, placentas: 2, chorions: 2, lutea: 2, genes: 'different', sex: 'may differ' }, ide: { ova: 1, sperms: 1, zygotes: 1, placentas: 1, chorions: 1, lutea: 1, genes: 'the same', sex: 'the same' } };
  const RATIO = 86, twinBirths = singles => singles / RATIO;
  // what still happens when each method is used
  const METH = {
    pills: { who: 'women', ov: false, fer: false, spl: false, men: true, stops: 'ovulation' },
    coil: { who: 'women', ov: true, fer: true, spl: true, men: true, stops: 'implantation' },
    condom: { who: 'men', ov: true, fer: false, spl: false, men: true, stops: 'fertilization' },
    tubes: { who: 'women', ov: true, fer: false, spl: false, men: true, stops: 'fertilization' },
    vas: { who: 'men', ov: true, fer: false, spl: false, men: true, stops: 'fertilization' } };
  const PACK = 21, START = 6, onPill = d => d >= START && d < START + PACK;
  // meiosis I = an oocyte was released, meiosis II = it was fertilized; no meiosis I = pills, or a pregnancy that has already begun
  const TABLE = [[1, 0], [0, 0], [1, 0], [1, 1], [0, 0], [0, 0]];
  const read = T => { let preg = false; return T.map(m => { if (preg) return 'pregnant'; if (m[1]) { preg = true; return 'fertilized'; } return m[0] ? 'released' : 'pills'; }); };
  const clone = two => ({ egg: two / 2, donor: two, emptied: 0, result: two, sperms: 0 });
  const BANK = { temp: -120, years: 20 }, usable = y => y <= BANK.years;
  const calf = s => s === 'Y' ? { sex: 'male', use: 'meat' } : { sex: 'female', use: 'reproduction and milk' };
  const api = { TWINS, RATIO, twinBirths, METH, PACK, START, onPill, TABLE, read, clone, BANK, usable, calf };
  if (typeof module !== 'undefined') module.exports = api; else root.TwinEngine = api;
})(this);
