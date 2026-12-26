/* Fertilization engine (El-Moasser Biology pp. 137–147): pollination, double fertilization, fruits and seeds. */
(function (root) {
  'use strict';
  // self-pollination inside one flower (p. 138): both sexes ripe at the same time, and the anther higher than the stigma
  const canSelf = (high, sameTime) => high && sameTime;
  const STEPS = [{ name: 'On the stigma', sets: 1 }, { name: 'The pollen tube grows', sets: 1 }, { name: 'Mitosis: two male nuclei', sets: 1, division: 'mitosis' }, { name: 'At the micropyle', sets: 1 }, { name: 'Fertilization of the egg cell', sets: 2 }, { name: 'Triple fusion', sets: 3 }, { name: 'Embryo and endosperm', sets: 0 }];
  const fuse = (target, n) => target === 'egg' ? { nuclei: 2, sets: 2, chrom: 2 * n, name: 'Zygote', becomes: 'embryo' } : { nuclei: 3, sets: 3, chrom: 3 * n, name: 'Endosperm nucleus', becomes: 'endosperm tissue' };
  const NUCLEI = 1 + 2 + 2;                                                   // p. 141 note
  const male = m => ({ mother: m, spores: 4 * m, tube: 4 * m, generative: 4 * m, male: 8 * m });   // p. 140
  const MITOSES = 2;                                                          // p. 138: formation and germination of one grain
  const anther = perSac => 4 * perSac * 4;                                    // p. 140, question 1
  const FATE = { "Ovary": 'Fruit', "Ovary's wall": 'Pericarp', "Ovule": 'Seed', "Ovule's integuments": 'Testa', "Egg cell": 'Embryo', "Two polar nuclei": 'Endosperm tissue', "Antipodal cells": 'Degenerate', "Synergids": 'Degenerate', "Micropyle": 'Remains' };
  const KEEP = { eggplant: ['calyx'], dates: ['calyx'], pomegranate: ['calyx', 'stamens'], marrow: ['corolla'] };
  const SEED = { wheat: { cot: 1, endo: true, grain: true }, maize: { cot: 1, endo: true, grain: true }, dates: { cot: 1, endo: true, grain: false }, castor: { cot: 2, endo: true, grain: false }, bean: { cot: 2, endo: false, grain: false }, pea: { cot: 2, endo: false, grain: false } };
  const outcome = (pollen, fert, spray) => fert && pollen ? 'fruit with seeds' : pollen || spray ? 'fruit without seeds' : 'wilts';
  const api = { canSelf, STEPS, fuse, NUCLEI, male, MITOSES, anther, FATE, KEEP, SEED, outcome };
  if (typeof module !== 'undefined') module.exports = api; else root.SeedEngine = api;
})(this);
