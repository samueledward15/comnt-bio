const { starling, CASES, GLANDS, TYPES } = require('../labs/hormone-engine.js'); let bad = 0; const ok = (n, a, b) => { if (a !== b) { bad++; console.log('FAIL', n, a); } };
ok('intact', starling(CASES.intact).juice, true); ok('nerve cut: still secretes (p. 60)', starling(CASES.cut).juice, true);
ok('no blood route', starling(CASES.tied).juice, false); ok('secretin is made anyway', starling(CASES.tied).secretin, true); ok('no food', starling(CASES.empty).juice, false);
ok('9 groups', GLANDS.length, 9); ok('no gland in two types', new Set(Object.values(TYPES).flat()).size, Object.values(TYPES).flat().length);
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
