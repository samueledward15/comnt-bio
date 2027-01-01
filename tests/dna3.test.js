const E = require('../labs/dna3-engine.js'), D = require('../labs/dna2-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
for (let n = 0; n < 6; n++) { const g = E.gens(n); ok(g.molecules * 2 === g.strands && g.old + g.fresh === g.strands, 'gens ' + n); } ok(E.gens(3).molecules === 8 && E.gens(3).fresh === 14, '3 replications'); ok(E.gens(5).molecules === 32 && E.gens(5).fresh === 62, '5 replications');
ok(E.primers(4) === 5, 'primers = fragments + 1'); ok(Object.values(E.CELL).map(c => c.sets + c.chr + '/' + c.mol).join(' ') === '2n46/46 2n46/92 2n46/92 n23/46 n23/23', 'table p. 245'); ok(E.chromatids('rest') === 1 && E.chromatids('mito') === 2 && E.chromatids('sec') === 2 && E.chromatids('gam') === 1, 'chromatids');
const M = E.MISS; ok(!M.helicase.open && !M.primase.leading && M.polymerase.primers && !M.polymerase.leading && M.ligase.leading && M.ligase.okazaki && !M.ligase.joined, 'missing enzymes'); ok(E.repair('one') && !E.repair('both') && !E.repair('rna'), 'repair');
ok(D.comp('AATCC') === 'TTAGG', 'example p. 244');
console.log(bad ? 'FAIL' : 'ALL PASS'); process.exit(bad ? 1 : 0);
