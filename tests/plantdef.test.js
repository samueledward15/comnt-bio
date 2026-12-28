const E = require('../labs/plantdef-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
const pick = f => Object.keys(E.MEANS).filter(k => f(E.MEANS[k])).join(); ok('p. 191 pre', pick(m => m.pre), 'epidermis,wall'); ok('p. 191 induced', pick(m => m.st && !m.pre), 'cork,gum,tyloses,cover,swelling,hyper'); ok('p. 188 entry', pick(m => m.stops === 'entry'), 'epidermis,wall,cork,gum'); ok('p. 188 spread', pick(m => m.stops === 'spread'), 'tyloses,cover,swelling,hyper'); ok('p. 191 biochemical', pick(m => !m.st), 'receptors,chemicals,proteins,post');
ok('first gate', E.reach({ wall: true, chem: true }), 2); ok('no gate', E.reach({}), 6); ok('p. 188 Q2', E.flow(0) === 1 && E.flow(1) === 0 && E.flow(.3) > E.flow(.6));
for (const k of ['receptors', 'phenols']) ok('p. 189 ' + k, E.conc(k, 0) > 0 && E.conc(k, 9) > E.conc(k, 0)); ok('p. 190 enzymes', E.conc('enzymes', E.T0) === 0 && E.conc('enzymes', 9) > .5);
ok('p. 188 HR', E.state(1, 1, true) === 'dead' && E.state(4, 1, true) === 'ok' && E.state(4, 1, false) === 'ill');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
