/* Hormone engine: who tells the pancreas to work? (Starling, El-Moasser Biology pp. 60–61)
   Food reaching the duodenum makes its lining release secretin into the blood. The pancreas answers when secretin arrives.
   The nerve is not needed. Data below: glands and their hormones, p. 65; gland types, p. 63; receptors, p. 62. */
(function (root) {
  'use strict';
  function starling(c) {
    const s = Object.assign({ food: true, nerve: 'intact', blood: 'open' }, c);
    const secretin = s.food, arrives = secretin && s.blood === 'open';
    return { setup: s, secretin, arrives, juice: arrives };
  }
  const CASES = { intact: {}, cut: { nerve: 'cut' }, tied: { blood: 'tied' }, empty: { food: false } };
  const GLANDS = [
    ['pituitary', 'Pituitary gland', ['GH', 'TSH', 'ACTH', 'FSH and LH', 'Prolactin', 'ADH', 'Oxytocin']],
    ['thyroid', 'Thyroid gland', ['Thyroxine', 'Calcitonin']],
    ['parathyroid', 'Parathyroid glands', ['Parathormone']],
    ['thymus', 'Thymus gland', ['Thymosin']],
    ['adrenal', 'Adrenal glands', ['Cortisone and corticosterone', 'Aldosterone', 'Sex hormones', 'Adrenaline and noradrenaline']],
    ['pancreas', 'Pancreas', ['Insulin', 'Glucagon']],
    ['ovary', 'Ovaries', ['Estrogen', 'Progesterone']],
    ['testis', 'Testes', ['Testosterone', 'Androsterone']],
    ['canal', 'Digestive canal lining', ['Gastrin (stomach)', 'Secretin (small intestine)', 'Cholecystokinin (small intestine)']]
  ];
  const TYPES = { exocrine: ['Digestive glands', 'Sweat glands', 'Lacrimal glands', 'Mammary glands'], endocrine: ['Pituitary gland', 'Thyroid gland', 'Adrenal glands'], mixed: ['Pancreas', 'Testis'] };
  const api = { starling, CASES, GLANDS, TYPES };
  if (typeof module !== 'undefined') module.exports = api; else root.HormoneEngine = api;
})(this);
