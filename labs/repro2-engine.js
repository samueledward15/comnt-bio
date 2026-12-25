/* Asexual reproduction engine, part 2 (El-Moasser Biology pp. 107–114): regeneration, spores, parthenogenesis, tissue culture. Growth on the time slider is a teaching value. */
(function (root) {
  'use strict';
  const cl = x => Math.max(0, Math.min(1, x));
  // a worm runs from 0 (head) to 1 (tail). cuts → pieces [from, to]; g = how far the missing parts have grown
  const pieces = cuts => { const c = [0].concat(cuts.slice().sort((a, b) => a - b), 1); return c.slice(1).map((b, i) => [c[i], b]); };
  const grown = (p, g) => [p[0] * (1 - cl(g)), p[1] + (1 - p[1]) * cl(g)];
  // what a cut does: a new individual, only the lost part, or only the wound
  const POWER = { hydra: 'individual', planaria: 'individual', seastar: 'individual', sponge: 'individual', crustacean: 'part', amphibian: 'part', vertebrate: 'wound' };
  const LEVEL = { planaria: 1, crustacean: 2, vertebrate: 3 };
  const star = (disc, g) => ({ original: { arms: 5, newArm: cl(g) }, arm: disc ? { arms: 1, newArms: 4 * cl(g), individual: cl(g) === 1 } : { arms: 1, newArms: 0, individual: false } });
  // a spore of bread mould. Light makes no difference
  const germ = c => ({ grows: !!(c.food && c.water && c.warm), missing: ['food', 'water', 'warm'].filter(k => !c[k]) });
  // honey bee: 2n = 32
  const bee = (fertilized, food) => fertilized ? { by: 'sexual', sets: 2, chromosomes: 32, is: food === 'royal' ? 'queen' : 'worker', sex: 'female', fertile: food === 'royal' } : { by: 'parthenogenesis', sets: 1, chromosomes: 16, is: 'drone', sex: 'male', fertile: true };
  const GAMETE = { queen: { division: 'meiosis', chromosomes: 16 }, drone: { division: 'mitosis', chromosomes: 16 } };
  const aphid = div => div === 'mitosis' ? { ovum: 2, fertilized: false, by: 'parthenogenesis', sets: 2, females: 1, males: 0 } : { ovum: 1, fertilized: true, by: 'sexual', sets: 2, females: .5, males: .5 };
  const STIM = ['needle', 'heat', 'electric', 'radiation', 'salts', 'agitation'];
  const activate = animal => ({ from: 1, to: 2, fertilized: false, result: animal === 'rabbit' ? 'early embryo' : 'individual' });
  // tissue culture: chromosome sets of one cell in each stage
  const culture = nucleus => nucleus ? { stages: ['Carrot root', 'Group of cells', 'Coconut milk', 'Mass of cells', 'Embryo', 'Seedling', 'Complete plant'], sets: 2, division: 'mitosis', lives: true } : { stages: ['Carrot root', 'A cell without a nucleus', 'Coconut milk', 'The cell dies'], sets: 0, division: null, lives: false };
  const api = { pieces, grown, POWER, LEVEL, star, germ, bee, GAMETE, aphid, STIM, activate, culture };
  if (typeof module !== 'undefined') module.exports = api; else root.Repro2Engine = api;
})(this);
