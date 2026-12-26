const E = require('../labs/seed-engine.js'), F = require('../labs/flower-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('self needs both', [E.canSelf(true, true), E.canSelf(true, false), E.canSelf(false, true)].join(), 'true,false,false');
ok('zygote', E.fuse('egg', 8).chrom, 16); ok('endosperm', E.fuse('polar', 8).chrom, 24); ok('5 nuclei', E.NUCLEI, E.fuse('egg', 1).nuclei + E.fuse('polar', 1).nuclei);
ok('p. 140: 8 male nuclei', E.male(1).male, 8); ok('p. 140 Q1: 1600', E.anther(100), 1600); ok('grains agree with 3-5', E.male(3).spores, F.anther(3).grains);
ok('2 mitoses', E.MITOSES, F.POLLEN.concat(E.STEPS).filter(s => s.division === 'mitosis').length); ok('sets', E.STEPS.map(s => s.sets).join(), '1,1,1,1,2,3,0');
ok('grains are monocots', Object.values(E.SEED).filter(s => s.grain).every(s => s.cot === 1)); ok('without endosperm: 2 cotyledons', Object.values(E.SEED).filter(s => !s.endo).every(s => s.cot === 2)); ok('castor', E.SEED.castor.endo && E.SEED.castor.cot === 2);
ok('p. 145', [E.outcome(0, 0, 0), E.outcome(1, 0, 0), E.outcome(1, 1, 0), E.outcome(0, 0, 1)].join(), 'wilts,fruit without seeds,fruit with seeds,fruit without seeds');
ok('pomegranate', E.KEEP.pomegranate.join(), 'calyx,stamens');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
