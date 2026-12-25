/* Comnt Bio Kit · asexual reproduction, part 1. Widgets (needs hormone-kit.js, muscle-kit.js, repro-engine.js):
   data-bk="division"  mitosis and meiosis, with counters of chromosomes and DNA
   data-bk="vital"     stop a vital process: the individual or the species?
   data-bk="moreoff"   which of the two makes more offspring?
   data-bk="clones"    identical offspring when the environment changes
   data-bk="amoeba"    binary fission in good conditions, a cyst in bad ones
   data-bk="yeast"     budding in yeast: separates or stays in a colony
   data-bk="hydra"     budding in Hydra, from the interstitial cells
   data-bk="sizes"     size and DNA of the cells before and after */
(function () {
  'use strict';
  const { KIND, el, h, calm } = window.BioKit, { K, svgOf, text, shell, tabs, SETS } = window.HormoneKit, { P, readBox, say, slider, leadL } = window.MuscleKit, E = window.ReproEngine;
  const C = { cyt: '#D5E7F6', cyt2: '#AFCFEA', cyt3: '#8DB6D9', nuc: '#8E6BBF', nuc2: '#C3A9E2', water: '#EAF5FB', dry: '#F3E3C8', coat: '#C08A45', coat2: '#E7C48E', yeast: '#F7E3AE', yeast2: '#E9C873', hyd: '#A9D08A', hyd2: '#D3EBBF', hyd3: '#6FA552', red: '#D9574D', blue: '#3F7FC1' };
  const cl = x => Math.max(0, Math.min(1, x)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), n1 = v => (+v).toFixed(1), W6 = 'font-weight:600;opacity:.75';
  const G = (p, x, y, s, o) => el('g', { transform: `translate(${n1(x)} ${n1(y)}) scale(${(s == null ? 1 : s).toFixed(3)})`, opacity: o == null ? 1 : o }, p);
  const E2 = (g, x, y, rx, ry, fill, stroke, w, extra) => el('ellipse', Object.assign({ cx: n1(x), cy: n1(y), rx: n1(rx), ry: n1(ry == null ? rx : ry), fill, stroke: stroke || 'none', 'stroke-width': w || 0 }, extra), g);
  const bg = (svg, w, hh, fill) => el('rect', { x: 2, y: 2, width: w - 4, height: hh - 4, rx: 16, fill }, svg);
  const smooth = p => { const n = p.length, m = i => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2], a = m(n - 1); let d = `M${n1(a[0])} ${n1(a[1])}`; for (let i = 0; i < n; i++) { const b = m(i); d += `Q${n1(p[i][0])} ${n1(p[i][1])} ${n1(b[0])} ${n1(b[1])}`; } return d + 'Z'; };
  const goBtn = (box, t) => { const b = box.appendChild(h(`<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go">${t}</button></div>`)).querySelector('button'); return b; };
  // slider + Play. draw(t) with t from 0 to 1
  function timeline(box, a, b, label, draw, ms) {
    const inp = slider(box, a, b, label, { min: 0, max: 100, value: 0 }), btn = goBtn(box, 'Play'); let id = 0;
    const set = t => { inp.value = Math.round(t * 100); draw(t); }, stop = () => { id++; btn.textContent = 'Play'; };
    inp.addEventListener('input', () => { stop(); draw(inp.value / 100); });
    btn.addEventListener('click', () => { if (btn.textContent === 'Stop') return stop(); const me = ++id; let t = inp.value >= 100 ? 0 : inp.value / 100, last = 0; if (calm) { set(1); return; } btn.textContent = 'Stop'; const f = n => { if (me !== id || !btn.isConnected) return; if (last) t += Math.min(80, n - last) / ms; last = n; set(Math.min(1, t)); if (t < 1) requestAnimationFrame(f); else stop(); }; requestAnimationFrame(f); });
    return { reset: () => { stop(); set(0); } };
  }

  /* ---------- an Amoeba ---------- */
  const wob = (a, k, seed) => 1 + k * (.17 * Math.sin(3 * a + seed) + .12 * Math.sin(5 * a + seed * 2.3) + .06 * Math.sin(8 * a + seed));
  const blob = (r, k, seed, ex) => { const p = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, q = r * wob(a, k, seed); p.push([Math.cos(a) * q * (ex || 1), Math.sin(a) * q]); } return p; };
  const cassini = (r, pinch, k, seed) => { const c = pinch, p = []; let A = 0; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, s = Math.sin(2 * a), q = Math.sqrt(Math.max(0, c * c * Math.cos(2 * a) + Math.sqrt(Math.max(0, 1 - c ** 4 * s * s)))); A += q * q / 2 * Math.PI * 2 / 72; p.push([a, q]); } const f = r * Math.sqrt(Math.PI / A); return p.map(([a, q]) => { const w = q * f * wob(a, k * cl((q - .3) / .6), seed); return [Math.cos(a) * w, Math.sin(a) * w]; }); };
  function body(g, pts, r, seed, pin) { const up = r * .1 * (1 - cl((pin || 0) * 1.6 - .6));
    const d = smooth(pts); P(g, d, C.cyt, K.ink, Math.max(2.4, r * .055)); P(g, smooth(pts.map(q => [q[0] * .86, q[1] * .84])), C.cyt2);
    P(g, smooth(pts.map(q => [q[0] * .7 - r * .05, q[1] * .62 - up])), '#C4DDF1');
  }
  const grains = (g, r, seed, n, ox) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + seed, q = r * (.25 + .5 * ((i * .37 + seed * .1) % 1)); E2(g, (ox || 0) + Math.cos(a) * q, Math.sin(a) * q * .86, r * (.025 + .012 * (i % 3)), null, C.cyt3); } };
  const nucleus = (g, x, y, r) => { E2(g, x, y, r, null, C.nuc2, K.ink, Math.max(1.6, r * .16)); E2(g, x + r * .12, y + r * .1, r * .42, null, C.nuc); E2(g, x - r * .35, y - r * .4, r * .22, r * .14, '#fff', '', 0, { opacity: .7 }); };
  const vac = (g, x, y, r, food) => { E2(g, x, y, r, null, food ? '#E9D6A5' : '#F3FAFE', food ? '#A98544' : '#6C9CC4', Math.max(1.3, r * .16)); if (food) { E2(g, x - r * .2, y, r * .3, r * .24, '#7FA34A'); E2(g, x + r * .3, y + r * .2, r * .22, null, '#A98544'); } };
  function amoeba(g, r, seed, o) { o = o || {}; const k = o.k == null ? 1 : o.k; body(g, blob(r, k, seed, 1.06), r); grains(g, r, seed, 12); vac(g, -r * .45, r * .22, r * .15); vac(g, r * .42, r * .3, r * .15, 1); nucleus(g, r * .02, -r * .12, r * .24); }

  const AM = {
    good: [[0, 'Parent cell', 'خلية واحدة، وهي <b>الكائن كله</b>. الظروف كويسة: مية وأكل.'], [.12, 'The nucleus divides by mitosis', 'النواة الأول! بتنقسم <b>ميتوزي</b>، وكل نواة رايحة ناحية.'], [.42, 'The cell divides', 'السيتوبلازم بيتخصر من النص.'], [.85, 'Two new individuals', 'اتنين <b>متساويين</b>. والأم؟ <b>اختفت</b>: بقت هي الاتنين.']],
    bad: [[0, 'Unsuitable conditions', 'المية بتنشف. الأميبا بتلم نفسها وتبقى <b>كورة</b>.'], [.16, 'It secretes a chitinous coat (cyst)', 'غلاف <b>كيتيني</b> حواليها يحميها.'], [.34, 'Repeated binary fission inside', 'بتنقسم <b>كذا مرة جوا</b> الحويصلة: 2، 4، 8.'], [.7, 'The conditions improve', 'المية رجعت! جدار الحويصلة <b>بيتمزق</b>.'], [.82, 'Many young Amoebae', 'طلعوا <b>كتير</b> وصغيرين. لحد ما كانت الظروف وحشة ماحدش خرج.']]
  };
  KIND.amoeba = box => {
    const svg = svgOf(shell(box), '0 0 440 300', 'Reproduction of Amoeba'), r = readBox(); let c = 'good';
    const drops = (g, o) => { for (const q of [[34, 40, 5], [92, 24, 8], [48, 232, 8], [118, 274, 5], [300, 28, 5], [404, 60, 8], [416, 170, 5], [366, 262, 8], [24, 140, 4]]) E2(g, q[0], q[1], q[2], null, '#fff', '#BBD9EC', 1.6, { opacity: o }); };
    const cracks = (g, o) => { if (o > .02) ['M18 190l30 -14l22 16', 'M410 250l-30 -20l8 -28l-34 -12', 'M380 230l-38 16', 'M400 40l-26 24l10 24', 'M40 262l30 -22l34 10'].forEach(d => P(g, d, '', '#D2B68A', 3.4, { opacity: o })); };
    const draw = t => {
      svg.textContent = '';
      if (c === 'good') {
        bg(svg, 440, 300, C.water); drops(svg, 1); const s = E.fission(t), g = G(svg, 220, 146), R = 74, u = ease(s.nucleus), v = ease(s.cell);
        if (s.individuals === 1) { const pin = .35 * u + .647 * v; body(g, cassini(R, Math.min(.997, pin), 1 - .35 * v, 1.3), R, 1.3, pin); const d = mix(0, 26, u) + 38 * v; grains(g, 48, 1, 9, -d * .9); grains(g, 48, 4, 9, d * .9); vac(g, -24 - 22 * v, 24, 10); vac(g, 28 + 58 * v, 20, 10, 1); if (u > 0 && u < .8) { P(g, `M${n1(-d)} -8Q0 ${n1(-26 + 14 * u)} ${n1(d)} -8M${n1(-d)} -8Q0 ${n1(10 - 14 * u)} ${n1(d)} -8`, '', C.nuc, 2); } nucleus(g, -d, -8, 17); if (u > .02) nucleus(g, d, -8, 17); }
        else { const e = ease(cl((t - .85) / .15)); amoeba(G(g, -78 - 22 * e, 0), 52, 1.3); amoeba(G(g, 78 + 22 * e, 0), 52, 3.4); }
      } else {
        const s = E.cyst(t), im = ease(cl((t - .7) / .06)); bg(svg, 440, 300, C.dry); el('rect', { x: 2, y: 2, width: 436, height: 296, rx: 16, fill: C.water, opacity: im }, svg); cracks(svg, 1 - im); drops(svg, im);
        const g = G(svg, 220, 150), rd = ease(s.round), co = ease(s.coat), o = ease(s.out), op = s.rupture;
        if (co > 0) { const R = 88, a0 = -Math.PI / 2 + op * .62, a1 = 1.5 * Math.PI - op * .62, pt = (a, q) => n1(Math.cos(a) * q) + ' ' + n1(Math.sin(a) * q), arc = q => op > 0 ? `M${pt(a0, q)}A${q} ${q} 0 1 1 ${pt(a1, q)}` : `M0 ${-q}A${q} ${q} 0 1 1 -.1 ${-q}Z`; const w = 15 * co; E2(g, 0, 0, R, null, '#FBF1DD', '', 0, { opacity: co * (1 - .6 * op) }); P(g, arc(R), '', K.ink, w + 6, { opacity: co }); P(g, arc(R), '', C.coat, w, { opacity: co }); P(g, arc(R + 2.5), '', C.coat2, w * .4, { opacity: co }); }
        if (s.inside === 1) amoeba(g, mix(72, 66, rd), 1.3, { k: 1 - .93 * rd });
        else { const n = s.inside, Q = { 2: [[-32, 0], [32, 0]], 4: [[-29, -29], [29, -29], [-29, 29], [29, 29]], 8: [[0, -50], [38, -31], [50, 10], [28, 47], [-18, 51], [-49, 20], [-43, -26], [1, 3]] }[n], rr = { 2: 34, 4: 27, 8: 19 }[n], T = [[-20, -118], [70, -112], [150, -80], [168, 30], [120, 105], [-160, 60], [-150, -70], [-85, -122]]; Q.forEach((q, i) => { const e = n === 8 ? ease(cl(o * 1.7 - i * .1)) : 0; const x = mix(q[0], T[i][0], e), y = e ? (1 - e) * (1 - e) * q[1] + 2 * e * (1 - e) * -96 + e * e * T[i][1] : q[1], X = e ? (1 - e) * (1 - e) * q[0] + 2 * e * (1 - e) * 0 + e * e * T[i][0] : x; amoeba(G(g, X, y), rr, i + 1, { k: .12 + .8 * e }); }); }
        if (t > .24 && t < .74) leadL(svg, 220 - 80, 150 - 36, 100, 60, 'Coat|(cyst)');
      }
      const L = AM[c]; let i = 0; L.forEach((q, j) => { if (t >= q[0]) i = j; }); say(r, L[i][1], '', L[i][2]);
    };
    const go = {}, set = tabs(box, [['good', 'Suitable conditions'], ['bad', 'Unsuitable conditions']], k => { c = k; if (go.t) go.t.reset(); }); go.t = timeline(box, 'Start', 'End', 'Time', draw, 6500); box.appendChild(r); set('good');
  };

  /* ---------- the two cell divisions ---------- */
  const chrom = (g, x, y, k, two, rot, s) => { const col = k % 2 ? C.red : C.blue, L = k < 2 ? 17 : 10, q = el('g', { transform: `translate(${n1(x)} ${n1(y)}) rotate(${rot || 0}) scale(${s || 1})` }, g), arm = dx => { const d = two ? `M${dx * 5.5} ${-L}Q${dx * 1.4} 0 ${dx * 5.5} ${L}` : `M2 ${-L}Q-2.5 0 2 ${L}`; P(q, d, '', K.ink, 8.6); P(q, d, '', col, 5); }; if (two) { arm(-1); arm(1); } else arm(0); E2(q, two ? 0 : -.4, 0, two ? 3.4 : 2.6, null, '#FFF3B8', K.ink, 1.4); };
  const cellO = (g, x, y, rx, ry) => { E2(g, x, y, rx, ry || rx, '#FCE9E4', K.ink, 3.4); E2(g, x, y, rx * .88, (ry || rx) * .88, '#FFF7F3'); };
  const DN = { mitosis: ['4 كروموسومات: زوجين. الأزرق من طرف والأحمر من الطرف التاني.', 'كل كروموسوم بقى <b>كروماتيدتين</b>، يعني 2 <bdi>DNA</bdi>. العدد لسه 4.', 'الكروموسومات واقفة صف في نص الخلية.', 'الكروماتيدتين <b>انفصلوا</b>، وكل واحدة بقت كروموسوم.', 'خليتين، كل واحدة <b>4 زي الأم</b> بالظبط، ونفس المعلومات الوراثية.'], meiosis: ['نفس الخلية: 4 كروموسومات.', 'التضاعف بيحصل <b>هنا كمان</b>، مرة واحدة بس.', 'الفرق هنا: كل <b>زوج متماثل</b> واقف جنب بعضه.', 'الأزواج انفصلت: <b>نص العدد</b>. بس كل كروموسوم لسه فيه 2 <bdi>DNA</bdi>.', 'الكروماتيدات انفصلت: <b>4 خلايا</b>، كل واحدة فيها نص العدد. دي الجاميتات.'] };
  KIND.division = box => {
    const svg = svgOf(shell(box), '0 0 440 268', 'Cell division'), r = readBox(); let type = 'mitosis', i = 0;
    const draw = () => {
      svg.textContent = ''; bg(svg, 440, 268, '#F4F1FA'); const y = 112, s = E.stage(type, i);
      if (i < 2) { cellO(svg, 220, y, 86, 82); [[-34, -26, 0], [30, -30, 1], [-30, 34, 2], [34, 32, 3]].forEach((q, j) => chrom(svg, 220 + q[0], y + q[1], q[2], i, [12, -14, 30, -24][j], 1.25)); }
      else if (type === 'mitosis' && i === 2) { cellO(svg, 220, y, 100, 88); for (const v of [-1, 1]) [-51, -17, 17, 51].forEach(q => P(svg, `M${220 + v * 88} ${y}L${220} ${y + q}`, '', '#B9A7D6', 1.8)); [0, 2, 1, 3].forEach((k, j) => chrom(svg, 220, y - 51 + j * 34, k, 1, 0, 1)); }
      else if (type === 'mitosis' && i === 3) { cellO(svg, 220, y, 122, 84); for (const v of [-1, 1]) [0, 2, 1, 3].forEach((k, j) => { P(svg, `M${220 + v * 110} ${y}L${220 + v * 60} ${y - 48 + j * 32}`, '', '#B9A7D6', 1.8); chrom(svg, 220 + v * 56, y - 48 + j * 32, k, 0, v * 14, 1); }); }
      else if (type === 'mitosis') for (const v of [-1, 1]) { cellO(svg, 220 + v * 86, y, 72); [[-22, -22, 0], [20, -24, 1], [-20, 26, 2], [22, 24, 3]].forEach(q => chrom(svg, 220 + v * 86 + q[0], y + q[1], q[2], 0, q[0] / 2, 1.1)); }
      else if (i === 2) { cellO(svg, 220, y, 104, 88); for (const v of [-1, 1]) [-30, 32].forEach(q => P(svg, `M${220 + v * 92} ${y}L${220 + v * 14} ${y + q}`, '', '#B9A7D6', 1.8)); [[0, 1, -30], [2, 3, 32]].forEach(q => { chrom(svg, 205, y + q[2], q[0], 1, 0, 1.25); chrom(svg, 235, y + q[2], q[1], 1, 0, 1.25); }); }
      else if (i === 3) for (const v of [-1, 1]) { cellO(svg, 220 + v * 86, y, 72); const k = v < 0 ? [0, 3] : [1, 2]; chrom(svg, 220 + v * 86 - 18, y - 12, k[0], 1, 8, 1.25); chrom(svg, 220 + v * 86 + 24, y + 18, k[1], 1, -14, 1.25); }
      else [0, 0, 1, 1].forEach((v, j) => { const x = 62 + j * 105.5; cellO(svg, x, y, 48); const k = v ? [1, 2] : [0, 3]; chrom(svg, x - 13, y - 4, k[0], 0, 6, 1.1); chrom(svg, x + 16, y + 8, k[1], 0, -10, 1.1); });
      [['Cells', s.cells, '#22375C'], ['Chromosomes per cell', s.chromosomes, '#2C9B5E'], ['DNA per cell', s.dna, '#7B3FA0']].forEach((q, j) => { const x = [52, 220, 384][j]; text(svg, x, 228, q[1], 'middle', 'font-size:24px;font-weight:800;fill:' + q[2]); text(svg, x, 250, q[0], 'middle', W6); });
      say(r, s.name, type === 'mitosis' ? 'Mitosis' : 'Meiosis', DN[type][i]); b.textContent = i === 4 ? 'Start again' : 'Next stage';
    };
    const set = tabs(box, [['mitosis', 'Mitosis'], ['meiosis', 'Meiosis']], k => { type = k; i = 0; if (b) draw(); }); let b = null; b = goBtn(box, 'Next stage'); b.addEventListener('click', () => { i = (i + 1) % 5; draw(); }); box.appendChild(r); set('mitosis');
  };

  /* ---------- stop a vital process ---------- */
  const fish = (p, x, y, s, col, dead, flip) => { const g = el('g', { transform: `translate(${n1(x)} ${n1(y)}) scale(${flip ? -s : s} ${dead ? -s : s})`, opacity: dead ? .8 : 1 }, p), c = dead ? ['#C9CDD6', '#E3E6EB', '#A9AFBC'] : col; P(g, 'M20 0Q34 -16 42 -15Q38 0 42 15Q34 16 20 0Z', c[2], K.ink, 2.8); P(g, 'M-6 -13Q6 -26 16 -9Z', c[2], K.ink, 2.6); P(g, 'M-31 1Q-14 -20 8 -14Q20 -10 26 0Q18 11 6 14Q-16 18 -31 1Z', c[0], K.ink, 2.8); P(g, 'M-27 4Q-10 15 6 11Q16 8 22 1Q4 8 -27 4Z', c[1]); P(g, 'M-12 -10Q-6 0 -12 10', '', K.ink, 2); P(g, 'M-3 2Q4 9 9 3', '', K.ink, 2); if (dead) P(g, 'M-24 -6l6 6M-18 -6l-6 6', '', K.ink, 2.2); else { E2(g, -20, -3, 3.8, null, '#fff', K.ink, 1.6); E2(g, -20.6, -3, 1.6, null, K.ink); } };
  const ORG = ['#F2A65A', '#FBD9A8', '#D9803A'], YEL = ['#EFD349', '#FFF3B8', '#D9B62C'];
  KIND.vital = box => {
    const svg = svgOf(shell(box), '0 0 440 268', 'A group of fish over the generations'), r = readBox(); let m = 'resp', g = 0, b = null;
    const AR = { resp: ['السمكة الصفرا هنوقّف عندها <b>التنفس</b>. دوس.', 'ماتت <b>فورًا</b>. التنفس للحفاظ على <b>الفرد</b>.', 'النوع مكمّل عادي: الباقي بيتكاثر.', 'سمكة ماتت، والنوع لسه موجود.'], one: ['السمكة الصفرا شلنا لها <b>الغدد التناسلية</b>. دوس.', 'عايشة ومبسوطة! التكاثر <b>مش ضروري لحياة الفرد</b>.', 'هي لسه عايشة، والباقي بيخلّف.', 'لا الفرد مات، ولا النوع انقرض.'], all: ['دلوقتي <b>كل</b> السمك وقف التكاثر. دوس.', 'لسه عايشين. ماحدش مات من وقف التكاثر، بس <b>مفيش صغيرين</b>.', 'كبروا وماتوا، ومفيش حد مكانهم.', '<b>انقرض النوع</b>. التكاثر للحفاظ على <b>النوع</b>.'] };
    const draw = () => { svg.textContent = ''; bg(svg, 440, 268, '#D6ECF7'); P(svg, 'M2 226Q60 208 120 222T240 220T360 224T438 214V250Q438 266 422 266H18Q2 266 2 250Z', '#EBD9AE'); [[40, 226], [396, 222], [300, 226]].forEach(q => { P(svg, `M${q[0]} ${q[1]}q-10 -22 0 -40q10 -16 2 -34`, '', '#3F8F52', 5); P(svg, `M${q[0] + 9} ${q[1]}q8 -16 1 -30`, '', '#6BB36F', 5); });
      const s = E.pond(m, g), S = [[86, 62], [320, 56], [380, 116], [70, 130], [132, 184], [330, 176], [222, 40]]; for (let i = 0; i < s.others; i++) fish(svg, S[i][0], S[i][1], .84, ORG, 0, i % 2); if (s.marked === 'alive') fish(svg, 220, 118, 1.35, YEL); else if (!(m === 'all' && g === 3)) fish(svg, 220, 118, 1.35, YEL, 1); if (m === 'all' && g === 3) text(svg, 220, 122, 'Extinct', 'middle', 'font-size:26px;font-weight:800');
      text(svg, 220, 250, g ? 'Generation ' + g : 'Before', 'middle', 'font-weight:800'); say(r, g ? (m === 'all' && g === 3 ? 'The species becomes extinct' : s.marked === 'dead' ? (m === 'resp' ? 'The individual perishes' : 'No new offspring') : 'The individual survives') : 'What will happen?', '', AR[m][g]); if (b) b.textContent = g === 3 ? 'Start again' : 'Next generation'; };
    const set = tabs(box, [['resp', 'One fish stops respiration'], ['one', 'One fish cannot reproduce'], ['all', 'No fish reproduces']], k => { m = k; g = 0; draw(); }); b = goBtn(box, 'Next generation'); b.addEventListener('click', () => { g = (g + 1) % 4; draw(); }); box.appendChild(r); set('resp');
  };

  /* ---------- which one makes more offspring ---------- */
  const MQ = [
    { f: 'evolution', a: ['primitive', 'Primitive organism'], b: ['higher', 'Higher organism'], why: 'الكائن الراقي <b>بيرعى صغاره ويحميهم</b>، فمش محتاج عدد كبير.' },
    { f: 'nature', a: ['free', 'Free-living worm'], b: ['parasite', 'Parasitic worm'], why: 'الطفيلي بيضيع منه كتير وهو بيدوّر على عائل، فبيعوّض بـ<b>العدد</b>.' },
    { f: 'hardship', a: ['exposed', 'Exposed to hardships'], b: ['safe', 'Less exposed'], why: 'كل ما الأخطار تزيد، النسل يزيد عشان <b>يعوّض اللي بيضيع</b>.' },
    { f: 'place', a: ['land', 'Land animal'], b: ['water', 'Aquatic animal'], why: 'في المية بيض وصغار كتير بيضيعوا، فالمائي بينتج <b>أكتر من قريبه البري</b>.' },
    { f: 'age', a: ['small', 'Short-lived, small'], b: ['large', 'Long-lived, large'], why: 'العمر قصير والحجم صغير، يبقى يلحق يخلّف <b>كتير</b>.' }];
  KIND.moreoff = box => {
    const svg = svgOf(shell(box), '0 0 440 226', 'Which one makes more offspring?'), r = readBox(); let i = 0, pick = null, b = null;
    const draw = () => { svg.textContent = ''; const q = MQ[i], best = E.MORE[q.f]; [q.a, q.b].forEach((o, j) => { const x = 8 + j * 216, win = o[0] === best, g = el('g', { style: 'cursor:pointer', 'data-o': o[0], tabindex: 0, role: 'button', 'aria-label': o[1] }, svg); el('rect', { x, y: 6, width: 208, height: 214, rx: 16, fill: pick ? (win ? '#E3F4E9' : '#F4F1EA') : '#EAF5FB', stroke: pick && win ? '#2C9B5E' : pick === o[0] ? '#D82B35' : K.ink, 'stroke-width': pick && (win || pick === o[0]) ? 4 : 2.6 }, g); text(g, x + 104, 32, o[1], 'middle', 'font-weight:800;font-size:15px'); if (pick) { const n = win ? 42 : 6, c = win ? 7 : 3; for (let k = 0; k < n; k++) { const X = x + 104 + (k % c - (c - 1) / 2) * 26, Y = win ? 58 + Math.floor(k / c) * 27 : 112 + Math.floor(k / c) * 27; E2(g, X, Y, 9.5, 10.5, '#F7E3AE', K.ink, 2); E2(g, X - 2.6, Y - 3.6, 3, 2.4, '#FFF9E4'); } } else { E2(g, x + 104, 124, 34, null, '#fff', K.ink, 2.6); text(g, x + 104, 134, '?', 'middle', 'font-size:30px;font-weight:800'); } });
      if (!pick) say(r, 'Which one makes more offspring?', (i + 1) + ' of 5', 'دوس على اللي بينتج نسل <b>أكتر</b>.'); else say(r, pick === best ? 'Right' : 'Not this one', '', q.why); if (b) { b.style.visibility = pick ? '' : 'hidden'; b.textContent = i === 4 ? 'Start again' : 'Next'; } };
    const hit = e => { const g = e.target.closest('[data-o]'); if (g && !pick) { pick = g.dataset.o; draw(); } }; svg.addEventListener('click', hit); svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(e); } }); b = goBtn(box, 'Next'); b.addEventListener('click', () => { i = (i + 1) % 5; pick = null; draw(); }); box.appendChild(r); draw();
  };

  /* ---------- identical offspring and a change ---------- */
  KIND.clones = box => {
    const svg = svgOf(shell(box), '0 0 440 268', 'Identical offspring'), r = readBox();
    const T = { same: ['Stable conditions', 'كلهم نسخة من الأم، والأم مناسبة للمكان ده. <b>كله عايش</b>.'], change: ['Most of them are destroyed', 'اللي ضر واحد ضر <b>كل النسخ</b>، عشان صفاتهم واحدة.'], adapted: ['The parent was adapted', 'الأم كانت <b>متكيفة</b> مع التغيير ده، فورّثت التكيف لكل النسخ.'] };
    const set = tabs(box, [['same', 'Stable conditions'], ['change', 'Sudden change'], ['adapted', 'Change, but the parent was adapted']], k => { svg.textContent = ''; const hot = k !== 'same'; bg(svg, 440, 268, hot ? '#FBE3CF' : C.water); if (hot) [120, 220, 320].forEach(x => [-9, 0, 9].forEach(d => P(svg, `M${x + d} 258q-7 -10 0 -20t0 -20`, '', '#E58B4A', 4))); const L = E.live(k); for (let i = 0; i < 12; i++) { const x = 70 + (i % 4) * 100, y = 50 + Math.floor(i / 4) * 80, ok = L === 12 || i === 6; if (ok) amoeba(G(svg, x, y), 31, 1.3); else { const g = G(svg, x, y, 1, .5); P(g, smooth(blob(29, 1, 1.3, 1.06)), '#E8E3DA', '#8A8577', 2.4, { 'stroke-dasharray': '6 5' }); } } say(r, T[k][0], '', T[k][1]); });
    box.appendChild(r); set('same');
  };

  /* ---------- budding in yeast ---------- */
  function yeastCell(g, x, y, rx, ry, big) { E2(g, x, y, rx, ry, C.yeast, K.ink, 4); E2(g, x, y, rx * .86, ry * .86, '#FCF1D0'); if (big) { E2(g, x - rx * .3, y + ry * .3, rx * .36, ry * .32, '#E8F4F0', '#8FB9A8', 2.2); for (let i = 0; i < 9; i++) { const a = i * 2.3; E2(g, x + Math.cos(a) * rx * .66, y + Math.sin(a) * ry * .66, 2.6, null, C.yeast2); } } }
  const YS = [[0, 'Mother cell', 'خلية الخميرة: خلية واحدة، يعني الكائن كله.'], [.04, 'A bud arises', '<b>البرعم</b>: بروز جانبي صغير من الخلية الأم.'], [.3, 'The nucleus divides by mitosis', 'النواة بتنقسم <b>ميتوزي</b> لاتنين.'], [.46, 'One nucleus moves to the bud', 'واحدة تفضل في <b>الأم</b>، والتانية تروح <b>للبرعم</b>.'], [.78, '', '']];
  KIND.yeast = box => {
    const svg = svgOf(shell(box), '0 0 440 300', 'Budding in yeast'), r = readBox(); let k = 'sep', cur = 0;
    const draw = t => { cur = t; svg.textContent = ''; bg(svg, 440, 300, '#FBF4E6'); const s = E.bud(t), e = ease(s.end), col = k === 'col', ox = col ? -40 * e : -26 * e, x = 180 + ox, y = 176, bs = ease(s.bud) * (1 + .0 * e), br = 46 * bs, dist = 63 + br * .8, a = -.62, sx = col ? 0 : 74 * e, bx = x + Math.cos(a) * dist * 1.12 + sx, by = y + Math.sin(a) * dist - (col ? 0 : 14 * e);
      const g = el('g', {}, svg);
      if (col) { const c2 = ease(cl((e - .25) / .75)); if (c2 > 0) { [[-.05, bx, by, 30], [-1.75, bx, by, 24], [2.6, x, y, 32]].forEach(q => { const R = q[3] * c2, d = q[1] === x ? 72 + R * .74 : br * .86 + R * .74, X = q[1] + Math.cos(q[0]) * d, Y = q[2] + Math.sin(q[0]) * d; yeastCell(g, X, Y, R * 1.05, R * .95); if (c2 > .5) nucleus(g, X, Y, 8 * c2); }); } }
      if (br > 1) yeastCell(g, bx, by, br * 1.06, br * .96); yeastCell(g, x, y, 76, 68, 1);
      if (br > 4 && (col || e < .15)) { const nx = x + Math.cos(a) * 70, ny = y + Math.sin(a) * 62, w = Math.min(15, br * .42), px = -Math.sin(a), py = Math.cos(a); P(g, `M${n1(nx - 7 * Math.cos(a) + px * w)} ${n1(ny - 7 * Math.sin(a) + py * w)}L${n1(nx + 9 * Math.cos(a) + px * w)} ${n1(ny + 9 * Math.sin(a) + py * w)}L${n1(nx + 9 * Math.cos(a) - px * w)} ${n1(ny + 9 * Math.sin(a) - py * w)}L${n1(nx - 7 * Math.cos(a) - px * w)} ${n1(ny - 7 * Math.sin(a) - py * w)}Z`, '#FCF1D0'); }
      const N = ease(s.nucleus), m = ease(s.move), n0 = [x + 22, y - 18], n2 = [mix(n0[0] + 24 * N, bx, m), mix(n0[1] - 16 * N, by, m)]; if (N > .02 && m < .25) P(g, `M${n1(n0[0] - 8 * N)} ${n1(n0[1] + 5 * N)}L${n1(n2[0])} ${n1(n2[1])}`, '', C.nuc, 5); if (N > .02) nucleus(g, n2[0], n2[1], mix(16, 13, m)); nucleus(g, n0[0] - 8 * N, n0[1] + 5 * N, 16);
      if (t > .15 && t < .78) { P(svg, `M${n1(bx + br * .4)} ${n1(by - br * .3)}L352 62`, '', K.ink, 2.4); E2(svg, bx + br * .4, by - br * .3, 4, null, K.ink, '#fff', 1.5); text(svg, 358, 64, 'Bud', 'start', 'font-weight:700'); } text(svg, x + 6, 274, 'Mother cell', 'middle', 'font-weight:700');
      let i = 0; YS.forEach((q, j) => { if (t >= q[0]) i = j; }); if (i < 4) say(r, YS[i][1], '', YS[i][2]); else if (col) say(r, 'A cellular colony', '', 'البراعم فضلت <b>متصلة</b>، وطلع منها براعم تانية: <b>مستعمرة خلوية</b>.'); else say(r, 'The bud separates', '', 'كبر لحد ما خلص نموه و<b>انفصل</b>. فرد جديد <b>أصغر</b> من الأم، والأم <b>لسه موجودة</b>.'); };
    const go = {}, set = tabs(box, [['sep', 'The bud separates'], ['col', 'It stays connected']], q => { k = q; if (go.t) cur >= .78 ? draw(cur) : draw(cur); }); go.t = timeline(box, 'Start', 'End', 'Time', draw, 6000); box.appendChild(r); go.t.reset(); set('sep');
  };

  /* ---------- budding in Hydra ---------- */
  // a polyp standing at 0,0 and growing up to -L; w = half width; n tentacles, tl their length
  function polyp(g, L, w, tl, sway, n) {
    const T = []; for (let i = 0; i < n; i++) { const f = n > 1 ? i / (n - 1) * 2 - 1 : 0, x0 = f * w * .72, y0 = -L + Math.abs(f) * w * .3, x1 = f * tl * .62 + sway, y1 = -L - tl * (.34 + .16 * ((i * 7) % 3)), x2 = f * tl * 1.12, y2 = -L - tl * (.2 + .32 * ((i * 5) % 4) / 3) + Math.abs(f) * tl * .3; T.push(`M${n1(x0)} ${n1(y0)}Q${n1(x1)} ${n1(y1 - tl * .2)} ${n1(x2)} ${n1(y2)}`); }
    if (tl > 1) { T.forEach(d => P(g, d, '', K.ink, w * .36 + 4.5)); T.forEach(d => P(g, d, '', C.hyd, w * .36)); T.forEach(d => P(g, d, '', C.hyd2, w * .12)); }
    const d = `M${n1(-w * .9)} 0Q${n1(-w * .5)} ${n1(-L * .12)} ${n1(-w * .8)} ${n1(-L * .4)}Q${n1(-w * 1.2)} ${n1(-L * .75)} ${n1(-w * .8)} ${n1(-L + w * .25)}Q0 ${n1(-L - w * 1)} ${n1(w * .8)} ${n1(-L + w * .25)}Q${n1(w * 1.2)} ${n1(-L * .75)} ${n1(w * .8)} ${n1(-L * .4)}Q${n1(w * .5)} ${n1(-L * .12)} ${n1(w * .9)} 0Q0 ${n1(w * .42)} ${n1(-w * .9)} 0Z`;
    P(g, d, C.hyd, K.ink, 3.6); if (w > 9) { P(g, `M${n1(-w * .28)} ${n1(-L * .1)}Q${n1(-w * .66)} ${n1(-L * .6)} ${n1(-w * .3)} ${n1(-L + w * .1)}Q0 ${n1(-L - w * .28)} ${n1(w * .3)} ${n1(-L + w * .1)}Q${n1(w * .66)} ${n1(-L * .6)} ${n1(w * .28)} ${n1(-L * .1)}Q0 ${n1(-L * .04)} ${n1(-w * .28)} ${n1(-L * .1)}Z`, C.hyd2, C.hyd3, 2); }
  }
  const HS = [[0, 'Parent individual', 'الهيدرا: حيوان <b>عديد الخلايا</b> بيعيش في المية العذبة، ولوامسه بتصطاد.'], [.1, 'The interstitial cells divide', 'العدسة بتوريك <b>الخلايا البينية</b>: بتنقسم ميتوزي وتتميز لبرعم.'], [.32, 'The bud grows', 'بروز خلوي من <b>جنب</b> الجسم، وبيكبر بالراحة.'], [.56, 'It resembles the mother', 'طلعت له <b>لوامس</b>، وبقى شبه الأم بالظبط.'], [.82, 'The new individual separates', '<b>عادةً</b> بينفصل ويعيش لوحده. والأم زي ما هي.']];
  KIND.hydra = box => {
    const svg = svgOf(shell(box), '0 0 440 320', 'Budding in Hydra'), r = readBox();
    const draw = t => { svg.textContent = ''; bg(svg, 440, 320, '#E6F3FA'); P(svg, 'M2 286Q110 270 220 284T438 280V302Q438 318 422 318H18Q2 318 2 302Z', '#D9C79A'); const gr = ease(cl((t - .1) / .55)), tn = ease(cl((t - .5) / .25)), se = ease(cl((t - .8) / .2));
      const bL = mix(4, 84, gr), bw = mix(9, 16, gr), px = 150, py = 288; if (gr > .01) { const x = mix(px + 18, 322, se), y = mix(py - 88, 286, se) - Math.sin(se * Math.PI) * 24, g = el('g', { transform: `translate(${n1(x)} ${n1(y)}) rotate(${n1(mix(58, 0, se))})` }, svg); polyp(g, bL, bw, 46 * tn, 3, 5); }
      polyp(G(svg, px, py), 170, 27, 86, 6, 7);
      const lz = cl((t - .04) / .06) * (1 - cl((t - .4) / .1)); if (lz > 0) { const g = el('g', { opacity: lz }, svg); P(g, `M${px + 24} ${py - 88}L300 210`, '', K.ink, 2.6); E2(g, 340, 214, 66, null, '#fff', K.ink, 4); const id = 'hy' + Math.random().toString(36).slice(2, 8); el('circle', { cx: 340, cy: 214, r: 63 }, el('clipPath', { id }, svg)); const q = el('g', { 'clip-path': `url(#${id})` }, g); el('rect', { x: 270, y: 144, width: 140, height: 140, fill: '#EEF7E6' }, q); for (let i = 0; i < 4; i++) { P(q, `M${296 + i * 32} 140q10 34 -2 70q-4 40 2 80h-34q-6 -40 0 -80q6 -36 2 -70Z`, C.hyd2, C.hyd3, 2.4); E2(q, 281 + i * 32, 166, 6, 8, C.nuc2, '#6B4A97', 1.6); } const n = t < .16 ? 2 : t < .24 ? 4 : t < .32 ? 8 : 14; for (let i = 0; i < n; i++) { const a = i * 2.4, d = 7.2 * Math.sqrt(i) * 1.35; E2(q, 340 + Math.cos(a) * d, 222 + Math.sin(a) * d, 8.6, null, '#F6B7A4', K.ink, 2); E2(q, 340 + Math.cos(a) * d, 222 + Math.sin(a) * d, 3.6, null, '#B4513F'); } text(g, 340, 304, 'Interstitial cells', 'middle', 'font-weight:700'); }
      else if (t > .5 && t < .8) { const a = 58 * Math.PI / 180, tx = px + 18 + Math.sin(a) * bL * .5, ty = py - 88 - Math.cos(a) * bL * .5; P(svg, `M${n1(tx)} ${n1(ty)}L330 236`, '', K.ink, 2.4); E2(svg, tx, ty, 4, null, K.ink, '#fff', 1.5); text(svg, 336, 242, 'Bud', 'start'); }
      if (se > .9) { text(svg, 322, 308, 'New individual', 'middle', 'font-weight:700'); } text(svg, px, 308, 'Parent', 'middle', 'font-weight:700');
      let i = 0; HS.forEach((q, j) => { if (t >= q[0]) i = j; }); say(r, HS[i][1], '', HS[i][2]); };
    const tl = timeline(box, 'Start', 'End', 'Time', draw, 7000); box.appendChild(r); tl.reset();
  };

  /* ---------- size and DNA before and after ---------- */
  KIND.sizes = box => {
    const svg = svgOf(shell(box), '0 0 440 262', 'Size and DNA before and after'), r = readBox(); let w = 'fission', q = 'size', on = false;
    const AR = { fissionsize: ['Two equal cells', 'الأم اتقسمت على اتنين: <b>متساويين</b>، والأم <b>اختفت</b>.'], fissiondna: ['The DNA is equal', 'كل خلية زي الأم بالظبط، عشان الانقسام <b>ميتوزي</b>.'], buddingsize: ['The bud is smaller', 'الأم <b>لسه موجودة</b> بحجمها، والجديد <b>أصغر</b>.'], buddingdna: ['The DNA is equal too!', 'البرعم أصغر في <b>الحجم</b> بس. الـ<bdi>DNA</bdi> واحد: برضه <b>ميتوزي</b>.'] };
    const draw = () => { svg.textContent = ''; bg(svg, 440, 262, '#F7F4EC'); const s = E.after(w, q), y0 = 206, H = 140, bar = (x, v, fill, l) => { el('rect', { x: x - 26, y: y0 - H * v, width: 52, height: H * v, rx: 6, fill, stroke: K.ink, 'stroke-width': 3 }, svg); text(svg, x, y0 + 20, l.split('|')[0], 'middle', 'font-weight:700'); if (l.split('|')[1]) text(svg, x, y0 + 37, l.split('|')[1], 'middle', 'font-weight:700'); }; P(svg, `M50 40V${y0}H424`, '', K.ink, 3.4); text(svg, 60, 32, q === 'size' ? 'Size' : 'DNA in the cell', 'start', 'font-weight:800'); const c = q === 'size' ? '#8DB6D9' : '#B79ADB', c2 = q === 'size' ? '#EFD349' : '#8E6BBF'; bar(104, s.before[0], c, 'Mother|cell'); P(svg, 'M156 140h36m-11 -9l11 9l-11 9', '', K.ink, 3.6); const L = w === 'fission' ? ['New|cell', 'New|cell'] : ['Mother|cell', 'Bud|']; bar(252, s.after[0], w === 'fission' ? c2 : c, L[0]); bar(350, s.after[1], c2, L[1]); const a = AR[w + q]; say(r, a[0], '', a[1]); };
    const s1 = tabs(box, [['fission', 'Binary fission'], ['budding', 'Budding']], k => { w = k; if (on) draw(); }), s2 = tabs(box, [['size', 'Size'], ['dna', 'DNA']], k => { q = k; if (on) draw(); }); box.appendChild(r); s1('fission'); s2('size'); on = true; draw();
  };

  SETS.mitmei = { ask: 'Mitosis or meiosis?', bins: [['mi', 'Mitosis'], ['me', 'Meiosis']], why: { mi: '<b>ميتوزي</b>: خليتين، ونفس عدد الكروموسومات.', me: '<b>ميوزي</b>: 4 خلايا، ونص العدد.' }, items: () => [['Two cells are produced', 'mi'], ['Four cells are produced', 'me'], ['Growth of the body', 'mi'], ['Formation of gametes', 'me'], ['Compensates damaged cells', 'mi'], ['Crossing over', 'me'], ['Asexual reproduction', 'mi'], ['Occurs in the testis and ovary', 'me']] };
  SETS.fisbud = { ask: 'How does it reproduce asexually?', bins: [['f', 'Binary fission'], ['b', 'Budding']], why: { f: '<b>انشطار ثنائي</b>: كائن وحيد الخلية بيتقسم لاتنين متساويين.', b: '<b>تبرعم</b>: خميرة أو هيدرا أو إسفنج.' }, items: () => Object.entries(E.WAY) };
  SETS.whichway = { ask: 'Fission or budding?', bins: [['f', 'Binary fission'], ['b', 'Budding']], why: { f: '<b>انشطار</b>: اتنين متساويين، والأم اختفت.', b: '<b>تبرعم</b>: فرد جديد أصغر، والأم باقية.' }, items: () => [['Two new individuals of equal size', 'f'], ['One new, smaller individual', 'b'], ['The parent disappears', 'f'], ['The parent remains', 'b'], ['In unicellular organisms only', 'f'], ['In unicellular and multicellular organisms', 'b'], ['It may form a colony', 'b'], ['It may happen inside a cyst', 'f']] };
  window.ReproKit = { C, amoeba, nucleus, chrom, cellO, polyp, timeline, goBtn, G, E2, smooth, blob, fish, yeastCell };
})();
