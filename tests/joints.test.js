const E = require('../labs/joints-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('p. 31 ranges', Object.keys(E.JOINT).map(k => k + ':' + E.range(k)).join(), 'elbow:limited,knee:limited,shoulder:wide,hip:wide');
ok('p. 33: femur to tibia by 3', E.links('tibia'), 3); ok('femur to fibula by 1', E.links('fibula'), 1); ok('4 ligaments', Object.keys(E.LIG).length, 4);
ok('bones of the joints', Object.values(E.JOINT).map(j => j.bones.length).join(), '3,3,2,2'); ok('fibula is not in the knee', E.JOINT.knee.bones.includes('fibula'), false);
ok('p. 30 movement order', E.TYPE.fibrous.move < E.TYPE.cartilaginous.move && E.TYPE.cartilaginous.move < E.TYPE.synovial.move);
ok('contract → heel lifts', E.heel(1, 'ok'), 1); ok('torn → heel stays', E.heel(1, 'torn'), 0);
ok('p. 32 q1: fibrous falls, bony rises', E.skull(1).fibrous < E.skull(0).fibrous && E.skull(1).bony > E.skull(0).bony);
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
