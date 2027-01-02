/* Comnt Bio Kit · DNA in prokaryotes and eukaryotes. Widgets (needs hormone-kit.js, muscle-kit.js, repro-kit.js, dna1-kit.js, dna3-kit.js, dna4-engine.js):
   data-bk="coli54"    DNA of E. coli, from folded to stretched (to scale)
   data-bk="parts54"   parts of a bacterium, and "Find it"
   data-bk="plas54"    a plasmid enters and is replicated
   data-bk="where54"   DNA in four cells
   data-bk="phase54"   chromatids in the phases of division
   data-bk="charge54"  why histones bind to DNA
   data-bk="pack54"    the steps of packaging
   data-bk="open54"    can the enzyme reach DNA?
   data-bk="lack54"    remove one group of proteins
   window.PackKit = stage, bead, germ54, rosette, fiber */
(function () {
  'use strict';
  const { KIND, el, h } = window.BioKit, I = window.ComntIcons, { K, svgOf, text, shell, tabs, SETS } = window.HormoneKit, { P, readBox, say, slider } = window.MuscleKit, { E2, timeline } = window.ReproKit, E = window.Dna4Engine, { rod2, line, arrowH } = window.ForkKit, helix = window.DnaKit.helix;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = x => Math.max(0, Math.min(1, x)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), n1 = v => (+v).toFixed(1), S7 = 'font-weight:700;font-size:14px', S13 = 'font-weight:700;font-size:13px';
  const R = (g, x, y, w, hh, r, fill, stroke, sw) => el('rect', { x: n1(x), y: n1(y), width: n1(Math.max(0, w)), height: n1(Math.max(0, hh)), rx: r, fill, stroke: stroke || 'none', 'stroke-width': sw || 0 }, g);
  const rot = (g, x, y, a, k) => el('g', { transform: `translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k || 1})` }, g);
  const two = (g, d, c, w) => { P(g, d, '', K.ink, w + 5); P(g, d, '', c, w); };
  const lead = (g, x, y, tx, ty, t, a) => { P(g, `M${n1(x)} ${n1(y)}L${tx} ${ty}`, '', K.ink, 2.2); E2(g, x, y, 3.6, null, K.ink, '#fff', 1.4); t.split('|').forEach((w, i) => text(g, tx + (a === 'end' ? -5 : a === 'middle' ? 0 : 5), ty + (a === 'middle' ? (ty > y ? 16 : -6) : 5) + i * 16, w, a || 'start', S7)); };
  const clip = (svg, f) => { const id = 'mk' + Math.random().toString(36).slice(2, 8); f(el('clipPath', { id }, svg)); return `url(#${id})`; };
  const boxed = (svg, w, hh, fill) => { const c = clip(svg, z => R(z, 2, 2, w - 4, hh - 4, 16)), g = el('g', { 'clip-path': c }, svg); R(g, 2, 2, w - 4, hh - 4, 16, fill); return g; };
  const live = (svg, draw) => { let id = 0; return () => { const me = ++id; let a = 0; const f = now => { if (me !== id || !svg.isConnected) return; if (!a) a = now; if (svg.getBoundingClientRect().width) { svg.textContent = ''; draw(svg, (now - a) / 1000); } requestAnimationFrame(f); }; svg.textContent = ''; draw(svg, calm ? 5 : 0); if (!calm) requestAnimationFrame(f); }; };
  const W8 = 'font-weight:800;font-size:14px', C = { skin: '#F6CFAF', skin2: '#FBE2CC', cord: '#E9929C', plac: '#A9405A', plac2: '#C9647E', cho: '#7DB04A', amn: '#1F6FB5', fluid: '#DCEFFA', wall: '#E98F8A', cav: '#FBE3E0', cell: '#FBE3EA', cell2: '#FFF6E2', red: '#D8434E', blue: '#5B8FC9' };
  const T = (g, x, y, t, a, st, col) => { const q = el('text', { x: n1(x), y: n1(y), 'text-anchor': a || 'start', style: (st || S13) + ';fill:' + (col || K.ink) }, g); q.textContent = t; return q; };
  const pill = (g, x, y, w, t, fill, h) => { R(g, x, y, w, h || 30, 14, fill, K.ink, 2.6); const L = t.split('|'); L.forEach((s, i) => T(g, x + w / 2, y + (h || 30) / 2 + 5 + (i - (L.length - 1) / 2) * 17, s, 'middle', W8)); };


  const big = 'font-weight:800;font-size:20px', YES = '#CDEBD8', NO = '#F8D5CF', at = (g, x, y, k, kx) => el('g', { transform: `translate(${n1(x)} ${n1(y)}) scale(${kx || k} ${k})` }, g);
  const dots = (g, n, i, x, y) => { for (let j = 0; j < n; j++) { E2(g, x + j * 30, y, 12, null, j === i ? '#EFD349' : j < i ? YES : '#fff', K.ink, 2.4); T(g, x + j * 30, y + 5, j + 1, 'middle', S13); } };
  const nuc = (g, x, y, r, c) => { E2(g, x, y, r, null, c || '#C3A9E2', K.ink, 2.2); E2(g, x - r * .3, y - r * .35, r * .26, null, '#fff', '', 0, { opacity: .8 }); };

  const SKY = '#E3F1F8', YB = '#EFD349', BAD = '#D8434E', GREEN = '#2C9B5E', DNA = '#7D6BC4', HIS = '#F4B942', NON = '#6DBE8B', BAC = '#FBE0D6', PLA = '#F59A00', small = innerWidth <= 640;
  const fit = (svg, v) => { if (small) svg.style.setProperty('max-height', v + 'vh', 'important'); };

  /* ---------- drawings ---------- */
  /* a closed DNA ring folded into n lobes */
  const rosette = (cx, cy, rx, ry, n, d) => { let p = ''; const N = n * 34; for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI, w = 1 + .16 * Math.sin(a * 3 + 1) + .1 * Math.sin(a * 2), b = a + .1 * Math.sin(a * 4), A = 1 - d; p += (i ? 'L' : 'M') + n1(cx + rx * (A * Math.cos(b) + d * w * Math.cos(-b * (n - 1)))) + ' ' + n1(cy + ry * (A * Math.sin(b) + d * w * Math.sin(-b * (n - 1)))); } return p + 'Z'; };
  const ringP = (g, x, y, r, c) => { E2(g, x, y, r, null, 'none', K.ink, 9); E2(g, x, y, r, null, 'none', c || PLA, 4.4); };
  const germ54 = (g, x, y, w, hh, o) => { o = o || {}; if (o.flag) [[-12, -14], [0, 0], [12, 14]].forEach(f => { const d = `M${x - w / 2} ${y + f[0]}q-14 -12 -24 ${f[1] / 2}t-24 ${f[1] / 2}`; P(g, d, '', o.hot === 'flag' ? YB : K.ink, o.hot === 'flag' ? 7 : 3.4); if (o.hot === 'flag') P(g, d, '', K.ink, 2.4); }); R(g, x - w / 2, y - hh / 2, w, hh, hh / 2, o.hot === 'mem' ? YB : '#E98F8A', K.ink, 3.4); R(g, x - w / 2 + 7, y - hh / 2 + 7, w - 14, hh - 14, hh / 2 - 7, o.fill || BAC, K.ink, 1.8); };
  /* a nucleosome: a cluster of histones with DNA wrapped around it */
  const bead = (g, x, y, r, dim) => { const q = at(g, x, y, r / 20), a = dim ? { opacity: 1 } : {}; [[-8, -7], [8, -7], [-8, 8], [8, 8]].forEach(c => E2(q, c[0], c[1], 11.5, null, dim ? '#D79E34' : HIS, K.ink, 2.6, a)); [-4, 7].forEach(Y => { const d = `M-20 ${Y - 3}Q0 ${Y + 9} 20 ${Y - 3}`; P(q, d, '', K.ink, 9); P(q, d, '', dim ? '#6456A3' : DNA, 4.6); }); return q; };
  /* a thick fiber of packed nucleosomes */
  const fiber = (g, d, w) => { const o = { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }; P(g, d, '', K.ink, w + 5, o); P(g, d, '', DNA, w, o); P(g, d, '', HIS, w * .44, { 'stroke-linecap': 'round', 'stroke-dasharray': `.1 ${n1(w * .82)}` }); };
  /* the six stages, drawn in a 440 × 200 box with its centre at (220, 100) */
  const stage = (g, i, f) => { f = f == null ? 1 : f;
    if (i === 0) helix(g, 220, 100, 384, 30, 0, DNA, { p: 96 });
    if (i === 1) { const X = j => 54 + j * 55.4, Y = j => 100 + (j % 2 ? 24 : -24), d = 'M14 100' + [0, 1, 2, 3, 4, 5, 6].map(j => `Q${n1(X(j) - 30)} ${Y(j)} ${n1(X(j))} ${Y(j)}`).join('') + 'Q410 76 428 100'; line(g, d, DNA, 4.6); for (let j = 0; j < 7; j++) { const q = cl(f * 2.2 - j * .18); if (q > 0) bead(g, X(j), Y(j), 20 * ease(q)); } }
    if (i === 2) { const B = []; for (let j = 0; j < 52; j++) { const a = j * .92; B.push([24 + j * 7.7, 100 + Math.sin(a) * 40, Math.cos(a)]); } line(g, 'M' + B.map(b => n1(b[0]) + ' ' + n1(b[1])).join('L'), DNA, 3); B.sort((a, b) => a[2] - b[2]).forEach(b => bead(g, b[0], b[1], 15 + b[2] * 2.4, b[2] < -.2)); }
    if (i === 3) { for (let j = 0; j < 7; j++) { const x = 46 + j * 54, t = [70, 26, 52, 12, 44, 24, 66][j]; fiber(g, `M${x - 7} 172C${x - 34} ${t + 50} ${x - 24} ${t} ${x + 1} ${t}S${x + 36} ${t + 50} ${x + 9} 172`, 11); } R(g, 14, 168, 412, 18, 9, NON, K.ink, 3); }
    if (i === 4) { R(g, 14, 90, 412, 20, 10, NON, K.ink, 3); let d = ''; for (let j = 0; j < 21; j++) { const x = 32 + j * 18.8, t = j % 2 ? 1 : -1, a = 62 + (j * 37 % 22); d += (j ? '' : `M${x - 9} 100`) + `C${n1(x - 9)} ${100 + t * a * 1.25} ${n1(x + 9)} ${100 + t * a * 1.25} ${n1(x + 9.8)} 100`; } fiber(g, d, 10); }
    if (i === 5) { [1, -1].forEach(s => { const d = `M${220 + s * 44} 8C${220 + s * 34} 50 ${220 + s * 12} 72 ${220 + s * 12} 92C${220 + s * 12} 116 ${220 + s * 36} 142 ${220 + s * 46} 192`; P(g, d, '', K.ink, 41, { 'stroke-linecap': 'round' }); P(g, d, '', DNA, 35, { 'stroke-linecap': 'round' }); P(g, d, '', '#A99BE0', 27, { 'stroke-dasharray': '5 8', 'stroke-linecap': 'butt' }); }); E2(g, 220, 92, 11, null, NON, K.ink, 3); } };

  /* ---------- E. coli, to scale ---------- */
  const CO = [['Folded inside the cell', 'about 0.1 of the cell', 'الـ DNA مطوي على نفسه مرات كتير، وواخد حوالي <b>عُشر</b> الخلية بس.'], ['Out of the cell', 'a ring', 'لو الخلية اتفتحت، الحلقة بتطلع كلها برّه. شكلها زي صورة الكتاب ص 252.'], ['Stretched, to scale', '1.4 mm', 'الخط ده كله DNA، والنقطة <b>الصغيرة</b> هي البكتيريا. الطول <b>700</b> مرة قد الخلية.']];
  KIND.coli54 = box => {
    const svg = svgOf(shell(box), '0 0 440 290', 'DNA of E. coli beside the cell'), r = readBox(); fit(svg, 38);
    const draw = u => { const i = Math.min(2, Math.floor(u * 2.999)), f = ease(cl((u * 3 - i) * 1.3)); svg.textContent = ''; const g = boxed(svg, 440, 290, SKY); dots(g, 3, i, 26, 26); T(g, 426, 32, CO[i][0], 'end', W8);
      if (i === 0) { germ54(g, 220, 156, 330, 130); two(g, rosette(220, 156, 52, 42, 9, .36), DNA, 3); T(g, 220, 252, 'E. coli cell: 2 micron', 'middle', W8); }
      if (i === 1) { const k = mix(1, .3, f); two(g, rosette(220, 158, mix(52, 184, f), mix(42, 100, f), 9, mix(.36, .4, f)), DNA, 3); germ54(g, 220, 158, 330 * k, 130 * k); }
      if (i === 2) { const n = 5, y0 = 82, H = 30, tot = f * n; for (let j = 0; j < n; j++) { const q = cl(tot - j); if (q <= 0) continue; const L = j % 2 === 0, x0 = L ? 30 : 410, x1 = x0 + (L ? 1 : -1) * 380 * q; P(g, `M${x0} ${y0 + j * H}H${n1(x1)}`, '', DNA, 3); if (q >= 1 && j < n - 1) P(g, `M${x1} ${y0 + j * H}a15 15 0 0 ${L ? 1 : 0} 0 ${H}`, '', DNA, 3); } R(g, 218, 240, 3, 2, 1, BAD); E2(g, 219.5, 241, 12, null, 'none', BAD, 2.6); T(g, 240, 246, 'the cell, 2 micron', 'start', W8); T(g, 20, 66, 'DNA: 1.4 mm = 1400 micron', 'start', W8); T(g, 420, 274, `1400 ÷ 2 = ${E.ratio()} times`, 'end', big); } say(r, CO[i][0], CO[i][1], CO[i][2]); };
    const t = timeline(box, 'Folded', 'Stretched', 'DNA of a bacterium', draw, 9000); box.appendChild(r); t.reset();
  };

  /* ---------- parts of a bacterium ---------- */
  const PT = { dna: ['Main DNA', 'a closed ring', 'لولب مزدوج <b>طرفيه ملحومين</b> في بعض، ومن غير غشاء نووي حواليه.'], pnt: ['Point of attachment', 'replication starts here', 'DNA ماسك في الغشاء عند <b>نقطة واحدة</b>، ومنها بيبدأ التضاعف.'], pla: ['Plasmid', 'small ring, no proteins', 'حلقة DNA <b>صغيرة</b> زيادة، مش مرتبطة ببروتينات. ممكن تلاقي واحد أو أكتر، أو ولا واحد.'], mem: ['Plasma membrane', 'around the cell', 'الغشاء البلازمي. بيحيط بالخلية <b>كلها</b>، مش بالـ DNA.'], flag: ['Flagella', 'for movement', 'الأسواط، للحركة. مالهاش علاقة بالـ DNA.'] };
  KIND.parts54 = box => {
    const svg = svgOf(shell(box), '0 0 440 280', 'The parts of a bacterium'), bar = box.appendChild(h('<div class="bk-bar"></div>')), r = readBox(), keys = Object.keys(PT), SH = { dna: 'DNA', pnt: 'Point', pla: 'Plasmid', mem: 'Membrane', flag: 'Flagella' }; let sel = 'dna', game = null; fit(svg, 38);
    keys.forEach(k => bar.appendChild(h(`<button type="button" class="bk-pill" data-k="${k}">${SH[k]}</button>`))); bar.appendChild(h(`<button type="button" class="bk-pill bk-pill--go" data-g>${I.line('target')} Find it</button>`)); box.appendChild(r);
    const draw = () => { svg.textContent = ''; const g = boxed(svg, 440, 280, SKY), H = k => sel === k; germ54(g, 246, 160, 340, 168, { flag: 1, hot: sel }); P(g, 'M210 83Q206 100 212 116', '', K.ink, 7); P(g, 'M210 83Q206 100 212 116', '', H('dna') ? YB : DNA, 3); two(g, rosette(212, 166, 84, 54, 9, .36), H('dna') ? YB : DNA, 3.6); E2(g, 210, 84, H('pnt') ? 11 : 8, null, H('pnt') ? YB : GREEN, K.ink, 3); ringP(g, 344, 140, 18, H('pla') ? YB : PLA); ringP(g, 356, 190, 13, H('pla') ? YB : PLA); T(g, 426, 34, sel ? PT[sel][0] : 'Tap the part', 'end', big);
      [['mem', 300, 238, 26], ['mem', 246, 86, 18], ['flag', 50, 160, 34], ['dna', 212, 166, 62], ['pnt', 210, 84, 19], ['pla', 344, 140, 27], ['pla', 356, 190, 22]].forEach(z => { const q = el('g', { 'data-o': z[0], tabindex: 0, role: 'button', 'aria-label': game ? 'part' : PT[z[0]][0], class: 'bk-gl' }, g); el('circle', { cx: z[1], cy: z[2], r: z[3], fill: 'transparent', 'data-n': 1 }, q); });
      bar.querySelectorAll('[data-k]').forEach(b => { b.setAttribute('aria-pressed', !game && b.dataset.k === sel); b.hidden = !!game; }); };
    const info = () => say(r, PT[sel][0], PT[sel][1], PT[sel][2]), ask = () => { if (!game.q.length) { r.innerHTML = `<b class="v">${game.ok} / ${game.n} from the first try</b>`; game = null; draw(); return; } r.innerHTML = `<b>Find it (${game.n - game.q.length + 1} / ${game.n}):</b> ${PT[game.q[0]][0]}`; };
    const tap = p => { if (!game) { sel = p; draw(); info(); return; } const w = game.q[0]; if (p === w) { if (!game.miss) game.ok++; game.miss = 0; game.q.shift(); sel = w; draw(); ask(); } else { game.miss = 1; svg.classList.add('is-bad'); setTimeout(() => svg.classList.remove('is-bad'), 400); say(r, 'Not this one', '', `دوّر تاني على <bdi dir="ltr"><b>${PT[w][0]}</b></bdi>.`); } };
    svg.addEventListener('click', e => { const z = e.target.closest('[data-o]'); if (z) tap(z.dataset.o); }); svg.addEventListener('keydown', e => { const z = e.target.closest('[data-o]'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(z.dataset.o); } });
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) { sel = b.dataset.k; draw(); info(); } else { const q = keys.slice().sort(() => Math.random() - .5); game = { q, n: q.length, ok: 0, miss: 0 }; sel = null; draw(); ask(); } }); draw(); info();
  };

  /* ---------- a plasmid ---------- */
  const PL = [['No plasmid', 'بكتيريا فيها DNA الأساسي بس.'], ['A plasmid enters', 'العلماء دخّلوا فيها بلازميد <b>صناعي</b>.'], ['Both are replicated', 'لما الخلية تضاعف DNA الأساسي، بتضاعف <b>أي بلازميد</b> عندها في نفس الوقت.'], ['Two cells, two plasmids', 'كل خلية جديدة خدت نسخة. بعد شوية هيبقى فيه <b>ملايين</b> النسخ من البلازميد.']];
  KIND.plas54 = box => {
    const svg = svgOf(shell(box), '0 0 440 280', 'Replication of a plasmid'), r = readBox(); fit(svg, 38);
    const draw = u => { const i = Math.min(3, Math.floor(u * 3.999)), f = ease(cl((u * 4 - i) * 1.3)); svg.textContent = ''; const g = boxed(svg, 440, 280, SKY); dots(g, 4, i, 26, 26); T(g, 426, 32, PL[i][0], 'end', W8);
      if (i < 2) { germ54(g, 220, 160, 220, 110); two(g, rosette(186, 160, 42, 32, 8, .36), DNA, 3); if (i === 1) ringP(g, mix(470, 276, f), mix(70, 160, f), 17); }
      if (i === 2) { const w = mix(220, 330, f), d = mix(0, 84, f); germ54(g, 220, 160, w, 110); [-1, 1].forEach(s => { two(g, rosette(220 + s * d - mix(34, 22, f), 160, 42, 32, 8, .36), DNA, 3); ringP(g, 220 + s * d + mix(56, 42, f), 160, 17); }); }
      if (i === 3) { const d = mix(84, 106, f), w = mix(166, 196, f); [-1, 1].forEach(s => { germ54(g, 220 + s * d, 160, w, 110); two(g, rosette(220 + s * d - 24, 160, 42, 32, 8, .36), DNA, 3); ringP(g, 220 + s * d + 46, 160, 17); }); }
      R(g, 20, 250, 14, 14, 3, DNA, K.ink, 2); T(g, 41, 262, 'Main DNA', 'start', S13); R(g, 130, 250, 14, 14, 3, PLA, K.ink, 2); T(g, 151, 262, 'Plasmid', 'start', S13); say(r, PL[i][0], '', PL[i][1]); };
    const t = timeline(box, 'One cell', 'Two cells', 'A plasmid is replicated', draw, 10000); box.appendChild(r); t.reset();
  };

  /* ---------- where is the DNA ---------- */
  const WH = { bac: ['Bacterium', 'prokaryote', 'حلقة في <b>السيتوبلازم</b>، ومفيش غشاء نووي. ومعاها ساعات بلازميد.'], amo: ['Amoeba', 'eukaryote', 'خلية واحدة برضه، بس DNA جوه <b>نواة</b> ومنظّم في كروموسومات. يعني <b>حقيقية النواة</b>.'], yea: ['Yeast', 'eukaryote with plasmids', 'فطر من حقيقيات النواة، ومع ذلك اتثبت إن فيه <b>بلازميدات</b>.'], pla: ['Plant cell', 'DNA in three places', 'كروموسومات في النواة، وكمان DNA في <b>الميتوكوندريا والبلاستيدات</b>، شبه DNA البكتيريا.'] };
  const nucl = (g, x, y, r0, n) => { E2(g, x, y, r0, null, '#F1ECFA', K.ink, 3.4); for (let j = 0; j < (n || 4); j++) { const a = j * 2.4 + .5, d = r0 * .48; const q = rot(g, x + Math.cos(a) * d, y + Math.sin(a) * d, j * 50, r0 / 52); two(q, 'M-14 -5Q-5 9 4 -1T16 3', DNA, 5); } };
  KIND.where54 = box => {
    const svg = svgOf(shell(box), '0 0 440 290', 'Where DNA is found in four cells'), r = readBox(); fit(svg, 38);
    const draw = k => { svg.textContent = ''; const g = boxed(svg, 440, 290, SKY);
      if (k === 'bac') { germ54(g, 220, 160, 270, 130); two(g, rosette(190, 160, 64, 44, 9, .36), DNA, 3.4); ringP(g, 298, 160, 18); lead(g, 190, 116, 160, 62, 'Circular DNA', 'middle'); lead(g, 300, 142, 322, 62, 'Plasmid', 'middle'); }
      if (k === 'amo') { P(g, 'M70 150C62 100 100 108 116 84C132 48 168 46 176 84C196 92 214 54 240 50C276 46 270 92 298 96C340 84 386 108 366 142C352 164 384 190 360 216C330 240 306 206 280 226C262 262 214 262 204 232C178 214 160 250 124 242C88 232 108 196 92 186C76 176 74 168 70 150Z', '#CFE3F5', K.ink, 3.6); E2(g, 120, 170, 15, null, '#fff', K.ink, 2); E2(g, 330, 180, 11, null, '#E9B38C', K.ink, 2); nucl(g, 216, 156, 48, 5); lead(g, 252, 130, 352, 66, 'Nucleus', 'middle'); }
      if (k === 'yea') { E2(g, 200, 170, 112, 92, '#FFF1CC', K.ink, 4); E2(g, 332, 112, 42, 36, '#FFF1CC', K.ink, 4); P(g, 'M282 132L302 122', '', '#FFF1CC', 22); nucl(g, 182, 170, 54, 4); ringP(g, 208, 196, 9); ringP(g, 166, 142, 8); lead(g, 214, 200, 330, 236, 'Plasmid', 'middle'); lead(g, 150, 128, 84, 54, 'Nucleus', 'middle'); }
      if (k === 'pla') { R(g, 36, 62, 368, 214, 22, '#DFF0CF', K.ink, 5); R(g, 46, 72, 348, 194, 16, '#F2FAE8', K.ink, 2); R(g, 196, 92, 180, 74, 26, '#D5ECF8', K.ink, 2.4); nucl(g, 116, 166, 50, 5); [[226, 220, 46, 24, '#8CC152'], [332, 212, 40, 20, '#F2A66B']].forEach((m, j) => { E2(g, m[0], m[1], m[2], m[3], m[4], K.ink, 3); ringP(g, m[0] - 14, m[1], 7, DNA); ringP(g, m[0] + 14, m[1], 7, DNA); }); T(g, 226, 259, 'Chloroplast', 'middle', S13); T(g, 332, 249, 'Mitochondrion', 'middle', S13); T(g, 116, 236, 'Nucleus', 'middle', S13); }
      T(g, 426, 32, WH[k][1], 'end', W8); say(r, WH[k][0], WH[k][1], WH[k][2]); };
    const set = tabs(box, [['bac', 'Bacterium'], ['amo', 'Amoeba'], ['yea', 'Yeast'], ['pla', 'Plant cell']], draw); box.appendChild(r); set('bac');
  };

  /* ---------- phases ---------- */
  KIND.phase54 = box => {
    const svg = svgOf(shell(box), '0 0 440 280', 'Chromatids in the phases of division'), r = readBox(); fit(svg, 36); let k = 'mitosis', rg = null; const A = '#5B8FC9', B = '#E0607A';
    const draw = () => { const i = rg ? +rg.value : 0, n = E.chromatids(k, i), two2 = n === 2, one = k === 'meiosis2'; svg.textContent = ''; const g = boxed(svg, 440, 280, SKY), S = .74;
      if (i < 3) E2(g, 130, 146, i === 2 ? 92 : 100, i === 2 ? 116 : 100, '#FFF6E2', K.ink, 4); else { E2(g, 130, 92, 78, 56, '#FFF6E2', K.ink, 4); E2(g, 130, 206, 78, 56, '#FFF6E2', K.ink, 4); } if (i === 0) E2(g, 130, 146, 72, null, '#F1ECFA', K.ink, 2, { 'stroke-dasharray': '8 7' }); if (i === 1 || i === 2) [-1, -.35, .35, 1].forEach(x => P(g, `M130 ${i === 2 ? 40 : 52}Q${130 + x * 78} 146 130 ${i === 2 ? 252 : 240}`, '', '#B9C3D3', 2));
      const ch = (x, y, c) => rod2(g, x, y, c, two2, S); if (i < 2) { if (one) ch(130, 146, A); else if (k === 'meiosis1') { ch(i ? 130 : 112, i ? 114 : 146, A); ch(i ? 130 : 148, i ? 178 : 146, B); } else { ch(i ? 104 : 96, i ? 146 : 128, A); ch(i ? 156 : 160, i ? 146 : 168, B); } } else { const t = i === 2 ? 84 : 92, b = i === 2 ? 208 : 206; if (one) { ch(130, t, A); ch(130, b, A); } else if (k === 'meiosis1') { ch(130, t, A); ch(130, b, B); } else { ch(108, t, A); ch(152, t, B); ch(108, b, A); ch(152, b, B); } }
      T(g, 426, 34, E.PH[i], 'end', big); T(g, 340, 84, 'One chromosome', 'middle', W8); rod2(g, 340, 140, A, two2, 1.25); pill(g, 250, 200, 180, `${n} chromatid${n > 1 ? 's' : ''}|${n} DNA molecule${n > 1 ? 's' : ''}`, two2 ? YB : YES, 56);
      say(r, E.PH[i], two2 ? 'duplicated chromatids' : 'single chromatid', k === 'meiosis1' ? 'في الميوزي الأول الكروموسوم كله بيتحرك، فبيفضل <b>كروماتيدتين</b> في كل الأطوار.' : two2 ? 'الكروماتيدتين لسه ماسكين في بعض: <b>جزيئين</b> DNA في الكروموسوم.' : 'الكروماتيدتين انفصلوا. كل واحدة بقت <b>daughter chromosome</b> فيها جزيء واحد.'); };
    const set = tabs(box, [['mitosis', 'Mitosis'], ['meiosis1', 'Meiosis I'], ['meiosis2', 'Meiosis II']], v => { k = v; draw(); }); rg = slider(box, 'Prophase', 'Telophase', 'Phase of division', { min: 0, max: 3, value: 1 }); rg.addEventListener('input', draw); box.appendChild(r); set('mitosis');
  };

  /* ---------- charge ---------- */
  KIND.charge54 = box => {
    const svg = svgOf(shell(box), '0 0 440 290', 'Why histones bind to DNA'), r = readBox(); fit(svg, 38); let k = 'his'; const go = {};
    const sign = (g, x, y, s) => { E2(g, x, y, 11, null, s > 0 ? '#fff' : BAD, K.ink, 2.4); P(g, s > 0 ? `M${x - 5} ${y}h10M${x} ${y - 5}v10` : `M${x - 5} ${y}h10`, '', s > 0 ? '#1F7A45' : '#fff', 3.2); };
    const draw = u => { const f = ease(cl(u * 1.25)), hs = k === 'his', bind = E.binds(-1, hs ? 1 : 0); svg.textContent = ''; const g = boxed(svg, 440, 290, SKY); T(g, 20, 34, 'DNA', 'start', W8); helix(g, 220, 92, 396, 26, 0, DNA, { p: 88 }); for (let j = 0; j < 9; j++) sign(g, 43 + j * 44, 127, -1);
      const y = hs ? mix(236, 176, f) : mix(236, 186, Math.sin(Math.PI * f)), x = hs ? 220 : 220 + f * 70; if (hs) { [[-46, 4], [46, 4], [0, 6]].forEach(c => E2(g, x + c[0], y + c[1], 42, 28, HIS, K.ink, 3.4)); T(g, x, y + 20, 'Histone', 'middle', W8); [-66, -22, 22, 66].forEach(a => sign(g, x + a, y - 15, 1)); } else { P(g, `M${n1(x - 70)} ${n1(y + 8)}q-6 -38 36 -32q36 -18 64 2q42 -2 38 30q-6 32 -62 26q-66 8 -76 -26Z`, '#CBD3DF', K.ink, 3.4); T(g, x, y + 12, 'No charge', 'middle', W8); }
      if (bind && f > .9) { [-66, -22, 22, 66].forEach(a => P(g, `M${220 + a} ${y - 28}V139`, '', GREEN, 4)); } pill(g, 236, 14, 190, bind ? (f > .9 ? 'Bound strongly' : 'Attracted') : 'Not attracted', bind ? YES : NO, 30); say(r, bind ? 'Opposite charges attract' : 'No attraction', '', hs ? 'الفوسفات في DNA شحنته <b>سالبة</b>. والهستونات فيها <b>أرجينين وليسين</b> كتير، ودول أطرافهم <b>موجبة</b>. فبيمسكوا في بعض جامد.' : 'بروتين من غير الشحنة الموجبة مالوش حاجة <b>تشدّه</b> للفوسفات.'); };
    const set = tabs(box, [['his', 'Histone'], ['neu', 'Other protein']], v => { k = v; if (go.t) go.t.reset(); }); go.t = timeline(box, 'Far', 'Near', 'A protein moves to DNA', draw, 5000); box.appendChild(r); set('his');
  };

  /* ---------- packaging ---------- */
  const PK = ['الـ DNA في خلية واحدة من جسمك، لو اتفرد طوله حوالي <b>2 متر</b>.', 'DNA اتلف حوالين مجموعات <b>هستونات</b>: خرز في خيط. الطول قلّ حوالي <b>10 مرات</b>.', 'خيط الخرز نفسه <b>اتلف</b> على شكل لولب.', 'اللولب عمل <b>حلقات</b>، ومثبتة في مكانها ببروتينات تركيبية <b>غير هستونية</b>. ده الكروماتين.', 'الحلقات اتضغطت أكتر في بعض: <b>كروماتين مكثّف</b>.', 'الشكل اللي بنشوفه وقت <b>الانقسام</b>. حوالي <b>100 ألف</b> مرة أقصر.'];
  const LEN = ['2 m', '20 cm', '', '', '', 'about 0.02 mm'];
  KIND.pack54 = box => {
    const svg = svgOf(shell(box), '0 0 440 310', 'The steps of DNA packaging'), r = readBox(); fit(svg, 40);
    const draw = u => { const i = Math.min(5, Math.floor(u * 5.999)), t = cl(u * 6 - i), f = ease(cl(t * 3)); svg.textContent = ''; const g = boxed(svg, 440, 310, SKY), put = (j, k, o, ff) => { const q = el('g', { opacity: n1(o * 10) / 10, transform: `translate(220 156) scale(${(k * (j === 5 ? .9 : 1)).toFixed(3)}) translate(-220 -100)` }, g); stage(q, j, ff); };
      if (i > 0 && f < 1) put(i - 1, mix(1, .45, f), 1 - f, 1); put(i, i === 0 ? 1 : mix(1.5, 1, f), i === 0 ? 1 : f, i === 1 ? cl(t * 1.6) : 1); dots(g, 6, i, 26, 26); T(g, 426, 32, E.STEPS[i], 'end', W8);
      const pr = E.PROT[i]; if (pr !== 'none') { E2(g, 26, 290, 9, null, i < 3 ? HIS : NON, K.ink, 2.6); T(g, 42, 295, pr, 'start', S13); } if (LEN[i]) pill(g, 262, 268, 164, LEN[i], YB, 32); say(r, E.STEPS[i], i === 1 ? 'about 10 times shorter' : i === 5 ? 'about 100 000 times shorter' : '', PK[i]); };
    const t = timeline(box, 'DNA', 'Chromosome', 'Packaging of DNA', draw, 18000); box.appendChild(r); t.reset();
  };

  /* ---------- can the enzyme reach it ---------- */
  KIND.open54 = box => {
    const svg = svgOf(shell(box), '0 0 440 290', 'Can replication enzymes reach DNA?'), r = readBox(); fit(svg, 38); let i = 5;
    const run = live(svg, (s, t) => { const ok = E.reach(i), g = boxed(s, 440, 290, SKY); stage(at(g, 0, 44, 1), i, 1); const c = (t % 4) / 4, x = ok ? mix(36, 404, c) : mix(400, 318, Math.abs(Math.sin(t * 2.2))), y = ok ? 130 : 210; const ex = i === 5 ? mix(400, 306, Math.abs(Math.sin(t * 2.2))) : x, ey = i === 5 ? 120 : i === 4 ? mix(262, 232, Math.abs(Math.sin(t * 2.2))) : i === 1 ? 144 + Math.cos((ex - 54) / 55.4 * Math.PI) * -24 : y; if (i === 1) P(g, `M36 ${252}H${n1(ex)}`, '', '#F59A00', 6); E2(g, i === 4 ? 300 : ex, ey, 27, 23, '#7FC6EC', K.ink, 3.4); T(g, i === 4 ? 300 : ex, ey + 5, 'D', 'middle', W8); if (i === 1) T(g, 426, 244, 'new strand', 'end', S13); T(g, 20, 32, E.STEPS[i], 'start', W8); pill(g, 300, 14, 126, ok ? 'Can reach' : 'Can’t reach', ok ? YES : NO, 32); E2(g, 30, 274, 9, null, '#7FC6EC', K.ink, 2.4); T(g, 46, 279, 'D: replication enzyme', 'start', S13); });
    const set = tabs(box, [['5', 'Chromosome'], ['4', 'Condensed'], ['1', 'Nucleosomes']], v => { i = +v; run(); say(r, E.reach(i) ? 'DNA can be copied' : 'DNA can’t be copied now', '', E.reach(i) ? 'التكثيف اتفك لحد <b>خيط من النيوكليوسومات</b>، فالإنزيم وصل للـ DNA واشتغل.' : 'DNA مضغوط جوه، فالإنزيمات <b>ماتوصلوش</b>. لازم يتفك الأول، على الأقل لحد خيط من النيوكليوسومات.'); }); box.appendChild(r); set('5');
  };

  /* ---------- one group is missing ---------- */
  const LK = { his: ['No histones', 'No nucleosomes', 'DNA فضل خيط <b>طويل</b>، ومفيش أول خطوة في التكثيف. مش هيدخل في النواة.'], str: ['No structural non-histones', 'Loops aren’t fixed', 'النيوكليوسومات موجودة، بس الحلقات مالهاش حاجة <b>تثبّتها</b>، فمفيش كروماتين مكثّف.'], reg: ['No regulatory non-histones', 'No control', 'الشكل سليم، بس مفيش اللي يحدد الشفرة <b>هتتستخدم</b> في عمل RNA والبروتينات ولا لأ.'] };
  KIND.lack54 = box => {
    const svg = svgOf(shell(box), '0 0 440 290', 'Packaging without one group of proteins'), r = readBox(); fit(svg, 38);
    const draw = k => { svg.textContent = ''; const g = boxed(svg, 440, 290, SKY); if (k === 'his') { E2(g, 220, 136, 86, null, '#F1ECFA', K.ink, 4); two(g, rosette(220, 130, 200, 106, 13, .42), DNA, 2.6); pill(g, 176, 120, 88, 'Nucleus', '#F1ECFA', 28); }
      if (k === 'str') { const q = at(g, 0, 36, 1); for (let j = 0; j < 5; j++) { const x = 50 + j * 84; const z = rot(q, x, 100, [-50, 35, -20, 60, 10][j], .92); fiber(z, 'M-28 52C-54 0 -30 -56 0 -54S40 0 14 48', 11); } }
      if (k === 'reg') { stage(at(g, -62, 34, .94), 5); [['Gene 1', 84], ['Gene 2', 146], ['Gene 3', 208]].forEach(q => { R(g, 252, q[1] - 22, 166, 44, 22, '#fff', K.ink, 3); T(g, 268, q[1] + 5, q[0], 'start', W8); T(g, 404, q[1] + 6, 'on or off?', 'end', W8, BAD); }); T(g, 336, 40, 'Which code is used?', 'middle', W8); }
      pill(g, 90, 244, 260, LK[k][1], NO, 34); say(r, LK[k][0], '', LK[k][2]); };
    const set = tabs(box, [['his', 'No histones'], ['str', 'No structural'], ['reg', 'No regulatory']], draw); box.appendChild(r); set('his');
  };

  SETS.pe54 = { ask: 'Prokaryotes or eukaryotes?', bins: [['p', 'Prokaryotes'], ['e', 'Eukaryotes'], ['b', 'Both']], why: { p: '<b>أوليات النواة</b>: DNA دايرة في السيتوبلازم.', e: '<b>حقيقيات النواة</b>: كروموسومات جوه نواة.', b: '<b>الاتنين</b>.' }, items: () => [['DNA is free in the cytoplasm', 'p'], ['DNA is organized in chromosomes', 'e'], ['Nostoc', 'p'], ['Paramecium', 'e'], ['DNA is a double helix', 'b'], ['Plasmids are found in some of them', 'b'], ['Replication starts at one point only', 'p'], ['Histones shorten the DNA molecule', 'e']] };
  SETS.hn54 = { ask: 'Which proteins?', bins: [['h', 'Histones'], ['s', 'Structural non-histones'], ['r', 'Regulatory non-histones']], why: { h: '<b>هستونات</b>: صغيرة وموجبة، وبتعمل النيوكليوسومات.', s: '<b>تركيبية غير هستونية</b>: التنظيم الفراغي والحلقات.', r: '<b>تنظيمية غير هستونية</b>: الشفرة تشتغل ولا لأ.' }, items: () => [['Rich in arginine and lysine', 'h'], ['Fix the loops in position', 's'], ['Decide if the DNA code is used or not', 'r'], ['Shorten DNA about ten times', 'h'], ['Organize DNA in the space of the nucleus', 's'], ['Bind strongly to phosphate groups', 'h'], ['Shorten DNA about 100 000 times', 's']] };
  SETS.cd54 = { ask: 'DNA molecules in each chromosome?', bins: [['2', 'Two'], ['1', 'One']], why: { 2: '<b>كروماتيدتين</b> = جزيئين.', 1: '<b>كروماتيدة واحدة</b> = جزيء واحد.' }, items: () => [['Metaphase of mitosis', '2'], ['Anaphase of mitosis', '1'], ['Anaphase of meiosis I', '2'], ['Telophase of meiosis II', '1'], ['Metaphase of meiosis II', '2'], ['Telophase of meiosis I', '2'], ['Daughter chromosome', '1']] };
  window.PackKit = { stage, bead, germ54, rosette, fiber, ringP, nucl };
})();
