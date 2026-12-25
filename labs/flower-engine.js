/* Flower engine (El-Moasser Biology pp. 131–137): whorls, pollen grain and ovule formation. The book counts the mitosis of the embryonic sac nucleus as 3 rounds. */
(function (root) {
  'use strict';
  const WHORL = [
    { key: 'calyx', name: 'Calyx', leaf: 'Sepals', job: 'protects the inner parts' }, { key: 'corolla', name: 'Corolla', leaf: 'Petals', job: 'protects the sexual parts and attracts insects' },
    { key: 'androecium', name: 'Androecium', leaf: 'Stamens', job: 'produces the pollen grains' }, { key: 'gynoecium', name: 'Gynoecium', leaf: 'Carpels', job: 'produces the ovules' }];
  // [organs in each whorl, from outside to inside]
  const DIAGRAM = { petunia: [['calyx', 5], ['corolla', 5], ['androecium', 5], ['gynoecium', 2]], tulip: [['perianth', 3], ['perianth', 3], ['androecium', 3], ['androecium', 3], ['gynoecium', 3]] };
  const step = 2 * Math.PI, angles = (n, ring) => Array.from({ length: n }, (_, i) => (i + (ring % 2) / 2) * step / n);
  const whorls = k => new Set(DIAGRAM[k].map(x => x[0])).size;
  const POLLEN = [{ name: 'Spore mother cells', sets: 2 }, { name: 'Meiosis: 4 microspores', sets: 1, division: 'meiosis' }, { name: 'Mitosis of the nucleus', sets: 1, division: 'mitosis' }, { name: 'The wall thickens', sets: 1 }, { name: 'The sacs open', sets: 1 }];
  const OVULE = [{ name: 'A simple swelling', sets: 2 }, { name: 'Funicle and two integuments', sets: 2 }, { name: 'Meiosis: a row of 4 cells', sets: 1, division: 'meiosis' }, { name: 'One cell remains', sets: 1 }, { name: 'Mitosis three times: 8 nuclei', sets: 1, division: 'mitosis' }, { name: 'Two polar nuclei', sets: 1 }, { name: 'The egg cell is ready', sets: 1 }];
  const anther = m => ({ mother: m, spores: 4 * m, grains: 4 * m, nuclei: 8 * m, meiosis: m, mitosis: 4 * m });
  const ovary = m => ({ mother: m, spores: 4 * m, lost: 3 * m, sacs: m, nuclei: m * 2 ** 3, meiosis: m, mitosis: 3 * m });
  const SAC = { antipodal: 3, polar: 2, synergids: 2, egg: 1 };
  const kind = (bract, stalk) => (stalk ? 'Stalked' : 'Sessile') + ' flower ' + (bract ? 'with' : 'without') + ' bract';
  const api = { WHORL, DIAGRAM, angles, whorls, POLLEN, OVULE, anther, ovary, SAC, kind };
  if (typeof module !== 'undefined') module.exports = api; else root.FlowerEngine = api;
})(this);
