const E = require('../labs/nmj-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('rest', [E.nerve(0), E.muscle(0), E.nerve(100), E.muscle(100)].join(), '-70,-70,-70,-70'); ok('nerve peak +40', Math.max(...Array.from({ length: 101 }, (_, i) => E.nerve(i))), 40);
ok('p. 49 nerve depolarized, muscle still polarized', E.charge(E.nerve(22)).state + E.charge(E.muscle(22)).state, 'DepolarizationPolarization'); ok('p. 49 nerve is back, muscle depolarized', E.charge(E.nerve(48)).state + E.charge(E.muscle(48)).state, 'PolarizationDepolarization');
ok('outer surface at rest is +', E.charge(-70).outside, 1); ok('outer surface depolarized is −', E.charge(32).outside, -1);
ok('contraction follows depolarization', E.squeeze(30) === 0 && E.muscle(41) > 0 && E.squeeze(60) === 1 && E.squeeze(100) === 0);
ok('faults', ['', 'noCa', 'empty', 'block', 'noNa', 'noChE'].map(f => E.run(f).result).join(), 'normal,none,none,none,none,stuck');
ok('blocked receptors: acetylcholine is still released', E.run('block').released && !E.run('block').bound); ok('meter', [E.meter('out'), E.meter('in'), E.meter('in', 1) > 0].join(), '0,-70,true');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
