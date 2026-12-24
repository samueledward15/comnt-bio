/* Comnt Bio Kit · the pituitary gland. Widgets (needs bio-kit.js, hormone-kit.js, pituitary-engine.js, comnt-icons.js):
   data-bk="pit"                    tap a part of the gland
   data-bk="maestro" [data-game]    send a hormone to its target / "who does the maestro send?"
   data-bk="gh"                     age × growth hormone → the figure
   data-bk="neuro"                  made in the hypothalamus, stored in the posterior lobe, released
   data-bk="adh"                    kidney tubule: water back to the blood
   data-bk="growth"                 the book's growth-rate graph with points X and Y */
(function () {
  'use strict';
  const { KIND, el, h, calm } = window.BioKit, { K, O, svgOf, path, tube, text, dot, cl, along, play, loop, shell, tabs, SETS, lab } = window.HormoneKit, E = window.PituitaryEngine, I = window.ComntIcons, A = window.OrganArt;
  const ADENO = '#EF8575', MID = '#EFD349', NEURO = '#C9E6FF', HYPO = '#F6C6BC';
  const P = { // the gland, drawn in a 230 × 280 frame
    hypothalamus: ['M8 30C28 6 74 2 115 4C156 2 202 6 222 30C224 46 206 56 186 54C178 66 160 68 150 64C146 72 143 78 142 84H88C86 76 80 70 72 68C58 72 44 66 42 56C22 58 8 46 8 30Z', HYPO],
    infundibulum: ['M88 84H142C132 104 130 124 134 146H98C100 124 98 104 88 84Z', NEURO],
    posterior: ['M112 146H136C170 150 190 176 188 208C186 240 160 256 134 250C124 246 118 236 117 220Z', NEURO],
    anterior: ['M98 146C52 140 20 172 22 214C24 254 62 274 96 262C106 256 108 240 106 220Z', ADENO],
    middle: ['M98 146H113L118 224C120 240 116 252 106 258C108 244 108 232 106 218Z', MID]
  };
  // tissue: folds and nerve cells in the brain, secretory cells in the anterior lobe, nerve fibres in the posterior lobe
  function texture(g0) {
    const g = el('g', { 'pointer-events': 'none' }, g0), m = A.pen(g, 3);
    m.s('M30 34C44 26 58 30 66 38M88 20C100 14 122 14 134 22M160 40C172 28 190 26 202 34', '#DB9183', 4); [[70, 24], [104, 40], [128, 46], [156, 22], [184, 40]].forEach(p => m.o(p[0], p[1], 4, 4, '#A95B50', 0));
    for (let i = 0; i < 40; i++) { const q = Math.sqrt((i + .5) / 40), a = i * 2.39996, x = 62 + 34 * q * Math.cos(a), y = 208 + 48 * q * Math.sin(a); { m.o(x, y, 6.500, 6, i % 3 ? '#F7ADA0' : '#D9675C', 0); m.o(x, y, 2, 2, '#22375C', 0); } }
    m.s('M28 196C32 174 46 160 66 154', '#FBCFC6', 5); m.s('M108 92C112 112 112 130 118 148C124 176 128 200 128 222M116 92C117 112 118 130 126 150C140 178 146 200 146 226M124 92C122 112 126 132 136 154C156 172 166 194 164 216', '#7FB2DC', 3); [[128, 226], [146, 230], [164, 220]].forEach(p => m.o(p[0], p[1], 5, 5, '#5C93C4', 0));
  }
  function gland(svg, tx, s, on) {
    const g = el('g', { transform: `translate(${tx})scale(${s})` }, svg);
    Object.keys(P).forEach(k => path(g, P[k][0], P[k][1], { 'data-k': k, class: 'bk-gl' + (on === k ? ' is-on' : '') })); texture(g); if (P[on]) path(g, P[on][0], 'none', { stroke: '#7B3FA0', 'stroke-width': 5.5, 'pointer-events': 'none' }); return g;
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
    const L = { hypothalamus: [328, 44, 'Hypothalamus'], infundibulum: [252, 120, 'Infundibulum'], posterior: [302, 214, 'Posterior lobe'], anterior: [110, 186, 'Anterior lobe'], middle: [92, 280, 'Middle lobe'] };
    const draw = () => { svg.textContent = ''; const m = A.pen(svg, 2.6), id = 'ph' + Math.random().toString(36).slice(2, 7); m.o(18, 66, 50, 50, '#fff'); el('circle', { cx: 18, cy: 66, r: 48.500 }, el('clipPath', { id }, svg));
      const hd = el('g', { 'clip-path': `url(#${id})` }, svg), hg = A.pen(el('g', { transform: 'translate(-73 18) scale(.98)' }, hd), 2.600); A.solid(hg, A.S.male, '#F3CFAE', '#E0AE84', ''); hg.f(A.S.hair, '#5B4030', .8); A.put(hd, 'brain', 20, 47, 48); el('ellipse', { cx: 13, cy: 61, rx: 6, ry: 5, fill: '#EF6F5E', stroke: K.ink, 'stroke-width': 2 }, hd); m.o(18, 66, 50, 50, 'none'); el('path', { d: 'M20 60L128 30', fill: 'none', stroke: K.ink, 'stroke-width': 2, 'stroke-dasharray': '4 5' }, svg);
      const g = gland(svg, '100 5', 1, k);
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
      const two = x[4].length > 1, z = two ? 84 : 142, on = t > .8;
      el('circle', { cx: 315, cy: 116, r: 90, fill: on ? K.cell : '#fff', stroke: K.ink, 'stroke-width': 3 }, svg);
      x[4].forEach((n, i) => A.put(svg, n, two ? 276 + 78 * i : 315, 116, z));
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
    const u = ht / 200, g = el('g', { transform: `translate(${x} ${gy}) scale(${u} ${u})` }, svg), m = A.pen(g, 3 / u), skin = '#D9A27A', dark = '#BC8057', hair = '#33241D', B = 1 + (e - 1) * .8;
    const limb = (d, w, col, hi) => { m.s(d, K.ink, w + 6 / u); m.s(d, col, w); if (hi) m.s(d, hi, w * .3); };
    [-1, 1].forEach(s => { // arm, sleeve, hand; leg, shoe
      limb(`M${s * 27} -136C${s * 34} -120 ${s * 38} -104 ${s * 39} -86`, 11, skin); const H = 8.5 * e; m.f(`M${s * (39 - H * .7)} -90C${s * (39 - H)} -78 ${s * (39 - H * .6)} ${-84 + H * 2} ${s * 39} ${-84 + H * 2.1}C${s * (39 + H * .8)} ${-84 + H * 2} ${s * (39 + H)} -78 ${s * (39 + H * .6)} -90Z`, skin); m.s(`M${s * 37} ${-84 + H * 1.1}V${-84 + H * 1.9}M${s * 42} ${-84 + H * 1.1}V${-84 + H * 1.8}`, dark, 1.8);
      limb(`M${s * 25} -139C${s * 30} -130 ${s * 33} -122 ${s * 35} -113`, 16, f);
      limb(`M${s * 11} -84C${s * 13} -60 ${s * 13} -36 ${s * 13} -14`, 17, '#4A6A9E', '#6485B8'); const F = 11 * e; m.f(`M${s * 5} -13H${s * 21}C${s * (13 + F * 1.1)} -10 ${s * (13 + F * 1.6)} ${-6} ${s * (13 + F * 1.6)} 0H${s * 4}Z`, '#fff'); m.s(`M${s * 5} -3H${s * (12 + F * 1.5)}`, '#D82B35', 3);
    });
    m.n('M-24 -146C-10 -150 10 -150 24 -146C29 -140 27 -100 25 -80H-25C-27 -100 -29 -140 -24 -146Z', f); m.n('M12 -148C24 -146 29 -140 27 -112L25 -80H12C16 -104 16 -126 12 -148Z', f === '#fff' ? '#E3E9F0' : '#D9B21F'); m.f('M-24 -146C-10 -150 10 -150 24 -146C29 -140 27 -100 25 -80H-25C-27 -100 -29 -140 -24 -146Z', 'none');
    m.f('M-8 -160V-149C-5 -143 5 -143 8 -149V-160Z', dark, .9);
    const J = -156 + 13 * (e - 1), W = 14 * B; m.o(-20.500, -178, 4.500, 6, skin); m.o(20.500, -178, 4.500, 6, skin); m.f(`M-20 -182C-21 -170 ${-W - 4} ${J - 8} ${-W * .7} ${J - 2}C${-W * .3} ${J + 2} ${W * .3} ${J + 2} ${W * .7} ${J - 2}C${W + 4} ${J - 8} 21 -170 20 -182C20 -204 -20 -204 -20 -182Z`, skin);
    m.f('M-22 -180C-25 -206 -8 -208 2 -206C18 -206 25 -196 22 -180C19 -188 15 -191 10 -192C0 -188 -12 -189 -17 -190C-20 -187 -21 -184 -22 -180Z', hair); [-1, 1].forEach(s => { m.o(s * 8, -178, 2.700, 3.200, K.ink, 0); m.s(`M${s * 4.500} ${-184.500 - (e > 1.05 ? 0 : 1)}C${s * 7} -187 ${s * 10} -187 ${s * 12} -184.500`, hair, 2.2 * e); });
    m.s(`M-1 -176C-3 ${-171 + 2 * (e - 1)} ${-3 * e} ${-168 + 4 * (e - 1)} ${2.500 * e} ${-168 + 4 * (e - 1)}`, dark, 2.4 * e); m.s(`M${-6 * B} ${J - 7.500}C-3 ${J - 4.500} 3 ${J - 4.500} ${6 * B} ${J - 7.500}`, K.ink, 2.4);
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
      path(svg, 'M70 20C130 2 270 2 340 20C332 72 250 80 232 104C224 130 224 150 232 172C296 176 316 214 306 254C296 288 246 300 200 298C152 294 132 268 142 226C148 196 160 184 166 172C172 150 172 130 160 104C140 80 78 70 70 20Z', NEURO);
      path(svg, 'M70 20C130 2 270 2 340 20C334 58 288 72 254 86H142C112 72 76 58 70 20Z', HYPO);
      { const m = A.pen(svg, 3); m.s('M96 34C110 24 126 28 134 36M262 26C278 20 296 26 306 34', '#DB9183', 4); [[110, 46], [290, 46], [258, 60]].forEach(p => { m.s(`M${p[0] - 13} ${p[1] - 6}L${p[0]} ${p[1]}L${p[0] + 12} ${p[1] - 8}M${p[0]} ${p[1]}L${p[0] - 8} ${p[1] + 11}`, '#C67A6D', 3); m.o(p[0], p[1], 5.500, 5.500, '#C67A6D', 0); }); m.s('M178 100C182 130 172 160 160 190C152 220 160 250 170 268M214 100C212 130 220 170 244 186C270 206 274 236 262 262M222 110C222 150 236 172 262 186C288 204 290 230 284 250', '#8DBBE0', 3); }
      const ves = tube(svg, 'M130 296H400', 24, '#F2A09A'); A.rbc(svg, 140, 390, 296, 4, .3, 6); text(svg, 402, 326, 'Blood capillary', 'end', 'fill:' + K.blood);
      text(svg, 352, 40, 'Hypo-', 'start'); text(svg, 352, 58, 'thalamus', 'start'); text(svg, 250, 136, 'Infundibulum', 'start'); text(svg, 320, 218, 'Posterior', 'start'); text(svg, 320, 236, 'lobe', 'start');
      const ax = tube(svg, AX, 15, K.cell2); el('path', { d: AX, fill: 'none', stroke: '#FFF3CF', 'stroke-width': 3 }, svg); path(svg, 'M182 236C168 256 172 284 196 286H232C256 284 256 252 236 238C222 230 192 226 182 236Z', K.cell2);
      path(svg, 'M196 76C184 76 170 70 162 78C168 66 164 58 152 54C166 54 172 48 172 34C180 44 190 46 200 32C202 46 212 48 226 40C220 50 222 58 238 62C224 64 216 70 208 74Z', K.cell2); el('circle', { cx: 195, cy: 58, r: 9.500, fill: '#EFB75A', stroke: K.ink, 'stroke-width': 2.4 }, svg); el('circle', { cx: 196, cy: 58, r: 3.500, fill: K.ink }, svg);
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
      tube(svg, 'M20 44H400', 42, '#F2A09A'); A.rbc(svg, 20, 400, 44, 14, t * .7, 7); text(svg, 24, 86, 'Blood', 'start', 'fill:' + K.blood); A.tubule(svg, 46); text(svg, 24, 206, 'Kidney tubule', 'start');
      // beaker: volume from the engine, colour deeper when the same solute sits in less water
      const top = 280 - 9.4 * r.urine; el('rect', { x: 302, y: top, width: 84, height: 280 - top, rx: 6, fill: { '-1': '#FFF3B0', 0: '#EFD349', 1: '#D9A400' }[lv] }, svg); A.beaker(svg, 300, 388, 204, 282); text(svg, 290, 262, 'Urine', 'end');
      for (let i = 0; i < 6; i++) dot(svg, { x: 312 + i % 3 * 32, y: 272 - (i / 3 | 0) * Math.max(9, (280 - top) * .45) }, 4.6, K.food);
      for (let i = 0; i < 6; i++) { const u = (t + i / 6) % 1; dot(svg, { x: 24 + u * 300, y: 138 + i % 3 * 10 }, 4.6, K.food); }
      for (let i = 0; i < 10; i++) { const u = (t + i / 10) % 1, back = [0, 3, 6, 9, 1, 4, 7, 2, 5, 8].indexOf(i) < r.back, x = 24 + u * 300; const up = back ? cl((u - .25 - i * .04) / .22) : 0; dot(svg, up ? { x, y: 150 - 106 * up } : { x, y: 150 - i % 2 * 14 }, 5.6, K.juice); }
      if (lv >= 0) for (let i = 0; i < (lv ? 10 : 4); i++) dot(svg, { x: 30 + ((t * .7 + i / (lv ? 10 : 4)) % 1) * 360, y: 34 + i % 2 * 20 }, 4.6, K.sec);
      [['Water', K.juice, 24], ['Solutes', K.food, 104], ['ADH', K.sec, 196]].forEach(q => { dot(svg, { x: q[2] + 4, y: 236 }, 5.5, q[1]); text(svg, q[2] + 14, 242, q[0], 'start'); }); };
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
