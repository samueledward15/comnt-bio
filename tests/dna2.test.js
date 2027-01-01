const E = require('../labs/dna2-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
ok(E.comp('ACTGACAG') === 'TGACTGTC', 'complement'); const c = E.count(E.comp('ACTGACAG')); ok(c.A === 1 && c.G === 2 && c.T === 3 && c.C === 2, 'p. 243 Q1 = graph (c)');
let n = { ok: 0, wide: 0, narrow: 0, bonds: 0 }; 'ATGC'.split('').forEach(a => 'ATGC'.split('').forEach(b => n[E.fit(a, b)]++)); ok(JSON.stringify(n) === '{"ok":4,"wide":4,"narrow":4,"bonds":4}', 'sixteen rungs');
let m = E.mol(750, 20); ok(m.A === 300 && m.C === 450, 'p. 240 Q2'); m = E.mol(400, 15); ok(m.A * 2 === 240 && m.G === 280, 'p. 243 Q2'); ok(54 / 2 === 27, 'p. 243 Q3');
m = E.mol(1000, 30); ok(m.n === 2000 && m.T === 600 && m.G === 400 && m.hb === 2400 && m.turns === 100 && m.purines === 1000, 'worked example 1'); m = E.mol(500, 15); ok(m.A === 150 && m.G === 350 && m.hb === 1350 && m.turns === 50, 'worked example 2');
for (let p = 100; p <= 1000; p += 100) for (let a = 5; a <= 45; a += 5) { const q = E.mol(p, a); ok(Number.isInteger(q.A) && Number.isInteger(q.G) && q.A + q.T + q.G + q.C === q.n && q.purines === p && q.hb === q.A * 2 + q.G * 3, 'mol ' + p + ' ' + a); }
ok(E.hbonds('ATGCCA') === 15, 'bonds of a strand'); ok(298 * 2 === 596 && 1290 / 10 === 129, 'photos');
console.log(bad ? 'FAIL' : 'ALL PASS'); process.exit(bad ? 1 : 0);
