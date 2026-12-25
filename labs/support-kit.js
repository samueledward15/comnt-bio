/* Comnt Bio Kit · support in plants. Widgets (needs hormone-kit.js, support-engine.js):
   data-bk="cells"     plant cell beside animal cell: which part supports the plant?
   data-bk="scope"     five tissues under the microscope; data-game = guess the tissue
   data-bk="wall"      deposit a substance on a cell wall, then watch the water
   data-bk="stemcut"   section of a young stem (and a trunk): where is each substance?
   data-bk="wind"      herbaceous and woody stems in the wind */
(function () {
  'use strict';
  const { KIND, el, h, calm } = window.BioKit, { K, O, svgOf, path, text, cl, loop, shell, tabs, SETS, lab } = window.HormoneKit, E = window.SupportEngine, A = window.OrganArt, I = window.ComntIcons;
  const CEL = '#3FA08F', LIG = '#D8434B', LIG2 = '#A82C38', CUT = '#EFC22F', SUB = '#8E5F38', LIVE = '#DDF0C0', NUC = '#9A6BB8', SAP = '#BFE0F2', EMPTY = '#FFFBF3', WAT = '#3E9BD6';
  const COL = { cellulose: CEL, lignin: LIG, cutin: CUT, suberin: SUB };
  const rnd = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const f = n => n.toFixed(1);
  /* a sheet of touching cells: jittered hexagons that share their corners */
  function lattice(x0, y0, w, hh, R, seed, jit) {
    const r = rnd(seed), V = {}, out = [], W = Math.sqrt(3) * R, H = 1.5 * R;
    const v = (x, y) => V[Math.round(x * 2) + ',' + Math.round(y * 2)] = V[Math.round(x * 2) + ',' + Math.round(y * 2)] || [x + (r() - .5) * R * jit, y + (r() - .5) * R * jit];
    for (let j = -1; j * H < hh + R; j++) for (let i = -1; i * W < w + W; i++) { const cx = x0 + i * W + (j & 1 ? W / 2 : 0), cy = y0 + j * H, p = []; for (let k = 0; k < 6; k++) { const a = Math.PI / 180 * (60 * k - 30); p.push(v(cx + R * Math.cos(a), cy + R * Math.sin(a))); } out.push({ p, c: [p.reduce((s, q) => s + q[0], 0) / 6, p.reduce((s, q) => s + q[1], 0) / 6] }); }
    return out;
  }
  const shrink = (c, k) => c.p.map(q => [c.c[0] + (q[0] - c.c[0]) * k, c.c[1] + (q[1] - c.c[1]) * k]);
  const soft = p => { const m = p.map((q, i) => { const n = p[(i + 1) % p.length]; return [(q[0] + n[0]) / 2, (q[1] + n[1]) / 2]; }); return 'M' + f(m[p.length - 1][0]) + ' ' + f(m[p.length - 1][1]) + p.map((q, i) => `Q${f(q[0])} ${f(q[1])} ${f(m[i][0])} ${f(m[i][1])}`).join('') + 'Z'; };
  const hard = p => 'M' + p.map(q => f(q[0]) + ' ' + f(q[1])).join('L') + 'Z';
  const P = (g, d, fill, stroke, w) => el('path', { d, fill: fill || 'none', stroke: stroke || 'none', 'stroke-width': w || 0, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  const nuc = (g, x, y, r) => { el('circle', { cx: f(x), cy: f(y), r, fill: NUC }, g); el('circle', { cx: f(x + r * .25), cy: f(y - r * .2), r: r * .35, fill: '#6E4390' }, g); };

  /* ---------- tissues, drawn in a 300 × 300 field ---------- */
  const AN = {};   // points of the drawings that the labels point at
  const near = (L, x, y) => L.reduce((a, q) => Math.hypot(q[0] - x, q[1] - y) < Math.hypot(a[0] - x, a[1] - y) ? q : a);
  const VIEW = {
    parenchyma(g) { const r = rnd(5); el('rect', { width: 300, height: 300, fill: '#9CC77A' }, g); const L = lattice(0, 0, 300, 300, 40, 3, .34); AN.space = near(L.flatMap(c => c.p), 178, 108); AN.thin = null; L.forEach(c => { P(g, soft(shrink(c, 1.03)), LIVE, '#4E8A4A', 2.6); const x = c.c[0], y = c.c[1]; P(g, soft(shrink(c, .7)), '#EAF6D8'); nuc(g, x + (r() - .5) * 34, y + (r() > .5 ? 23 : -23), 5.5); }); const c = L.reduce((a, q) => Math.hypot(q.c[0] - 190, q.c[1] - 205) < Math.hypot(a.c[0] - 190, a.c[1] - 205) ? q : a); AN.thin = [(c.p[0][0] + c.p[1][0]) / 2, (c.p[0][1] + c.p[1][1]) / 2]; },
    collenchyma(g) { const r = rnd(9); el('rect', { width: 300, height: 300, fill: CEL }, g); const N = [], L = lattice(0, 0, 300, 300, 27, 11, .42); AN.corner = near(L.flatMap(c => c.p), 200, 110); L.forEach(c => { P(g, soft(shrink(c, .93)), LIVE, '#1F6A5E', 1.6); const q = [c.c[0] + (r() - .5) * 12, c.c[1] + (r() - .5) * 12]; N.push(q); nuc(g, q[0], q[1], 4.4); }); AN.nuc = near(N, 210, 195).map((v, i) => v + (i ? 2 : 8)); },
    sclerenchyma(g) { el('rect', { width: 300, height: 300, fill: LIG }, g); const L = lattice(0, 0, 300, 300, 24, 19, .36); AN.lig = near(L.flatMap(c => c.p), 205, 110); AN.empty = near(L.map(c => c.c), 210, 195); L.forEach(c => { P(g, hard(c.p), LIG, LIG2, 2); P(g, soft(shrink(c, .74)), 'none', '#EE8C88', 1.6); P(g, soft(shrink(c, .5)), EMPTY, LIG2, 1.8); }); },
    xylem(g) {
      el('rect', { width: 300, height: 300, fill: '#F3D3C9' }, g);
      const ves = (x, w) => { el('rect', { x, y: -6, width: w, height: 312, fill: EMPTY, stroke: LIG, 'stroke-width': 8 }, g); for (let y = 4; y < 300; y += 17) P(g, `M${x + 5} ${y}Q${x + w / 2} ${y + 11} ${x + w - 5} ${y}`, 'none', LIG, 5.5); [95, 232].forEach(y => { P(g, `M${x - 3} ${y}H${x + 11}M${x + w - 11} ${y}H${x + w + 3}`, 'none', LIG2, 6); }); };
      const tr = (x, w, y0) => { [y0, y0 + 196].forEach(y => { P(g, `M${x + w / 2} ${y}C${x + w} ${y + 26} ${x + w} ${y + 40} ${x + w} ${y + 60}V${y + 136}C${x + w} ${y + 156} ${x + w} ${y + 170} ${x + w / 2} ${y + 194}C${x} ${y + 170} ${x} ${y + 156} ${x} ${y + 136}V${y + 60}C${x} ${y + 40} ${x} ${y + 26} ${x + w / 2} ${y}Z`, '#F9E5DC', LIG, 6); for (let i = 42; i < 160; i += 21) el('ellipse', { cx: x + w / 2, cy: y + i, rx: 4.6, ry: 3.4, fill: '#fff', stroke: LIG2, 'stroke-width': 1.8 }, g); }); };
      ves(14, 78); tr(104, 28, -60); tr(138, 28, -150); ves(180, 74); tr(266, 28, -100);
    },
    phloem(g) {
      el('rect', { width: 300, height: 300, fill: '#B9DBA0' }, g);
      const tube = (x, w, y0) => { el('rect', { x, y: -6, width: w, height: 312, fill: '#F0F8E2', stroke: '#3E7F45', 'stroke-width': 4 }, g); for (let i = 0; i < 4; i++) P(g, `M${x + 13 + i * (w - 26) / 3} -6V306`, 'none', '#CBE4B2', 3); [y0, y0 + 128].forEach(y => { el('rect', { x, y, width: w, height: 13, fill: '#6FAE5E', stroke: '#3E7F45', 'stroke-width': 2.5 }, g); for (let i = 0; i < 5; i++) el('circle', { cx: x + 9 + i * (w - 18) / 4, cy: y + 6.5, r: 3.4, fill: '#fff' }, g); }); };
      const comp = (x, y0) => { el('rect', { x, y: -6, width: 27, height: 312, fill: '#CDE9B4', stroke: '#3E7F45', 'stroke-width': 3 }, g); [y0, y0 + 128].forEach(y => { P(g, `M${x} ${y}H${x + 27}`, 'none', '#3E7F45', 3); el('ellipse', { cx: x + 13.5, cy: y + 62, rx: 7, ry: 12, fill: NUC }, g); }); el('ellipse', { cx: x + 13.5, cy: y0 - 62, rx: 7, ry: 12, fill: NUC }, g); };
      tube(18, 70, 70); comp(90, 70); tube(140, 70, 128); comp(212, 128); tube(262, 60, 40);
    }
  };
  const lens = (svg, k, label) => { const id = 'lens' + Math.random().toString(36).slice(2, 8), cp = el('clipPath', { id }, svg); el('circle', { cx: 160, cy: 160, r: 146 }, cp); el('circle', { cx: 160, cy: 160, r: 153, fill: K.ink }, svg); const g = el('g', { 'clip-path': `url(#${id})` }, svg); VIEW[k](el('g', { transform: 'translate(10 10)' }, g)); if (label) LABEL[k].forEach(q => { const a = typeof q[0] === 'string' ? AN[q[0]].map(v => v + 10) : q; lead(svg, a[0], a[1], q[2], q[3], q[4]); }); };
  const lead = (svg, x, y, tx, ty, t) => { P(svg, `M${x} ${y}L${tx - 5} ${ty}`, 'none', K.ink, 2.4); el('circle', { cx: x, cy: y, r: 4, fill: K.ink, stroke: '#fff', 'stroke-width': 1.5 }, svg); t.split('|').forEach((s, i, a) => text(svg, tx, ty + 5 + (i - (a.length - 1) / 2) * 17, s, 'start')); };
  const LABEL = {
    parenchyma: [['space', 0, 330, 82, 'Intercellular|space'], ['thin', 0, 330, 206, 'Thin cellulose|wall']], collenchyma: [['corner', 0, 330, 96, 'Cellulose,|thick corners'], ['nuc', 0, 330, 214, 'Nucleus:|it is alive']],
    sclerenchyma: [['lig', 0, 330, 96, 'Thick lignin|wall'], ['empty', 0, 330, 214, 'Empty: the|cell is dead']], xylem: [[230, 90, 330, 60, 'Vessel, with|lignin rings'], [152, 128, 330, 144, 'Tracheid'], [162, 202, 330, 224, 'Pit: no|lignin here']],
    phloem: [[196, 144, 330, 76, 'Sieve plate'], [176, 200, 330, 150, 'Sieve tube'], [235, 222, 330, 232, 'Companion|cell']]
  };
  const NAME = { parenchyma: 'Parenchyma', collenchyma: 'Collenchyma', sclerenchyma: 'Sclerenchyma', xylem: 'Xylem', phloem: 'Phloem' };
  const TW = {
    parenchyma: ['Simple · living', 'زي <b>درنة البطاطس</b>. جدار رفيع ومرن، وفراغات بين الخلايا.', 'فراغات بين الخلايا وجدار رفيع.'], collenchyma: ['Simple · living', 'زي <b>ساق البقدونس</b>. تخين بالسليلوز بشكل <b>مش منتظم</b>: الأركان أتخن.', 'الأركان أتخن من الجناب، وفيه نواة، يعني حي.'],
    sclerenchyma: ['Simple · non-living', 'زي <b>ثمرة الكمثرى</b>. جدار تخين جدًا باللجنين، وجوّاه فاضي.', 'جدار تخين جدًا والخلية فاضية من جوه.'], xylem: ['Compound · non-living', 'بينقل <b>المية والأملاح</b> من الجذر لفوق، وكمان <b>بيدعم</b> النبات.', 'أوعية واسعة فيها حلقات لجنين.'],
    phloem: ['Compound · living', 'بينقل <b>الغذاء</b> من الورق لباقي النبات.', 'صفايح مخرّمة، وجنبها خلايا مرافقة.']
  };
  KIND.scope = box => {
    const keys = Object.keys(NAME), game = box.hasAttribute('data-game');
    if (!game) { const svg = svgOf(shell(box), '0 0 440 320', 'Plant tissue under the microscope'); const read = h('<div class="bk-read" aria-live="polite"></div>'); const set = tabs(box, keys.map(k => [k, NAME[k]]), k => { svg.textContent = ''; lens(svg, k, true); read.innerHTML = `<b class="v">${NAME[k]}</b> · ${TW[k][0]}<span class="ar">${TW[k][1]}</span>`; }); box.appendChild(read); set('parenchyma'); return; }
    const svg = svgOf(shell(box), '0 0 320 320', 'Which tissue is this?'), panel = box.appendChild(h('<div></div>')); let q, n, ok, cur;
    const next = () => { if (n === 5) { panel.innerHTML = `<p class="bk-sortitem">${ok} / 5</p><div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-new>${I.line('replay')} Play again</button></div>`; return; } cur = q[n++]; svg.textContent = ''; lens(svg, cur); panel.innerHTML = `<p class="bk-ask">Which tissue is this? <span style="opacity:.7">${n} / 5</span></p><div class="bk-opts">${keys.map(k => `<button type="button" class="bk-pill" data-b="${k}">${NAME[k]}</button>`).join('')}</div><div class="bk-read" hidden aria-live="polite"></div>`; };
    const start = () => { q = keys.slice().sort(() => Math.random() - .5); n = ok = 0; next(); };
    panel.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('new' in b.dataset) return start(); if ('next' in b.dataset) return next(); if (b.dataset.b === cur) ok++; else b.classList.add('is-wrong'); panel.querySelectorAll('[data-b]').forEach(x => { x.disabled = true; if (x.dataset.b === cur) x.classList.add('is-right'); }); const r = panel.querySelector('.bk-read'); r.hidden = false; r.innerHTML = `<span class="ar">${TW[cur][2]}</span>`; r.insertAdjacentHTML('afterend', `<div class="bk-bar" style="margin-top:8px"><button type="button" class="bk-pill bk-pill--go" data-next>${n < 5 ? 'Next' : 'See my score'}</button></div>`); });
    start();
  };

  /* ---------- plant cell beside animal cell ---------- */
  const CW = { wall: ['Cell wall', 'عند النبات <b>بس</b>، ومعمول أساسًا من <b>السليلوز</b>. ده أساس الدعامة كلها.'], membrane: ['Cell membrane', 'موجود في الاتنين. رقيق، فمش هو اللي بيدّي الشكل الثابت.'], nucleus: ['Nucleus', 'موجودة في الاتنين.'], vacuole: ['Vacuole', 'كبيرة عند النبات، وصغيرة عند الحيوان.'] };
  KIND.cells = box => {
    const svg = svgOf(shell(box), '0 0 420 270', 'Plant cell and animal cell'); let part;
    const draw = () => { svg.textContent = ''; const on = k => part === k ? K.sec : K.ink, w = k => part === k ? 6 : 3;
      const g = (k, d, fill, x) => el('path', Object.assign({ d, fill, stroke: on(k), 'stroke-width': w(k), 'stroke-linejoin': 'round', 'data-k': k, class: 'bk-gl' }, x), svg);
      g('wall', 'M30 26L176 20Q194 20 194 38L198 200Q198 220 178 220L36 224Q18 224 18 204L14 46Q14 27 30 26Z', part === 'wall' ? CEL : '#7DB04A'); g('membrane', 'M42 42L170 37Q178 37 178 46L181 194Q181 203 172 203L44 207Q35 207 35 197L31 52Q31 42 42 42Z', LIVE); g('vacuole', 'M78 66Q118 54 154 66Q164 118 156 176Q116 190 82 176Q70 120 78 66Z', SAP);
      const chl = (x, y, a) => { const q = el('g', { transform: `translate(${x} ${y}) rotate(${a})`, 'pointer-events': 'none' }, svg); el('ellipse', { rx: 13, ry: 7, fill: '#5E9F3C', stroke: K.ink, 'stroke-width': 2 }, q); P(q, 'M-6 -2H6M-6 2H6', 'none', '#CDE59E', 1.8); }; chl(54, 66, 70); chl(52, 180, 100); chl(120, 50, 0); chl(168, 104, 90); chl(168, 160, 85); chl(122, 194, 0);
      g('nucleus', 'M53 104A16 19 0 1 1 52.900 142A16 19 0 1 1 53 104Z', NUC); el('circle', { cx: 56, cy: 121, r: 6, fill: '#6E4390', 'pointer-events': 'none' }, svg);
      g('membrane', 'M314 28C356 24 398 58 396 112C396 164 366 214 316 214C262 216 232 176 234 124C234 70 266 32 314 28Z', '#F9DDCB'); g('nucleus', 'M314 90A31 31 0 1 1 313.900 152A31 31 0 1 1 314 90Z', NUC); el('circle', { cx: 321, cy: 116, r: 10, fill: '#6E4390', 'pointer-events': 'none' }, svg); g('vacuole', 'M362 82A10 10 0 1 1 361.900 102A10 10 0 1 1 362 82Z', SAP); g('vacuole', 'M270 160A8 8 0 1 1 269.900 176A8 8 0 1 1 270 160Z', SAP);
      text(svg, 106, 256, 'Plant cell'); text(svg, 315, 256, 'Animal cell'); };
    const read = h('<div class="bk-read" aria-live="polite"></div>'), set = tabs(box, Object.keys(CW).map(k => [k, CW[k][0]]), k => { part = k; draw(); read.innerHTML = `<b class="v">${CW[k][0]}</b><span class="ar">${CW[k][1]}</span>`; }); box.appendChild(read);
    svg.addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) set(g.dataset.k); }); set('membrane'); set('wall');
  };

  /* ---------- deposit on the wall ---------- */
  const WN = { none: 'Nothing', cellulose: 'Cellulose', lignin: 'Lignin', cutin: 'Cutin', suberin: 'Suberin' };
  const WW = { none: 'جدار رفيع عادي. المية بتعدّي منه وتخرج للهوا.', cellulose: 'السليلوز <b>منفذ</b>، فالخلية فضلت عايشة. الجدار بقى أقوى، ولسه <b>مرن</b>.', lignin: 'اللجنين اترسّب من <b>جوه</b> وقفل على الخلية. المية ما وصلتلهاش، ف<b>ماتت</b>، وسابت جدار ناشف قوي.', cutin: 'طبقة شمعية على <b>السطح من برا بس</b>. المية بتدخل الخلية من تحت، وما بتخرجش للهوا.', suberin: 'السوبرين قفل خلايا الفلين. هي ماتت، بس بقت <b>سور</b> بيحمي الأنسجة اللي تحتها من فقد المية.' };
  KIND.wall = box => {
    const st = shell(box), svg = svgOf(st, '0 0 420 312', 'A plant cell and the substance deposited on its wall'); let s = 'none', t0 = 0, seen = {}, read;
    const CELL = 'M118 86Q118 76 128 76H292Q302 76 302 86V206Q302 216 292 216H128Q118 216 118 206Z', X = [150, 182, 210, 238, 270];
    const draw = () => { const now = performance.now(), g = calm ? 1 : cl((now - t0) / 900), live = E.living(s) || g < .7, ask = s !== 'none' && !seen[s]; svg.textContent = '';
      el('rect', { x: 0, y: 0, width: 420, height: 66, rx: 14, fill: '#E4F3FB' }, svg); text(svg, 14, 26, 'Air', 'start');
      const inner = el('g', {}, svg); [30, 125, 220, 315].forEach((x, i) => { P(inner, `M${x + 8} 236H${x + 72}Q${x + 80} 236 ${x + 80} 246V322H${x}V246Q${x} 236 ${x + 8} 236Z`, LIVE, '#6C9A55', 2.6); nuc(inner, x + 22 + i * 10, 292, 6); }); text(svg, 412, 230, 'Inner tissue', 'end');
      [-92, 210].forEach(x => { const q = el('g', { transform: `translate(${x} 0)`, opacity: .45 }, svg); P(q, 'M118 86Q118 76 128 76H292Q302 76 302 86V206Q302 216 292 216H128Q118 216 118 206Z', live ? LIVE : EMPTY, K.ink, 3); });
      if (s === 'cellulose') { P(svg, CELL, 'none', K.ink, 8 + 20 * g); P(svg, CELL, 'none', CEL, 4 + 20 * g); [[122, 80], [298, 80], [122, 212], [298, 212]].forEach(q => el('circle', { cx: q[0], cy: q[1], r: 17 * g, fill: CEL }, svg)); }
      P(svg, CELL, live ? LIVE : EMPTY, K.ink, 4);
      if (live) { P(svg, 'M160 104Q212 94 270 104Q282 146 268 190Q212 200 162 188Q150 146 160 104Z', SAP, '#6FA9C9', 2); nuc(svg, 140, 146, 12); }
      if (s === 'lignin' || s === 'suberin') { const w = (s === 'lignin' ? 30 : 20) * g; P(svg, CELL, COL[s], K.ink, 4); if (!live || g < 1) el('rect', { x: 118 + w, y: 76 + w, width: 184 - 2 * w, height: 140 - 2 * w, rx: 10, fill: live ? LIVE : EMPTY, stroke: s === 'lignin' ? LIG2 : '#5F3C20', 'stroke-width': 2.5 }, svg); }
      if (s === 'cutin') { P(svg, `M26 76V${76 - 17 * g}Q80 ${70 - 17 * g} 118 ${76 - 17 * g}Q210 ${68 - 17 * g} 302 ${76 - 17 * g}Q350 ${70 - 17 * g} 394 ${76 - 17 * g}V76Z`, CUT, K.ink, 3); }
      if (!live) text(svg, 210, 153, 'Empty, dead', 'middle', 'font-size:15px');
      if (!ask) { const stop = E.stopsAt(s); X.forEach((x, i) => { const u = calm ? stop : ((now / 3600 + i * .19) % 1) * 1.15, v = Math.min(u, stop), y = 274 - 252 * v, held = u >= stop && stop < 1, fade = u > 1 ? cl(1 - (u - 1) / .15) : 1; el('path', { d: `M${x} ${f(y - 9)}C${x + 3} ${f(y - 4)} ${x + 6.5} ${f(y - 1)} ${x + 6.5} ${f(y + 3)}A6.500 6.500 0 0 1 ${x - 6.5} ${f(y + 3)}C${x - 6.5} ${f(y - 1)} ${x - 3} ${f(y - 4)} ${x} ${f(y - 9)}Z`, fill: WAT, stroke: '#fff', 'stroke-width': 1.6, opacity: fade * (held ? 1 : .95) }, svg); }); }
      if (s !== 'none') lab(svg, 210, s === 'cutin' ? 44 : 54, WN[s], 'middle', 'stroke:none'); };
    const say = () => { if (s !== 'none' && !seen[s]) { read.innerHTML = `<b>${WN[s]} is deposited. Will water reach the air?</b><div class="bk-opts" style="margin-top:6px"><button type="button" class="bk-pill" data-g="1">Yes, it passes</button><button type="button" class="bk-pill" data-g="0">No, it is stopped</button></div>`; return; }
      const x = E.SUB[s], ok = !x || (seen[s] === '1') === x.permeable; read.innerHTML = x ? `<b class="v">${ok ? 'You called it!' : 'Look again:'}</b> ${x.permeable ? 'Permeable' : 'Impermeable'} · deposited from ${x.side} · ${x.living ? 'living' : 'non-living'} cell<span class="ar">${WW[s]}</span>` : `<b class="v">A thin wall</b><span class="ar">${WW.none}</span>`; };
    const set = tabs(box, Object.keys(WN).map(k => [k, WN[k]]), k => { s = k; t0 = performance.now(); if (read) say(); draw(); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    read.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { seen[s] = b.dataset.g; say(); draw(); } }); set('none'); say(); loop(st, draw, 1000);
  };

  /* ---------- section of a stem ---------- */
  const CX = 150, CY = 760, RR = 716;   // the slice belongs to a big circle; d = depth under the surface
  const at = (x, d) => { const a = (x - CX) / RR; return [CX + (RR - d) * Math.sin(a), CY - (RR - d) * Math.cos(a)]; };
  const arc = (d0, d1) => { let s = ''; for (let x = -260; x <= 560; x += 20) { const p = at(x, d0); s += (s ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1]); } for (let x = 560; x >= -260; x -= 20) { const p = at(x, d1); s += 'L' + f(p[0]) + ' ' + f(p[1]); } return s + 'Z'; };
  const curve = c => ({ p: c.p.map(q => at(q[0], q[1])), c: at(c.c[0], c.c[1]) });
  const xyW = d => 58 - (d - 190) * .3, inCap = (x, d) => d > 122 && d < 152 && Math.abs(x - CX) < 66 * Math.sqrt(Math.max(0, 1 - Math.pow((158 - d) / 38, 2))), inPh = (x, d) => d >= 154 && d < 188 && Math.abs(x - CX) < 62, inXy = (x, d) => d >= 190 && d < 268 && Math.abs(x - CX) < xyW(d);
  function young(svg, on) {
    const G = k => el('g', { opacity: on && on !== k ? .22 : 1 }, svg), id = 'sc' + Math.random().toString(36).slice(2, 8), cp = el('clipPath', { id }, svg); el('rect', { x: 0, y: 0, width: 300, height: 330, rx: 16 }, cp); svg = el('g', { 'clip-path': `url(#${id})` }, svg);
    P(G('bg'), arc(0, 340), '#F1F7E4'); const base = G('par'); lattice(-150, 66, 600, 280, 15, 21, .4).forEach(c => { const [x, d] = c.c; if (d < 70) return; const q = curve(c); P(base, soft(shrink(q, 1.02)), LIVE, '#6C9A55', 1.8); });
    const co = G('cellulose'); P(co, arc(26, 72), CEL); lattice(-50, 34, 400, 34, 10, 8, .4).forEach(c => { if (c.c[1] < 29 || c.c[1] > 70) return; P(co, soft(shrink(curve(c), .84)), LIVE, '#1F6A5E', 1.2); });
    const ep = G('cutin'); for (let x = -41; x < 350; x += 21) { const a = [at(x, 7), at(x + 21, 7), at(x + 21, 27), at(x, 27)]; P(ep, hard(a), LIVE, K.ink, 2); const n = at(x + 10, 18); el('circle', { cx: f(n[0]), cy: f(n[1]), r: 3, fill: NUC }, ep); } P(ep, arc(-4, 7), CUT, K.ink, 2);
    const li = G('lignin'); lattice(60, 120, 190, 40, 8.500, 4, .36).forEach(c => { if (!inCap(c.c[0], c.c[1])) return; const q = curve(c); P(li, hard(q.p), LIG, LIG2, 1.4); P(li, soft(shrink(q, .42)), EMPTY); });
    const ph = G('ph'); lattice(70, 158, 170, 30, 8, 6, .5).forEach(c => { if (!inPh(c.c[0], c.c[1])) return; P(ph, soft(shrink(curve(c), .98)), '#B9DBA0', '#3E7F45', 1.5); });
    lattice(80, 190, 150, 78, 7.500, 14, .4).forEach(c => { if (!inXy(c.c[0], c.c[1])) return; const q = curve(c); P(li, hard(q.p), LIG, LIG2, 1); P(li, soft(shrink(q, .45)), '#FBE3DC'); });
    [[112, 206, 11], [140, 204, 12], [170, 206, 12], [194, 208, 9], [124, 230, 10], [152, 232, 11.500], [180, 231, 10], [138, 254, 8.500], [164, 255, 8.500]].forEach(v => { const q = at(v[0], v[1]); el('circle', { cx: f(q[0]), cy: f(q[1]), r: v[2], fill: EMPTY, stroke: LIG, 'stroke-width': 4.5 }, li); });
  }
  function trunk(svg) {
    const id = 'tr' + Math.random().toString(36).slice(2, 8), cp = el('clipPath', { id }, svg); el('rect', { x: 0, y: 0, width: 300, height: 330, rx: 16 }, cp); const g = el('g', { 'clip-path': `url(#${id})` }, svg);
    P(g, arc(0, 340), '#E9C79A'); P(g, arc(78, 118), '#C9DFA6', K.ink, 2); [150, 176, 214, 240, 284].forEach((d, i) => P(g, arc(d, d + (i % 2 ? 7 : 4)), '#C48A54')); for (let x = -190; x < 500; x += 34) { const a = at(x, 124), b = at(x, 338); P(g, `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`, 'none', '#D9AE79', 3); }
    for (let j = 0; j < 6; j++) for (let x = -60 + (j & 1) * 15; x < 370; x += 30) P(g, hard([at(x, j * 13), at(x + 30, j * 13), at(x + 30, j * 13 + 13), at(x, j * 13 + 13)]), '#E7CDA6', SUB, 4.5);
    P(g, arc(0, 78), 'none', K.ink, 2.5);
  }
  const SW = { none: ['Tap a substance', 'ده قطاع عرضي في ساق نبات صغير من ذوات الفلقتين. اختار مادة وشوف مكانها.', []], cutin: ['Cutin', 'على جدر <b>البشرة</b> من <b>برا</b>. أول حاجة بتقابل الهوا.', [[250, 53, 46, 'Cutin'], [240, 66, 88, 'Epidermis']]], cellulose: ['Cellulose', 'في جدر <b>الكولنشيمي</b>، تحت البشرة على طول. بتدّي الساق قوة ومرونة.', [[230, 93, 92, 'Collenchyma']]], lignin: ['Lignin', 'في مكانين: <b>الاسكلرنشيمي</b> اللي زي طاقية فوق الحزمة، و<b>أوعية الخشب</b>.', [[186, 190, 160, 'Scleren-|chyma'], [172, 250, 262, 'Xylem|vessels']]], suberin: ['Suberin', 'مش في الساق الصغيرة. ده <b>جذع شجرة</b>: خلايا فلين مرصوصة زي الطوب.', [[238, 84, 72, 'Cork cells'], [230, 250, 250, 'Wood|(xylem)']]] };
  KIND.stemcut = box => {
    const svg = svgOf(shell(box), '0 0 420 330', 'Transverse section of a stem'), read = h('<div class="bk-read" aria-live="polite"></div>');
    const set = tabs(box, [['cutin', 'Cutin'], ['cellulose', 'Cellulose'], ['lignin', 'Lignin'], ['suberin', 'Suberin']], k => { svg.textContent = ''; if (k === 'suberin') trunk(svg); else young(svg, k === 'none' ? '' : k); SW[k][2].forEach(q => lead(svg, q[0], q[1], 314, q[2], q[3])); if (k === 'none') { lead(svg, 226, 48, 314, 34, 'Outside'); lead(svg, 188, 246, 314, 240, 'Vascular|bundle'); } read.innerHTML = `<b class="v">${SW[k][0]}</b><span class="ar">${SW[k][1]}</span>`; });
    box.appendChild(read); set('none');
  };

  /* ---------- herbaceous and woody stems in the wind ---------- */
  const VW = ['مفيش هوا. الاتنين واقفين، بس كل واحد بطريقته.', 'هوا خفيف: الفول بيتمايل ويرجع مكانه. الشجرة ثابتة.', 'هوا شديد: الفول <b>انحنى ومتكسرش</b>، عشان مرن. الشجرة سندت على الخشب اللي فيها.'];
  KIND.wind = box => {
    const st = shell(box), svg = svgOf(st, '0 0 420 330', 'A bean plant and a tree in the wind'); let w = 0, cur = 0, read;
    const leaf = (g, x, y, a, s) => { const q = el('g', { transform: `translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s})` }, g); P(q, 'M0 0C8 -17 30 -18 42 0C30 18 8 17 0 0Z', '#6FB043', K.ink, 2.6 / s); P(q, 'M4 0H34', 'none', '#CDE59E', 2.2); };
    const draw = () => { const T = performance.now() / 1000; cur += (w - cur) * (calm ? 1 : .08); svg.textContent = ''; const gust = calm ? 0 : cur * 3 * Math.sin(T * 2.3), b = (E.bend('herb', cur) + gust) * Math.PI / 180, tb = E.bend('wood', cur) + (calm ? 0 : cur * .4 * Math.sin(T * 1.6));
      el('rect', { x: 0, y: 206, width: 420, height: 14, rx: 6, fill: '#A9713F' }, svg); if (cur > .1 && !calm) for (let i = 0; i < 4; i++) { const u = (T * (.25 + .15 * cur) + i * .27) % 1, x = -70 + u * 520, y = 26 + i * 38; P(svg, `M${f(x)} ${y}q18 -8 34 0t${20 + 10 * cur} 0`, 'none', '#9CC9E4', 3.5); }
      const pt = u => { const a = b * u; return [96 + 150 * u * Math.sin(a * 1.1), 208 - 150 * u * Math.cos(a * .8)]; }; let d = ''; for (let u = 0; u <= 1.001; u += .1) { const p = pt(u); d += (d ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1]); }
      [[.3, -160, .8], [.42, -22, .9], [.58, -158, .95], [.72, -24, .95], [.86, -150, .85]].forEach(l => { const p = pt(l[0]); leaf(svg, p[0], p[1], l[1] + b * 57 * l[0], l[2]); }); P(svg, d, 'none', K.ink, 11); P(svg, d, 'none', '#8CC152', 5.5); const p = pt(1); leaf(svg, p[0], p[1], -120 + b * 57, .75); leaf(svg, p[0], p[1], -55 + b * 57, .75);
      const g = el('g', { transform: `rotate(${f(tb)} 312 208)` }, svg); P(g, 'M296 208C302 176 300 150 296 118L328 118C324 150 324 176 332 208Z', '#9A6A3F', K.ink, 3); P(g, 'M307 196V172M318 186V156M308 158V138', 'none', '#6E4726', 3); P(g, 'M250 112C230 98 238 68 262 66C262 40 292 26 312 38C334 20 368 34 368 62C392 66 398 98 376 112C362 130 336 126 318 122C296 130 264 128 250 112Z', '#5E9F3C', K.ink, 3); P(g, 'M262 100C274 110 292 108 300 100M326 104C338 112 354 108 362 98M284 62C294 54 306 54 314 62', 'none', '#86BE5C', 4);
      const disc = (x, wood) => { el('circle', { cx: x, cy: 268, r: 30, fill: wood ? SUB : LIVE, stroke: K.ink, 'stroke-width': 3 }, svg); if (wood) { el('circle', { cx: x, cy: 268, r: 24, fill: LIG }, svg); [17, 10, 4].forEach(r => el('circle', { cx: x, cy: 268, r, fill: 'none', stroke: '#F3B0A8', 'stroke-width': 2 }, svg)); } else for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; el('circle', { cx: f(x + 18 * Math.cos(a)), cy: f(268 + 18 * Math.sin(a)), r: 4.6, fill: LIG }, svg); } };
      disc(56, 0); disc(272, 1); [[96, 'Bean', 'little xylem'], [312, 'Tree', 'a lot of xylem']].forEach(q => { text(svg, q[0], 264, q[1], 'start'); text(svg, q[0], 284, q[2], 'start', 'font-weight:600;fill:' + LIG2); }); };
    const say = () => { read.innerHTML = `<b class="v">${['No wind', 'A light wind', 'A strong wind'][w]}</b><span class="ar">${VW[w]}</span>`; };
    const set = tabs(box, [['0', 'No wind'], ['1', 'Light wind'], ['2', 'Strong wind']], x => { w = +x; if (read) say(); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')); set('0'); say(); draw(); loop(st, draw, 1000);
  };

  SETS.alive = { ask: 'Living or non-living cells?', bins: [['1', 'Living'], ['0', 'Non-living']], why: { 1: 'خلاياه <b>حية</b>: جدارها مش مقفول باللجنين ولا السوبرين.', 0: 'خلاياه <b>ميتة</b>: مترسّب فيها لجنين أو سوبرين، والاتنين مش منفذين.' }, items: () => Object.keys(E.TISSUE).map(k => [NAME[k], E.TISSUE[k].living ? '1' : '0']).concat([['Epidermal cells', '1'], ['Cork cells', '0']]) };
  SETS.support = { ask: 'Which substance supports it?', bins: ['cellulose', 'lignin', 'cutin', 'suberin'].map(k => [k, WN[k]]), why: { cellulose: 'قوة <b>ومرونة</b>: سليلوز في الكولنشيمي.', lignin: 'صلابة: لجنين في الاسكلرنشيمي أو الخشب.', cutin: 'على البشرة من برا: كيوتين.', suberin: 'خلايا فلين: سوبرين.' }, items: () => [['Parsley stem', 'cellulose'], ['Petiole of a leaf', 'cellulose'], ['Coat of a bean seed', 'lignin'], ['Shell of a hazelnut', 'lignin'], ['Xylem vessels', 'lignin'], ['Skin of an apple', 'cutin'], ['Leaf of a cactus', 'cutin'], ['Bark of an old pine tree', 'suberin']] };
  window.SupportKit = { VIEW, lens, young, trunk, lattice, lead };
})();
