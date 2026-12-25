const E = require('../labs/support-engine.js'); let bad = 0; const ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
const S = E.SUB, k = Object.keys(S), T = E.TISSUE;
ok('p. 12: only cellulose is permeable', k.filter(x => S[x].permeable).join(), 'cellulose'); ok('living: cellulose and cutin', k.filter(x => S[x].living).join(), 'cellulose,cutin');
ok('from inside: lignin and suberin', k.filter(x => S[x].side === 'inside').join(), 'lignin,suberin');
ok('water crosses cellulose and a thin wall', [E.stopsAt('cellulose'), E.stopsAt('none')].join(), '1,1'); ok('water enters the epidermal cell but does not leave it', E.stopsAt('cutin') > .3 && E.stopsAt('cutin') < 1); ok('water never enters cork or sclerenchyma', E.stopsAt('suberin') < .3 && E.stopsAt('lignin') < .3);
ok('p. 10: three simple tissues, two compound', Object.values(T).filter(t => t.kind === 'simple').length + ',' + Object.values(T).filter(t => t.kind === 'compound').length, '3,2'); ok('non-living tissues', Object.keys(T).filter(x => !T[x].living).join(), 'sclerenchyma,xylem');
ok('the herb bends more', E.bend('herb', 2) > 10 * E.bend('wood', 2)); ok('no wind, no bend', E.bend('herb', 0), 0);
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
