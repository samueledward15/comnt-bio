/* Comnt Bio Kit · exams. Needs every other kit, organ-art.js, bone-art*.js, exam-core.js and exam-ch1.js … exam-ch4.js.
   data-ch="1" picks the chapter (2 when it is missing).
   data-bk="exam" data-form="A"      a paper: one question on screen, timer, flag, no feedback until it is handed in, then the result by lesson and the review
   data-bk="written" data-form="A"   written questions: write, open the model answer, tick the points you wrote
   Answers and the best mark stay on the device. */
(function () {
  'use strict';
  const { KIND, el, h, seedling } = window.BioKit, { K, svgOf, path, tube, text, lab, dot } = window.HormoneKit, CH = { 1: window.ExamCh1, 2: window.ExamCh2, 3: window.ExamCh3, 4: window.ExamCh4 }, A = window.OrganArt, AU = window.AuxinEngine, I = window.ComntIcons;
  const MIN = 45, esc = s => s, ic = n => I ? I.line(n) : '';
  const store = { get(k) { try { return JSON.parse(localStorage.getItem('comnt:bio:exam:' + k)); } catch (e) { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem('comnt:bio:exam:' + k) : localStorage.setItem('comnt:bio:exam:' + k, JSON.stringify(v)); } catch (e) {} } };
  const pre = box => box.dataset.ch && box.dataset.ch !== '2' ? 'c' + box.dataset.ch : '';
  const num = (s, x, y, n) => { el('circle', { cx: x, cy: y, r: 14, fill: '#fff', stroke: K.ink, 'stroke-width': 3 }, s); text(s, x, y + 6, n); };
  const lead = (s, x1, y1, x2, y2, n) => { el('path', { d: `M${x1} ${y1}L${x2} ${y2}`, stroke: K.ink, 'stroke-width': 2.4, fill: 'none' }, s); num(s, x1, y1, n); };
  /* ---------- figures: no names on them, only the numbers of the question ---------- */
  const at = (s, x, y, k) => el('g', { transform: `translate(${x} ${y}) scale(${k})` }, s), leads = (s, L) => L.forEach((q, i) => lead(s, q[0], q[1], q[2], q[3], q[4] || i + 1));
  const FIG = {
    /* chapter 4 */
    antib(b) { const s = svgOf(b, '0 0 420 270', 'An antibody with four numbered parts'); window.AntibodyKit.abBig(s, 210, 132, .98, {}); leads(s, [[44, 30, 116, 76], [52, 118, 146, 84], [366, 132, 216, 144], [366, 214, 240, 170]]); },
    cells4(b) { const s = svgOf(b, '0 0 420 128', 'Four immune cells, numbered'); ['neutrophil', 'lymphocyte', 'monocyte', 'mast'].forEach((t, i) => { window.WbcKit.wbc(s, t, 58 + i * 102, 50, i === 3 ? .8 : .86); num(s, 58 + i * 102, 111, i + 1); }); },
    wound(b) { const N = window.NaturalKit, s = svgOf(b, '0 0 420 322', 'A wound in the skin with four numbered structures'), id = 'xw' + Math.random().toString(36).slice(2, 7); el('rect', { x: 1, y: 1, width: 418, height: 320, rx: 14 }, el('clipPath', { id }, s)); const g = el('g', { 'clip-path': `url(#${id})` }, s); el('rect', { x: 0, y: 0, width: 420, height: 322, fill: '#E3F1F8' }, g); N.skin(g, { y: 58, cx: 210, cut: 1, swell: .7, red: .8 }); N.vessel(g, 276, 26, .8, 1.3, { n: 8 }); [[172, 160, 20], [226, 172, -30], [196, 196, 60]].forEach(p => window.PlantDefKit.germ(g, p[0], p[1], .8, p[2])); window.WbcKit.wbc(g, 'mast', 336, 178, .76); for (let i = 0; i < 16; i++) N.gran(g, 250 + (i * 37) % 140, 220 + (i * 13) % 20, 3.2); window.WbcKit.wbc(g, 'neutrophil', 122, 206, .6); leads(s, [[396, 150, 366, 170], [24, 224, 48, 276], [24, 168, 98, 200], [396, 28, 340, 64]]); },
    kill(b) { const { P } = window.MuscleKit, { E2 } = window.ReproKit, { mhc, tcell } = window.AcquiredKit, s = svgOf(b, '0 0 420 250', 'A T-cell attacks an infected cell; four numbered parts'), X = 268, Y = 126, R = 78, q = a => [X + Math.sin(a / 57.296) * R, Y - Math.cos(a / 57.296) * R]; [-90, 20, 150].forEach(a => mhc(s, ...q(a), a, .95, true)); E2(s, X, Y, R, null, '#F6E0B0', K.ink, 5); E2(s, X + 16, Y + 2, 28, null, '#C3A9E2', K.ink, 3); P(s, `M${X} ${Y + 2}q6 -14 12 0t12 0t8 -4`, '', '#7B3FA0', 4); [[-24, -42], [28, -48], [36, 48], [-14, 52]].forEach((p, j) => window.WbcKit.vir(s, X + p[0], Y + p[1], .72, j * 20));
      [238, 254, 286, 302].forEach(a => { const p = q(a), z = el('g', { transform: `translate(${p[0]} ${p[1]}) rotate(${a})` }, s); el('rect', { x: -6, y: -7, width: 12, height: 14, fill: '#fff' }, z); [-11, 5].forEach(x => el('rect', { x, y: -8, width: 6, height: 16, rx: 3, fill: '#D8434E', stroke: K.ink, 'stroke-width': 1.8 }, z)); }); tcell(s, 122, Y, 38, 'TC', 90, true); s.querySelectorAll('text').forEach(t => t.remove()); leads(s, [[34, 38, 98, 100], [150, 228, 206, 176], [392, 126, 314, 128], [392, 214, 310, 180]]); },
    /* chapter 3 */
    ovule(b) { const s = svgOf(b, '0 0 420 264', 'An ovule with four numbered parts'); window.FlowerKit.mature(at(s, 0, 14, 1)); leads(s, [[348, 60, 217, 101], [348, 108, 206, 133], [348, 156, 199, 184], [348, 204, 217, 174]]); },
    heart(b) { const s = svgOf(b, '0 0 420 250', 'The lower surface of a fern gametophyte with three numbered parts'); window.AlternKit.heart(at(s, 196, 112, 1.06), 1, {}); leads(s, [[366, 176, 232, 150], [366, 62, 214, 92], [58, 214, 172, 206]]); },
    male(b) { const s = svgOf(b, '0 0 420 330', 'The male genital system, a schematic view with four numbered parts'); window.MaleKit.male(at(s, 30, 2, 1)); leads(s, [[392, 292, 296, 262], [392, 118, 316, 150], [30, 196, 176, 156], [30, 120, 150, 118]]); s.querySelectorAll('text').forEach(t => { if (t.textContent === 'Bladder') t.remove(); }); },
    female(b, w) {
      const s = svgOf(b, '0 0 420 312', w === 'cut' ? 'A contraceptive method, X' : 'The female genital system, a schematic view with four numbered parts'), g = at(s, -10, 0, 1); window.FemaleKit.female(g);
      if (w === 'cut') { [-1, 1].forEach(z => { const q = el('g', { transform: `translate(${220 + z * 92} 57) rotate(${z * -24})` }, g); el('rect', { x: -6, y: -18, width: 12, height: 36, rx: 3, fill: '#fff', stroke: K.ink, 'stroke-width': 2.8 }, q); [-10, 10].forEach(x => el('path', { d: `M${x} -14V14`, stroke: K.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, q)); }); lead(s, 210, 22, 124, 52, 'X'); lead(s, 210, 22, 296, 52, 'X'); return; }
      leads(s, [[388, 200, 346, 148], [210, 24, 122, 54], [92, 210, 172, 108], [92, 274, 190, 266]]);
    },
    womb(b) { const s = svgOf(b, '0 0 420 300', 'The embryo in the uterus with four numbered parts'); window.PregKit.womb(at(s, 196, 142, 1), 0, 0, 1, 5); leads(s, [[52, 26, 160, 44], [44, 128, 137, 112], [372, 176, 266, 166], [372, 96, 279, 126]]); },
    twins(b) { const s = svgOf(b, '0 0 420 290', 'Two embryos in one uterus'); window.TwinKit.twinWomb(s, 210, 134, 1, true); },
    sperm(b) { const s = svgOf(b, '0 0 420 190', 'A sperm with four numbered parts'); window.MaleKit.sperm(s, 408, 96, 1.05, 1, {}); leads(s, [[392, 28, 400, 88], [330, 164, 330, 100], [288, 28, 290, 88], [120, 164, 150, 100]]); },
    /* chapter 1 */
    tissues(b, L) { const g = h('<div class="ex-seeds ex-tissues"></div>'); b.appendChild(g); L.forEach((t, i) => { const f = g.appendChild(h('<figure></figure>')); window.SupportKit.lens(svgOf(f, '0 0 320 320', 'Tissue ' + (i + 1)), t); f.insertAdjacentHTML('beforeend', `<b>${i + 1}</b>`); }); },
    bone(b, o) { const B = window.BoneArt, s = svgOf(b, '0 0 420 ' + o.h, o.alt); B.draw(s, o.sc, { x: o.x, y: o.y, s: o.s, line: o.line || 1.4, col: k => o.col[k] || (o.sc === 'cage' && k === 'cart' ? 'cart' : '') || (o.sc === 'kf' && /^cart/.test(k) ? 'cart' : 'bone') }); o.n.forEach((q, i) => lead(s, q[2], q[3], o.x + q[0] * o.s, o.y + q[1] * o.s, o.tag ? o.tag[i] : i + 1)); },
    sarco(b, w) {
      const M = window.MuscleKit, u = 1.28, cx = 210;
      if (w === 'pair') { const s = svgOf(b, '0 0 420 250', 'A sarcomere in two states, X and Y'); [['X', 1, 62], ['Y', 0, 186]].forEach(q => { M.sarco(s, cx + 14, q[2], 1.12, q[1], { lim: 182, gap: 24 }); num(s, 18, q[2], q[0]); }); path(s, 'M224 112V134M216 126L224 136L232 126', 'none'); return; }
      if (w === 'parts') { const s = svgOf(b, '0 0 420 214', 'A sarcomere with four numbered parts'), G = M.sarco(s, cx, 118, u, 0, { lim: 198, gap: 28 }), t = 118; el('rect', { x: cx - G.ac, y: G.top, width: 2 * G.ac, height: G.bot - G.top, rx: 8, fill: 'none', stroke: K.ink, 'stroke-width': 2.4, 'stroke-dasharray': '5 5' }, s); lead(s, 60, 22, cx - G.z, G.top + 6, 1); lead(s, 138, 22, cx - G.my - 8, t - 42, 2); lead(s, 292, 22, cx + G.my - 24, t - 29, 3); lead(s, cx, 22, cx, G.top, 4); return; }
      const s = svgOf(b, '0 0 420 236', 'The bands of a sarcomere, numbered'), G = M.shade(s, cx, 46, 36, u, 0, { lim: 198 }); M.sarco(s, cx, 134, u, 0, { lim: 198, gap: 22 }); num(s, cx - (G.my + G.z) / 2, 22, 1); num(s, cx, 22, 2); const br = (a, y, n) => { path(s, `M${cx - a} ${y}v7H${cx + a}v-7`, 'none'); num(s, cx, y + 7, n); }; br(G.my, 180, 3); br(G.z, 212, 4);
    },
    junction(b, T, n) { const s = svgOf(b, '0 0 420 282', 'The junction between a nerve ending and a muscle fiber'); window.NmjKit.junction(s, T); (n || []).forEach((q, i) => lead(s, q[0], q[1], q[2], q[3], i + 1)); },
    potential(b, t) { const E = window.NmjEngine, f = g => Array.from({ length: 101 }, (_, i) => [i, g(i)]); FIG.graph(b, { x: [0, 100], y: [-90, 60], yt: [-70, 0, 40], xt: [], xl: 'Time', yl: 'Potential difference (mV)', s: [f(E.nerve), f(E.muscle)], n: [['Nerve', 10, 24], ['Muscle', 74, 24]], v: t, p: [['X', t, 0, 1]] }); },
    trace(b, L, on) {
      const s = svgOf(b, '0 0 420 226', 'Strength of the contraction of a muscle over time'), W = 366 / L.length, Y = v => 184 - v * 122; let d = '';
      L.forEach((k, i) => { const x0 = 40 + i * W; el('rect', { x: x0, y: 26, width: W, height: 158, fill: k[0] === on ? '#FBE28A' : '#fff' }, s); for (let j = 0; j <= 100; j++) { const w = .5 - .5 * Math.cos(j / 100 * 6 * Math.PI), q = Math.min(1, j / 20), v = k[1] === 'spasm' ? .7 * q * q * (3 - 2 * q) : k[1] === 'fatigue' ? w * (1 - (Math.min(2, j / 33.4 | 0) + 1) * .2) : k[1] === 'rest' ? 0 : w; d += (d ? 'L' : 'M') + (x0 + j / 100 * W).toFixed(1) + ' ' + Y(v).toFixed(1); } if (i) el('path', { d: `M${x0} 46V184`, stroke: '#9AA6BC', 'stroke-width': 2, 'stroke-dasharray': '4 6' }, s); });
      el('path', { d, fill: 'none', stroke: '#D82B35', 'stroke-width': 4, 'stroke-linejoin': 'round' }, s); path(s, 'M40 20V184H410', 'none'); L.forEach((k, i) => num(s, 40 + (i + .5) * W, 34, k[0])); text(s, 6, 13, 'Contraction strength', 'start', 'font-size:14px'); text(s, 408, 206, 'Time', 'end', 'font-size:14px');
    },
    photo(b, src, cred) { b.innerHTML = `<figure class="bk-real"><img src="labs/real/${src}.jpg" alt="Photograph for the question"><figcaption>${cred}</figcaption></figure>`; },
    table(b, head, rows) { b.innerHTML = `<table class="ex-table"><thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table>`; },
    flow(b, items) { b.innerHTML = `<div class="ex-flow">${items.map(x => x[0] === '>' ? `<span class="ex-arrow">${x.slice(1) ? `<b>${x.slice(1)}</b>` : ''}${'<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M12 2V26M4 18L12 27L20 18" fill="none" stroke="#22375C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'}</span>` : `<span class="ex-box">${x}</span>`).join('')}</div>`; },
    seeds(b, set, names) {
      const L = set[0][0] === 'left', g = h(`<div class="ex-seeds"></div>`), arrow = `<div class="ex-light${L ? "" : " is-right"}"><svg viewBox="0 0 150 34" aria-hidden="true"><g ${L ? '' : 'transform="translate(150 0) scale(-1 1)"'}><circle cx="18" cy="17" r="9" fill="#EFD349" stroke="#22375C" stroke-width="2.6"/><path d="M18 2V4M18 30V32M3 17H5M31 17H33M8 7L9 8M28 7L27 8M8 27L9 26M28 27L27 26" stroke="#22375C" stroke-width="2.6" stroke-linecap="round"/><path d="M46 12H122V5L142 17L122 29V22H46Z" fill="#EFD349" stroke="#22375C" stroke-width="2.6" stroke-linejoin="round"/></g></svg><span>Light</span></div>`;
      b.innerHTML = arrow; b.appendChild(g);
      set.forEach((c, i) => { const f = g.appendChild(h('<figure></figure>')), s = svgOf(f, '110 40 200 236', 'Seedling ' + (i + 1)); seedling(s, AU.solve({ light: c[0], tip: c[1], cover: c[2] || 'none', disc: c[3] || 'none' }), 0, { mini: true }); f.insertAdjacentHTML('beforeend', `<b>${i + 1}</b><span>${names[i]}</span>`); });
    },
    starling(b, w) {
      const s = svgOf(b, '14 0 406 366', 'Digestive organs, the nerve and the blood vessel of the pancreas'); tube(s, 'M158 316C168 346 262 358 326 338C372 322 356 262 322 232', 17, '#F2A09A'); A.gut(s);
      const d = 'M406 12C412 96 408 160 362 208', da = w === 'cut' ? '74 40 300' : 'none'; [[K.ink, 9], ['#F6D65B', 4.5]].forEach(q => el('path', { d, fill: 'none', stroke: q[0], 'stroke-width': q[1], 'stroke-linecap': 'round', 'stroke-dasharray': da }, s));
      if (w === 'tied') { path(s, 'M286 330L298 360M302 328L282 362', 'none', { 'stroke-width': 5 }); lab(s, 306, 318, 'Tied', 'end'); } else lab(s, 384, 112, 'Cut', 'start', 'fill:' + K.blood);
      lab(s, 396, 18, 'Nerve', 'end'); lab(s, 270, 262, 'Pancreas'); lab(s, 314, 104, 'Stomach'); lab(s, 104, 226, 'Duodenum', 'end'); lab(s, 366, 344, 'Blood', 'start', 'fill:' + K.blood);
    },
    parts(b) {
      const s = svgOf(b, '0 0 420 250', 'Two parts of a gland, P and Q'); path(s, 'M20 22H94M122 22H200'); A.acinus(s, 108, 140, 56, 24, 9, K.cell, 2.6, .32); el('circle', { cx: 108, cy: 140, r: 21, fill: '#fff' }, s); el('rect', { x: 96.5, y: 28, width: 23, height: 100, fill: '#fff' }, s); path(s, 'M95 30V118M121 30V118');
      [[0, 38], [1, 58], [0, 78], [1, 98], [0, 120], [1, 142]].forEach(p => dot(s, { x: 104 + p[0] * 8, y: p[1] }, 4.4, K.juice));
      [[-22, -20], [10, -24], [-34, 6], [0, 4], [34, 0], [-14, 30], [20, 28]].forEach(p => A.cell(s, 304 + p[0], 104 + p[1], 17, K.cell2, '#E3C97A', 2.6, 6)); tube(s, 'M216 206H400', 32, '#F2A09A'); A.rbc(s, 220, 396, 206, 8, .2, 4); [[300, 158], [308, 176], [322, 202], [350, 210], [376, 203]].forEach(p => dot(s, { x: p[0], y: p[1] }, 4.4, K.sec));
      num(s, 34, 140, 'P'); num(s, 382, 104, 'Q'); text(s, 216, 246, 'Blood', 'start', 'fill:' + K.blood);
    },
    cells(b) {
      const s = svgOf(b, '0 0 420 220', 'Two cells with their receptors'); [[112, 1], [308, 2]].forEach(q => { A.cell(s, q[0], 118, 74, '#CFE7A6', '#B4D67F', 3, 22); num(s, q[0] - 84, 34, q[1]); });
      const R = (x, y) => { el('path', { d: `M${x - 13} ${y - 14}V${y}H${x + 13}V${y - 14}`, fill: 'none', stroke: K.ink, 'stroke-width': 11, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s); el('path', { d: `M${x - 13} ${y - 14}V${y}H${x + 13}V${y - 14}`, fill: 'none', stroke: K.pan, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s); };
      R(112, 42); R(308, 88); [[112, 28], [308, 74]].forEach(p => dot(s, { x: p[0], y: p[1] }, 8, K.sec)); el('path', { d: 'M308 14V54M301 47L308 56L315 47', fill: 'none', stroke: K.sec, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
      dot(s, { x: 176, y: 212 }, 6, K.sec); text(s, 188, 218, 'Hormone', 'start');
    },
    pituitary(b) { const s = svgOf(b, '20 0 380 290', 'The pituitary gland with four numbered parts'); window.PituitaryKit.gland(s, '100 5', 1); lead(s, 62, 214, 136, 214, 1); lead(s, 330, 118, 226, 118, 2); lead(s, 356, 220, 262, 220, 3); lead(s, 366, 40, 308, 36, 4); },
    neck(b) {
      const s = svgOf(b, '80 0 260 290', 'The thyroid gland from the back, with numbered parts'), m = A.pen(s, 3); m.f('M194 100H226V284H194Z', '#EE9D8E'); A.trachea(m, 108, 282, true); m.f('M198 96C196 160 200 220 198 286H222C220 220 224 160 222 96Z', '#F2B9AC'); m.s('M205 104V280M215 104V280', '#D98579', 2.4); A.larynx(m, true);
      const BK = 'M186 140C174 118 152 122 148 152C142 190 148 232 168 236C184 236 190 216 190 200ZM234 140C246 118 268 122 272 152C278 190 272 232 252 236C236 236 230 216 230 200Z'; m.n(BK, '#D9574F'); m.c(BK, q => q.t('translate(-5 -4)', z => z.s(BK, '#B23F40', 12))); m.f(BK, 'none'); [[162, 158], [258, 158], [164, 206], [256, 206]].forEach(p => m.o(p[0], p[1], 10, 8, '#EFC23F'));
      lead(s, 104, 182, 152, 182, 1); lead(s, 316, 158, 266, 158, 2); el('path', { d: 'M302 161L264 204', stroke: K.ink, 'stroke-width': 2.4 }, s); lead(s, 316, 262, 236, 262, 3);
    },
    adrenal(b) { const s = svgOf(b, '40 30 340 290', 'A section of the adrenal gland on the kidney, with numbered parts'), KD = 'M84 330C74 262 134 216 206 218C282 218 344 262 338 330Z', m = A.pen(s, 3); m.n(KD, '#B9554F'); m.c(KD, q => q.t('translate(12 -4)', z => z.s(KD, '#96403B', 26))); m.f(KD, 'none'); A.adrenalCut(A.pen(el('g', {}, s), 3)); num(s, 210, 90, '1'); num(s, 210, 166, '2'); num(s, 210, 284, '3'); },
    gut(b) { const s = svgOf(b, '0 0 420 356', 'Digestive organs with four numbers'); A.gut(s, { liver: true }); num(s, 318, 104, '1'); num(s, 134, 290, '2'); num(s, 84, 164, '3'); num(s, 262, 236, '4'); },
    beakers(b) { const s = svgOf(b, '0 0 420 210', 'Two beakers of urine'); [[70, 180, 62, '#FBEFA6', 1], [240, 350, 138, '#D9A100', 2]].forEach(q => { el('rect', { x: q[0] + 2, y: q[2], width: q[1] - q[0] - 4, height: 168 - q[2], fill: q[3], rx: 6 }, s); A.beaker(s, q[0], q[1], 34, 170); text(s, (q[0] + q[1]) / 2, 200, 'Person ' + q[4]); }); },
    graph(b, o) {
      const s = svgOf(b, '0 0 420 270', o.yl + ' against ' + o.xl), x0 = 52, x1 = 404, y0 = 222, y1 = 34, PX = v => x0 + (v - o.x[0]) / (o.x[1] - o.x[0]) * (x1 - x0), PY = v => y0 - (v - o.y[0]) / (o.y[1] - o.y[0]) * (y0 - y1);
      el('rect', { x: x0, y: y1 - 8, width: x1 - x0, height: y0 - y1 + 8, fill: '#fff' }, s); if (o.band) { el('rect', { x: x0, y: PY(o.band[1]), width: x1 - x0, height: PY(o.band[0]) - PY(o.band[1]), fill: '#CFE7A6' }, s); text(s, x1 - 6, PY(o.band[0]) - 6, 'Normal', 'end', 'font-size:13px;fill:#2B6E1F'); }
      o.yt.forEach(v => { el('path', { d: `M${x0} ${PY(v)}H${x1}`, stroke: '#D7DEE8', 'stroke-width': 1.4 }, s); text(s, x0 - 7, PY(v) + 5, v, 'end', 'font-size:14px'); }); o.xt.forEach(v => text(s, PX(v), y0 + 19, v, 'middle', 'font-size:14px'));
      path(s, `M${x0} ${y1 - 10}V${y0}H${x1}`); text(s, 6, 16, o.yl, 'start', 'font-size:14px'); text(s, x1, 262, o.xl, 'end', 'font-size:14px'); if (o.v) el('path', { d: `M${PX(o.v)} ${y0}V${y1}`, stroke: K.ink, 'stroke-width': 2.4, 'stroke-dasharray': '6 6' }, s);
      o.s.forEach((c, i) => el('path', { d: 'M' + c.map(p => `${PX(p[0]).toFixed(1)} ${PY(p[1]).toFixed(1)}`).join('L'), fill: 'none', stroke: i ? '#1F6FA8' : '#D82B35', 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s));
      (o.n || []).forEach((n, i) => text(s, PX(n[1]), PY(n[2]), n[0], 'middle', 'fill:' + (i ? '#1F6FA8' : '#B71F29')));
      (o.p || []).forEach(p => { if (!o.v) el('circle', { cx: PX(p[1]), cy: PY(p[2]), r: 5.5, fill: '#fff', stroke: K.ink, 'stroke-width': 2.6 }, s); const y = o.v ? y1 + 6 : PY(p[2]) + (p[3] < 0 ? -20 : 24); num(s, PX(p[1]), y, p[0]); });
    }
  };
  const figure = (box, f) => { box.innerHTML = ''; box.hidden = !f; if (f) { box.dataset.f = f[0]; FIG[f[0]](box, ...f.slice(1)); } };

  /* ---------- the paper ---------- */
  KIND.exam = box => {
    const X = CH[box.dataset.ch || 2], F = box.dataset.form, SK = pre(box) + F, Q = X.FORMS[F], N = Q.length; box.className = 'bk ex'; let st = store.get(SK) || {}, tick = 0;
    const save = () => store.set(SK, st), left = () => st.end ? Math.max(0, st.end - Date.now()) : null, mmss = ms => { const s = Math.ceil(ms / 1000); return (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); };
    const go = html => { box.innerHTML = html; }, on = (sel, fn) => box.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b)));
    clearInterval(box._t); box._t = setInterval(() => { if (st.on && st.end) { if (!left()) { hand(true); return; } const t = box.querySelector('.ex-time b'); if (t) { t.textContent = mmss(left()); t.parentNode.classList.toggle('is-low', left() < 3e5); } } }, 500);

    function start() {
      go(`<div class="ex-start"><h3>Paper ${F}</h3><ul class="ex-facts"><li><b>${N}</b> questions</li><li><b>${MIN}</b> minutes</li><li><b>${Object.keys(X.LESSONS).length}</b> lessons</li></ul>
        <p class="ar">زي اللجنة: مفيش تصحيح غير لما تسلّم الورقة. تقدر تسيب سؤال وترجع له، وتعلّم على اللي مش متأكد منه.</p>
        ${st.best != null ? `<p class="ex-best">Your best mark: <b>${st.best} / ${N}</b></p>` : ''}
        <div class="bk-bar"><button class="bk-pill bk-pill--go" data-t="1">Start with the timer</button><button class="bk-pill" data-t="0">Start without a timer</button>${st.last ? '<button class="bk-pill" data-r>See my last paper</button>' : ''}</div></div>`);
      on('[data-t]', b => { st = { best: st.best, last: st.last, on: 1, i: 0, a: Array(N).fill(null), f: [], end: +b.dataset.t ? Date.now() + MIN * 6e4 : 0 }; save(); paper(); }); on('[data-r]', () => result(st.last));
    }
    function paper() {
      const q = Q[st.i], done = st.a.filter(x => x != null).length, flag = st.f.includes(st.i);
      go(`<div class="ex-top"><span><b>${st.i + 1}</b> / ${N}</span><span class="ex-bar"><i style="width:${done / N * 100}%"></i></span>${st.end ? `<span class="ex-time">${ic('clock')}<b>${mmss(left())}</b></span>` : ''}<button class="bk-pill ex-flag" aria-pressed="${flag}">${ic('bookmark')}<span>${flag ? 'Marked' : 'Mark'}</span></button></div>
        <div class="ex-q${q.fig ? ' has-fig' : ''}"><div class="ex-fig" hidden></div><div class="ex-body"><p class="ex-stem">${q.q}</p><div class="ex-opts" role="radiogroup" aria-label="Answers">${q.opts.map((o, i) => `<button class="ex-opt" role="radio" aria-checked="${st.a[st.i] === i}" data-o="${i}"><b>${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div></div></div>
        <div class="bk-bar ex-nav"><button class="bk-pill" data-m="-1"${st.i ? '' : ' disabled'}>Previous</button><button class="bk-pill" data-g>All questions</button>${st.i < N - 1 ? '<button class="bk-pill bk-pill--go" data-m="1">Next question</button>' : '<button class="bk-pill bk-pill--go" data-h>Hand in the paper</button>'}</div>`);
      figure(box.querySelector('.ex-fig'), q.fig);
      on('.ex-opt', b => { const v = +b.dataset.o; st.a[st.i] = st.a[st.i] === v ? null : v; save(); box.querySelectorAll('.ex-opt').forEach(x => x.setAttribute('aria-checked', +x.dataset.o === st.a[st.i])); box.querySelector('.ex-bar i').style.width = st.a.filter(x => x != null).length / N * 100 + '%'; });
      on('[data-m]', b => { st.i += +b.dataset.m; save(); paper(); }); on('[data-g]', grid); on('[data-h]', grid);
      on('.ex-flag', () => { st.f = flag ? st.f.filter(x => x !== st.i) : st.f.concat(st.i); save(); paper(); });
    }
    function grid() {
      const e = st.a.filter(x => x == null).length;
      go(`<h3>All questions</h3><div class="ex-grid">${Q.map((q, i) => `<button class="ex-n${st.a[i] != null ? ' is-done' : ''}${st.f.includes(i) ? ' is-flag' : ''}" data-i="${i}" aria-label="Question ${i + 1}${st.a[i] != null ? ', answered' : ', no answer'}${st.f.includes(i) ? ', marked' : ''}">${i + 1}</button>`).join('')}</div>
        <p class="ex-key"><i class="is-done"></i>Answered <i></i>No answer <i class="is-flag"></i>Marked</p><p class="ex-left">${e ? `<b>${e}</b> ${e === 1 ? 'question has' : 'questions have'} no answer yet.` : 'You answered every question.'}</p>
        <div class="bk-bar"><button class="bk-pill" data-b>Back to the paper</button><button class="bk-pill bk-pill--go" data-h>Hand in the paper</button></div>`);
      on('[data-i]', b => { st.i = +b.dataset.i; save(); paper(); }); on('[data-b]', paper); on('[data-h]', () => hand(false));
    }
    function hand(late) { const r = X.mark(F, st.a); st = { best: Math.max(st.best == null ? 0 : st.best, r.right), last: st.a, late: late ? 1 : 0 }; save(); result(st.last, late); }
    function result(ans, late) {
      const r = X.mark(F, ans), p = Math.round(r.right / N * 100), w = X.weak(r);
      go(`<div class="ex-res"><div class="ex-mark"><b>${r.right}<small> / ${N}</small></b><span>${p}%</span></div><div class="ex-say ar">${late ? '<b>الوقت خلص</b>، فالورقة اتسلّمت لوحدها. ' : ''}${p >= 90 ? 'ممتاز! الفصل ده بقى في جيبك. راجع اللي فاتك وخلاص.' : p >= 75 ? 'شغل قوي. فاضل كام نقطة، وهما متحددين تحت.' : p >= 50 ? 'أساسك موجود. ذاكر الدروس المعلّم عليها، وبعدين حل النموذج التاني.' : 'لسه بدري على الامتحان، وده وقته. ابدأ بأضعف درس، وارجع حل تاني.'}${r.empty ? ` سيبت <b>${r.empty}</b> من غير إجابة.` : ''}</div></div>
        <div class="ex-les">${Object.keys(X.LESSONS).map(k => { const b = r.by[k]; return `<div class="${w.includes(k) ? 'is-weak' : ''}"><span>${X.LESSONS[k]}</span><span class="ex-bar"><i style="width:${b.right / b.of * 100}%"></i></span><b>${b.right}/${b.of}</b>${w.includes(k) ? `<a href="#${k}-hook">Study</a>` : '<em></em>'}</div>`; }).join('')}</div>
        <div class="bk-bar"><button class="bk-pill bk-pill--go" data-w${r.right === N ? ' disabled' : ''}>Review my mistakes</button><button class="bk-pill" data-all>Review all</button><button class="bk-pill" data-again>New try</button></div>`);
      const seq = f => Q.map((q, i) => i).filter(f); on('[data-w]', () => review(ans, seq(i => ans[i] !== Q[i].right), 0)); on('[data-all]', () => review(ans, seq(() => 1), 0)); on('[data-again]', start);
    }
    function review(ans, list, n) {
      const i = list[n], q = Q[i], a = ans[i];
      go(`<div class="ex-top"><span>Question <b>${i + 1}</b></span><span class="ex-tag ${a === q.right ? 'is-ok' : a == null ? '' : 'is-no'}">${a === q.right ? 'Correct' : a == null ? 'No answer' : 'Wrong'}</span><a class="ex-from" href="#${q.lesson}-hook">${X.LESSONS[q.lesson]}</a></div>
        <div class="ex-q${q.fig ? ' has-fig' : ''}"><div class="ex-fig" hidden></div><div class="ex-body"><p class="ex-stem">${q.q}</p><div class="ex-opts">${q.opts.map((o, j) => `<div class="ex-opt ${j === q.right ? 'is-ok' : j === a ? 'is-no' : ''}"><b>${'ABCD'[j]}</b><span>${o}</span>${j === a ? '<em>Your answer</em>' : ''}</div>`).join('')}</div><div class="ex-why ar">${q.why}</div></div></div>
        <div class="bk-bar ex-nav"><button class="bk-pill" data-m="-1"${n ? '' : ' disabled'}>Previous</button><button class="bk-pill" data-x>My result</button><button class="bk-pill bk-pill--go" data-m="1"${n < list.length - 1 ? '' : ' disabled'}>Next</button></div>`);
      figure(box.querySelector('.ex-fig'), q.fig); on('[data-m]', b => review(ans, list, n + +b.dataset.m)); on('[data-x]', () => result(ans));
    }
    if (st.on) { if (st.end && !left()) hand(true); else paper(); } else start();
  };

  /* ---------- written questions ---------- */
  KIND.written = box => {
    const X = CH[box.dataset.ch || 2], F = box.dataset.form, SK = 'W' + pre(box) + F, W = X.W[F]; box.className = 'bk ex'; const st = store.get(SK) || { t: {}, o: {}, k: {} }; let n = 0;
    const draw = () => {
      const q = W[n], open = st.o[n], k = st.k[n] || [];
      box.innerHTML = `<div class="ex-top"><span><b>${n + 1}</b> / ${W.length}</span><span class="ex-tag">${X.LESSONS[q[0]]}</span></div><p class="ex-stem">${q[1]}</p>
        <textarea class="ex-write" rows="4" aria-label="Your answer" placeholder="Write your answer here, or on paper"></textarea>
        ${open ? `<div class="ex-model"><h4>Model answer: tick the points you wrote</h4>${q[2].map((p, i) => `<label><input type="checkbox" data-c="${i}"${k.includes(i) ? ' checked' : ''}><span>${p}</span></label>`).join('')}<p class="ex-pts"><b>${k.length}</b> / ${q[2].length} points</p></div>` : ''}
        <div class="bk-bar ex-nav"><button class="bk-pill" data-m="-1"${n ? '' : ' disabled'}>Previous</button>${open ? '' : '<button class="bk-pill bk-pill--go" data-s>Show the model answer</button>'}<button class="bk-pill" data-m="1"${n < W.length - 1 ? '' : ' disabled'}>Next question</button></div>`;
      const ta = box.querySelector('textarea'); ta.value = st.t[n] || ''; const save = () => store.set(SK, st);
      ta.addEventListener('input', () => { st.t[n] = ta.value; save(); }); ['keydown', 'keyup'].forEach(e => ta.addEventListener(e, x => x.stopPropagation()));
      box.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { n += +b.dataset.m; draw(); })); const s = box.querySelector('[data-s]'); if (s) s.addEventListener('click', () => { st.o[n] = 1; save(); draw(); });
      box.querySelectorAll('[data-c]').forEach(c => c.addEventListener('change', () => { st.k[n] = [...box.querySelectorAll('[data-c]:checked')].map(x => +x.dataset.c); save(); box.querySelector('.ex-pts b').textContent = st.k[n].length; }));
    }; draw();
  };
  window.ExamKit = { FIG, figure };
})();
