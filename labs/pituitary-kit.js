/* Comnt Bio Kit · the pituitary gland. Widgets (needs bio-kit.js, hormone-kit.js, pituitary-engine.js, comnt-icons.js):
   data-bk="pit"                    tap a part of the gland
   data-bk="maestro" [data-game]    send a hormone to its target / "who does the maestro send?"
   data-bk="gh"                     age × growth hormone → the figure
   data-bk="neuro"                  made in the hypothalamus, stored in the posterior lobe, released
   data-bk="adh"                    kidney tubule: water back to the blood
   data-bk="growth"                 the book's growth-rate graph with points X and Y */
(function () {
  'use strict';
  const { KIND, el, h, calm } = window.BioKit, { K, O, svgOf, path, tube, text, dot, cl, along, play, loop, shell, tabs, SETS } = window.HormoneKit, E = window.PituitaryEngine, I = window.ComntIcons;
  const ADENO = '#EF8575', MID = '#EFD349', NEURO = '#C9E6FF', HYPO = '#F6C6BC';
  const P = { // the gland, drawn in a 230 × 280 frame
    hypothalamus: ['M18 34C66 8 164 8 212 34C204 60 160 66 142 84H88C70 66 26 60 18 34Z', HYPO],
    infundibulum: ['M88 84H142C132 104 130 124 134 146H98C100 124 98 104 88 84Z', NEURO],
    posterior: ['M112 146H136C170 150 190 176 188 208C186 240 160 256 134 250C124 246 118 236 117 220Z', NEURO],
    anterior: ['M98 146C52 140 20 172 22 214C24 254 62 274 96 262C106 256 108 240 106 220Z', ADENO],
    middle: ['M98 146H113L118 224C120 240 116 252 106 258C108 244 108 232 106 218Z', MID]
  };
  function gland(svg, tx, s, on) {
    const g = el('g', { transform: `translate(${tx})scale(${s})` }, svg);
    Object.keys(P).forEach(k => path(g, P[k][0], P[k][1], { 'data-k': k, class: 'bk-gl' + (on === k ? ' is-on' : '') })); return g;
  }
  /* ---------- parts ---------- */
  const PT = {
    hypothalamus: ['Hypothalamus', 'A part of the <b>brain</b>, not of the gland', 'الغدة متعلقة تحته. وفيه خلايا عصبية بتصنع هرمونات بنفسها، وهنشوفها كمان شوية.'],
    infundibulum: ['Infundibulum', 'Neurohypophysis · the stalk that connects the gland with the brain', 'العنق اللي الغدة متعلقة منه. ركّز: ده <b>جزء من المخ</b>، ومحسوب مع <bdi>neurohypophysis</bdi>.'],
    anterior: ['Anterior lobe', 'Adenohypophysis · <b>secretes</b> its own hormones', 'هنا المايسترو الحقيقي: هرموناته بتتحكم في أغلب الغدد التانية.'],
    middle: ['Middle lobe', 'Adenohypophysis · with the anterior lobe', 'شريط رفيع بين الفصين. بيتحسب مع <b>الأمامي</b>، مش مع الخلفي.'],
    posterior: ['Posterior lobe', 'Neurohypophysis · <b>stores</b> hormones, then releases them', 'مخزن: الهرمونات اللي فيه اتصنعت فوق في <bdi>hypothalamus</bdi>.']
  };
  KIND.pit = box => {
    const svg = svgOf(shell(box), '-34 0 494 290', 'Structure of the pituitary gland'); let read, k;
    const L = { hypothalamus: [318, 40, 'Hypothalamus'], infundibulum: [252, 120, 'Infundibulum'], posterior: [302, 214, 'Posterior lobe'], anterior: [92, 160, 'Anterior lobe'], middle: [92, 280, 'Middle lobe'] };
    const draw = () => { svg.textContent = ''; const g = gland(svg, '100 5', 1, k);
      el('path', { d: 'M212 254L206 262Q160 284 96 275', fill: 'none', stroke: K.ink, 'stroke-width': 2 }, svg);
      Object.values(L).forEach((q, i) => text(svg, q[0], q[1], q[2], i < 3 ? 'start' : 'end')); return g; };
    const set = tabs(box, Object.keys(PT).map(x => [x, PT[x][0]]), x => { k = x; draw(); if (read) say(); });
    read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')); const say = () => { read.innerHTML = `<b class="v">${PT[k][0]}</b> · ${PT[k][1]}<span class="ar">${PT[k][2]}</span>`; };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) set(g.dataset.k); }); set('anterior'); say();
  };
  /* ---------- the maestro ---------- */
  KIND.maestro = box => {
    const game = box.hasAttribute('data-game'), svg = svgOf(shell(box), '0 0 420 270', 'The pituitary gland sends a hormone to its target'), H = E.HORMONES; let cur = null, stop = () => {}, q = [], ok = 0, miss = 0;
    const read = h('<div class="bk-read" aria-live="polite"></div>'), bar = h(`<div class="bk-bar" role="group">${H.map(x => `<button type="button" class="bk-pill" data-k="${x[0]}">${x[1]}</button>`).join('')}</div>`);
    if (game) box.append(read, bar); else box.append(bar, read);
    function scene(x, t) {
      svg.textContent = ''; const ves = tube(svg, 'M112 196C112 256 180 240 220 238S292 236 300 208', 17, '#F2A09A'); text(svg, 206, 266, 'Blood', 'middle', 'fill:' + K.blood);
      gland(svg, '8 6', .8, x && x[3]); if (!x) return;
      const u0 = x[3] === 'posterior' ? { x: 126, y: 170 } : { x: 60, y: 176 }, s = along(ves, 0);
      const two = x[4].length > 1, z = two ? 78 : 118, on = t > .8;
      el('circle', { cx: 315, cy: 116, r: 90, fill: on ? K.cell : '#fff', stroke: K.ink, 'stroke-width': 3 }, svg);
      x[4].forEach((n, i) => I.put(svg, n, two ? 276 + 78 * i : 315, 116, z));
      if (x[4][1] === 'testis') { text(svg, 276, 172, 'Female'); text(svg, 354, 172, 'Male'); }
      for (let i = 0; i < 9; i++) { const u = cl(t / .82 - i * .022); if (u <= 0) continue; dot(svg, u < .2 ? { x: u0.x + (s.x - u0.x) * u * 5, y: u0.y + (s.y - u0.y) * u * 5 } : along(ves, (u - .2) / .8), 5, K.sec); }
    }
    const info = x => { read.innerHTML = `<b class="v">${x[2]}</b><br>${x[5]} <span style="opacity:.75">· from the ${x[3]} lobe</span><br><span style="font-weight:500">${x[6]}</span>`; };
    const ask = () => { bar.querySelectorAll('button').forEach(b => { b.className = 'bk-pill'; b.disabled = false; b.removeAttribute('aria-pressed'); }); if (!q.length) { read.innerHTML = `<b class="v">${ok} / ${H.length} from the first try</b><div class="bk-bar" style="margin:8px 0 0"><button type="button" class="bk-pill bk-pill--go" data-new>${I.line('replay')} Play again</button></div>`; return; } read.innerHTML = `<span style="opacity:.7">${H.length - q.length + 1} / ${H.length}</span> The situation:<br><b>${q[0][7]}</b><br>Which hormone does the maestro send?`; };
    const start = () => { q = H.slice().sort(() => Math.random() - .5); ok = 0; miss = 0; scene(null, 0); ask(); };
    const send = (x, done) => { stop(); cur = x; stop = play(t => scene(x, t), 2600, done || (() => {})); };
    read.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('new' in b.dataset) start(); else { q.shift(); miss = 0; scene(null, 0); ask(); } });
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const x = H.find(y => y[0] === b.dataset.k);
      if (!game) { bar.querySelectorAll('button').forEach(y => y.setAttribute('aria-pressed', y === b)); info(x); send(x); return; }
      if (!q.length) return; if (x !== q[0]) { miss = 1; b.classList.add('is-wrong'); b.disabled = true; return; }
      if (!miss) ok++; b.classList.add('is-right'); bar.querySelectorAll('button').forEach(y => { y.disabled = true; }); send(x); info(x); read.insertAdjacentHTML('beforeend', `<div class="bk-bar" style="margin:6px 0 0"><button type="button" class="bk-pill bk-pill--go" data-next>${q.length > 1 ? 'Next' : 'See my score'}</button></div>`); });
    if (game) start(); else { bar.firstChild.setAttribute('aria-pressed', true); info(H[0]); scene(H[0], 1); }
  };
  /* ---------- growth hormone ---------- */
  const GW = {
    'child-1': 'العظم لسه بيطول، والهرمون قليل: الطفل يوصل لسن البلوغ وطوله أقل بكتير من الطبيعي.', child0: 'الكمية مظبوطة، فالطول طبيعي.', child1: 'العظم لسه بيطول، والهرمون زيادة: <b>الجسم كله</b> بيطول زيادة عن الطبيعي.',
    adult0: 'الكمية مظبوطة، ومفيش أعراض.', adult1: 'الطول <b>ما اتغيرش</b>. اللي كمّل نمو: عظام <b>الأطراف</b> (الإيدين والرجلين والصوابع) وعظام <b>الوش</b>.', 'adult-1': 'الكتاب ما سمّاش حالة هنا. الطول خلاص اتحدد، فمش هيقصر.'
  };
  function person(svg, x, gy, ht, e, f) { // ht in px; e = size of hands, feet and jaw
    const u = ht / 200, w = (a, b, c, d, sw, col) => { el('path', { d: `M${x + a * u} ${gy - b * u}L${x + c * u} ${gy - d * u}`, stroke: K.ink, 'stroke-width': sw * u + 6, 'stroke-linecap': 'round' }, svg); el('path', { d: `M${x + a * u} ${gy - b * u}L${x + c * u} ${gy - d * u}`, stroke: col, 'stroke-width': sw * u, 'stroke-linecap': 'round' }, svg); };
    const skin = '#E9B896', c = (a, b, r, col, ry) => el('ellipse', Object.assign({ cx: x + a * u, cy: gy - b * u, rx: r * u, ry: (ry || r) * u, fill: col }, O), svg);
    [-1, 1].forEach(s => { w(s * 24, 138, s * 40, 90, 13, skin); c(s * 42, 82, 8.5 * e, skin); w(s * 12, 86, s * 14, 14, 17, K.ink); c(s * (14 + 5 * e), 5 * e + 1, 13 * e, K.food, 6 * e); });
    el('rect', Object.assign({ x: x - 27 * u, y: gy - 148 * u, width: 54 * u, height: 66 * u, rx: 13 * u, fill: f }, O), svg);
    const j = 21 + 13 * (e - 1); path(svg, `M${x - 21 * u} ${gy - 178 * u}A21 22 0 0 1 ${x + 21 * u} ${gy - 178 * u}`.replace('A21 22', `A${21 * u} ${22 * u}`) + `C${x + 21 * u} ${gy - (178 - j) * u} ${x + 12 * u * e} ${gy - (176 - j * 1.25) * u} ${x} ${gy - (176 - j * 1.25) * u}S${x - 21 * u} ${gy - (178 - j) * u} ${x - 21 * u} ${gy - 178 * u}Z`, skin);
    [-1, 1].forEach(s => el('circle', { cx: x + s * 8 * u, cy: gy - 180 * u, r: 2.6 * u + .6, fill: K.ink }, svg)); el('path', { d: `M${x - 6 * u} ${gy - (180 - j * .72) * u}H${x + 6 * u}`, stroke: K.ink, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, svg);
  }
  const seg = (name, items) => `<div data-c="${name}"><span>${{ age: 'Age', gh: 'GH' }[name]}</span><div class="bk-seg">${items.map(i => `<button type="button" class="bk-pill" data-v="${i[0]}">${i[1]}</button>`).join('')}</div></div>`;
  KIND.gh = box => {
    const svg = svgOf(shell(box), '0 0 420 290', 'Growth hormone and the body'), st = { age: 'child', gh: 0 }, done = new Set(); let prev = 1, stop = () => {};
    const ctl = box.appendChild(h(`<div class="bk-ctl">${seg('age', [['child', 'Child'], ['adult', 'Adult']])}${seg('gh', [['-1', 'Low'], ['0', 'Normal'], ['1', 'High']])}</div>`)), read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')), tasks = box.appendChild(h('<ul class="bk-tasks">' + ['Gigantism', 'Dwarfism', 'Acromegaly'].map(x => `<li data-t="${x}">Cause ${x.toLowerCase()}</li>`).join('') + '</ul>'));
    function scene(ht, e, t) { svg.textContent = ''; const N = 176, gy = 262; el('path', { d: 'M20 262H400', stroke: K.ink, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
      el('path', { d: `M20 ${gy - N}H400`, stroke: K.nerve, 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, svg); text(svg, 400, gy - N - 8, 'Normal height', 'end', 'fill:#1F7443');
      person(svg, 96, gy, N, 1, '#fff'); text(svg, 96, 284, 'Normal'); person(svg, 232, gy, N * ht, e, K.pan); text(svg, 232, 284, st.age === 'child' ? 'This child, grown up' : 'This adult'); }
    function go(first) { const r = E.gh(st.age, st.gh), from = st.age === 'child' ? .5 : 1; ctl.querySelectorAll('[data-c]').forEach(d => d.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(st[d.dataset.c]))));
      stop(); if (first) scene(r.height, r.extremities, 1); else stop = play(t => scene(from + (r.height - from) * t, 1 + (r.extremities - 1) * t, t), 1300, () => {});
      read.classList.toggle('is-stop', !!st.gh && !!r.name); read.innerHTML = `<b class="v">${r.name || 'No named case in the book'}</b> · ${st.gh > 0 ? 'hypersecretion' : st.gh < 0 ? 'hyposecretion' : 'normal secretion'} in ${st.age === 'child' ? 'children' : 'adults'}<span class="ar">${GW[st.age + st.gh]}</span>`;
      const li = tasks.querySelector(`[data-t="${r.name}"]`); if (li) li.classList.add('is-done'); }
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const c = b.closest('[data-c]').dataset.c; st[c] = c === 'gh' ? +b.dataset.v : b.dataset.v; go(); }); go(true);
  };
  /* ---------- neuro-secretory cell ---------- */
  KIND.neuro = box => {
    const svg = svgOf(shell(box), '20 0 428 330', 'Neuro-secretory cell'); let s = E.cell(), busy = false;
    const bar = box.appendChild(h('<div class="bk-bar"></div>')), read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const AX = 'M196 74C200 120 190 150 192 186S204 230 212 246', slot = i => ({ x: 192 + i % 3 * 20, y: 246 + (i / 3 | 0) * 17 });
    function scene(a, t) { svg.textContent = '';
      path(svg, 'M70 20C130 2 270 2 340 20C332 72 250 80 232 104C224 130 224 150 232 172C296 176 316 214 306 254C296 298 246 312 200 306C152 300 132 270 142 226C148 196 160 184 166 172C172 150 172 130 160 104C140 80 78 70 70 20Z', NEURO);
      path(svg, 'M70 20C130 2 270 2 340 20C334 58 288 72 254 86H142C112 72 76 58 70 20Z', HYPO);
      const ves = tube(svg, 'M130 296H400', 20, '#F2A09A'); text(svg, 402, 326, 'Blood capillary', 'end', 'fill:' + K.blood);
      text(svg, 352, 40, 'Hypo-', 'start'); text(svg, 352, 58, 'thalamus', 'start'); text(svg, 250, 136, 'Infundibulum', 'start'); text(svg, 320, 218, 'Posterior', 'start'); text(svg, 320, 236, 'lobe', 'start');
      const ax = tube(svg, AX, 15, K.cell2); path(svg, 'M182 236C168 256 172 284 196 286H232C256 284 256 252 236 238C222 230 192 226 182 236Z', K.cell2);
      path(svg, 'M196 76C184 76 170 70 162 78C168 66 164 58 152 54C166 54 172 48 172 34C180 44 190 46 200 32C202 46 212 48 226 40C220 50 222 58 238 62C224 64 216 70 208 74Z', K.cell2); el('circle', { cx: 195, cy: 58, r: 7, fill: K.ink }, svg);
      if (s.cut) { el('path', { d: 'M150 150H246', stroke: '#F0F7E1', 'stroke-width': 14 }, svg); path(svg, 'M150 143H246M150 157H246', 'none', { 'stroke-dasharray': '8 6' }); }
      const n0 = a === 'make' ? E.MAX : a === 'release' ? s.blood : s.stored;
      for (let i = 0; i < E.MAX; i++) { const u = cl(t * 1.5 - i * .09);
        if (a === 'make') { if (s.cut) { const v = Math.min(u, .42 - i * .035); if (u > 0) dot(svg, along(ax, v), 5, K.sec); } else if (u > 0) { const p = along(ax, u), z = slot(i), w = cl((u - .85) / .15); dot(svg, { x: p.x + (z.x - p.x) * w, y: p.y + (z.y - p.y) * w }, 5.5, K.sec); } }
        else if (a === 'release') { if (i < n0) { const z = slot(i); dot(svg, u < .4 ? { x: z.x, y: z.y + (296 - z.y) * u / .4 } : { x: z.x + (u - .4) * 250, y: 296 }, 5.5, K.sec); } } }
      if (s.stored && a !== 'make') for (let i = 0; i < s.stored; i++) dot(svg, slot(i), 5.5, K.sec);
      if (a === 'make' && s.cut) for (let i = 0; i < s.stored; i++) dot(svg, slot(i), 5.5, K.sec); }
    const W = { start: ['Ready', 'خلية عصبية طويلة: جسمها فوق في <bdi>hypothalamus</bdi> وآخرها تحت في الفص الخلفي. ابدأ بـ <bdi>Make</bdi>.'], make: ['Stored in the nerve endings', 'الهرمون اتصنع <b>فوق</b>، ونزل جوّه الخلية نفسها من العنق، واتخزّن في النهايات العصبية. لسه <b>ما وصلش الدم</b>.'], release: ['Released into the blood', 'الجسم احتاج، فالمخزن اتفتح. <bdi>ADH</bdi> و<bdi>oxytocin</bdi> بيوصلوا للدم من هنا.'], cut: ['The stalk is cut', 'الطريق بين المصنع والمخزن اتقطع. تفتكر المخزن هيفضل مليان؟ جرّب.'], stuck: ['It cannot reach the store', 'المصنع شغال، بس الهرمون وقف عند القطع. لو الفص الخلفي هو اللي بيصنع، كان زمانه اتملى تاني!'], empty: ['The store is empty', 'مفيش حاجة تطلع. الفص الخلفي <b>مش بيصنع</b> هرمونات.'] };
    const say = k => { read.classList.toggle('is-stop', ['cut', 'stuck', 'empty'].includes(k)); read.innerHTML = `<b class="v">${W[k][0]}</b><span class="ar">${W[k][1]}</span>`; };
    const btn = () => { bar.innerHTML = `<button type="button" class="bk-pill bk-pill--go" data-a="make">1. Make</button><button type="button" class="bk-pill bk-pill--go" data-a="release">2. Release</button><button type="button" class="bk-pill" data-a="cut">${I.line(s.cut ? 'undo' : 'scissors')} ${s.cut ? 'Rejoin the stalk' : 'Cut the stalk'}</button>`; };
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || busy) return; const a = b.dataset.a;
      if (a === 'cut') { s = E.cut(s); btn(); scene('', 1); say(s.cut ? 'cut' : s.stored ? 'make' : 'start'); return; }
      const nx = E[a](s); if (a === 'release' && !nx.blood) { say('empty'); return; } if (a === 'make' && s.stored && !s.cut) { say('make'); return; }
      busy = true; read.classList.remove('is-stop'); read.innerHTML = `<b class="v">${a === 'make' ? 'Making the hormone' : 'Releasing it'}</b><span class="ar">${a === 'make' ? 'تابع النقط البنفسجي وهي نازلة.' : 'بص على الدم.'}</span>`; bar.querySelectorAll('button').forEach(x => { x.disabled = true; }); if (a === 'release') s = nx;
      play(t => scene(a, t), a === 'make' ? 2600 : 1900, () => { busy = false; s = nx; if (a === 'make' && !s.cut) scene('', 1); btn(); say(a === 'make' && s.cut ? 'stuck' : a); }); });
    btn(); scene('', 1); say('start');
  };
  /* ---------- ADH ---------- */
  const AW = { '-1': 'المية ما رجعتش للدم، فنزلت بول كتير ومخفف. المريض بيدخل الحمام كتير و<b>عطشان على طول</b>.', 0: 'أغلب المية بترجع للدم، والبول كميته عادية.', 1: 'مية أكتر رجعت للدم: البول <b>قليل ومركّز</b>، والدم بقى <b>أخف</b>، وضغطه أعلى.' };
  KIND.adh = box => {
    const st = shell(box), svg = svgOf(st, '0 0 420 290', 'Kidney tubule and ADH'); let lv = 0, asked = {}, read, t0 = 0;
    const draw = t => { svg.textContent = ''; const r = E.adh(lv);
      const ves = tube(svg, 'M20 44H400', 38, '#F2A09A'); text(svg, 24, 82, 'Blood', 'start', 'fill:' + K.blood); el('path', { d: 'M20 146H318C340 146 344 156 344 184', fill: 'none', stroke: K.ink, 'stroke-width': 52, 'stroke-linecap': 'butt' }, svg); el('path', { d: 'M20 146H318C340 146 344 156 344 184', fill: 'none', stroke: '#FFF7D6', 'stroke-width': 46 }, svg); text(svg, 24, 192, 'Kidney tubule', 'start');
      // beaker: volume from the engine, colour deeper when the same solute sits in less water
      const top = 280 - 9.4 * r.urine; el('rect', { x: 302, y: top, width: 84, height: 280 - top, fill: { '-1': '#FFF3B0', 0: '#EFD349', 1: '#D9A400' }[lv] }, svg); path(svg, 'M298 200V282H390V200', 'none', { 'stroke-width': 4 }); text(svg, 290, 262, 'Urine', 'end');
      for (let i = 0; i < 6; i++) dot(svg, { x: 312 + i % 3 * 32, y: 272 - (i / 3 | 0) * Math.max(9, (280 - top) * .45) }, 4.6, K.food);
      for (let i = 0; i < 6; i++) { const u = (t + i / 6) % 1; dot(svg, { x: 24 + u * 300, y: 138 + i % 3 * 10 }, 4.6, K.food); }
      for (let i = 0; i < 10; i++) { const u = (t + i / 10) % 1, back = [0, 3, 6, 9, 1, 4, 7, 2, 5, 8].indexOf(i) < r.back, x = 24 + u * 300; const up = back ? cl((u - .25 - i * .04) / .22) : 0; dot(svg, up ? { x, y: 150 - 106 * up } : { x, y: 150 - i % 2 * 14 }, 5.6, K.juice); }
      if (lv >= 0) for (let i = 0; i < (lv ? 10 : 4); i++) dot(svg, { x: 30 + ((t * .7 + i / (lv ? 10 : 4)) % 1) * 360, y: 34 + i % 2 * 20 }, 4.6, K.sec);
      [['Water', K.juice, 24], ['Solutes', K.food, 104], ['ADH', K.sec, 196]].forEach(q => { dot(svg, { x: q[2] + 4, y: 232 }, 5.5, q[1]); text(svg, q[2] + 14, 238, q[0], 'start'); }); };
    const set = tabs(box, [['-1', 'Low ADH'], ['0', 'Normal'], ['1', 'High ADH']], x => { lv = +x; draw(.6); if (read) say(); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const ar = d => d ? `<span style="color:${d > 0 ? '#2C6E12' : '#B3202A'}">${I.line(d > 0 ? 'up' : 'down')}</span>` : '=';
    const say = () => { if (lv && !asked[lv]) { read.classList.remove('is-stop'); read.innerHTML = `<b>${lv > 0 ? 'ADH increases' : 'ADH decreases'}. The amount of urine will:</b><div class="bk-opts" style="margin-top:6px"><button type="button" class="bk-pill" data-g="1">Increase</button><button type="button" class="bk-pill" data-g="-1">Decrease</button></div>`; return; }
      const r = E.adh(lv), hit = asked[lv] ? (+asked[lv] === -lv ? 'You called it! ' : 'Look again: ') : ''; read.classList.toggle('is-stop', lv < 0);
      read.innerHTML = `${hit}<b class="v">${r.name || (lv ? 'Water saved' : 'Normal secretion')}</b><div class="bk-adh"><span>Urine amount ${ar(-lv)}</span><span>Urine osmolarity ${ar(lv)}</span><span>Blood osmolarity ${ar(-lv)}</span><span>Blood pressure ${ar(lv)}</span></div><span class="ar">${AW[lv]}</span>`; };
    read.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { asked[lv] = b.dataset.g; say(); } }); set('0'); say(); loop(st, draw, 6500);
  };
  /* ---------- the book's graph ---------- */
  KIND.growth = box => {
    const svg = svgOf(shell(box), '0 0 420 298', 'Rate of height increase against age, females and males'), G = E.GROWTH, X = a => 46 + a * 17.6, Y = v => 252 - v * 10.6; let read;
    const draw = k => { svg.textContent = ''; for (let v = 0; v <= 20; v += 5) { el('path', { d: `M46 ${Y(v)}H398`, stroke: '#22375C', 'stroke-opacity': v ? .18 : 1, 'stroke-width': v ? 1.5 : 3 }, svg); text(svg, 38, Y(v) + 5, v, 'end'); } for (let a = 4; a <= 20; a += 4) text(svg, X(a), 270, a); text(svg, 398, 288, 'Age (years)', 'end'); text(svg, 46, 22, 'Height increase (cm/year)', 'start');
      [['m', '#D82B35', 'Males'], ['f', '#1F6FA8', 'Females']].forEach((q, i) => { el('path', { d: 'M' + G[q[0]].map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L'), fill: 'none', stroke: q[1], 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, svg); el('path', { d: `M296 ${52 + i * 22}h22`, stroke: q[1], 'stroke-width': 4 }, svg); text(svg, 326, 57 + i * 22, q[2], 'start'); });
      ['X', 'Y'].forEach(n => { el('path', { d: `M${X(G[n])} 252V${n === 'X' ? 130 : 178}`, stroke: K.ink, 'stroke-width': k === n ? 4 : 2, 'stroke-dasharray': '5 5' }, svg); const g = el('g', { 'data-p': n, style: 'cursor:pointer' }, svg); el('circle', Object.assign({ cx: X(G[n]), cy: n === 'X' ? 118 : 166, r: 14, fill: k === n ? K.pan : '#fff' }, O), g); text(g, X(G[n]), n === 'X' ? 124 : 172, n); }); };
    const W = { X: ['Point X · about 5 years old', 'طفل: العظم لسه بيطول. أي خلل في <bdi>GH</bdi> هنا هيبان في <b>الطول</b>.'], Y: ['Point Y · about 17 years old', 'معدل الطول قرّب من الصفر. زيادة <bdi>GH</bdi> هنا هتبان في <b>الأطراف وعظام الوش</b>، مش في الطول.'] };
    const set = tabs(box, [['X', 'Point X'], ['Y', 'Point Y']], k => { draw(k); if (read) say(k); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')); const say = k => { read.innerHTML = `<b class="v">${W[k][0]}</b><span class="ar">${W[k][1]}</span>`; };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-p]'); if (g) set(g.dataset.p); }); set('X'); say('X');
  };
  SETS.lobes = { ask: 'Which lobe releases it into the blood?', bins: [['anterior', 'Anterior lobe'], ['posterior', 'Posterior lobe']], items: () => E.HORMONES.map(x => [x[1], x[3]]), why: { anterior: 'من الفص الأمامي (<bdi>adenohypophysis</bdi>)، وهو كمان اللي بيصنعه.', posterior: 'اتصنع في <bdi>hypothalamus</bdi>، واتخزّن وخرج من الفص الخلفي.' } };
  window.PituitaryKit = { gland };
})();
