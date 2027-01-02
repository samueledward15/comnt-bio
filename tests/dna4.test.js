const E = require('../labs/dna4-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
ok(E.ratio() === 700, 'E. coli 1.4 mm in 2 micron'); ok(E.length('none') === 2e6 && E.length('nucleosomes') === 2e5 && E.length('condensed') === 20, '2 m, 20 cm, 20 micron');
ok([0, 1, 2, 3].map(i => E.chromatids('mitosis', i)).join('') === '2211' && [0, 1, 2, 3].map(i => E.chromatids('meiosis1', i)).join('') === '2222' && [0, 1, 2, 3].map(i => E.chromatids('meiosis2', i)).join('') === '2211', 'chromatids p. 254');
ok(E.STEPS.length === 6 && E.PROT.length === 6, 'six stages'); ok(E.reach(0) && E.reach(1) && !E.reach(2) && !E.reach(5), 'enzymes reach nucleosomes'); ok(E.binds(-1, 1) && !E.binds(-1, 0) && !E.binds(-1, -1), 'charge');
console.log(bad ? 'FAIL' : 'ALL PASS'); process.exit(bad ? 1 : 0);
