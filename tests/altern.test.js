const E = require('../labs/altern-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('p. 125: 5 steps in human, 4 in mosquito', E.MAL.map(s => s.host[0]).join(''), 'hhhhhmmmm'); ok('p. 126 sets', E.MAL.map(s => s.sets).join(''), '111112211');
ok('sexual only in the main host', E.MAL.filter(s => s.rep === 'sexual').every(s => s.host === E.HOST.main)); ok('asexual in both', new Set(E.MAL.filter(s => s.rep === 'asexual').map(s => s.host)).size, 2);
ok('p. 128 seven steps', E.FERN.length, 7); ok('gametophyte is n', E.FERN.filter(s => s.phase === 'gametophyte').every(s => s.sets === 1)); ok('one meiosis each', [E.MAL, E.FERN].map(c => c.filter(s => s.division === 'meiosis').length).join(), '1,1');
for (const [k, L] of Object.entries(E.LINE)) { ok(k + ' closes', L[0][1], L[L.length - 1][1]); for (let i = 1; i < L.length; i++) { const d = L[i][1] / L[i - 1][1], w = L[i][2]; ok(k + ' ' + L[i][0], d, w === 'meiosis' ? .5 : w === 'fusion' ? 2 : 1); } ok(k + ' one meiosis, one fusion', L.filter(x => x[2] === 'meiosis').length + L.filter(x => x[2] === 'fusion').length, 2); }
ok('meiosis before fusion only in human and fern', Object.keys(E.LINE).filter(k => E.LINE[k].findIndex(x => x[2] === 'meiosis') < E.LINE[k].findIndex(x => x[2] === 'fusion')).join(), 'human,fern');
ok('fever every 2 days', [2, 4, 6].every(d => E.temp(d) > 39.9) && [1, 3, 5].every(d => E.temp(d) < 37.1) && E.temp(0) < 37.1); ok('water', E.swim(1).zygote && !E.swim(0).zygote);
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
