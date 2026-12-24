const E = require('../labs/pancreas-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
const go = (s, h, f) => { for (let t = 0; t < h - 1e-9; t += .005) { s = E.step(s, .005); f && f(s); } return s; };
E.TABLE.t.forEach((t, i) => { const g = go(E.eat(E.start()), t).G; ok(`person Y at ${t} h: ${g.toFixed(1)} vs ${E.TABLE.Y[i]}`, Math.abs(g - E.TABLE.Y[i]) < 6); });
let ins = 0, glu = 0; const a = go(E.eat(E.start()), 6, s => { ins = Math.max(ins, s.insulin); glu = Math.max(glu, s.glucagon); }); ok('meal → insulin', ins > .8); ok('no glucagon after a meal', glu < .05); ok('normal again', E.level(a.G), 0); ok('store grew', a.store > 10.5);
let lo = 999, g2 = 0; const b = go(E.run(E.start()), 4, s => { lo = Math.min(lo, s.G); g2 = Math.max(g2, s.glucagon); }); ok('exercise lowers glucose below 80', lo < 80 && lo > 55); ok('→ glucagon', g2 > .5); ok('back', E.level(b.G), 0); ok('store fell', b.store < 9);
ok('X diabetic, Y not (answer a)', [E.diabetic('X'), E.diabetic('Y')].join(), 'true,false'); ok('read table', E.read('X', 2), 245); ok('between', E.read('Y', 1.25), 125);
ok('gates', ['healthy', 'type1', 'type2'].map(k => E.gate(k).open).join(), 'true,false,false'); ok('type 1 + injection', E.gate('type1', true).open); ok('type 2 has insulin already', E.gate('type2').insulin);
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
