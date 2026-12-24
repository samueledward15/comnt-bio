/* Pituitary engine (El-Moasser Biology pp. 66–70): which hormone, from which lobe, to which organ, and what changes.
   GH depends on the age of the disturbance; ADH moves water from the tubule back to the blood; the stalk carries
   hypothalamic hormones to the store in the posterior lobe. Amounts are teaching ratios, not book numbers. */
(function (root) {
  'use strict';
  // key, short, full name, lobe, icons of the targets, target, effect, the need that calls it (game)
  const HORMONES = [
    ['gh', 'GH', 'Growth hormone', 'anterior', ['bone'], 'Metabolism of the whole body', 'Controls metabolism, especially protein synthesis, so it controls body growth', 'The body must build more protein and grow'],
    ['tsh', 'TSH', 'Thyroid stimulating hormone', 'anterior', ['gland'], 'Thyroid gland', 'Stimulates it to secrete thyroxine', 'The thyroid gland must secrete more thyroxine'],
    ['acth', 'ACTH', 'Adrenocorticotropic hormone', 'anterior', ['adrenal'], 'Adrenal cortex', 'Stimulates it to secrete its hormones', 'The adrenal cortex must secrete its hormones'],
    ['prl', 'Prolactin', 'Prolactin', 'anterior', ['milk'], 'Mammary glands', 'Stimulates milk production', 'The mammary glands must produce milk'],
    ['fsh', 'FSH', 'Follicle stimulating hormone', 'anterior', ['ovary', 'testis'], 'Gonads', 'Female: growth of ovarian follicles into Graafian follicle. Male: seminiferous tubules and sperms', 'An ovarian follicle must grow into a Graafian follicle'],
    ['lh', 'LH', 'Luteinizing hormone', 'anterior', ['ovary', 'testis'], 'Gonads', 'Female: formation of corpus luteum. Male: interstitial cells form and secrete the male sex hormones', 'The corpus luteum must be formed'],
    ['adh', 'ADH', 'Antidiuretic hormone (vasopressin)', 'posterior', ['kidney'], 'Kidney nephron tubules', 'Reabsorbs water, so urine decreases; increases the blood pressure', 'The body must save water and pass less urine'],
    ['oxy', 'Oxytocin', 'Oxytocin', 'posterior', ['uterus', 'milk'], 'Uterine muscles and mammary glands', 'Strong uterine contractions in labour; release of milk after it', 'Labour has started: the uterus must contract strongly']
  ];
  const gh = (age, level) => {
    const c = { name: 'Normal growth', height: 1, extremities: 1 };
    if (age === 'child') { if (level > 0) return { name: 'Gigantism', height: 1.35, extremities: 1 }; if (level < 0) return { name: 'Dwarfism', height: .62, extremities: 1 }; return c; }
    if (level > 0) return { name: 'Acromegaly', height: 1, extremities: 1.7 };
    if (level < 0) return { name: null, height: 1, extremities: 1 };
    return c;
  };
  // 10 parts of water enter the tubule with 6 parts of solute; ADH decides how much water goes back to the blood
  const adh = level => { const back = { '-1': 3, 0: 6, 1: 8 }[level], urine = 10 - back; return { back, urine, urineOsm: 6 / urine, bloodOsm: -level, pressure: level, name: level < 0 ? 'Diabetes insipidus' : null }; };
  // neuro-secretory cell: made in the hypothalamus, stored in the posterior lobe, released on demand
  const MAX = 6;
  const cell = () => ({ stored: 0, blood: 0, cut: false });
  const make = s => Object.assign({}, s, { blood: 0, stored: s.cut ? s.stored : MAX });
  const release = s => Object.assign({}, s, { blood: s.stored, stored: 0 });
  const cut = s => Object.assign({}, s, { cut: !s.cut, blood: 0 });
  // rate of height increase, cm/year, read off the book's graph (p. 70), so approximate
  const GROWTH = {
    f: [[1, 20], [1.2, 18.5], [1.7, 12], [2, 9.2], [2.5, 9.9], [3, 8], [3.6, 7.3], [5, 6.9], [6.5, 6.6], [8, 5.6], [9, 4.9], [10, 4.3], [10.7, 4], [11.4, 5], [12.1, 7.3], [13, 5.3], [14, 3.7], [15, 2.4], [16, 1.3], [17, .5]],
    m: [[1, 16.5], [1.7, 12.8], [2, 10], [2.5, 9.2], [3, 8.5], [3.6, 7.3], [5, 6.6], [6.5, 6.1], [8, 5.6], [10, 5], [11, 4.2], [11.6, 4], [12.3, 5], [13, 6.8], [13.6, 7.2], [14.2, 7.2], [15, 6], [16, 4.5], [16.5, 3.3], [17, 1.8]], X: 5, Y: 17
  };
  const api = { HORMONES, gh, adh, cell, make, release, cut, MAX, GROWTH };
  if (typeof module !== 'undefined') module.exports = api; else root.PituitaryEngine = api;
})(this);
