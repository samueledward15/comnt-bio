const { solve, CASES } = require('../labs/auxin-engine.js'); let bad = 0, n = 0;
const ok = (name, a, b) => { n++; if (a !== b) { bad++; console.log('FAIL', name, a, '≠', b); } };
// book table pp. 59–60: observation column
const BOOK = { side: 'towards', cut: 'stops', opaque: 'straight', glass: 'towards', gelatin: 'towards', mica: 'stops', all: 'straight' };
for (const k in BOOK) ok(k, solve(CASES[k]).verdict, BOOK[k]);
ok('tip on right side bends to the other side', solve(CASES.onside).bend, 'left');
ok('tip on left side bends to the other side', solve(CASES.ch2).bend, 'right');
ok('worked example', solve(CASES.ex1).verdict, 'straight');
ok('shaded side has more', solve(CASES.side).right > solve(CASES.side).left, true);
ok('mirror', solve({ light: 'right' }).angle, -solve({ light: 'left' }).angle);
ok('dark grows straight', solve({ light: 'dark' }).verdict, 'straight');
// every combination: bends only if the two sides differ, and always towards the side with less auxin
for (const light of ['left', 'right', 'all', 'dark']) for (const tip of ['on', 'off', 'left', 'right']) for (const cover of ['none', 'opaque', 'glass']) for (const disc of ['none', 'gelatin', 'mica']) {
  const r = solve({ light, tip, cover, disc }); ok([light, tip, cover, disc].join(), r.bend, r.left === r.right ? 'none' : r.left < r.right ? 'left' : 'right'); ok('grow', r.grows, tip !== 'off' && disc !== 'mica');
}
console.log(bad ? bad + ' FAILED' : `ALL PASS (${n})`); process.exit(bad ? 1 : 0);
