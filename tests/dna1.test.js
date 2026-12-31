const E = require('../labs/dna1-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const d = g => E.mice(g).dead; ok(d(1) === 0 && E.mice(1).sick, 'R: sick, alive'); ok(d(2) === 0 && !E.mice(2).sick, 'dead S: no harm'); ok(d(3) > 0 && d(3) < E.N && E.mice(3).liveS && E.mice(3).transformed, 'mixture: some die, live S found'); ok(d(4) === E.N && !E.mice(4).transformed, 'S from the dead mice: all die');
ok(E.transform('none') && E.transform('prot') && !E.transform('dnase'), 'only the loss of DNA stops the transformation');
ok(E.T.join() === '0,4,15,20,28,32', 'times of p. 235'); ok(E.stage(3) === 0 && E.stage(4) === 1 && E.stage(19) === 2 && E.stage(28) === 4 && E.stage(34) === 5, 'stages'); ok(E.inj(4) === 1 && E.host(15) === 0 && E.copies(15) === 8 && E.parts(20) === 1 && E.built(28) === 1 && E.burst(32) === 0 && E.burst(35) === 1, 'states at the times');
ok(E.inside('P', 1) === 1 && E.inside('P', 0) === 0, 'P goes in'); for (let u = 0; u <= 1; u += .05) ok(E.inside('S', u) === 0, 'S stays out');
const C = E.CELL; ok(C.liver.dna === C.muscle.dna && C.kidney.dna === C.liver.dna && C.sperm.dna === C.liver.dna / 2 && C.ovum.dna === C.sperm.dna && C.sperm.dna + C.ovum.dna === C.liver.dna, 'DNA'); ok(new Set(Object.values(C).map(c => c.prot)).size === 5, 'protein unequal');
for (let n = 0; n < 6; n++) { ok(E.gen(.5, n) === 1, 'constant'); ok(E.gen(1, n) === 2 ** n, 'doubled'); }
console.log(bad ? 'FAIL' : 'ALL PASS'); process.exit(bad ? 1 : 0);
