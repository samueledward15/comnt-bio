const E = require('../labs/male-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('p. 153: 1 spermatogonium', E.count('gonium', 1).sperms, 4); ok('p. 153 Q2', E.count('secondary', 8).sperms, 16); ok('primary', E.count('primary', 5).sperms, 20); ok('meiosis II of 1', E.count('primary', 1).m2, 2);
ok('sets', E.STAGES.map(s => s.sets).join(), '2,2,1,1,1'); ok('4 stages', new Set(E.STAGES.map(s => s.name.split(':')[0])).size, 4); ok('23', E.count('spermatid', 1).chrom, 23);
ok('p. 149 one prostate', E.PARTS.find(p => p.key === 'pro').n, 1); ok('others two', E.PARTS.filter(p => p.n === 2).length, 5);
ok('body temperature', E.rate(37), 0); ok('scrotum', E.rate(35), 1); ok('route order', [0, .2, .5, .9].map(E.at).join(), '0,1,2,3');
ok('p. 154 Q2', [null, 'head', 'neck', 'mid', 'tail'].filter(m => E.fate(m).embryo).length, 1); ok('no centrioles: enters, no embryo', E.fate('neck').enters && !E.fate('neck').embryo);
ok('fluids', E.fluid(1, 1).ok && !E.fluid(1, 0).ok && !E.fluid(0, 1).ok); console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
