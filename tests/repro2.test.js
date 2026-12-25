const E = require('../labs/repro2-engine.js'); let bad = 0; const J = JSON.stringify, ok = (n, a, b = true) => { if (a !== b) { bad++; console.log('FAIL', n, a, 'expected', b); } };
ok('2 cuts = 3 pieces', J(E.pieces([.6, .3])), '[[0,0.3],[0.3,0.6],[0.6,1]]'); E.pieces([.3, .6]).forEach(p => { ok('no growth', J(E.grown(p, 0)), J(p)); ok('complete worm', J(E.grown(p, 1)), '[0,1]'); });
ok('p. 107 capacity falls', [E.POWER.planaria, E.POWER.crustacean, E.POWER.amphibian, E.POWER.vertebrate].join(), 'individual,part,part,wound'); ok('p. 107 examples', ['sponge', 'hydra', 'seastar'].every(k => E.POWER[k] === 'individual'));
ok('p. 109 needs the disc', E.star(true, 1).arm.individual && !E.star(false, 1).arm.individual); ok('five arms', E.star(true, 1).arm.arms + E.star(true, 1).arm.newArms, 5);
ok('p. 110 light not needed', E.germ({ food: 1, water: 1, warm: 1, light: 0 }).grows); for (const k of ['food', 'water', 'warm']) { const c = { food: 1, water: 1, warm: 1, light: 1 }; c[k] = 0; ok('needs ' + k, E.germ(c).grows, false); }
ok('drone', J([E.bee(false).chromosomes, E.bee(false, 'royal').is, E.bee(false).sex]), '[16,"drone","male"]'); ok('queen/worker', E.bee(true, 'royal').is + E.bee(true, 'plain').is + E.bee(true).chromosomes, 'queenworker32'); ok('worker infertile', E.bee(true, 'plain').fertile, false);
ok('p. 112 Q2 sperm = 16', E.GAMETE.drone.chromosomes, 16); ok('egg + sperm', E.GAMETE.queen.chromosomes + E.GAMETE.drone.chromosomes, E.bee(true).chromosomes); ok('drone by mitosis', E.GAMETE.drone.division, 'mitosis');
ok('aphid all females 2n', E.aphid('mitosis').females === 1 && E.aphid('mitosis').sets === 2 && E.aphid('mitosis').ovum === 2); ok('aphid 50/50', E.aphid('meiosis').males, .5);
ok('frog', E.activate('frog').to === 2 && E.activate('frog').result === 'individual' && E.activate('rabbit').result === 'early embryo'); ok('six stimuli', E.STIM.length, 6);
ok('p. 114', E.culture(true).lives && !E.culture(false).lives && E.culture(true).division === 'mitosis');
console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad);
