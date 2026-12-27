const E = require('../labs/twin-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('p. 176 placentas', E.TWINS.fra.placentas + '/' + E.TWINS.ide.placentas, '2/1'); ok('p. 177 corpora lutea', E.TWINS.fra.lutea + '/' + E.TWINS.ide.lutea, '2/1'); ok('p. 176 ratio', E.twinBirths(86), 1); ok('8600', E.twinBirths(8600), 100);
const row = k => ['ov', 'fer', 'spl', 'men'].map(x => +E.METH[k][x]).join(''); ok('p. 178 pills', row('pills'), '0001'); ok('p. 178 coil', row('coil'), '1111'); ok('p. 178 women', row('tubes'), '1001'); ok('p. 178 men', row('vas'), '1001'); ok('p. 178 condom', row('condom'), '1001');
ok('21 days', Array.from({ length: 28 }, (_, i) => i + 1).filter(E.onPill).length, 21);
ok('p. 181 Q1', E.read([[1, 0], [0, 0], [0, 0], [1, 0], [1, 1], [0, 0]]).join(), 'released,pills,pills,released,fertilized,pregnant'); ok('our table', E.read(E.TABLE).join(), 'released,pills,released,fertilized,pregnant,pregnant');
const c = E.clone(26); ok('p. 181 Q3', [c.result, c.donor, c.egg].join(), '26,26,13'); ok('20 years', E.usable(20) && !E.usable(21)); ok('Y for meat', E.calf('Y').use, 'meat'); ok('X for milk', E.calf('X').sex, 'female');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
