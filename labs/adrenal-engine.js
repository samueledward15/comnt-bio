/* Adrenal engine (El-Moasser Biology pp. 79–82): which region answers which order, what the emergency hormones change,
   and where aldosterone sends sodium and potassium. Ion counts are teaching ratios. */
(function (root) {
  'use strict';
  // hormone, region, group, steroid?
  const HORMONES = [
    ['Cortisone', 'cortex', 'glucocorticoids', true], ['Corticosterone', 'cortex', 'glucocorticoids', true], ['Aldosterone', 'cortex', 'mineralocorticoids', true],
    ['Testosterone', 'cortex', 'sex hormones', true], ['Estrogen', 'cortex', 'sex hormones', true], ['Progesterone', 'cortex', 'sex hormones', true],
    ['Adrenaline', 'medulla', 'emergency hormones', false], ['Noradrenaline', 'medulla', 'emergency hormones', false]
  ];
  const order = sig => sig === 'acth' ? 'cortex' : sig === 'nerve' ? 'medulla' : null;
  // stages of the response, by the time that has passed (0–1)
  const STAGES = [[0, 'brain'], [.2, 'nerve'], [.42, 'hormone'], [.7, 'muscle'], [1, 'done']];
  const stage = t => STAGES.filter(s => t >= s[0]).pop()[1];
  const effects = on => { const x = on ? 1 : 0; return { glucose: x, heart: x, pressure: x, oxygen: x, glycogen: -x }; };
  // 8 Na+ and 8 K+ meet aldosterone: Na goes back to the blood, the excess K leaves with the urine
  const aldo = l => { const naBack = { '-1': 2, 0: 5, 1: 7 }[l], kOut = { '-1': 2, 0: 4, 1: 7 }[l]; return { naBack, naUrine: 8 - naBack, kUrine: kOut, blood: { na: l, k: -l || 0 }, urine: { na: -l || 0, k: l } }; };
  const api = { HORMONES, order, stage, STAGES, effects, aldo };
  if (typeof module !== 'undefined') module.exports = api; else root.AdrenalEngine = api;
})(this);
