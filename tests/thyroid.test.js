const E = require('../labs/thyroid-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
const F = E.FAULT, end = k => E.run(E.start(), F[k], 40), L = k => { const s = end(k); return [E.lvl(s.S), E.lvl(s.T)].join(); };
ok('healthy', L('healthy'), '0,0'); ok('little iodine: TSH up, thyroxine down', L('iodine'), '1,-1'); ok('lobe fails: both down', L('lobe'), '-1,-1'); ok('overactive: TSH down, thyroxine up', L('over'), '-1,1');
for (const d of [.9, -.6]) { let s = E.start(); s.T += d; const a = E.run(s, F.healthy, 1); ok('TSH moves the other way ' + d, Math.sign(a.S - 1), -Math.sign(d)); const b = E.run(s, F.healthy, 30); ok('back to normal ' + d, Math.abs(b.T - 1) < .03 && Math.abs(b.S - 1) < .03); }
ok('goitre with little iodine', end('iodine').G > 1.25); ok('goitre when overactive', end('over').G > 1.25); ok('no goitre when the lobe fails', end('lobe').G <= 1.01);
ok('p.73 a', E.where(-1, -1), 'anterior lobe'); ok('p.73 b', E.where(-1, 1), 'thyroid gland'); ok('p.73 c', E.where(1, -1), 'thyroid gland');
ok('calcium up → calcitonin → bone', [E.calcium('up').hormone, E.calcium('up').move].join(), 'Calcitonin,bone'); ok('calcium down → parathormone', E.calcium('down').hormone, 'Parathormone'); ok('hyper: blood calcium up', E.calcium('hyper').to, 1); ok('hypo: down', E.calcium('hypo').to, -1);
ok('myxoedema: weight up, beats down', [E.body(-1).weight, E.body(-1).beats].join(), '1,-1'); ok('exophthalmic: weight down', E.body(1).weight, -1);
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
