const E = require('../labs/exam-ch2.js'), H = require('../labs/chapter2-engine.js'), AU = require('../labs/auxin-engine.js'), P = require('../labs/pancreas-engine.js');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
for (const f of 'AB') {
  const Q = E.FORMS[f], by = {}, pos = [0, 0, 0, 0]; ok(Q.length === 30, f + ' length');
  Q.forEach(q => { by[q.lesson] = (by[q.lesson] || 0) + 1; pos[q.right]++; ok(q.opts.length === 4 && new Set(q.opts).size === 4, q.id + ' options'); ok(q.right >= 0 && q.right < 4, q.id + ' right'); ok(q.why && q.q, q.id + ' text'); ok(!/[\u{1F000}-\u{1FFFF}✓✗]/u.test(JSON.stringify(q)), q.id + ' emoji'); });
  console.log(f, JSON.stringify(by), 'answers', pos.join('/')); ok(JSON.stringify(by) === '{"l21":4,"l22":4,"l23":6,"l24":5,"l25":3,"l26":4,"l27":4}', f + ' blueprint'); ok(Math.min(...pos) >= 5, f + ' balance');
  const all = E.mark(f, Q.map(q => q.right)); ok(all.right === 30 && !E.weak(all).length, f + ' full'); const none = E.mark(f, []); ok(none.right === 0 && none.empty === 30 && E.weak(none).length === 7, f + ' empty');
}
const ans = id => { const q = E.FORMS[id[0]][id.slice(1) - 1]; return q.opts[q.right]; };
// answers checked against the engines of the lessons
const seed = (id, want) => { const q = E.FORMS[id[0]][id.slice(1) - 1]; const R = q.fig[1].map(s => AU.solve({ light: s[0], tip: s[1], cover: s[2] || 'none', disc: s[3] || 'none' }).verdict); ok(R.filter(v => v === want).length === 1 && R[q.right] === want, id + ' ' + R); };
seed('A1', 'towards'); seed('B1', 'stops'); ok(AU.solve({ light: 'dark', tip: 'left' }).bend === 'right' && /right/.test(ans('A2')), 'A2');
ok(AU.solve({ light: 'right', cover: 'opaque' }).verdict === 'straight', 'B3');
const bal = H.inGroup('balance'); E.FORMS.A[29].opts.forEach((o, i) => ok(o.split(', ').every(x => bal.includes(x[0].toUpperCase() + x.slice(1))) === (i === E.FORMS.A[29].right), 'A30 ' + o));
ok(H.GI.cck.to.length === 2 && ans('B27') === 'cholecystokinin', 'B27'); ok(ans('A28') === 'Cholecystokinin', 'A28'); ok(ans('B28') === 'organ 1' && H.GI.gastrin.to[0] === 'stomach', 'B28');
const g = E.FORMS.A[22].fig[1].s; ok(g[0].every((p, i) => p[0] === P.TABLE.t[i] && p[1] === P.TABLE.X[i]) && g[1].every((p, i) => p[1] === P.TABLE.Y[i]), 'A23 data = book table');
console.log(bad ? bad + ' FAILED' : `ALL PASS (${n})`); process.exit(bad ? 1 : 0);
