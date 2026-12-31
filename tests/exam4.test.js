const E = require('../labs/exam-ch4.js'), fs = require('fs'), AB = require('../labs/antibody-engine.js'), M = require('../labs/memory-engine.js'), C = require('../labs/acquired-engine.js'), P = require('../labs/plantdef-engine.js'), N = require('../labs/natural-engine.js');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } }, all = [];
for (const f of 'AB') {
  const Q = E.FORMS[f], by = {}, pos = [0, 0, 0, 0]; ok(Q.length === 30, f + ' length');
  Q.forEach(q => { all.push(q.q + JSON.stringify(q.fig)); by[q.lesson] = (by[q.lesson] || 0) + 1; pos[q.right]++; ok(q.opts.length === 4 && new Set(q.opts).size === 4, q.id + ' options'); ok(q.right >= 0 && q.right < 4, q.id + ' right'); ok(typeof q.why === 'string' && q.why && q.q, q.id + ' text'); ok(!/[\u{1F000}-\u{1FFFF}✓✗]/u.test(JSON.stringify(q)), q.id + ' emoji'); if (q.fig && q.fig[0] === 'photo') ok(fs.existsSync(__dirname + '/../labs/real/' + q.fig[1] + '.jpg') && /CC BY/.test(q.fig[2]), q.id + ' photo'); });
  console.log(f, JSON.stringify(by), 'answers', pos.join('/'), 'photos', Q.filter(q => q.fig && q.fig[0] === 'photo').length, 'figures', Q.filter(q => q.fig).length); ok(JSON.stringify(by) === '{"l41":4,"l42":4,"l43":4,"l44":5,"l45":4,"l46":5,"l47":4}', f + ' blueprint'); ok(Math.min(...pos) >= 5, f + ' balance');
  const full = E.mark(f, Q.map(q => q.right)); ok(full.right === 30 && !E.weak(full).length, f + ' full'); const none = E.mark(f, []); ok(none.right === 0 && none.empty === 30 && E.weak(none).length === 7, f + ' empty');
  const L = Q.filter(q => q.opts.every((o, i) => i === q.right || o.length < q.opts[q.right].length)).length; console.log(f, 'right option is the longest in', L); ok(L <= 11, f + ' long');
}
ok(new Set(all).size === 60, 'no question twice');
const ans = id => { const q = E.FORMS[id[0]][id.slice(1) - 1]; return q.opts[q.right]; }, is = (id, v) => ok(ans(id) === String(v), id + ' ' + ans(id) + ' ≠ ' + v), S = AB.SITES;
is('A10', 2000 - 1600); is('A14', 6 * S.IgM); is('A16', (40 - 5 * S.IgG) / S.IgM); is('B12', 5000 * .8 - 1500);
ok(P.CONC.enzymes[0] === 0 && P.CONC.phenols[0] > 0 && P.CONC.receptors[0] > 0, 'A3, B4'); is('A15', 'antitoxins'); ok(AB.MECH.antitoxins.join() === 't,true' && AB.MECH.lysis[0] === 'p', 'A15 engine');
ok(P.MEANS.tyloses.stops === 'spread' && P.MEANS.hyper.stops === 'spread' && P.MEANS.cork.stops === 'entry' && P.MEANS.gum.stops === 'entry', 'B3');
is('A26', 'TH-cells'); { const c = C.chain('TH'); ok(c.present && !c.antibodies && !c.killing, 'A26 engine'); } is('A24', 'TS-cells'); ok(C.chain('TS').stop === false, 'A24 engine');
ok(M.level(E.RAT.A, 'Q', 15) > .9 && M.level(E.RAT.A, 'P', 7) === 0 && M.level(E.RAT.A, 'P', 18) > .3, 'A29'); ok(M.level(E.RAT.B, 'Q', 18) === M.level(E.RAT.B, 'P', 7), 'B28'); ok(N.MEANS.mucus && N.MEANS.acid[1] === 'c', 'A19');
console.log(bad ? bad + ' FAILED' : `ALL PASS (${n})`); process.exit(bad ? 1 : 0);
