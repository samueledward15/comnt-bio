const E = require('../labs/natural-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
ok(Object.keys(E.MEANS).length === 6, 'six means'); ok(E.MEANS.skin[1] === 'm' && E.MEANS.mucus[1] === 'b' && ['cerumen', 'tears', 'saliva', 'acid'].every(k => E.MEANS[k][1] === 'c'), 'types');
let p = E.hist(0); ok(p.wide === 0 && p.perm === 0 && p.swell === 0, 'rest'); for (let h = 1; h <= 10; h++) { const q = E.hist(h); ok(['wide', 'perm', 'swell'].every(k => q[k] >= p[k] && q[k] <= 1), 'rises ' + h); p = q; } ok(p.wide > .95 && p.perm === 1 && p.swell > .95, 'maximum');
ok(E.stop(true, true) === 1 && E.stop(true, false) === 1 && E.stop(false, true) === 2 && E.stop(false, false) === 3, 'lines');
console.log(bad ? 'FAIL' : 'ALL PASS');
