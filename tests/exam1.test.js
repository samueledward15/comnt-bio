const E = require('../labs/exam-ch1.js'), S = require('../labs/sarcomere-engine.js'), C = require('../labs/contract-engine.js'), N = require('../labs/nmj-engine.js');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } }, all = [];
for (const f of 'AB') {
  const Q = E.FORMS[f], by = {}, pos = [0, 0, 0, 0]; ok(Q.length === 30, f + ' length');
  Q.forEach(q => { all.push(q.q); by[q.lesson] = (by[q.lesson] || 0) + 1; pos[q.right]++; ok(q.opts.length === 4 && new Set(q.opts).size === 4, q.id + ' options'); ok(q.right >= 0 && q.right < 4, q.id + ' right'); ok(q.why && q.q, q.id + ' text'); ok(!/[\u{1F000}-\u{1FFFF}✓✗]/u.test(JSON.stringify(q)), q.id + ' emoji'); if (q.fig && q.fig[0] === 'photo') ok(require('fs').existsSync(__dirname + '/../labs/real/' + q.fig[1] + '.jpg') && /CC BY/.test(q.fig[2]), q.id + ' photo'); });
  console.log(f, JSON.stringify(by), 'answers', pos.join('/')); ok(JSON.stringify(by) === '{"l11":4,"l12":4,"l13":4,"l14":4,"l15":4,"l16":3,"l17":3,"l18":4}', f + ' blueprint'); ok(Math.min(...pos) >= 5, f + ' balance');
  const full = E.mark(f, Q.map(q => q.right)); ok(full.right === 30 && !E.weak(full).length, f + ' full'); const none = E.mark(f, []); ok(none.right === 0 && none.empty === 30 && E.weak(none).length === 8, f + ' empty');
  const long = Q.filter(q => q.opts.every((o, i) => i === q.right || o.length < q.opts[q.right].length)).length; console.log(f, 'right option is the longest in', long);
}
ok(new Set(all).size === 60, 'no question twice');
const ans = id => { const q = E.FORMS[id[0]][id.slice(1) - 1]; return q.opts[q.right]; }, is = (id, v) => ok(ans(id) === String(v), id + ' ' + ans(id) + ' ≠ ' + v);
is('A6', 8 + 7); is('A7', ['first', 'second', 'third'][22 - 20] + ' lumbar vertebra'); is('A8', 5 + 1 + 1); is('A10', 3 + 3); is('B8', `${11 + 7} and ${12 + 7}`); is('B10', 4 + 60); is('B11', 5 * 2);
is('A29', (2.1 - 1.6).toFixed(1) + ' µm'); is('A30', C.ATP.aerobic / C.ATP.anaerobic); is('B22', 6 - 1);
ok(S.cut ? true : false, 'cut'); ok(C.change('A') === 'same' && ['I', 'H', 'sarcomere'].every(k => C.change(k) === 'shorter') && ans('B27') === '3', 'B27');
ok(N.nerve(48) < 0 && N.muscle(48) > 0 && /positive in the nerve and negative/.test(ans('A25')), 'A25'); ok(N.run('noCa').released === false && N.run('block').released && !N.run('block').sodium, 'A26 B25'); ok(N.run('noChE').result === 'stuck' && ans('A24') === 'It stays contracted', 'A24');
console.log(bad ? bad + ' FAILED' : `ALL PASS (${n})`); process.exit(bad ? 1 : 0);
