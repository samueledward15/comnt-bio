const E = require('../labs/repro-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
for (const [k, cells, chr] of [['mitosis', 2, 4], ['meiosis', 4, 2]]) { const a = E.stage(k, 0), z = E.stage(k, 4); ok(k + ' cells', z.cells, cells); ok(k + ' chromosomes', z.chromosomes, chr); ok(k + ' one DNA per chromosome at the end', z.dna, z.chromosomes); for (let i = 1; i < 5; i++) { const s = E.stage(k, i); ok(k + i + ' DNA is conserved after duplication', s.cells * s.dna, 2 * a.dna); } }
ok('p. 97 after meiosis I: 2 DNA in a chromosome', E.stage('meiosis', 3).dna / E.stage('meiosis', 3).chromosomes, 2);
ok('no respiration: dies at once', E.pond('resp', 1).marked, 'dead'); ok('others live', E.pond('resp', 3).others, 7); ok('one without reproduction lives', E.pond('one', 3).marked, 'alive');
ok('nobody reproduces: extinct', E.pond('all', 3).others + E.pond('all', 3).marked, '0dead'); ok('not immediately', E.pond('all', 1).marked, 'alive');
ok('p. 103 nucleus before cell', E.fission(.35).nucleus > 0 && E.fission(.35).cell === 0); ok('two, no parent', E.fission(1).individuals === 2 && !E.fission(1).parent);
ok('p. 104 coat before division', E.cyst(.26).coat === 1 && E.cyst(.26).inside === 1); ok('released only after conditions improve', E.cyst(.69).out === 0 && !E.cyst(.69).improved && E.cyst(1).out > .999 && E.cyst(1).inside === 8);
for (let t = 0; t <= 1; t += .01) if (E.cyst(t).rupture > 0) ok('rupture only when improved', E.cyst(t).improved);
ok('yeast: bud arises before the nucleus divides', E.bud(.25).bud > 0 && E.bud(.25).nucleus === 0);
ok('p. 106 sizes', JSON.stringify([E.after('fission', 'size').after, E.after('budding', 'size').after[0]]), '[[0.5,0.5],1]'); ok('p. 106 bud smaller', E.after('budding', 'size').after[1] < 1); ok('DNA equal', E.after('budding', 'dna').after.join(), '1,1'); ok('parent', E.parentStays('budding') && !E.parentStays('fission'));
ok('clones', [E.live('same'), E.live('change') < 3, E.live('adapted')].join(), '12,true,12');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
