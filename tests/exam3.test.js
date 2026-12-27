const E = require('../labs/exam-ch3.js'), T = require('../labs/twin-engine.js'), P = require('../labs/preg-engine.js'), C = require('../labs/cycle-engine.js');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } }, all = [];
for (const f of 'AB') {
  const Q = E.FORMS[f], by = {}, pos = [0, 0, 0, 0]; ok(Q.length === 30, f + ' length');
  Q.forEach(q => { all.push(q.q); by[q.lesson] = (by[q.lesson] || 0) + 1; pos[q.right]++; ok(q.opts.length === 4 && new Set(q.opts).size === 4, q.id + ' options'); ok(q.right >= 0 && q.right < 4, q.id + ' right'); ok(typeof q.why === 'string' && q.why && q.q, q.id + ' text'); ok(!/[\u{1F000}-\u{1FFFF}✓✗]/u.test(JSON.stringify(q)), q.id + ' emoji'); if (q.fig && q.fig[0] === 'photo') ok(require('fs').existsSync(__dirname + '/../labs/real/' + q.fig[1] + '.jpg') && /CC BY/.test(q.fig[2]), q.id + ' photo'); });
  console.log(f, JSON.stringify(by), 'answers', pos.join('/')); ok(JSON.stringify(by) === '{"l31":3,"l32":3,"l33":2,"l34":3,"l35":2,"l36":3,"l37":3,"l38":2,"l39":3,"l310":3,"l311":3}', f + ' blueprint'); ok(Math.min(...pos) >= 5, f + ' balance');
  const full = E.mark(f, Q.map(q => q.right)); ok(full.right === 30 && !E.weak(full).length, f + ' full'); const none = E.mark(f, []); ok(none.right === 0 && none.empty === 30 && E.weak(none).length === 11, f + ' empty');
  console.log(f, 'right option is the longest in', Q.filter(q => q.opts.every((o, i) => i === q.right || o.length < q.opts[q.right].length)).length);
}
ok(new Set(all).size === 60, 'no question twice');
const ans = id => { const q = E.FORMS[id[0]][id.slice(1) - 1]; return q.opts[q.right]; }, is = (id, v) => ok(ans(id) === String(v), id + ' ' + ans(id) + ' ≠ ' + v), st = (id, r) => ok(r.test(ans(id)), id + ' ' + ans(id));
st('A3', new RegExp(`are ${2 ** 4} `)); is('A7', `${12 * 2}, then 12`); is('A15', 20 / 2 * 3); is('A18', 20 * 4 + 20); is('A23', 10 + C.OV - 1 + ' April'); is('B1', Math.log2(64)); is('B7', `${40 / 2} and ${40 / 2 * 4}`); is('B10', 34 * 2); is('B12', 4 * 10 * 4); is('B16', `24, ${24 / 2 * 3} and 24`); is('B21', 8 * 4 - 8); is('B24', C.BREED.rabbit.n - C.BREED.cat.n); is('B26', 5 + C.OV - 1 + P.DAYS[P.DAYS.length - 1].day + ' June'); is('B27', '5 months'); ok(P.third(5) === 2, 'second stage');
ok(T.METH.coil.fer && !T.METH.pills.fer && !T.METH.condom.fer && !T.METH.tubes.fer && ans('B28') === 'the coil', 'B28'); ok(T.METH.tubes.ov && T.METH.tubes.men && !T.METH.tubes.fer && ans('A29') === 'ovulation and menstruation', 'A29'); is('B29', `${T.TWINS.fra.placentas} and ${T.TWINS.fra.lutea}`); is('A30', 'P');
ok(C.at(C.D.pro, 21) > 80 && C.at(C.D.lin, 21) > 80, 'B22'); ok(!C.preg(2.5, true).ok, 'A24');
console.log(bad ? bad + ' FAILED' : `ALL PASS (${n})`); process.exit(bad ? 1 : 0);
