/* Alternation of generations engine (El-Moasser Biology pp. 123–130): Plasmodium and Polypodium. The size of each parasite wave is a teaching value; "every two days" is the book's. */
(function (root) {
  'use strict';
  const MAL = [
    { name: 'Sporozoites', host: 'human', sets: 1 }, { name: 'Schizogony in the liver', host: 'human', sets: 1, rep: 'asexual', division: 'mitosis' }, { name: 'Merozoites in red blood cells', host: 'human', sets: 1, rep: 'asexual', division: 'mitosis' }, { name: 'The cells burst: fever', host: 'human', sets: 1 }, { name: 'Immature gametocytes', host: 'human', sets: 1 },
    { name: 'Fertilization: zygote', host: 'mosquito', sets: 2, rep: 'sexual' }, { name: 'Ookinete', host: 'mosquito', sets: 2 }, { name: 'Oocyst: meiosis, then sporogony', host: 'mosquito', sets: 1, rep: 'asexual', division: 'meiosis' }, { name: 'Sporozoites in the salivary glands', host: 'mosquito', sets: 1 }];
  const FERN = [
    { name: 'Sporophyte with sori', phase: 'sporophyte', sets: 2 }, { name: 'Sporangium: meiosis', phase: 'sporophyte', sets: 1, rep: 'asexual', division: 'meiosis' }, { name: 'A spore germinates', phase: 'gametophyte', sets: 1, division: 'mitosis' }, { name: 'Gametophyte (prothallus)', phase: 'gametophyte', sets: 1, division: 'mitosis' },
    { name: 'Fertilization: zygote', phase: 'sporophyte', sets: 2, rep: 'sexual' }, { name: 'Young sporophyte', phase: 'sporophyte', sets: 2, division: 'mitosis' }, { name: 'The gametophyte degenerates', phase: 'sporophyte', sets: 2 }];
  const HOST = { main: 'mosquito', intermediate: 'human' }, INFECTIVE = { human: 'Sporozoites', mosquito: 'Gametocytes' };
  // the sets of chromosomes along each life cycle: [name, sets, the division or fusion that leads to it]
  const LINE = {
    human: [['Adult', 2], ['Gametes', 1, 'meiosis'], ['Zygote', 2, 'fusion'], ['Adult', 2, 'mitosis']],
    spirogyra: [['Filament', 1], ['Zygospore', 2, 'fusion'], ['4 nuclei', 1, 'meiosis'], ['New filament', 1, 'mitosis']],
    plasmodium: [['Sporozoites', 1], ['Merozoites', 1, 'mitosis'], ['Gametocytes', 1, 'mitosis'], ['Zygote', 2, 'fusion'], ['Ookinete', 2], ['Oocyst', 1, 'meiosis'], ['Sporozoites', 1, 'mitosis']],
    fern: [['Sporophyte', 2], ['Spores', 1, 'meiosis'], ['Gametophyte', 1, 'mitosis'], ['Gametes', 1, 'mitosis'], ['Zygote', 2, 'fusion'], ['Sporophyte', 2, 'mitosis']]
  };
  // body temperature: a peak every two days, when the red blood cells burst
  const temp = day => { const n = Math.round(day / 2), d = day - n * 2, on = n >= 1 ? Math.exp(-((d / .28) ** 2)) : 0; return 37 + 3 * on; };
  const waves = day => Math.floor(day / 2 + 1e-9);
  const swim = wet => ({ reaches: !!wet, zygote: !!wet });
  const api = { MAL, FERN, HOST, INFECTIVE, LINE, temp, waves, swim };
  if (typeof module !== 'undefined') module.exports = api; else root.AlternEngine = api;
})(this);
