const E = require('../labs/plantmove-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
const row = p => ['light', 'gravity', 'water'].map(k => E.SIGN[E.TROP[k][p]]).join();
ok('p. 38 stem', row('stem'), 'Positive,Negative,No effect'); ok('p. 38 root', row('root'), 'Negative,Positive,Positive');
ok('p. 37 touch: one leaf', E.closed(3, 1, false).join(), 'false,true,false'); ok('p. 37 dark: all leaves', E.closed(3, null, true).join(), 'true,true,true');
ok('stages in order', [.1, .3, .6, .9].map(E.stage).join(), '1,2,3,4'); ok('thickens last', E.tendril(.79).thick, 0); ok('pulls only after twining', E.tendril(.5).coil === 0 && E.tendril(.5).twine === 1);
ok('p. 39 far side grows faster', E.growth(1, true).far > E.growth(1, true).near); ok('no touch: equal', E.growth(.6, false).far === E.growth(.6, false).near);
ok('p. 39 bulb goes down', E.depth(1) > E.depth(0)); ok('deeper = steadier', E.shake(1) < E.shake(0));
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
