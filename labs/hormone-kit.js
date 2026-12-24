/* Comnt Bio Kit · hormones. Widgets (needs bio-kit.js, hormone-engine.js, comnt-icons.js):
   data-bk="starling" data-c="intact,cut,tied"   food → secretin → pancreatic juice; data-ask = predict first
   data-bk="glandtype"                            exocrine / endocrine / mixed, with moving secretions
   data-bk="receptor"                             insulin (receptor on the surface) / estrogen (receptor inside)
   data-bk="body"                                 tap a gland to see its hormones; "Find it" game
   data-bk="sort" data-set="types"                one item at a time, pick its group */
(function () {
  'use strict';
  const { KIND, el, h, C, calm } = window.BioKit, E = window.HormoneEngine, I = window.ComntIcons, A = window.OrganArt;
  const K = { ink: '#22375C', gut: '#F6C6BC', pan: '#EFD349', blood: '#D82B35', juice: '#5FB4E5', sec: '#7B3FA0', cell: '#CFE7A6', cell2: '#F6E3A1', cream: '#FFFBF3', food: '#A9713F', nerve: '#2C9B5E' };
  const svgOf = (p, vb, label) => el('svg', { viewBox: vb, role: 'img', 'aria-label': label }, p);
  const O = { stroke: K.ink, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
  const path = (p, d, fill, x) => el('path', Object.assign({ d, fill: fill || 'none' }, O, x), p);
  const tube = (p, d, w, fill) => { el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': w, 'stroke-linecap': 'round' }, p); const v = fill === '#F2A09A'; const r = el('path', { d, fill: 'none', stroke: v ? '#E8877E' : fill, 'stroke-width': w - 6, 'stroke-linecap': 'round' }, p); if (v) el('path', { d, fill: 'none', stroke: '#F7BDB5', 'stroke-width': w > 24 ? w - 16 : (w - 6) * .5, 'stroke-linecap': 'round' }, p); return r; };
  const text = (p, x, y, t, a, st) => el('text', Object.assign({ x, y, 'text-anchor': a || 'middle' }, st ? { style: st } : {}), p, t);
  const lab = (p, x, y, t, a, st) => text(p, x, y, t, a, 'paint-order:stroke;stroke:#F6FAEE;stroke-width:5px;stroke-linejoin:round;' + (st || ''));
  const dot = (p, q, r, f) => el('circle', { cx: q.x.toFixed(1), cy: q.y.toFixed(1), r, fill: f, stroke: '#fff', 'stroke-width': 1.2 }, p);
  const cl = x => Math.max(0, Math.min(1, x));
  const along = (pa, u) => pa.getPointAtLength(pa.getTotalLength() * cl(u));
  // play draw(t) from 0 to 1 once; loop(draw) repeats while the step is on screen
  function play(draw, T, done) { if (calm) { draw(1); done(); return () => {}; } let t0 = 0, off = false; const f = n => { if (off) return; t0 = t0 || n; const t = cl((n - t0) / T); draw(t); if (t < 1) requestAnimationFrame(f); else done(); }; requestAnimationFrame(f); return () => { off = true; }; }
  function loop(node, draw, T) { draw(calm ? .8 : 0); if (calm) return; let last = 0; const f = n => { if (!node.isConnected) return; if (node.offsetParent !== null && n - last > 30) { last = n; draw(n % T / T); } requestAnimationFrame(f); }; requestAnimationFrame(f); }
  const shell = box => { box.className = 'bk bk--side'; const st = h('<div class="bk-stage"></div>'); box.appendChild(st); return st; };
  const tabs = (box, items, cb) => { const b = box.appendChild(h(`<div class="bk-bar" role="group">${items.map(i => `<button type="button" class="bk-pill" data-k="${i[0]}">${i[1]}</button>`).join('')}</div>`)); const set = k => { b.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === k)); cb(k); }; b.addEventListener('click', e => { const x = e.target.closest('button'); if (x) set(x.dataset.k); }); return set; };

  /* ---------- Starling ---------- */
  const SN = { intact: 'Nerve intact', cut: 'Nerve cut', tied: 'Blood vessel tied', empty: 'No food' };
  const SW = {
    intact: 'الأكل وصل الاثنى عشر، والبنكرياس اشتغل. بس مين اللي بلّغه: العصب ولا حاجة تانية؟ عشان نعرف، <b>نقطع العصب</b>.',
    cut: 'قطعنا العصب والبنكرياس <b>برضه أفرز</b>! يبقى الرسالة ما جتش من العصب. دي مادة كيميائية (<bdi>secretin</bdi>) ماشية في <b>الدم</b>.',
    tied: 'السكرتين اتفرز، بس طريق الدم مقفول فماوصلش للبنكرياس. الهرمون <b>لازم الدم</b> ينقله.'
  };
  function sceneS(svg, r, t) {
    svg.textContent = ''; const s = r.setup;
    const ves = tube(svg, 'M158 316C168 346 262 358 326 338C372 322 356 262 322 232', 17, '#F2A09A');
    const { duct } = A.gut(svg);
    if (s.blood === 'tied') { path(svg, 'M286 330L298 360M302 328L282 362', 'none', { 'stroke-width': 5 }); text(svg, 306, 320, 'Tied', 'end'); }
    const nerve = 'M406 12C412 96 408 160 362 208'; el('path', { d: nerve, fill: 'none', stroke: K.ink, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-dasharray': s.nerve === 'cut' ? '74 40 300' : 'none' }, svg); el('path', { d: nerve, fill: 'none', stroke: '#F6D65B', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-dasharray': s.nerve === 'cut' ? '74 40 300' : 'none' }, svg);
    text(svg, 396, 18, 'Nerve', 'end');
    if (s.nerve === 'cut') { const g = el('g', { transform: 'translate(392 92) scale(1.35)', fill: 'none', stroke: K.ink, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg); g.innerHTML = '<circle cx="6.5" cy="6.8" r="2.7"/><circle cx="6.5" cy="17.2" r="2.7"/><path d="M8.8 8.400L20 17M8.8 15.600L20 7"/>'; }
    const duo = el('path', { d: 'M262 176C236 160 200 154 180 156C150 154 134 164 134 196V280', fill: 'none' }, svg);
    lab(svg, 318, 112, 'Stomach'); lab(svg, 108, 214, 'Duodenum', 'end'); lab(svg, 262, 262, 'Pancreas'); lab(svg, 372, 312, 'Blood', 'start', 'fill:' + K.blood);
    if (s.food) { const u = cl(t / .32); for (let i = 0; i < 6; i++) { const q = u < .5 ? { x: 263 + (u > .2 ? (i % 3 - 1) * 10 : 0), y: 4 + 280 * u + (i % 2) * 8 } : along(duo, (u - .5) * 1.5 - i * .06); el('circle', { cx: q.x, cy: q.y, r: 6.5, fill: '#C98A3B', stroke: K.ink, 'stroke-width': 2 }, svg); } }
    const stopAt = .5; if (s.food) [[190, 326], [201, 327], [212, 327], [179, 324]].forEach(c => el('circle', { cx: c[0] - 14, cy: c[1] - 2, r: 5, fill: K.sec, stroke: K.ink, 'stroke-width': 2 }, svg));
    if (r.secretin) for (let i = 0; i < 12; i++) { const u = cl((t - .34 - i * .012) / .4); if (u > 0) dot(svg, along(ves, r.arrives ? u : Math.min(u, stopAt - i * .017)), 4.6, K.sec); }
    if (r.juice) for (let i = 0; i < 9; i++) { const u = cl((t - .74 - i * .012) / .16); if (u > 0) dot(svg, along(duct, u), 5.4, K.juice); }
  }
  KIND.starling = box => {
    const keys = box.dataset.c.split(','), ask = box.hasAttribute('data-ask'), svg = svgOf(shell(box), '0 0 420 366', 'Starling experiment'), seen = {}; let k, stop = () => {};
    let ctl, read; const set = tabs(box, keys.map(x => [x, SN[x]]), x => { k = x; show(); });
    ctl = box.appendChild(h('<div></div>')); read = box.appendChild(h('<div class="bk-read" aria-live="polite" hidden></div>'));
    const go = '<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-run>';
    function show() {
      if (!ctl) return; stop(); const r = E.starling(E.CASES[k]); sceneS(svg, r, seen[k] ? 1 : 0); read.hidden = !seen[k];
      if (seen[k]) { out(r); return; }
      ctl.innerHTML = ask ? '<p class="bk-ask">Food reaches the duodenum. The pancreas will:</p><div class="bk-opts"><button type="button" class="bk-pill" data-v="1">Secrete its juice</button><button type="button" class="bk-pill" data-v="0">Do nothing</button></div>' : go + I.line('play') + ' Run</button></div>';
    }
    function out(r) { ctl.innerHTML = go + I.line('replay') + ' Run again</button></div>' + (ask && seen[k] !== 'x' ? `<p class="bk-ask">${seen[k] === String(+r.juice) ? 'You called it!' : 'Not what you expected? Read why:'}</p>` : ''); read.hidden = false; read.classList.toggle('is-stop', !r.juice); read.innerHTML = `<b class="v">${r.juice ? 'Pancreatic juice secreted' : 'No pancreatic juice'}</b><span class="ar">${SW[k]}</span>`; }
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const r = E.starling(E.CASES[k]), me = k, pick = b.dataset.v || seen[k] || 'x'; ctl.querySelectorAll('button').forEach(x => { x.disabled = true; }); read.hidden = true; stop(); stop = play(t => sceneS(svg, r, t), 4200, () => { if (me === k) { seen[k] = pick; out(r); } }); });
    set(keys[0]);
  };

  /* ---------- three types of glands ---------- */
  const GT = {
    exocrine: ['Exocrine gland', 'External secretion · has a <b>duct</b>', 'ليها <b>قناة</b> بتوصّل الإفراز لتجويف جوه الجسم (الغدد الهضمية) أو لبرّه الجسم (العرق والدموع واللبن).'],
    endocrine: ['Endocrine gland', 'Internal secretion · <b>ductless</b>', '<b>مالهاش قناة</b>. بتصب الهرمون في <b>الدم على طول</b>، والدم يوديه لأي مكان في الجسم.'],
    mixed: ['Mixed gland', 'Both parts in one gland', 'جزء <b>بقناة</b> وجزء <b>من غير قناة</b> في نفس الغدة. أشهرهم <b>البنكرياس</b>: عصارة في القناة، وهرمونات في الدم.']
  };
  function acinus(svg, x, t, dest) {
    path(svg, `M${x - 13} 128V44M${x + 13} 128V44`, 'none'); el('rect', { x: x - 11.5, y: 40, width: 23, height: 96, fill: '#fff' }, svg);
    A.acinus(svg, x, 170, 56, 24, 9, K.cell, 2.6, .32); el('circle', { cx: x, cy: 170, r: 21, fill: '#fff' }, svg); el('rect', { x: x - 11.5, y: 124, width: 23, height: 34, fill: '#fff' }, svg);
    for (let i = 0; i < 8; i++) { const u = (t + i / 8) % 1; dot(svg, { x: x + 5 * Math.sin(i * 2.3), y: 182 - 152 * u }, 5, K.juice); }
    text(svg, x + 22, 84, 'Duct', 'start');
  }
  function islet(svg, x, t) {
    [[0, 0], [28, 0], [-28, 0], [14, -24], [-14, -24], [14, 24], [-14, 24]].forEach(p => A.cell(svg, x + p[0], 158 + p[1], 17, K.cell2, '#E3C97A', 2.6, 6)); for (let i = 0; i < 9; i++) dot(svg, { x: x - 34 + i * 41 % 70, y: 134 + i * 23 % 50 }, 2.6, K.sec);
    for (let i = 0; i < 8; i++) { const u = (t + i / 8) % 1, q = u < .35 ? { x: x - 21 + i * 6, y: 196 + 58 * u / .35 } : { x: x - 21 + i * 6 + (u - .35) * 260, y: 254 }; if (q.x < 408) dot(svg, q, 4.8, K.sec); }
  }
  KIND.glandtype = box => {
    const st = shell(box), svg = svgOf(st, '0 0 420 300', 'Types of glands'); let k = 'exocrine', read;
    const draw = t => { svg.textContent = ''; const ex = k !== 'endocrine', en = k !== 'exocrine', mx = k === 'mixed';
      if (ex) { path(svg, mx ? 'M20 34H104M130 34H220' : 'M60 34H197M223 34H360'); text(svg, mx ? 24 : 64, 22, mx ? 'Into the duodenum' : 'Body cavity or outside', 'start'); }
      if (en) { tube(svg, 'M20 254H400', 32, '#F2A09A'); A.rbc(svg, 20, 400, 254, 8, t, 7); text(svg, 24, 290, 'Blood', 'start', 'fill:' + K.blood); }
      if (ex) acinus(svg, mx ? 117 : 210, t); if (en) islet(svg, mx ? 296 : 210, t);
      if (mx) { text(svg, 6, 233, 'Ductal part', 'start'); text(svg, 296, 104, 'Ductless part'); } };
    const set = tabs(box, [['exocrine', 'Exocrine'], ['endocrine', 'Endocrine'], ['mixed', 'Mixed']], x => { k = x; draw(.8); if (read) say(); });
    read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const say = () => { read.innerHTML = `<b class="v">${GT[k][0]}</b> · ${GT[k][1]}<br>${E.TYPES[k].join(' · ')}<span class="ar">${GT[k][2]}</span>`; };
    set('exocrine'); loop(svg.parentNode, draw, 5200);
  };

  /* ---------- target cells ---------- */
  const RC = { insulin: ['Insulin', 'Protein hormone · receptor <b>on the cell surface</b>', 'الإنسولين بروتين، فمستقبلاته <b>على سطح</b> الخلية. الخلايا التانية عدّى جنبها وما ردّتش، لأن معندهاش مستقبل على شكله.'], estrogen: ['Estrogen', 'Steroid hormone · receptor <b>inside the cell</b>', 'الإستروجين استيرويد، فبيدخل الخلية ومستقبله <b>جواها</b>. ونفس القاعدة: مفيش مستقبل ← مفيش استجابة.'] };
  KIND.receptor = box => {
    const svg = svgOf(shell(box), '0 0 420 300', 'Hormone and target cell'); let k = 'insulin', read;
    const shape = (p, x, y, f, kind) => kind === 0 ? el('rect', Object.assign({ x: x - 7, y: y - 7, width: 14, height: 14, fill: f }, O, { 'stroke-width': 2 }), p) : kind === 1 ? el('circle', Object.assign({ cx: x, cy: y, r: 7.5, fill: f }, O, { 'stroke-width': 2 }), p) : el('path', Object.assign({ d: `M${x} ${y - 8}L${x + 8} ${y + 7}H${x - 8}Z`, fill: f }, O, { 'stroke-width': 2 }), p);
    // receptor pockets, one shape per cell; only the middle one fits this hormone
    const pocket = (p, x, y, kind) => { const d = kind === 0 ? `M${x - 13} ${y - 9}V${y + 11}H${x + 13}V${y - 9}` : kind === 1 ? `M${x - 13} ${y - 6}A13 13 0 0 0 ${x + 13} ${y - 6}` : `M${x - 15} ${y + 11}H${x + 15}`; el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 8, 'stroke-linecap': 'round' }, p); el('path', { d, fill: 'none', stroke: K.pan, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, p); };
    const draw = t => { svg.textContent = ''; tube(svg, 'M14 44H406', 46, '#F2A09A'); A.rbc(svg, 14, 406, 44, 16, t, 8); text(svg, 20, 88, 'Blood', 'start', 'fill:' + K.blood);
      const inside = k === 'estrogen', bound = cl((t - .55) / .1), on = t > .68 || calm;
      [80, 210, 340].forEach((x, i) => { const hit = i === 1; const ok = hit && on; A.cell(svg, x, 200, 57, ok ? '#CFE7A6' : '#FFFDF6', ok ? '#B4D67F' : '#E9E3D2', 3, 17); [[-30, 8], [30, -6], [-20, 38]].forEach(z => { if (inside && z[1] < 0) return; const m = A.pen(svg, 2); m.o(x + z[0], 200 + z[1], 9, 5.5, ok ? '#F2A98C' : '#F3D3C6'); m.s(`M${x + z[0] - 5} ${200 + z[1]}l3 -2l3 4l3 -2`, K.ink, 1.3); }); pocket(svg, x, inside ? 184 : 140, hit ? 1 : i ? 2 : 0); text(svg, x, 284, hit ? 'Target cell' : 'Other cell'); });
      if (on) text(svg, 210, 118, 'Responds!', 'middle', 'fill:' + '#347403');
      for (let i = 0; i < 9; i++) { const x = 20 + ((t * 1 + i / 9) % 1) * 380; shape(svg, x, 36 + i % 3 * 8, K.sec, 1); }
      const y1 = inside ? 178 : 134, u = cl((t - .2) / .35); if (t > .2) shape(svg, 210, 48 + (y1 - 48) * u, K.sec, 1); };
    const set = tabs(box, [['insulin', 'Insulin'], ['estrogen', 'Estrogen']], x => { k = x; if (read) say(); });
    read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')); const say = () => { read.innerHTML = `<b class="v">${RC[k][0]}</b> · ${RC[k][1]}<span class="ar">${RC[k][2]}</span>`; };
    set('insulin'); loop(svg.parentNode, draw, 5000);
  };

  /* ---------- the body map ---------- */
  KIND.body = box => {
    const svg = svgOf(shell(box), '0 0 300 400', 'Endocrine glands in the body'); svg.classList.add('bk-body'); let sel = null, sex = 'f', game = null;
    const bar = box.appendChild(h(`<div class="bk-bar"><button type="button" class="bk-pill" data-s="f">Female</button><button type="button" class="bk-pill" data-s="m">Male</button><button type="button" class="bk-pill bk-pill--go" data-g>${I.line('target')} Find it</button></div>`)), read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    // every gland is a drawing from OrganArt; the ring marks the one that is on
    const R = { pituitary: [142, 47, 13, 13], thyroid: [150, 124, 20, 19], parathyroid: [150, 124, 25, 23], thymus: [150, 164, 19, 21], canal: [166, 224, 25, 27], adrenal: [150, 247, 62, 26], pancreas: [153, 262, 34, 17], ovary: [150, 326, 44, 23], testis: [150, 366, 24, 22] };
    const G = {
      pituitary: g => { A.put(g, 'brain', 148, 36, 50); el('path', { d: 'M141 44V48', stroke: K.ink, 'stroke-width': 3 }, g); el('ellipse', { cx: 141, cy: 50, rx: 6, ry: 5, fill: '#EF6F5E', stroke: K.ink, 'stroke-width': 2 }, g); },
      thyroid: g => A.put(g, 'gland', 150, 124, 38), parathyroid: g => [[141, 118], [159, 118], [141, 130], [159, 130]].forEach(p => el('ellipse', { cx: p[0], cy: p[1], rx: 3.6, ry: 3, fill: '#EFD349', stroke: K.ink, 'stroke-width': 1.6 }, g)),
      thymus: g => { const m = A.pen(g, 2.2); m.f('M149 150C140 146 133 154 134 166C134 178 142 184 149 178Z', '#F7CFC2'); m.f('M151 150C160 146 167 154 166 166C166 178 158 184 151 178Z', '#F7CFC2'); m.s('M140 158C144 160 144 166 140 168M160 158C156 160 156 166 160 168', '#D98579', 1.8); },
      canal: g => { A.put(g, 'stomach', 168, 216, 56); const m = A.pen(g, 1.8); m.tube('M136 286C142 278 154 292 162 284S176 280 172 294S150 294 142 298S136 310 150 308S166 306 170 312', 10, '#F2B9AC'); },
      adrenal: g => { A.put(g, 'adrenal', 194, 256, 54); const q = el('g', { transform: 'translate(300 0) scale(-1 1)' }, g); A.put(q, 'adrenal', 194, 256, 54); }, pancreas: g => A.put(g, 'pancreas', 153, 262, 62),
      ovary: g => A.put(g, 'uterus', 150, 330, 80), testis: g => [[139, 366, -1], [161, 366, 1]].forEach(p => { const q = el('g', { transform: `translate(${p[0]} ${p[1]}) scale(${p[2]} 1)` }, g); A.put(q, 'testis', 0, 0, 38); })
    };
    const name = k => E.GLANDS.find(x => x[0] === k);
    const keys = () => E.GLANDS.map(x => x[0]).filter(k => k !== (sex === 'f' ? 'testis' : 'ovary'));
    function draw() {
      svg.textContent = '';
      const fem = sex === 'f', bg = el('g', { transform: fem ? 'translate(12.500 2) scale(1.1)' : 'translate(48 4) scale(1.06)' }, svg), bp = A.pen(bg, 2.6); A.solid(bp, fem ? A.S.female : A.S.male, '#F3CFAE', '#E0AE84', ''); if (fem) bp.c(A.S.female, q => q.f('M76 30C82 2 112 -8 142 8C164 30 178 58 168 104C160 112 150 108 144 98C148 82 142 68 130 60C122 52 120 42 112 34C100 38 86 38 76 30Z', '#5B4030', .8)); else bp.f(A.S.hair, '#5B4030', .7); if (fem) bp.f(A.S.female, 'none');
      keys().slice().sort((a, b) => (a === 'canal' ? -1 : b === 'canal' ? 1 : a === 'parathyroid' ? 1 : b === 'parathyroid' ? -1 : 0)).forEach(k => { const g = el('g', { class: 'bk-gl' + (sel === k ? ' is-on' : ''), 'data-k': k, tabindex: 0, role: 'button', 'aria-label': game ? 'gland' : name(k)[1] }, svg); G[k](el('g', { 'data-n': 1 }, g)); const r = R[k]; if (sel === k) el('ellipse', { cx: r[0], cy: r[1], rx: r[2] + 3, ry: r[3] + 3, fill: 'none' }, g); });
      el('circle', { cx: 142, cy: 48, r: 18, fill: 'transparent', 'data-n': 1 }, svg.querySelector('[data-k=pituitary]'));
      bar.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === sex));
    }
    const info = () => { const g = name(sel); read.innerHTML = g ? `<b class="v">${g[1]}</b><br>${g[2].join(' · ')}` : '<span class="ar">دوس على أي غدة في الرسمة وشوف بتفرز إيه.</span>'; };
    const ask = () => { if (!game.q.length) { read.innerHTML = `<b class="v">${game.ok} / ${game.n} from the first try</b>`; game = null; sel = null; draw(); return; } const g = name(game.q[0]); read.innerHTML = `<b>Find: ${g[1]}</b><br>${g[2].slice(0, 3).join(' · ')}`; };
    const tap = k => { if (!k) return; if (!game) { sel = k; draw(); info(); return; } if (k === game.q[0]) { if (!game.miss) game.ok++; game.miss = 0; game.q.shift(); sel = k; draw(); ask(); } else { game.miss = 1; const g = svg.querySelector(`[data-k=${k}]`); g.classList.add('is-bad'); setTimeout(() => g.classList.remove('is-bad'), 500); } };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) tap(g.dataset.k); }); svg.addEventListener('keydown', e => { const g = e.target.closest('[data-k]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g.dataset.k); } });
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s) { sex = b.dataset.s; game = null; sel = null; draw(); info(); } else { const q = keys().sort(() => Math.random() - .5); game = { q, n: q.length, ok: 0, miss: 0 }; sel = null; draw(); ask(); } });
    draw(); info();
  };

  /* ---------- sort ---------- */
  const SETS = { types: { ask: 'What type of gland is it?', bins: [['exocrine', 'Exocrine'], ['endocrine', 'Endocrine'], ['mixed', 'Mixed']], items: () => Object.entries(E.TYPES).flatMap(([k, v]) => v.map(x => [x, k])),
    why: { exocrine: 'ليها قناة، والإفراز مش رايح للدم.', endocrine: 'من غير قناة، والهرمون للدم على طول.', mixed: 'جزء بقناة وجزء من غير قناة.' } } };
  KIND.sort = box => {
    const S = SETS[box.dataset.set]; box.className = 'bk'; let q, ok, n, cur;
    const next = () => { if (!q.length) { box.innerHTML = `<p class="bk-sortitem">${ok} / ${n}</p><div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-new>${I.line('replay')} Play again</button></div>`; return; } cur = q.pop(); box.innerHTML = `<p class="bk-ask">${S.ask} <span style="opacity:.7">${n - q.length} / ${n}</span></p><p class="bk-sortitem">${cur[0]}</p><div class="bk-opts bk-opts--${S.bins.length}">${S.bins.map(b => `<button type="button" class="bk-pill" data-b="${b[0]}">${b[1]}</button>`).join('')}</div><div class="bk-read" hidden aria-live="polite"></div>`; };
    const start = () => { q = S.items().sort(() => Math.random() - .5); n = q.length; ok = 0; next(); };
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('new' in b.dataset) return start(); if ('next' in b.dataset) return next(); const right = b.dataset.b === cur[1]; if (right) ok++; box.querySelectorAll('[data-b]').forEach(x => { x.disabled = true; if (x.dataset.b === cur[1]) x.classList.add('is-right'); }); if (!right) b.classList.add('is-wrong'); const r = box.querySelector('.bk-read'); r.hidden = false; r.innerHTML = `<span class="ar">${S.why[cur[1]]}</span>`; r.insertAdjacentHTML('afterend', `<div class="bk-bar" style="margin-top:8px"><button type="button" class="bk-pill bk-pill--go" data-next>${q.length ? 'Next' : 'See my score'}</button></div>`); });
    start();
  };
  window.HormoneKit = { lab, K, O, svgOf, path, tube, text, dot, cl, along, play, loop, shell, tabs, SETS };
})();
