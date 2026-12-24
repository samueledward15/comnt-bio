/* Comnt Bio Kit · sex hormones, digestive hormones and the chapter map. Widgets (needs hormone-kit.js, pituitary-kit.js, chapter2-engine.js, comnt-icons.js):
   data-bk="axis"   pituitary order → gonad → sex hormone → effect
   data-bk="gi"     gastrin, secretin, cholecystokinin
   data-bk="map"    all the hormones, with the book's groups as filters
   data-bk="whoami" one clue, four hormones */
(function () {
  'use strict';
  const { KIND, el, h, calm } = window.BioKit, { K, O, svgOf, path, tube, text, dot, cl, along, play, loop, shell, tabs, SETS, lab: tag } = window.HormoneKit, { gland } = window.PituitaryKit, E = window.Chapter2Engine, I = window.ComntIcons, A = window.OrganArt;
  const BILE = '#2C9B5E', OUTC = '#C2410C', RED = '#F2A09A';
  /* ---------- pituitary → gonad → effect ---------- */
  const XW = { testosterone: 'الأمر جه من <bdi>LH</bdi>، و<b>الخلايا البينية</b> في الخصية هي اللي نفّذت.', estrogen: '<bdi>FSH</bdi> كبّر الحويصلة، و<b>حويصلة جراف</b> بتفرز الإستروجين. وبعدها الجسم الأصفر والمشيمة بيفرزوه كمان.', progesterone: '<bdi>LH</bdi> كوّن <b>الجسم الأصفر</b>، وهو اللي بيفرز البروجستيرون. ووقت الحمل المشيمة بتكمّل.', relaxin: 'بيزيد في <b>آخر الحمل</b> بس، وبيرخي الارتفاق العاني عشان الولادة تبقى أسهل.' };
  KIND.axis = box => {
    const svg = svgOf(shell(box), '0 0 420 270', 'From the pituitary gland to the sex hormones'); let k = 'testosterone', read, stop = () => {};
    const scene = t => { svg.textContent = ''; const a = E.AXIS[k]; if (a.order) { gland(svg, '6 16', .5, 'anterior'); text(svg, 60, 196, 'Anterior lobe'); }
      const v1 = a.order && tube(svg, 'M50 152C62 178 116 172 152 134', 15, RED), v2 = tube(svg, 'M250 112C268 108 276 108 292 108', 15, RED);
      el('circle', { cx: 198, cy: 108, r: 56, fill: t > .5 ? K.cell : '#fff', stroke: K.ink, 'stroke-width': 3 }, svg); A.put(svg, a.organ, 198, 108, 92); text(svg, 212, 192, a.site); const p = a.out.split(', '); text(svg, 340, p[1] ? 36 : 56, p[0], 'middle', 'fill:' + OUTC); if (p[1]) text(svg, 340, 56, 'androsterone', 'middle', 'fill:' + OUTC); if (a.order) text(svg, 128, 74, a.order, 'middle', 'fill:' + K.sec);
      el('rect', { x: 110, y: 204, width: 300, height: 60, rx: 14, fill: t > .86 ? K.pan : '#fff', stroke: K.ink, 'stroke-width': 3 }, svg); text(svg, 260, 230, a.effect[0], 'middle', 'font-size:15px'); text(svg, 260, 251, a.effect[1], 'middle', 'font-size:15px'); el('path', { d: 'M340 128V196M332 186L340 197L348 186', fill: 'none', stroke: K.ink, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg); el('circle', { cx: 340, cy: 104, r: 30, fill: '#fff', stroke: K.ink, 'stroke-width': 3 }, svg); text(svg, 340, 109, 'Blood', 'middle', 'fill:' + K.blood);
      if (v1) for (let i = 0; i < 6; i++) { const u = cl(t / .4 - i * .1); if (u > 0 && u < 1) dot(svg, along(v1, u), 5, K.sec); } for (let i = 0; i < 7; i++) { const u = cl((t - .5) / .3 - i * .08); if (u > 0) dot(svg, u < 1 ? along(v2, u) : { x: 322 + i % 3 * 18, y: 88 + i * 6 % 40 }, 5, OUTC); } if (t > .55) text(svg, 340, 109, 'Blood', 'middle', 'fill:' + K.blood + ';paint-order:stroke;stroke:#fff;stroke-width:4px'); };
    const set = tabs(box, [['testosterone', 'Testosterone'], ['estrogen', 'Estrogen'], ['progesterone', 'Progesterone'], ['relaxin', 'Relaxin']], x => { k = x; if (!read) return; say(); stop(); stop = play(scene, 3200, () => {}); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const say = () => { const a = E.AXIS[k]; read.innerHTML = `<b class="v">${a.out.replace(', ', ' and ')}</b>${a.order ? ` · secreted by the effect of <b>${a.order}</b>` : ' · at the end of pregnancy'}<span class="ar">${XW[k]}</span>`; }; read.remove(); read = null; set('testosterone'); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')); say(); scene(1);
  };
  /* ---------- digestion ---------- */
  const GW = { gastrin: ['Gastrin · stomach → blood → stomach', 'طلع من <b>خلايا صماء</b> في بطانة المعدة، لف في الدم، ورجع لخلايا <b>قنوية</b> في نفس البطانة عشان تفرز العصارة المعدية.'], secretin: ['Secretin · duodenum → pancreas', 'هدف <b>واحد</b>: البنكرياس يفرز عصارته. ده هرمون ستارلنج اللي قابلناه في درس <bdi>2-2</bdi>.'], cck: ['Cholecystokinin · duodenum → pancreas and gallbladder', 'هدفين: البنكرياس يفرز عصارته، و<b>المرارة تنقبض</b> وتنزّل العصارة الصفراوية.'] };
  KIND.gi = box => {
    const svg = svgOf(shell(box), '0 0 420 356', 'Hormones of the digestive canal'); let k = 'gastrin', read, stop = () => {};
    const pd = A.PDUCT, bd = A.BDUCT;
    const line = (d, w, c, o) => el('path', Object.assign({ d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, o || {}), svg);
    const lab = (x, y, s, an, st) => tag(svg, x, y, s, an, st);
    const scene = t => { svg.textContent = ''; const r = E.GI[k], hit = t > .5, cck = k === 'cck', gas = k === 'gastrin';
      A.gut(svg, { liver: true, bile: cck && hit ? '#5E9A2F' : '', squeeze: cck && hit ? .84 + .07 * Math.cos(t * 40) : 1 });
      /* food */
      const f = cl(t / .16), food = f < 1 ? { x: 263, y: 6 + f * 70 } : { x: 300, y: 140 }; if (f < 1) el('circle', { cx: food.x, cy: food.y, r: 8, fill: '#C98A3B', stroke: K.ink, 'stroke-width': 2.4 }, svg); else [[286, 150, 9], [304, 154, 11], [322, 148, 9], [306, 138, 7]].forEach(c => el('circle', { cx: c[0], cy: c[1], r: c[2], fill: '#C98A3B', stroke: K.ink, 'stroke-width': 2.2 }, svg));
      /* blood vessels: only the ones this hormone uses */
      const vs = gas ? ['M226 172C236 214 408 226 408 134C408 108 398 96 370 96'] : cck ? ['M196 326C226 356 316 352 304 246', 'M118 250C96 244 106 212 102 176'] : ['M196 326C226 356 316 352 304 246'], v = vs.map(d => { const q = tube(svg, d, 16, RED); return q; });
      const run = (pa, a, b, col, n, rr) => { for (let i = 0; i < n; i++) { const u = cl((t - a) / (b - a) * (1 + .1 * n) - i * .1); if (u > 0 && u < 1) { const c = dot(svg, along(pa, u), rr || 5, col); } } };
      /* the endocrine cells */
      const src = gas ? [[212, 168], [222, 170], [232, 172]] : [[190, 326], [201, 327], [212, 327]]; src.forEach(c => el('circle', { cx: c[0], cy: c[1], r: 5.4, fill: K.sec, stroke: K.ink, 'stroke-width': 2 }, svg)); if (cck) [[122, 256], [122, 268]].forEach(c => el('circle', { cx: c[0], cy: c[1], r: 5.4, fill: K.sec, stroke: K.ink, 'stroke-width': 2 }, svg));
      v.forEach(x => run(x, .18, .55, K.sec, 8, 4.6));
      if (hit) { if (gas) for (let i = 0; i < 12; i++) { const u = cl((t - .5) / .4 - i * .03); if (u > 0) dot(svg, { x: 360 - u * (22 + i % 4 * 15), y: 66 + i * 7 + u * 20 }, 4.4, K.juice); }
        else { line(pd, 4.4, K.juice, { opacity: .9 }); const pr = line(pd, .1, 'none'); run(pr, .5, 1.05, K.juice, 9); for (let i = 0; i < 7; i++) { const u = cl((t - .66) / .3 - i * .05); if (u > 0) dot(svg, { x: 134 + (i % 3 - 1) * 6, y: 250 + u * (8 + i * 7) }, 4.2, i % 2 && cck ? BILE : K.juice); } if (cck) for (let i = 0; i < 9; i++) { const u = cl((t - .5) / .5 * 1.9 - i * .1), q = along(line(bd, .1, 'none'), u); if (u > 0 && u < 1 && !(q.y > 132 && q.y < 184 && q.x > 150)) dot(svg, q, 3.6, '#D8F0A8'); }  } }
      lab(64, 66, 'Liver'); lab(318, 112, 'Stomach'); lab(262, 262, 'Pancreas'); lab(2, 212, 'Gallbladder', 'start', 'font-size:14px'); lab(106, 326, 'Duodenum', 'end'); };
    const set = tabs(box, [['gastrin', 'Gastrin'], ['secretin', 'Secretin'], ['cck', 'Cholecystokinin']], x => { k = x; if (!read) return; say(); stop(); stop = play(scene, 4600, () => {}); }); const bar = box.appendChild(h(`<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go">${I.line('play')} Food arrives</button></div>`)); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const say = () => { read.innerHTML = `<b class="v">${GW[k][0]}</b><span class="ar">${GW[k][1]}</span>`; }; bar.addEventListener('click', e => { if (!e.target.closest('button')) return; stop(); stop = play(scene, 4600, () => {}); });
    box.querySelector('[data-k=gastrin]').setAttribute('aria-pressed', true); say(); scene(.3);
  };
  /* ---------- the chapter map ---------- */
  const FAM = [['pituitary', '#F6C6BC'], ['posterior lobe', '#F6C6BC'], ['parathyroid', '#CFE7A6'], ['thyroid', '#F2A09A'], ['adrenal', '#F6E3A1'], ['pancreas', '#C9E6FF'], ['testis', '#D9CDEB'], ['follicle', '#D9CDEB'], ['corpus luteum', '#D9CDEB'], ['lining', '#FFD9A8'], ['plant', '#CFE7A6']];
  KIND.map = box => {
    box.className = 'bk'; let g = 'balance', cur = null; const G = [['all', 'All 27']].concat(E.GROUPS);
    const bar = box.appendChild(h(`<div class="bk-bar bk-mapbar">${G.map(x => `<button type="button" class="bk-pill" data-g="${x[0]}">${x[1]}</button>`).join('')}</div>`)), grid = box.appendChild(h('<div class="bk-map"></div>')), read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const TR = t => !t ? '' : t === 'nerve' ? ' · by a <b>nerve</b>' : ` · by <b>${t.split(':')[1]}</b>${t.startsWith('level') ? ' level in blood' : ''}`;
    const draw = () => { const L = g === 'all' ? E.H.map(x => x.name) : E.inGroup(g); if (!L.includes(cur)) cur = L[0]; bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === g)); grid.innerHTML = E.H.filter(x => L.includes(x.name)).map(x => `<button type="button" data-h="${x.name}" aria-pressed="${x.name === cur}" style="background:${FAM.find(f => x.source.includes(f[0]))[1]}">${x.name}</button>`).join('');
      const x = E.by(cur); read.innerHTML = `<b class="v">${x.name}</b> · ${x.source}${TR(x.trigger)}<br>${x.job}`; };
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.g) g = b.dataset.g; else cur = b.dataset.h; draw(); }); draw();
  };
  /* ---------- who am I ---------- */
  KIND.whoami = box => {
    box.className = 'bk'; const N = 10; let q, ok, i; const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const next = () => { if (i >= N) { box.innerHTML = `<p class="bk-sortitem">${ok} / ${N}</p><p class="bk-ask">${ok === N ? 'You know the whole orchestra!' : ok >= 7 ? 'Very good. One more round?' : 'Go back to the map, then try again.'}</p><div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-new>${I.line('replay')} New round</button></div>`; return; }
      const x = q[i], opts = mix([x.name].concat(mix(E.H.filter(y => y.name !== x.name && y.clue).map(y => y.name)).slice(0, 3))); box.innerHTML = `<p class="bk-ask">Who am I? <span style="opacity:.7">${i + 1} / ${N}</span></p><p class="bk-sortitem bk-clue">“${x.clue}”</p><div class="bk-opts">${opts.map(o => `<button type="button" class="bk-pill" data-o="${o}">${o}</button>`).join('')}</div><div class="bk-read" hidden aria-live="polite"></div>`; };
    const start = () => { q = mix(E.H.filter(x => x.clue)).slice(0, N); ok = 0; i = 0; next(); };
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('new' in b.dataset) return start(); if ('next' in b.dataset) { i++; return next(); } const x = q[i], right = b.dataset.o === x.name; if (right) ok++; box.querySelectorAll('[data-o]').forEach(y => { y.disabled = true; if (y.dataset.o === x.name) y.classList.add('is-right'); }); if (!right) b.classList.add('is-wrong'); const r = box.querySelector('.bk-read'); r.hidden = false; r.innerHTML = `<b class="v">${x.name}</b> · ${x.source}<br>${x.job}`; r.insertAdjacentHTML('afterend', `<div class="bk-bar" style="margin-top:8px"><button type="button" class="bk-pill bk-pill--go" data-next>${i < N - 1 ? 'Next' : 'See my score'}</button></div>`); });
    start();
  };
  SETS.trigger = { ask: 'What makes it be secreted?', bins: [['h', 'Another hormone'], ['n', 'A nerve'], ['l', 'A level in blood']], why: { h: 'فيه هرمون من <b>الفص الأمامي</b> بيديله الأمر.', n: 'أمر <b>عصبي</b>. دول أسرع هرمونات في الإفراز.', l: 'تركيز مادة في الدم (<b>كالسيوم</b> أو <b>جلوكوز</b>) هو اللي بيشغّله.' }, items: () => E.H.filter(x => x.trigger && !['Corticosterone', 'Androsterone'].includes(x.name)).map(x => [x.name, x.trigger[0]]) };
})();
