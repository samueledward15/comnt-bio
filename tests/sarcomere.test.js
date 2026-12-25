const E = require('../labs/sarcomere-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('p. 45 cuts', [0, 40, 80, 100].map(x => E.cut(x).band).join(), 'H,A,I,Z'); ok('H = myosin only', E.cut(0).myosin && !E.cut(0).actin); ok('I = actin only', E.cut(80).actin && !E.cut(80).myosin); ok('A = both', E.cut(-40).actin && E.cut(-40).myosin);
const c = E.counts(5); ok('p. 46 H = A = sarcomeres, Z = +1', [c.H, c.A, c.Z].join(), '5,5,6'); ok('4 complete light bands → 5 sarcomeres between end Z-lines', c.I, 4);
ok('five fibers', E.myofibrils(5).join(), '5000,10000'); ok('striated', Object.keys(E.TYPE).filter(k => E.TYPE[k].striated).join(), 'skeletal,cardiac'); ok('voluntary', Object.keys(E.TYPE).filter(k => E.TYPE[k].voluntary).join(), 'skeletal');
ok('all three systems', ['none', 'nerve', 'muscle', 'bone'].map(m => +E.arm(m).moves).join(), '1,0,0,0'); ok('no bones: the muscle still contracts', E.arm('bone').contracts);
ok('p. 52 myosin keeps its length', E.geom(1).myosin, E.geom(0).myosin); ok('Z-lines come closer', E.geom(1).z < E.geom(0).z);
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
