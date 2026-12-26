const E = require('../labs/female-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
const g = E.count('gonium', 1, true); ok('p. 159 one ovum', g.ova, 1); ok('p. 158 3 polar bodies', g.polar, 3); ok('4 cells', g.ova + g.polar, 4); ok('polar body does not divide', E.count('primary', 1, false).polar, 2);
ok('p. 160 Q4: 10 oogonia, 10 meiosis I', E.count('gonium', 10, true).m1, 10); ok('secondary', JSON.stringify(E.count('secondary', 6, true)), '{"ova":6,"polar":6,"m1":0,"m2":6,"chrom":23}');
ok('sets', E.STAGES.map(s => s.sets).join(), '2,2,1,1'); ok('3 stages', new Set(E.STAGES.map(s => s.name.split(':')[0])).size, 3);
ok('p. 156 about 400 ova', Math.abs(E.released(60) - 400) < 10); ok('none before puberty', E.released(10), 0); ok('life', [-.5, 6, 25, 55].map(E.life).join(), '0,1,2,3'); ok('puberty 12 to 15', E.PUB >= 12 && E.PUB <= 15); ok('menopause 45 to 50', E.MEN >= 45 && E.MEN <= 50);
ok('one sperm is not enough', E.coat(1) < 1); ok('many are', E.coat(E.NEED), 1); ok('p. 157 Q: neighbours', E.SIDE.filter(s => !s.own).length, 4); ok('route', [0, .2, .5, .9].map(E.at).join(), '0,1,2,3');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
