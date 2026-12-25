const E = require('../labs/flower-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('p. 133 whorls', E.WHORL.map(w => w.name).join(), 'Calyx,Corolla,Androecium,Gynoecium'); ok('4 whorls', E.whorls('petunia'), 4); ok('p. 134 perianth: 3 whorls', E.whorls('tulip'), 3);
ok('p. 135: 4 grains need 1 meiosis', E.anther(1).grains / E.anther(1).meiosis, 4); ok('p. 135: 1 grain needs 1 mitosis', E.anther(1).mitosis / E.anther(1).grains, 1); ok('2 nuclei in a grain', E.anther(3).nuclei / E.anther(3).grains, 2);
ok('p. 137: 8 nuclei', E.ovary(1).nuclei, 8); ok('p. 137: 1 meiosis, 3 mitoses', [E.ovary(1).meiosis, E.ovary(1).mitosis].join(), '1,3'); ok('3 degenerate', E.ovary(1).spores - E.ovary(1).sacs, E.ovary(1).lost); ok('p. 137 Q2: 4 divisions', E.ovary(1).meiosis + E.ovary(1).mitosis, 4);
ok('the sac has 8 nuclei', Object.values(E.SAC).reduce((a, b) => a + b), 8);
for (const L of [E.POLLEN, E.OVULE]) { ok('one meiosis', L.filter(s => s.division === 'meiosis').length, 1); const i = L.findIndex(s => s.division === 'meiosis'); ok('2n before, n after', L.every((s, j) => s.sets === (j < i ? 2 : 1))); ok('meiosis first', i < L.findIndex(s => s.division === 'mitosis')); }
for (const k of ['petunia', 'tulip']) { const D = E.DIAGRAM[k]; for (let r = 1; r < D.length; r++) if (D[r][1] === D[r - 1][1]) { const a = E.angles(D[r][1], r)[0], b = E.angles(D[r - 1][1], r - 1); const d = Math.min(...b.map(x => { const q = Math.abs(a - x) % (2 * Math.PI); return Math.min(q, 2 * Math.PI - q); })); ok(k + ' alternate ' + r, Math.abs(d - Math.PI / D[r][1]) < 1e-9); } }
ok('kind', E.kind(1, 0), 'Sessile flower with bract');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
