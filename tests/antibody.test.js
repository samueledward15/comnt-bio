const E = require('../labs/antibody-engine.js'); let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
ok(Object.keys(E.SITES).length === 5, 'five types'); ok(E.SITES.IgM === 10 && ['IgG', 'IgE', 'IgD'].every(k => E.SITES[k] === 2), 'sites'); ok(E.total('IgM', 3) === 30, 'total');
ok(Object.values(E.MECH).filter(m => m[1]).length === 2 && E.MECH.lysis[1] && E.MECH.antitoxins[1], 'two need complements'); ok(Object.values(E.MECH).filter(m => m[0] === 't').length === 1, 'one against toxins');
ok(E.fits('tri', 'tri') && !E.fits('tri', 'sq'), 'specific'); ok(JSON.stringify([0, 1, 2, 3, 4, 5].map(E.clump)) === JSON.stringify([[9, 0], [6, 1], [3, 2], [0, 3], [0, 2], [0, 1]].map(a => ({ free: a[0], clumps: a[1] }))), 'clumps');
console.log(bad ? 'FAIL' : 'ALL PASS');
