/* Male genital system engine (El-Moasser Biology pp. 148–154). The rate at each temperature, the pH values and the fuel are teaching values. */
(function (root) {
  'use strict';
  const PARTS = [{ key: 'testis', name: 'Testes', n: 2 }, { key: 'epi', name: 'Epididymides', n: 2 }, { key: 'vas', name: 'Vasa deferentia', n: 2 }, { key: 'ves', name: 'Seminal vesicles', n: 2 }, { key: 'pro', name: 'Prostate gland', n: 1 }, { key: 'cow', name: "Cowper's glands", n: 2 }, { key: 'penis', name: 'Penis', n: 1 }];
  const ROUTE = ['testis', 'epididymis', 'vas deferens', 'urethra'];
  const at = u => u < .14 ? 0 : u < .36 ? 1 : u < .72 ? 2 : 3;
  const cl = x => Math.max(0, Math.min(1, x)), rate = t => t <= 35 ? 1 : cl((37 - t) / 2);
  const CELLS = [{ name: 'Spermatogonia', sets: 2 }, { name: 'Primary spermatocytes', sets: 2 }, { name: 'Secondary spermatocytes', sets: 1 }, { name: 'Spermatids', sets: 1 }, { name: 'Sperms', sets: 1 }, { name: 'Sertoli cells', sets: 2 }, { name: 'Interstitial cells', sets: 2 }];
  const STAGES = [{ name: 'Multiplication stage', sets: 2, division: 'mitosis' }, { name: 'Growth stage', sets: 2 }, { name: 'Maturation stage: meiosis I', sets: 1, division: 'meiosis I' }, { name: 'Maturation stage: meiosis II', sets: 1, division: 'meiosis II' }, { name: 'Metamorphosis stage', sets: 1 }];
  const EACH = { gonium: 4, primary: 4, secondary: 2, spermatid: 1 };
  const count = (from, m) => ({ sperms: EACH[from] * m, m1: from === 'gonium' || from === 'primary' ? m : 0, m2: from === 'spermatid' ? 0 : from === 'secondary' ? m : 2 * m, chrom: from === 'gonium' || from === 'primary' ? 46 : 23 });
  const PIECE = { head: 'nucleus and acrosome', neck: 'two centrioles', mid: 'mitochondria', tail: 'axis and caudal piece' };
  // what a sperm with one missing part can do
  const fate = miss => ({ swims: miss !== 'mid' && miss !== 'tail', enters: !miss || miss === 'neck', embryo: !miss });
  const fluid = (ves, pro) => ({ fuel: ves ? 1 : pro ? .35 : 0, ph: pro ? 7 : 5.6, ok: ves && pro });
  const api = { PARTS, ROUTE, at, rate, CELLS, STAGES, count, PIECE, fate, fluid };
  if (typeof module !== 'undefined') module.exports = api; else root.MaleEngine = api;
})(this);
