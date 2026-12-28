const E = require('../labs/lymph-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const g = k => Object.values(E.ORG).filter(o => o[1] === k).length;
ok(g('p') === 2 && g('s') === 5, 'two primary, five secondary'); let m = 0, at = 0; for (let a = 0; a <= 80; a++) if (E.thymus(a) > m) { m = E.thymus(a); at = a; } ok(at === E.PUB, 'largest at puberty');
for (let a = E.PUB; a < 80; a++) ok(E.thymus(a + 1) <= E.thymus(a), 'shrinks after puberty ' + a); ok(E.thymus(80) > 0, 'never zero'); ok(E.thymus(0) > E.thymus(40), 'child larger than adult');
ok(E.without('thymus').B && !E.without('thymus').T, 'no thymus: B yes, T no'); ok(!E.without('marrow').B && !E.without('marrow').T, 'no marrow: none'); ok(E.without('spleen').B && E.without('spleen').T, 'no spleen: both still mature');
console.log(bad ? 'FAIL' : 'ALL PASS');
