const E = require('../labs/memory-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const peak = f => { let b = [0, 0]; for (let d = 0; d <= 24; d += .1) if (f(d) > b[1]) b = [d, f(d)]; return b; }, p = peak(E.primary), s = peak(E.secondary);
ok(p[0] >= 5 && p[0] <= 10, 'primary peak in 5 : 10 days'); ok(s[0] < p[0] && s[1] > p[1], 'secondary faster and higher');
const L = (a, b, g, t) => E.level([{ t: 0, ag: a }, { t: 11, ag: b }], g, t);
ok(L('X', 'XY', 'X', 7) === p[1] && L('X', 'XY', 'X', 15) > .95 && L('X', 'XY', 'Y', 18) === p[1] && L('X', 'XY', 'Y', 9) === 0, 'graph of p. 222 = (d)'); ok(L('X', 'Y', 'X', 15) < .1 && L('Y', 'X', 'X', 15) < .4, 'other choices differ');
ok(E.symptoms(5, false) && ![...Array(140)].some((_, i) => E.symptoms(i / 10, true)), 'symptoms only the first time'); ok(E.germs(12, false) === 0 && E.germs(3.1, true) === 0, 'microbes end');
ok(E.graph(E.MARK.E) > E.graph(E.MARK.B) && E.graph(.5) === 0 && E.period(.3) === 2 && E.period(.6) === 4, 'p. 221'); ok(E.shot('serum', .06) > .8 && E.shot('serum', .9) === 0 && E.shot('vaccine', .1) === 0 && E.shot('vaccine', 1) > .5, 'vaccine and serum');
for (let x = 0; x <= 1; x += .01) ['vaccine', 'serum'].forEach(k => { const v = E.shot(k, x); ok(v >= 0 && v <= 1, k + x); });
console.log(bad ? 'FAIL' : 'ALL PASS');
