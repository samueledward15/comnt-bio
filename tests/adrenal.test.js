const E = require('../labs/adrenal-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
const R = r => E.HORMONES.filter(h => h[1] === r);
ok('all cortex hormones are steroids', R('cortex').every(h => h[3])); ok('medulla hormones are not', R('medulla').some(h => h[3]), false); ok('three cortex groups', new Set(R('cortex').map(h => h[2])).size, 3); ok('two in the medulla', R('medulla').length, 2);
ok('ACTH → cortex', E.order('acth'), 'cortex'); ok('sympathetic nerve → medulla', E.order('nerve'), 'medulla');
ok('order of stages', [0, .25, .5, .8, 1].map(E.stage).join(), 'brain,nerve,hormone,muscle,done');
const e = E.effects(true); ok('glucose, heart, pressure, oxygen up; glycogen down', [e.glucose, e.heart, e.pressure, e.oxygen, e.glycogen].join(), '1,1,1,1,-1');
const h = E.aldo(1), n = E.aldo(0), l = E.aldo(-1);
ok('p. 80 table', [h.blood.na, h.blood.k, h.urine.na, h.urine.k].join(), '1,-1,-1,1'); ok('counts agree', h.naUrine < n.naUrine && n.naUrine < l.naUrine && h.kUrine > n.kUrine && n.kUrine > l.kUrine); ok('p. 82 q2: low aldosterone → Na up, K down in urine', [l.urine.na, l.urine.k].join(), '1,-1');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
