const E = require('../labs/preg-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
const W = Array.from({ length: 28 }, (_, i) => i + 1).filter(E.meet); ok('p. 169 days 12 to 16', W.join(), '12,13,14,15,16');
ok('p. 168 20 million', [15, 20, 300].map(E.enough).join(), 'false,true,true'); ok('day 1: 2 cells', E.DAYS[E.stageAt(1)].cells, 2); ok('day 2: 4 cells', E.DAYS[E.stageAt(2.5)].cells, 4); ok('end of week 1', E.DAYS[E.stageAt(7)].key, 'implant'); ok('blastocyst in the uterus', E.DAYS.filter(d => d.at === 'uterus')[0].key, 'blast');
ok('thirds', [1, 3, 4, 6, 7, 9].map(E.third).join(), '1,1,2,2,3,3'); ok('p. 171 vein to the embryo', E.PASS.oxygen.via + E.PASS.food.via, 'veinvein'); ok('wastes in the arteries', E.PASS.waste.via, 'arteries'); ok('blood never mixes', E.PASS.cells.to, 'none'); ok('testes first', E.sex('Y').week < E.sex('X').week);
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
