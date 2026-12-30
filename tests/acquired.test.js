const E = require('../labs/acquired-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } }, k = m => { const c = E.chain(m); return [c.present, c.help, c.antibodies, c.killing, c.stop].map(v => v === null ? '-' : +v).join(''); };
ok(k('none') === '11111', 'all'); ok(k('mac') === '0000-', 'no macrophages'); ok(k('TH') === '1000-', 'no helper'); ok(k('B') === '11011', 'no B'); ok(k('TC') === '11101', 'no TC'); ok(k('TS') === '11110', 'no TS');
ok(E.SUB.itself === 'Interleukins' && ['mac', 'b', 'tc', 'nk'].every(q => E.SUB[q] === 'Cytokines'), 'substances');
console.log(bad ? 'FAIL' : 'ALL PASS');
